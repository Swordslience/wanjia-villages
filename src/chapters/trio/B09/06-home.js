const shadowSpan=23,fogValue=.0087,hills=[0x31553a,0x45664c,0x467168],count=18,da=tau/count
const mainR=group('向外排水的主屋面'),visor=group('中央空地边的短坡'),canes=group('藤缚梁架'),screens=group('外侧枝墙'),uses=group('家庭生活'),units=[],net=group('环居示意'),reed=surface('thatch_roof',0xd9c392,1,1,.67),reedTop=mat(0xffffff,{side:T.DoubleSide}),couch=weave.clone()
let trace
const topo=(a,r,h)=>[sin(a)*r,h,cos(a)*r]
const sectionParts=[]
function ringTile(n,outer){
 let r=outer?9.17:9.725,D=outer?6.032:-2.593,h=outer?5.453:4.876,H=outer?-3.227:-1.713
 let a0=(n-.5)*da
 function roofPoint(u,v){let t=a0+da*u,a0n=a0+da,R=(r+D*v),k=R*(1+.003*cos(13*t))
 return [k*sin(t),h+H*v+.087*sin(7*t)-.093*sin(u*pi)+.025*sin(u*tau*7),k*cos(t),4.1*u,abs(D)*v*.87,.838+.048*sin(46*u)]}
 let panel=group('叶面 '+n,outer?mainR:visor)
 sectionParts[n].push(panel)
 layer(panel,()=>{
 sheet(reed,42,24,roofPoint,outer?1:-1)
 // Arris and shingled palm-leaf ends. Each bundle spans several overlapping leaflets.
 let rows=outer?17:8,cols=outer?56:43,P=[],C=[],I=[]
 for(let j=0;j<rows;j++){
 let v=(j+1)/rows
 for(let i=0;i<cols;i++){
 let u=i/cols,tone=new T.Color(pick([0x8d662c,0x846233,0xae894b,0xad9256,0x6c592b,0xab8045,0x94774e])).multiplyScalar(between(.68,1.316))
 let id=P.length/3,fringe=(j===rows-1?1.47:.51)/rows*rand()
 let sideBays=n===1||n===count-1
 if(sideBays){u+=.247*cos(i*3.283+j*5)/cols;fringe*=1+.232*sin(i*1.416+j)}
 for(let k=0;k<3;k++){
 let edge=k===2?1.066:k===1?.67:.0,y=k===2?.052:k===1?.109:.041
 for(let l=0;l<3;l++){
 let [X,Y,Z]=roofPoint(u+(l*(k===2?(sideBays?.28+.119*sin(i*4.231):.355):.609)+edge*.256)/cols,v+(edge-1)/rows+(k===2?fringe:0))
 let tint=(l===1?1.129:.875)*(k===0?.54:1)
 P.push(X,Y+y+(l===1?.029:0)-(j===rows-1&&k===2?fringe*2.41:0),Z);C.push(tone.r*tint,tone.g*tint,tone.b*tint)
 if(l<2&&k<2){let m=id+k*3+l;I.push(m,m+1,m+3,m+1,m+4,m+3)}
 }}
 }}
 let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('color',new T.Float32BufferAttribute(C,3));g.setIndex(I);g.computeVertexNormals()
 reedTop.vertexColors=true;mesh(g,reedTop)
 for(let j=0;j<9;j++){
 let a=(j+.5)/9,p=roofPoint(a,1)
 rod(twine,p[0],p[1],p[2],p[0]+between(-.12,.12),p[1]-between(.195,.47),p[2]+between(-.12,.12),between(.009,.026))
 }
 })
}
const hammockDyes=new Map()
function cradle(x,y,z,L,a,s,style){
 place(x,y,z,a,()=>{
 if(!hammockDyes.has(style%3)){
 let m=couch.clone();m.color.set(style%3===0?0xf9deb4:style%3===1?0xe2aa72:0xffedc4).multiplyScalar(1.226);hammockDyes.set(style%3,m)
 }
 let c=hammockDyes.get(style%3)
 let sag=(u,v)=>{let t=2*v-1,p=sin(pi*u)**.86
 return [(u-.5)*L,p*(-s+.263*t*t+.024*sin(v*43)+.018*cos(v*13+u*6)),.62*p*t,u*1.81,v,.911+.06*sin(v*94)]}
 sheet(c,57,29,sag)
 for(let j of [0,1]){pathStick(Array.from({length:34},(_,i)=>sag(i/33,j)),.029,twine)
 for(let i=0;i<9;i++)rod(j?straw:twine,...sag(j,.5).slice(0,3),...sag(j?.831:.169,i/8).slice(0,3),.012)}
 for(let i of sides)wrapJoint(L*.5*i,0,0,.192,6)
 })
}
function sectionHouse(i){
 let angle=i*da,A=angle-da/2,B=angle+da/2,main=group('木柱 '+i,canes),outer=group('枝墙 '+i,screens),home=group('家火 '+i,uses)
 sectionParts.push([main,outer,home]);units.push(home)
 let edge=.087*sin(7*A)
 layer(main,()=>{
 for(let [r,h] of [[7.745,3.511],[9.65,5.111],[14.045,2.501]]){
 const [x,y,z]=topo(A,r,h+edge);stake(log,x,.028,z,y+.12,r===9.65?.211:.158,x+.014,z-.036,between(.83,1.29))
 rod(poleWood,...topo(A,r,h+edge),...topo(B,r,h+.087*sin(7*B)),.161)
 wrapJoint(x,y-.071,z,.231,5);fence(x,z,.211,.211)
 }
 rod(log,...topo(A,9.657,3.34),...topo(B,9.65,5.13),.094)
 for(let k=0;k<6;k++){
 let a=A+k*da/6,Y=.087*sin(7*a)-.12*sin(pi*k/6)
 for(let [r,h,R,H] of [[9.071,5.391,15.209,2.078],[9.773,4.776,7.105,3.006]]){
 rod(k%2?log:poleWood,...topo(a,r,h+Y),...topo(a,R,H+Y),.079)
 }}
 for(let j=0;j<19;j++){
 let r=j<13?9.42+j*.442:9.67-(j-13)*.454
 let h=j<13?5.223-j*.233:4.718-(j-13)*.301
 for(let k=0;k<3;k++)rod(j%3?poleWood:straw,...topo(A+da*k/3,r,h+edge-.14*sin(pi*k/3)),...topo(A+da*(k+1)/3,r,h+edge-.14*sin(pi*(k+1)/3)),.046)
 }
 })
 layer(outer,()=>{
 for(let j=0;j<43;j++){let a=mix(A,B,j/43),[x,y,z]=topo(a,14.277+rand()*.087,0)
 if(i===0&&abs(x)<1.132)continue
 stake(j%3?log:bark,x,.015,z,between(2.109,2.378),.106,x+.112*sin(a),z+.081*cos(a),between(.56,1.37))}
 for(let y of [.564,1.743])for(let j=0;j<6;j++)if(i!==0||j===0||j===5)
 rod(log,...topo(A+j*da/6,14.238,y),...topo(A+(j+1)*da/6,14.238,y),.073)
 })
 ringTile(i,true);ringTile(i,false)
 if(i===0)return
 layer(home,()=>{
 let s=1,z=12.411
 place(0,0,0,angle,()=>{
 const h=1.67+.12*sin(3*i)
 // A hammock runs between posts in one household bay, behind its fire.
 
 cradle(11.8475*sin(da/2)*s,h,11.8475*cos(da/2),4.395,-pi/2+s*da/2,1.156+.067*sin(i)+(i===1||i===count-1?.126*s:0),i)
 for(let k=0;k<4;k++)fence(s*(1.736+.157*k),10.255+k*.95,.967,1.07)
 if(i%3!==1){
 cradle(0,1.816,14.045*cos(da/2),2*14.045*sin(da/2),0,1.231,i+2)
 fence(0,13.691,4.225,.789)}
 let fireX=.733*s
 blaze(fireX,.092,10.312,.832,i%4!==2,false);fence(fireX,10.312,.923,.948)
 for(let j=0;j<4;j++)put('rod',log,fireX+.361+.077*j,.156,11.033,.071,.853,.07,pi/2)
 if([1,5,9,13,17].includes(i))vapor(fireX,.341,10.312,3.716,11)
 // Carrying baskets with coiled rims, gourd bowls, plantain bunches.
 bin(-1.421*s,.089,z,.726,.618,i%3===0)
 bin(-.773*s,.087,z+.317,.491,.394)
 for(let k=0;k<5;k++){let X=-1.189*s+.072*k
 let a=vec(X,.753,z-.137),b=vec(X+.079,.956,z+.023)
 rod(lastLight,...a.toArray(),...b.toArray(),.074)}
 let pot=(-.48*s)
 profile([[0,0],[.093,.011],[.193,.091],[.241,.222],[.201,.224],[.115,.089],[0,.028]],i%2?buff:smoked,pot,.107,11.831,24)
 for(let q=0;q<3;q++)put('rod',poleWood,-1.838*s+.073*q,1.094,13.319,.037,2.216,.037,.263,0,.117)
 })
 })
}

