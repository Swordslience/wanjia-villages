// Meridional distance table. The profile interpolates the widths on Fig. 1.
const R=2.05,H=2.25,TK=.147,rad=y=>R-.44*y-.18*y*y,throat=2.145
const lut=[0],profile=[]
for(let i=0;i<=400;i++){
 let y=throat*i/400,r=rad(y)
 if(i)lut.push(lut[i-1]+hyp(y-profile[i-1].y,r-profile[i-1].r))
 profile.push({r,y})
}
const len=lut[400],dA=.065,baseRise=dA*TA*R*Math.tan(pi/6)
function rise(s){
 if(s<=0)return 0
 if(s<1)return min(1,s/dA)*baseRise
 return mix(baseRise,len,clamp((s-1+.035*sin((s-1)*TA/2.2))/4.4))
}
function sectionAt(L){
 let i=clamp(floor(L/len*400),0,399)
 while(i<399&&lut[i+1]<L)i++
 while(i>0&&lut[i]>L)i--
 let y=throat*(i+clamp((L-lut[i])/(lut[i+1]-lut[i])))/400
 let ny=.44+.36*y,n=hyp(1,ny)
 return [rad(y),y,1/n,ny/n]
}
const wall=[],tunnel=[],phase=TA*.28,angle=s=>TA*s+phase
let ventIndex,ventAt
const mergeGrids=list=>{let g=mergeGeometries(list);for(let a of list)a.dispose();return g}
function put(parent,arr,list,where,dir,name){
 const g=group(parent,name),index=arr.length;arr.push({g,where,dir})
 for(const [geom,x] of list){
 const part=mesh(g,geom,snow);part.userData.half=x>0;part.userData.number=index;part.name=name
 }
 return g
}
// Closed surfaces split along x=0 before assembly. Both halves travel on a single rigid transform.
function splitAt(a,b,fn,axisAt){
 let mid=[a]
 for(let k=Math.floor((a-axisAt)*2)+1;k<=Math.ceil((b-axisAt)*2);k++){
 const t=k*.5+axisAt
 if(t>a+1e-7&&t<b-1e-7)mid.push(t)
 }
 mid.push(b);return mid.slice(1).map((q,i)=>fn(mid[i],q))
}
function volume(fn,nx=16,ny=9,nz=4,hole=false){
 const quads=[],face=(x,y,f)=>quads.push(gridGeo(x,y,f))
 if(!hole)for(let w of [0,1])face(nx,ny,(u,v)=>fn(u,v,w))
 else{
 // A continuous duct through a shoulder block. Match its outer perimeter to the block edges.
 let ringAt=(side,t,k,w)=>{
 let u=[t,1,1-t,0][side],v=[0,t,1,1-t][side],a=(u-.5)*hole[0],b=(v-.5)*hole[1],r=.04/hyp(a,b)
 return fn(.5+(u-.5)*mix(r,1,k),.5+(v-.5)*mix(r,1,k),w)
 }
 for(let j=0;j<4;j++){
 let n=j%2?ny:nx
 for(let w of [0,1])face(n,8,(t,k)=>ringAt(j,t,k,w))
 face(n,nz,(t,w)=>ringAt(j,t,0,w))
 }}
 for(let i of [0,1]){
 face(ny,nz,(v,w)=>fn(i,v,w));face(nx,nz,(u,w)=>fn(u,i,w))
 }
 return mergeGrids(quads)
}
function block(s0,s1,cap=false){
 const step=wall.length,tint=rr(.944,1.03),c=(s0+s1)/2,turn=angle(c)
 function at(s,v,w,edge=0){
 const a=angle(s),L=mix(rise(s-1),rise(s),v),[r0,y0,nr,ny]=sectionAt(L)
 let r=r0,y=y0
 let b=sin(a),h=cos(a)
 if(cap){
 r=mix(rad(throat),0,v);y=mix(throat,H,min(1,v*2.14))
 r+=(1-v)*TK*nr*w;y+=TK*mix(ny,1,v)*w
 }else{
 let f=clamp(L/.32),t=TK*w
 r+=nr*t;y+=ny*t*f
 if(step===12)y-=.04*(1-v)
 }
 const x=r*b,z=r*h,rough=fb(x*3.1+y,z*3.1-y)*.008+noise(x*17+y*14,z*21-y*9)*.003
 let outset=(w*2-1)*(.004+rough*.25-edge*.0082)+rough
 const upSlope=cap?mix(ny,1,v):ny*clamp(L/.32)
 return [(r+outset*nr*(cap?1-v:1))*b,y+outset*upSlope,(r+outset*nr*(cap?1-v:1))*h]
 }
 const center=V(...at(c,.5,.5)),dir=V(center.x,.45+center.y*1.25,center.z).normalize()
 if(cap){center.set(0,H+.07,0);dir.set(0,1,0)}
 const ls=splitAt(s0,s1,(lo,hi)=>{
 const mid=(lo+hi)/2,ds=s1-s0
 let vent=!cap&&!ventAt&&lo===s0&&hi===s1&&center.y>1.69&&center.x<-.43&&center.z>-.38
 const ww=hyp(center.x,center.z)*TA*ds,hh=rise(c)-rise(c-1)
 if(vent){ventIndex=step;ventAt=V(...at(c,.5,1))}
 let fn=(u,v,w)=>{
 let s=mix(lo,hi,u),U=(s-s0)/ds
 let ed=min(cap?1:min(U,1-U)*ww,min(v,cap?1:1-v)*(cap?.28:hh))
 let fade=1-sm(0,.053,ed),edge=(w===0||w===1?fade:0)
 let pos=at(s,v,w,edge),[x,y,z]=pos
 let k=(.86+.14*w)*(1-(.18-.105*w)*fade)*tint*(.77+.23*sm(-.02,.21,y))
 if((u===1&&hi!==s1||u===0&&lo!==s0)&&w!==0&&w!==1)k=1.12
 return [...pos,C(0xffffff,k)]
 }
 let g=volume(fn,cap?36:max(5,Math.round(22*(hi-lo)/ds)),12,5,vent?[ww,hh]:null)
 // World-aligned grain with slight offsets per snow cut.
 let pos=g.attributes.position,uv=g.attributes.uv,a=angle(mid)
 for(let i=0;i<pos.count;i++){let x=pos.getX(i),y=pos.getY(i),z=pos.getZ(i);uv.setXY(i,(x*cos(a)-z*sin(a))*.91+step*.311,(y*.79-(z*cos(a)+x*sin(a))*.57)+step*.106)}
 return [g,sin(a)]
 },-phase/TA)
 return put(parts,wall,ls,center,dir,cap?'72 · 封顶块':(step+1)+(ventIndex===step?' · 通气孔':step===0?' · 起坡块':' · 雪块'))
}
let start=0
for(const [turn,num] of [17,15,13,11,8,5,2].entries()){
 let end=turn===6?6.4:turn+1+(turn%2?.014:-.023),from=start
 for(let j=0;j<num;j++){
 const next=turn+j===0?dA:j===num-1?end:mix(from,end,(j+1+rr(-.132,.132))/num)
 block(start,next);start=next
 }}
