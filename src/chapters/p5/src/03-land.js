// The 1.45 x 1.60 m well is cut into the snowpack, leaving the bed at grade.
const well=z=>z<.45?0:z<1.92?.725:z<2.24?.335:.44
const bottom=z=>-.5+.5*sm(5.55,7.34,z)
const footpath=[]
for(let k=0;k<20;k++){
 let z=3.92+k*.386
 footpath.push([.123*(k%2?1:-1)+.035*sin(k*3)+sm(7.25,11,z)*(z-7.25)*.71,z])
}
for(let k=0;k<19;k++)footpath.push([.73+.29*k,4.32+.135*(k%2?1:-1)-.17*k-.2*sin(k*.4)])
function foot(x,z){
 if(z<.52||x<-.4||z>11.7||x>6.5)return 0
 let s=0
 for(let [a,b] of footpath){
 let u=x-a,v=z-b
 if(abs(u)+abs(v)>.32)continue
 if(a>.5&&b<4.65)[u,v]=[u*.45+v*.89,-u*.89+v*.45]
 let d=hyp(u/.081,v/.158)
 s+=.043*(1-sm(.56,1.07,d))-.012*exp(-44*(d-1.17)**2)
 }
 return s
}
function land(x,z){
 const d=hyp(x,z),g=sm(2,12,d),dr=.072*fb(.43*x+.26*z,.94*z-.32*x)+.16*fb(.15*x,.14*z)+.026*noise(x*.84+z*2.3,z*3-x)
 let h=g*(dr+sm(11,31,d)*(.4+.83*fb(.093*x,.095*z)))+.011*fb(2.3*x,z*3.2)
 h*=1-(1-sm(.39,1.5,abs(x)))*sm(.45,2,z)*(1-sm(7.32,8.6,z))
 let u=(x-3.31)*.486-(z-1.84)*.874,v=(x-3.31)*.874+(z-1.84)*.486;return h*sm(.34,.98,max(abs(u),abs(v)-.95))-foot(x,z)
}
const fieldGeo=(n,m,fn,tone=1)=>{
 let g=gridGeo(n,m,(u,v)=>{
 let [x,y,z,k]=fn(u,v)
 const d=hyp(x,z),sl=1-.33*exp(-9*abs(d-2.13))-.17*exp(-3*abs(abs(x)-.48)-2*abs(z-3))
 let f=(k??1)*tone*sl*(1-.32*sm(.005,.042,foot(x,z)))*(.96+.053*noise(x*.75,z*.67))
 return [x,y,z,C(0xffffff,f)]
 })
 let a=g.attributes.position,uv=g.attributes.uv
 for(let i=0;i<a.count;i++)uv.setXY(i,(a.getX(i)+a.getY(i)*.47)/3.78,(a.getZ(i)-a.getY(i)*.68)/3.78)
 return g
}
function terrain(section=false){
 let tiles=[],walls=[]
 const side=section?[-1]:[-1,1],end=section?4.83:10,far=section?3.01:10
 for(let sign of side){
 const tile=(a,b,z0,z1,step=.057)=>tiles.push(fieldGeo(Math.ceil((b-a)/step),Math.ceil((z1-z0)/step),(u,v)=>{
 let x=sign*mix(a,b,u),z=mix(z0,z1,v)
 return [x,land(x,z),z]
 }))
 tile(0,far,-far,.45)
 let row=(a,b,w)=>{
 tile(w,far,a,b,section?.063:.052)
 tiles.push(fieldGeo(17,Math.ceil((b-a)/.036),(u,v)=>{
 let z=mix(a,b,v),x=w*u*sign
 return [x,bottom(z)+.006*fb(x*3,z*5)-foot(x,z),z,.79+.2*sm(1.8,4,z)-.34*u**6]
 }))
 wall(w,a,w,b)
 }
 function wall(x0,z0,x1,z1){
 walls.push(fieldGeo(max(8,Math.round(hyp(x1-x0,z1-z0)*22)),14,(u,v)=>{
 let x=mix(x0,x1,u)*sign,z=mix(z0,z1,u),n=fb(x*5+v*2,z*5-v)
 return [x-(x0===x1?.012*n*sin(pi*v):0),mix(bottom(z)-.035,land(x,z)+.002,v),z,.48+.46*sm(0,.94,v)+n*.044]
 }))
 }
 row(.45,1.92,.725);row(1.92,2.24,.335);row(2.24,min(7.34,end),.44)
 wall(0,.45,.725,.45);wall(.335,1.92,.725,1.92);wall(.335,2.24,.44,2.24)
 if(!section)tile(0,far,7.34,end)
 }
 if(section){
 let cap=(x0,z0,x1,z1,low=false)=>{
 walls.push(fieldGeo(80,27,(u,v)=>{
 let x=mix(x0,x1,u),z=mix(z0,z1,u),y=mix(-.83,low?-.5:land(x,z),v),k=.92+.044*noise(z*2,y*35)+.047*sin((y+.01*sin(z*4))*54)
 return [x,y,z,k]
 }))
 }
 cap(0,-far,0,.45);cap(0,.45,0,end,true);cap(-far,-far,0,-far);cap(-far,-far,-far,end);cap(-far,end,-.44,end);cap(-.44,end,0,end,true)
 walls.push(fieldGeo(8,11,(u,v)=>[-far*u,-.83,mix(-far,end,v),.62]))
 }else{
 // Distant ridges use progressively longer cells far from the village.
 for(let s of [-1,1])for(let j=0;j<2;j++){
 tiles.push(fieldGeo(148,71,(u,v)=>{
 let a=mix(10,108,v**1.59),b=mix(-a,a,u)
 let x=j?a*s:b,z=j?b:a*s
 return [x,land(x,z)-.016,z]
 }))
 }}
 let parent=section?cutBase:ground
 mesh(parent,mergeGrids(tiles),drift,false)
 mesh(parent,mergeGrids(walls),snow)
}
terrain();terrain(true)
function skirt(){
 let g=fieldGeo(264,18,(u,v)=>{
 let a=(u-.5)*5.76+pi,n=fb(5*cos(a),5*sin(a))
 let r=2.085+(.76+.16*n)*v,x=r*sin(a),z=r*cos(a),y=land(x,z)
 return [x,y+(.18+.045*n)*(1-sm(.03,1,v))-.02+sin(v*pi)*.022*noise(a*17,v*4),z,.96-.12*(1-v)]
 })
 mesh(apron,g,drift)
}
skirt()
const stone=std(0xffffff,{map:tex('fc_rock_diff'),roughness:.94,vertexColors:true,side:T.DoubleSide})
function horizon(){
 let a=[]
 for(let j=0;j<3;j++){
 const geo=gridGeo(628,43,(u,v)=>{
 let t=u*TA,dx=sin(t),dz=cos(t),b=6+j*1.5
 let m=fb(dx*b+9*j,dz*b-22),ridge=1-abs(noise(dx*25,dz*25+j)),f=(1.03+.52*abs(m)+ridge*.23)*(.62+.38*cos(t*5+j*4))
 let dist=51+j*46+v*(35+j*28)+m*4
 let x=dist*dx,z=dist*dz,q=fb(x*.21,z*.24),cr=abs(fb(x*.305+4,z*.4+8))
 let y=-3+(j===0?3.52:j===1?7.32:12.1)*(f+.153*q-.119*cr)*sm(.03,.95,v)+q*.52
 return [x,y,z,C(0xffffff)]
 })
 let p=geo.attributes.position,c=geo.attributes.color,uv=geo.attributes.uv,n=geo.attributes.normal
 for(let i=0;i<p.count;i++){
 let x=p.getX(i),y=p.getY(i),z=p.getZ(i)
 let k=sm(.53,.89,abs(n.getY(i))+.18*fb(x*.39,z*.34)+y*.006)
 let h=.108+.91*k
 c.setXYZ(i,h*.92,h*.98,h*1.1);uv.setXY(i,x*.033+z*.044,y*.055)
 }
 a.push(geo)
 }
 const mt=mesh(wild,mergeGrids(a),stone,false);mt.receiveShadow=false
 stone.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
 diffuseColor.rgb=mix(diffuseColor.rgb*1.6,vColor.rgb*.82,smoothstep(.28,.88,vColor.r));`)}
 const crags=group(world,'覆雪的露岩'),chip=new T.DodecahedronGeometry(.5,1),dark=pbr('fc_rock',.97)
 for(let i=0;i<50;i++){
 let t=rr(0,TA),d=rr(7,42),a=sin(t)*d,b=cos(t)*d
 if(abs(a)<5&&b>0)continue
 for(let h=0;h<15;h++){
 let x=a+rr(-2.7,2.7),z=b+rr(-1.7,1.7),l=.11+rand()**3*1.08,w=l*rr(.54,.94),y=land(x,z),r=rr(0,pi),k=l*rr(.26,.72)
 add(crags,chip,dark,x,y,z,l,k,w,cr(0xbfcbd3),r)
 if(k>.16)add(crags,chip,powder,x,y+k*.204,z,l*.95,k*.66,w*.93,0xeceff2,r)
 }}
}
horizon()


// Drifted loose snow settles on the outside, never inside the passage.
const sill=[]
for(let sign of [-1,1]){
 const bank=fieldGeo(21,81,(u,v)=>{
 let z=mix(1.91,4.035,v),x=sign*(.495+u*(.426+.117*noise(7,z*3)))
 let h=(.203+.092*noise(z*3.1,sign)+.022*fb(z*6,u*3))*(1-sm(0,.99,u))*(1-sm(.78,1,v))
 return [x,land(x,z)+h-.012,z,.85+.14*u]
 })
 sill.push(bank)
}
const windbreak=group(house,'门廊脚积雪')
mesh(windbreak,mergeGrids(sill),drift)

for(let j=0;j<160;j++){
 let a=rr(.38,TA-.38),r=rr(2.26,2.89),x=r*sin(a),z=r*cos(a),dia=rr(.013,.099)
 let y=land(x,z)+(.17+.045*fb(5*cos(a),5*sin(a)))*(1-sm(.03,1,(r-2.085)/.76))-.018
 if(hyp(x-2.11,z-1.21)<.68)continue
 add(apron,newChunk(),powder,x,y,z,dia*1.42,dia*.93,dia,cr(0xeff5ff,.89,1.05),[a,r,j])
}
function newChunk(){return newChunk.g??=new T.DodecahedronGeometry(.5,0)}

