// The front of every cave faces local +Z. Dimensions are metres.
const bay=4.6,R=1.78,S=1.94,base=.36,topY=5.52,deep=7.58
const grit=[0xffdec0,0xe6bf9d,0xb2927b,0xd8b090,0xc49b82,0xe7c9aa,0xb1876f],tan=0xe7bd96
function stonework(g,x,y,z,w,h,depth,step=.235,ang=0,mat=archMat){
 let pos=(u,d)=>[x+u*cos(ang)+d*sin(ang),z-u*sin(ang)+d*cos(ang)]
 box(g,earth,x,y+h*.5,z,w,h,depth-.046,0x8f796a,ang)
 const n=Math.ceil(h/step),dy=h/n
 for(let j=0;j<n;j++){
 let xx=-w/2
 while(xx<w/2-.002){
 let l=min(w/2-xx,rr(1.46,3.37)*dy)
 if(w/2-xx-l<dy*.91)l=w/2-xx
 let [X,Z]=pos(xx+l/2,rr(-.009,.011))
 box(g,mat,X,y+dy*(j+.5),Z,l-.009,dy-.008,depth+rr(-.019,.02),cr(pick(grit),.85,1.25),[rr(-.012,.012),ang,rr(-.012,.012)],step<.26)
 xx+=l
 }}}