// 课堂档环居。只收集开间下直接挂载的刚性、不透明实例。
// 烟、火焰子组与吊床曲面保留原挂接。三段包围球仍可单独剔除。
let ringBatches = null
function useRingBatches(){
 if(!CLASSROOM)return
 if(!ringBatches){
  const combined=group('课堂 · 开间静态实例'), buckets=new Map(), originals=[]
  sectionParts.forEach((parts,i)=>{
   for(const part of parts)for(const o of part.children){
    if(!o.isInstancedMesh||o.material.transparent||!o.instanceColor)continue
    const key=[floor(i/6),o.geometry.id,o.material.id,o.castShadow,o.receiveShadow].join('/')
    if(!buckets.has(key))buckets.set(key,[])
    buckets.get(key).push(o)
   }
  })
  for(const items of buckets.values()){
   if(items.length<2)continue
   const first=items[0],item=new T.InstancedMesh(first.geometry,first.material,items.reduce((s,o)=>s+o.count,0))
   item.instanceColor=new T.InstancedBufferAttribute(new Float32Array(item.count*3),3)
   let offset=0
   for(const o of items){
    // flush() uses root-space matrices; every section parent is identity in the restored house.
    item.instanceMatrix.array.set(o.instanceMatrix.array,offset*16)
    item.instanceColor.array.set(o.instanceColor.array,offset*3)
    offset+=o.count;originals.push(o)
   }
   item.castShadow=first.castShadow;item.receiveShadow=first.receiveShadow
   item.computeBoundingSphere();combined.add(item)
  }
  ringBatches={combined,originals}
 }
 ringBatches.combined.visible=!lab
 for(const o of ringBatches.originals)o.visible=lab
}

