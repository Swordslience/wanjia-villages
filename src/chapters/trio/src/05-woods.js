const foliage=mat(0xffffff,{side:T.DoubleSide,roughness:.96}),shoot=mat(0x476128),lastLight=mat(0x8e9c3b)
const blade=grid(3,6,(u,v)=>[(u-.5)*sin(v*pi)**.68,v,.141*sin(pi*v)-.24*v**3+.176*abs(u-.5)*sin(v*pi)])
function fan(x,y,z,s){
 for(let i=0;i<15;i++){
 let a=i*2.4,d=between(.581,1.18)*s
 put(blade,foliage,x,y,z,d*.36,d,d,-.617-i*.046,a,0,new T.Color(pick([0x4e7720,0x67892c,0x345d2e,0x7a9424])).multiplyScalar(between(.55,1.18)))
 }}
// Forked sprays with no solid crown. The private sequence keeps all archaeological and furnishing placements stable.
let sprayRandom=985417
function sprayRand(){sprayRandom=(Math.imul(sprayRandom,1664525)+1013904223)>>>0;return sprayRandom/4294967296}
const plume=new T.BufferGeometry(),leaflets=art(512,512,(ctx,W,H)=>{
 function twig(ax,ay,bx,by,w,tone){
  ctx.strokeStyle=tone;ctx.lineWidth=w;ctx.beginPath();ctx.moveTo(ax,ay);ctx.lineTo(bx,by);ctx.stroke()
 }
 function leaf(x,y,dir,l,w){
  ctx.save();ctx.translate(x,y);ctx.rotate(dir)
  let q=188+sprayRand()*60
  ctx.fillStyle='rgb('+q+','+Math.min(255,q+5)+','+(q*.88)+')'
  ctx.beginPath();ctx.moveTo(0,0);ctx.bezierCurveTo(-w*.35,-l*.14,-w,-l*.51,0,-l);ctx.bezierCurveTo(w*.85,-l*.46,w*.42,-l*.13,0,0);ctx.fill()
  twig(0,0,0,-.79*l,2,'#b4b792');ctx.restore()
 }
 twig(252,511,242,79,9,'#a89875')
 for(let i=0;i<4;i++)for(let s of [-1,1]){
  let x=252-i*2,y=474-i*96+(s>0?-17:0),u=s*(151-17*i),v=-111
  twig(x,y,x+u,y+v,5,'#c2b48a')
  for(let j=1;j<=3;j++){
   let t=j/3
   leaf(x+u*t,y+v*t,s*(.31+sprayRand()*.47),74+45*sprayRand(),35+20*sprayRand())
   leaf(x+u*t,y+v*t,s*(1.65+sprayRand()*.61),52+36*sprayRand(),31+22*sprayRand())
  }
 }
 leaf(242,106,.21,100,49)
})
leaflets.alphaTest=.32;leaflets.vertexColors=true;leaflets.side=T.DoubleSide;leaflets.roughness=.95
leaflets.map.anisotropy=4
leaflets.name='枝梢与复叶'
{
 let pos=[],uv=[],col=[],norm=[],ix=[]
 let point=(p,u,v,t,n)=>{pos.push(...p.toArray());uv.push(u,v);col.push(t*1.02,t,t*.892);norm.push(...n.toArray())}
 for(let i=0;i<15;i++){
  let a=2.39996*i,h=(i+.32)/7.5-1,r=Math.sqrt(1-h*h),axis=vec(r*Math.cos(a),h,r*Math.sin(a))
  let side=vec(-Math.sin(a),0,Math.cos(a)),tilt=axis.clone().cross(side)
  let reach=.33+.175*sprayRand(),base=vec(-.016,-.09,.012),tip=base.clone().addScaledVector(axis,reach)
  // Thin central vein and intersecting shoots, with folded surfaces to keep a visible profile at grazing angles.
  for(let j=0;j<7;j++){
   let t=.21+.106*j,hue=sprayRand(),angle=j*2.38+3.2*i,D=side.clone().multiplyScalar(Math.cos(angle)).addScaledVector(tilt,Math.sin(angle))
   let u=base.clone().lerp(tip,t),dir=axis.clone().multiplyScalar(.42+.39*sprayRand()).addScaledVector(D,.78).normalize()
   let perp=axis.clone().cross(D).normalize(),W=.098+.058*sprayRand(),len=.21+.124*sprayRand()
   let tone=(.64+.47*hue+.29*t)*(.98+.22*axis.y)
   let n=dir.clone().addScaledVector(axis,.88);n.y+=.46;n.normalize()
   let q=pos.length/3
   for(let k=0;k<3;k++){
    let z=k*.5,B=u.clone().addScaledVector(dir,len*z).addScaledVector(D,.038*(k===1?1:0))
    let w=W*(k===0?.86:1)
    for(let b of [-1,1])point(B.clone().addScaledVector(perp,b*w).addScaledVector(axis,b*W*(z-.45)*.68),b>0?1:0,z,tone*(.67+.47*z),n)
    if(k){let v=q+2*k;ix.push(v-2,v-1,v,v,v-1,v+1)}
   }
  }
 }
 for(let [k,a,s] of [['position',pos,3],['uv',uv,2],['color',col,3],['normal',norm,3]])plume.setAttribute(k,new T.Float32BufferAttribute(a,s))
 plume.setIndex(ix)
}
function tree(x,z,h,dense=true){
 let tr=.021*h,s=h*.152,X=x+between(-.653,.64),Z=z+between(-.763,.758)
 const phase=Math.sin(x*41.51+z*19.37)*3.14159
 stake(bark,x,-.34,z,h*.746,tr*1.26,X,Z,1.037)
 for(let i=0;i<(dense?9:6);i++){
  let a=i*2.4+phase,d=between(.56,1.436)*s,bx=X+sin(a)*d,bz=Z+cos(a)*d,by=h*(.669+.264*i/8+.018*sin(a*3.1))
  let ratio=(by*.661+.34)/(.746*h)
  let forkX=x+(X-x)*ratio,forkZ=z+(Z-z)*ratio
  let elbowX=.51*bx+.49*forkX+.063*s*cos(a),elbowZ=.51*bz+.49*forkZ-.063*s*sin(a)
  rod(bark,forkX,by*.661,forkZ,elbowX,by*.845,elbowZ,tr*.485)
  rod(bark,elbowX,by*.845,elbowZ,bx,by,bz,tr*.303)
  for(let j=0;j<(dense?5:3);j++){
   let tx=bx+between(-.529,.529)*s,tz=bz+between(-.529,.529)*s,ty=by+between(-.36,.276)*s,L=between(.566,1.372)*s
   let c=new T.Color(pick(dense?[0x506630,0x687e32,0x374f2b,0x334e29]:[0x536531,0x72803a,0x47552f])).multiplyScalar(between(.76,1.52))
   let f=rand(),g=rand(),rx=rand(),ry=rand()
   rod(bark,bx,by,bz,tx,ty-.073*L,tz,tr*.149)
   put(plume,leaflets,tx,ty,tz,L*(1.05+.27*f),L*(.724+.245*g),L*1.12,(rx-.52)*.734,ry*6.283,.25*sin(a+j),c.multiplyScalar(1.24))
  }
 }
}
function woods(r,n,dense=true,keep=()=>true){
 const forest=new Map()
 // Keep the exact planting and random sequence. Use local bounding spheres,
 // so the distant half of the forest need not be submitted in the interior.
 const partition=CLASSROOM && typeof useRingBatches==='function'

 for(let j=0;j<n;j++){
 let a=j*2.4,d=r+between(0,15),x=d*sin(a),z=d*cos(a);if(keep(x,z)){
  const plant=()=>tree(x,z,between(6.47,16.43)*(dense?1:.779),dense)
  if(!partition){plant();continue}
  const k=floor(x/10)+'/'+floor(z/10)
  if(!forest.has(k))forest.set(k,group('林区 '+k,room))
  layer(forest.get(k),plant)
 }}
}