function loft(fn,n=33,m=4,l=3){
 let faces=[]
 for(let i of [0,1]){
 faces.push(gridGeo(n,m,(u,v)=>fn(u,v,i)),gridGeo(n,l,(u,w)=>fn(u,i,w)),gridGeo(m,l,(v,w)=>fn(i,v,w)))}
 let g=joined(faces),p=g.attributes.position,uv=g.attributes.uv,N=g.attributes.normal
 for(let i=0;i<p.count;i++){
 let x=p.getX(i),y=p.getY(i),z=p.getZ(i),nx=abs(N.getX(i)),ny=abs(N.getY(i)),nz=abs(N.getZ(i))
 uv.setXY(i,(nz>nx||ny>nx?x:z)/1.87,(ny>nz&&ny>nx?z:y)/1.47)
 }
 return g
}
// Vault ring, compacted fill and inner lime coat have matching boundaries.
function vaultLayers(g,x,y,front,end,from,to,cap,mat,detail=1){
 let f=loft((u,v,w)=>{
 let a=mix(from,to,u),r=R+v*.312
 return [x+r*sin(a),y+S+r*cos(a),mix(front,end,w)]
 },detail?44:20,2,2)
 mesh(g,f,mat)
 let cover=loft((u,v,w)=>{
 let a=mix(from,to,u)
 return [x+2.092*sin(a),mix(y+S+2.092*cos(a),cap,v),mix(front-.019,end,w)]
 },detail?44:20,2,2)
 mesh(g,cover,earth)
}
function lining(g,x,y,z0,z1){
 let geo=gridGeo(56,19,(u,v)=>{
 let a=(u-.5)*pi,r=R-.009+.005*noise(17*u,31*v)
 return [x+r*sin(a),y+S+r*cos(a),mix(z0,z1,v)]
 },3.55,4.48)
 const tones=[]
 for(let j=0;j<geo.attributes.position.count;j++){
  let a=geo.attributes.position,X=a.getX(j)-x,Z=a.getZ(j),Y=a.getY(j)-y-S
  let f=.85+.14*Math.min(1,Y*.91)+.021*sin(4*X+5*Z)-.15*Math.exp(-((Z-z1)**2)*1.7)
  tones.push(f,f*.98,f*.935)
 }
 geo.setAttribute('color',new T.Float32BufferAttribute(tones,3))
 const coat=chalk.clone();coat.vertexColors=true;addSurfaceRelief(coat,'M21',.017);coat.normalScale?.set(.45,.45)
 mesh(g,geo,coat)
 for(let s of [-1,1])box(g,chalk,x+s*(R+.03),y+S/2,(z0+z1)/2,.085,S+.012,z0-z1,0xfff3dc)
}
const apronArch=loft((u,v,w)=>{let a=(u-.5)*pi;return [R*sin(a),mix(S+R*cos(a),4.62,v),-.52*w]},38,2,2)
function voussoirs(g,x,y,z,k=1,detail=true){
 let count=detail?39:19
 for(let j=0;j<count;j++){
 const a=((j+.5)/count-.5)*pi,angle=-a
 const r=R+.146,h=.27+rr(-.009,.012)
 box(g,archMat,x+sin(a)*r*k,y+(S+r*cos(a))*k,z+.011*k,(pi*r/count-.011)*k,h*k,.098*k,cr(pick(grit),1,1.42),[0,0,angle],detail)
 if(detail)box(g,slate,x+sin(a)*2.095*k,y+(S+2.095*cos(a))*k,z+.019*k,.159*k,.045*k,.074*k,0xd0ab89,[0,0,angle])
 }
 for(let s of [-1,1])for(let j=0;j<8;j++)box(g,archMat,x+s*(R+.149)*k,y+(j+.5)*S*k/8,z+.014*k,.28*k,(S/8-.009)*k,.101*k,cr(pick(grit),1,1.35),null,detail)
}
function structuralBay(g,x,y,z,k,real=false,detail=false){
 const wall=bay/2-R
 add(g,apronArch,brick,x,y,z,k,k,k,cr(0xdcb698,1,1.25))
 for(let s of [-1,1])box(g,brick,x+s*(R+wall*.5)*k,y+2.31*k,z-.26*k,wall*k,4.62*k,.52*k,cr(0xe8c59f,.94,1.24))
 if(real){
  vaultLayers(g,x,y,z-.513,z-deep,-pi*.5,pi*.5,topY-.19,brick)
  lining(g,x,y,z-.48,z-deep+.06)
  for(let s of [-1,1]){
  box(g,earth,x+s*(bay/2-.104),y+(topY-y-.19)/2,z-4.03,.208,topY-y-.19,7.04,0xf4ddc5)
  box(g,brick,x+s*(R+.156),y+S/2,z-4.03,.312,S,7.04,0xe2bd95)}
  box(g,chalk,x,y+2.17,z-deep,bay,4.36,.15,0xfff3dc)
  box(g,pave,x,y-.11,z-deep/2,bay,.22,deep,0x998775)
  box(g,earth,x,(topY+y+4.62)/2-.094,z-.28,bay,topY-.18-y-4.62,.56,0xffdfb0)
 }else{
  box(g,earth,x,y+2.28*k,z-1.31*k,bay*k,4.55*k,1.55*k,0x806152)
 }
 if(detail)voussoirs(g,x,y,z,k,true)
}
function overdoor(g,x,y,z,r,k,rich){
 let grid=(a,b,w,h,d,c=walnut,rot=0)=>wood(g,x+k*a,y+k*b,z,w*k,h*k,d*k,c,rot?[0,0,rot]:null)
 grid(0,S+.053,3.62,.134,.168,rare)
 for(let h of [0,.19])grid(0,S+h,3.63,.047,.172,sepia)
 let ways=rich?19:11
 const inner=R-.102
 for(let j=1;j<ways;j++){
 let a=(j/ways-.5)*inner*2,H=sqrt(max(0,inner*inner-a*a))-.142
 grid(a,S+.145+H*.5,j%5===0?.056:.027,H,.061)
 }
 for(let j=1;j<(rich?10:6);j++){
 let b=.12+(rich?.161:.28)*j,w=2*sqrt(max(0,inner**2-b*b));if(w>.05)grid(0,S+b,w,.029,.065)
 }
 for(let j=0;j<32;j++){
 let a=-pi/2+(j+.5)*pi/32
 grid((R-.073)*sin(a),S+(R-.073)*cos(a),.181,.084,.118,walnut,-a)}
 if(rich)for(let a of [-.83,0,.83])for(let s of [-1,1]){
 let c=a+s*.18
 grid(c,S+.56,.522,.045,.098,rare,s*pi/4)
 grid(c,S+.91,.522,.045,.098,rare,-s*pi/4)
 }}