function build(){
 geos.tor=new T.TorusGeometry(.455,.045,5,16)
 geos.cyl=new T.CylinderGeometry(.5,.5,1,12)
 geos.rod=new T.CylinderGeometry(.5,.5,1,6)
 layer(stageFloor,()=>{
 patch(0,0,17.338,17.338,1.112,.023)
 let g=surface('M14',0xd8b78c,1,1,.741)
 sheet(g,192,16,(u,v)=>{let a=u*tau,r=7.278+7.599*v,[x,y,z]=topo(a,r,0);return [x,.025+.062*sm(0,.08,v)-.066*sm(.91,1,v),z,x/2.785,z/2.785,1-.243*v]},-1)})
 for(let i=0;i<count;i++)sectionHouse(i)
 if(CLASSROOM){flush();useRingBatches()}
 for(let i of [1,5,9,13,17]){
 let [x,y,z]=topo(i*da,10.33,.886)
 localLight(x+.729*cos(i*da),y,z-.729*sin(i*da),17,7.1,4.441)}
 layer(outside,()=>{
 field('forest_floor',124,18,1.49,0x98915c)
 woods(20,49)
 for(let i=0;i<11;i++){let a=.452+i*2.4,r=between(17.97,20.26);if(cos(a)<.965)palm(sin(a)*r,-.101,cos(a)*r,between(7.22,12.87))}
 for(let i=0;i<261;i++){let a=rand()*tau,r=between(15.633,23.98),x=r*sin(a),z=r*cos(a);if(z>12&&abs(x)<2.697)continue
 natural('M06',i%3,x,-.101,z,between(.731,1.81),0xd1f79c,1.35)
 if(i%2)fan(x,-.063,z,between(.953,3.12))
 if(i%17===0)natural('M23',0,x,-.27,z,.78,0xabb980)
 }
 chips(0,.024,0,9.862,10.267,125)
 })
 trace=walkTrace([[0,17.633],[0,14.12],[0,8.019],[0,3.498],[0,0],[0,-6.03],[0,-9.249],[.061,-11.861]],'林间通道至对面住区')
}