block(0,1,true)
if(wall.length!==72||!ventAt)throw Error('穹顶构件缺失')
// Alternative short canopy over the outer part of the trench. Excluded from the 72-piece experiment.
for(let j=0;j<4;j++)for(let h of [0,6,1,5,2,4,3]){
 let a0=(h-3.5)*pi/7,a1=a0+pi/7,z0=1.845+j*.49,z1=z0+.49,mid=(a0+a1)/2
 let ls=splitAt(a0/pi,a1/pi,(lo,hi)=>{
 let g=volume((u,v,w)=>{
 let a=pi*mix(lo,hi,u),z=mix(z0,z1,v),r=.457+.175*w,k=min(a-a0,a1-a,v,1-v),f=1-sm(0,.072,k)
 r+=(.5-w)*.025*f+noise(a*6,z*9)*.006
 return [sin(a)*r,cos(a)*r-.014,z,C(0xffffff,(.74+.26*w)*(1-.22*f)*(.76+.24*sm(0,.18,cos(a))))]
 },10,12,4)
 let uv=g.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*.34+.12*h,uv.getY(i)*.54+.74*j)
 return [g,(lo+hi)]
 },0)
 put(awning,tunnel,ls,V(.55*sin(mid),.55*cos(mid),z0+.245),V(sin(mid),cos(mid),.32).normalize(),'演示门廊 '+(j+1)+' · '+(h+1))
}