const fanPane=gridGeo(32,2,(u,v)=>[R*cos(pi*u)*v,S+R*sin(pi*u)*v,0])
function shutters(g,x,y,z,k,open=false,rich=false,lit=paper){
 const f=(a,b,d,w,h,l,c=walnut,rot=0)=>wood(g,x+a*k,y+b*k,z+d*k,w*k,h*k,l*k,c,rot)
 let frameTint=cr(open?0xffe4bb:0xbf976c,.91,1.32)
 add(g,fanPane,lit,x,y,z-.057*k,k,k,1,frameTint)
 overdoor(g,x,y,z,R,k,rich)
 for(let s of [-1,1]){
 let a=s*1.206
 box(g,brick,x+a*k,y+.402*k,z,1.151*k,.804*k,.21*k,0xc79e7c)
 box(g,slate,x+a*k,y+.828*k,z+.025*k,1.031*k,.083*k,.233*k,0xc19e7b)
 box(g,lit,x+a*k,y+1.38*k,z-.038*k,k,1.08*k,.013*k,frameTint)
 for(let p of [.65,1.753])f(s*p,.98,.038,.118,1.96,.165,rare)
 for(let b of [.904,1.82,1.916])f(a,b,.013,1.058,.065,.126)
 for(let b=0;b<6;b++)f(a,.97+.143*b,.022,1.048,.028,.06)
 for(let b=-3;b<=3;b++)f(a+b*.145,1.354,.022,.027,.916,.066)
 if(rich){
 for(let i=-1;i<=1;i++)for(let j=0;j<2;j++)for(let q of [-1,1])f(a+i*.296+q*.074,1.194+j*.293,.055,.178,.024,.033,edged,q*.79)
 }
 const hinge=s*.584
 if(!open){
 f(s*.289,.982,.032,.574,1.934,.086,cr(0xa07a55))
 for(let b=0;b<4;b++)f(s*(.077+.139*b),.95,.081,.127,1.799,.024,cr(0xb38764))
 for(let h of [.17,.72,1.64,1.81])f(s*.294,h,.09,.574,.065,.067)
 for(let a of [.052,.52])f(s*a,1.15,.094,.064,.93,.075)
 add(g,ring,iron,x+s*.112*k,y+1.091*k,z+.146*k,.118*k,.225*k,.118*k,0xffffff,[pi/2,0,0])
 }else{
 const a=s*.566
 f(a,.971,-.272,.086,1.93,.558,walnut)
 for(let t of [.11,.716,1.766])f(a,t,-.272,.117,.065,.566,rare)
 for(let i=0;i<4;i++)f(a,1.25,-.05-i*.132,.096,.924,.115,cr(0x9f704c))
 }
 if(rich){
 let stripX=x+s*.652*k
 box(g,clay,stripX,y+1.239*k,z+.134*k,.116*k,1.39*k,.011*k,flagInk)
 if(open)stamp(g,s<0?'四季平安福满堂':'一门和气春常在',stripX,y+1.239*k,z+.145*k,.114*k,1.351*k,'#ab2310','#ffe094')
 else for(let d=0;d<3;d++)box(g,clay,stripX,y+(.879+.352*d)*k,z+.146*k,.061*k,.061*k,.005*k,0xf3ad4b,[0,0,.785])
 }}
 if(open)stamp(g,'五福临门',x,y+2.034*k,z+.133*k,.844*k,.187*k,'#992015','#f9d185')
 else if(rich)stamp(g,'福',x-.28*k,y+1.211*k,z+.132*k,.306*k,.306*k,'#aa2910','#2e1c0c',0,.785)
 f(0,.035,.025,1.314,.071,.277,rare)
}

