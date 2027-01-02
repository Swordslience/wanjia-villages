const turf=pbr('fc_grass',1,.67,.83)
turf.vertexColors=true
function land(x,z){
 let d=dist(x,z)
 return -.318+sm(41,58,d)*(.47*fb(x/12,z/12)-.16)+sm(59,158,d)*(7.15+4.1*fb(x/49,z/49)+1.7*fb(x/11,z/11))
}
const groundMesh=gridGeo(256,256,(u,v)=>{
 let x=(u-.5)*410,z=(v-.5)*410,y=land(x,z),d=dist(x,z)
 let c=C(0x788c36).lerp(C(0xdac369),sm(-1,1,fb(x*.117,z*.11)+.31*fb(x,z))).multiplyScalar(rr(.8,1.12))
 c.lerp(C(0x736139),1-sm(36.7,39.6,d));return [x,y,z,c]
},68,68)
mesh(hills,groundMesh,turf,false)
const straw=flat(0xffffff,{map:tex('fc_grass_diff'),vertexColors:true,side:T.DoubleSide})
for(let [cx,cz,rad,turn,len] of [[2,-21,49,-1.16,2.18],[-44,13,56,-.06,2.37],[23,2,62,2.84,1.57],[21,23,48,.16,1.266]]){
 for(let k=0;k<8;k++){
  let w=rr(4.8,8.18),color=cr(pick([0xb3ad48,0xcfc161,0x938e2a,0xb3b250,0x91a849,0xb1963e]),.91,1.21)
  function track(i,v){
   let a=turn+len*i/112,R=rad+v*w+sin(a*5)*4.4+fb(a*2.14,cz)*4.18
   let x=cx+sin(a)*R,z=cz-cos(a)*R
   return [x,land(x,z)+.52+sm(62,143,dist(x,z))*3.16,z]
  }
  for(let i=0;i<112;i++){
   let p=track(i,0),q=track(i,1),o=track(i+1,0),u=track(i+1,1),lo=(p,d)=>[p[0],p[1]-d,p[2]]
   if(dist(p[0],p[2])<59||p[2]>30&&Math.abs(p[0])<19)continue
   quad(hills,straw,[p,q,u,o],color,1.12,.22,0,i*.22)
   for(let [r,s] of [[q,u],[p,o]]){
    quad(hills,straw,[r,s,lo(s,2.07),lo(r,2.07)],0x625635,.18,.61,i*.18)
    span(hills,rock,r,s,.233,cr(0x786e46),cube,.284)
   }
  }
  rad+=w+.51
 }
}
const homes=[]
function block(x,z,w,h,d,angle=0,stone=false){
 let g=village,y=land(x,z)-.186,pigment=cr(pick([0xcc9554,0xb88960,0xd8bb8d,0xb59066,0xc5af88]))
 homes.push([x,z,dist(w,d)*.54])
 function bx(m,X,H,Z,W,Y,D,c,pitch=0){let [u,v]=polar(angle,Z,X);box(g,m,x+u,y+H,z+v,W,Y,D,c,[pitch,angle,0])}
 bx(lime,0,h*.5-1,0,w,h+2,d,C(pigment,1.58))
 bx(slate,0,.917,0,w+.102,2.07,d+.11,0xafa9a1)
 for(let i of [-1,1]){
  let dh=d*.187
  bx(tile,0,h+dh/2,d*.263*i,w+1.38,.246,dist(d*.5+.71,dh),cr(0x928b7c),Math.atan2(i*dh,d*.5+.71))
  bx(timber,0,h-.245,d*.488*i,w+.32,.319,.556,0x987742)
  for(let j=-floor(w/5);j<=floor(w/5);j++){
   bx((j+w)%4<1?distantLit:timber,j*2.18,h-1.52,i*(d*.5+.055),.819,1.11,.139,cr(0x634832))
   bx(timber,j*2.18,h-1.51,i*(d*.5+.123),.099,1.099,.082,umber)
  }
 }
 bx(timber,0,1.286,d*.51,1.447,2.553,.196,umber)
 bx(tile,0,h+d*.194,0,w+1.409,.218,.31,0x888178)
 for(let k of [-1,1]){
 for(let j=-floor(d/4);j<=floor(d/4);j++){
  bx(timber,k*(w*.5+.062),h-1.4,1.62*j,.2,1.12,.782,0x705136)
  bx(slate,k*(w*.5+.1),h-1.978,1.62*j,.26,.133,.92,0xfce1c5)
 }
 bx(timber,k*(w*.5+.039),h-.059,0,.182,.153,d+.263,0x704024)
 bx(timber,0,h-.141,k*(d*.5+.41),w+1.19,.125,.192,0x7d5c36)
 if(h>8)for(let j=-floor(w/5);j<=floor(w/5);j++)bx(j%4===0?distantLit:timber,j*2.18,h-4.816,k*(d*.5+.029),.806,1.01,.123,0x825f38)
}
for(let k of [-1,1]){
 let Z=(d*.5+.75)*k,hh=d*.187
 for(let q=0;q<Math.ceil(w/.39);q++){
  let a=q*.39-w/2
  bx(tile,a,h+hh*.5+.141,Z*.5,.101,.13,dist(Z,hh),cr(0xa89e89),Math.atan2(k*hh,abs(Z)))
 }
}
let X=x+sin(angle)*d*.61,Z=z+cos(angle)*d*.61
ao(village,X,y+.339,Z,w*1.44,d*.959)
if(stone)for(let i of [-1,1])bx(lime,i*w*.478,h+.208,0,.279,d*.38,d*.99,0xfff1d4)
}
function square(x,z,w,h,d){
 for(let t of [-1,1]){
 block(x+t*(w-6)*.5,z,6,h,d-11.5,t*.013)
 block(x,z+t*(d-6)*.5,w,h,6,0,true)
 }
}
function roundHome(x,z,R,h){
 let g=group(village,'邻楼'),y=land(x,z)-.23
 homes.push([x,z,R]);g.position.set(x,y,z)
 for(let j=0;j<40;j++){
 let a=j*TA/40,l=a-pi/40,r=a+pi/40
 sector(g,mud,l,r,R-4.7,R,-1.83,h,cr(0xf9ddab,.79,1.22),2,4)
 for(let k=0;k<2;k++)stick(g,a,0,h-1.41-k*2.61,R+.019,.629,.916,.101,0x59432a)
 for(let m=1;m<3;m++){stick(g,a,0,m*h/3,R-5.187,1.97,.21,1.122,0xc89e76);stick(g,a,0,m*h/3+.768,R-5.703,2.124,.138,.153);rod(g,a,R-5.66,0,h*.5,.132,h)}
 if(j===0)stick(g,a,0,1.612,R+.05,1.88,3.423,.141,0x452c20)
 for(let p of [-1,1]){
 let e=R-2.41+p*1.937
 rbox(g,tile,a,0,h+.59,e,2*e*Math.tan(pi/40)+.35,.24,4.23,cr(0x90948b),[p*.337,0,0])
 }
 }
}
roundHome(-59,-5,17.4,9.626)
square(65,-6,41,10.451,35)
square(-38,-63,35,7.63,29)
roundHome(21,-85,18.8,8.513)
square(110,27,33,8,32)
for(let i=0;i<310;i++){
 let x=rr(-133,131),z=rr(-108,89),r=dist(x,z),w=rr(6,14),d=rr(5.3,8.6)
 if(r<46||r>144||abs(x)<32&&z>18||homes.some(([u,v,s])=>dist(u-x,v-z)<s+dist(w,d)*.49+1.1))continue
 if(z<-104&&abs(x)<95||z>29&&x<0&&x> -91)continue
 block(x,z,w,rr(4,8.6),d,rr(-.312,.337),i%3===0)
}

for(let j=0;j<56;j++){
 let z=38.612+j*.551,x=-.84*(z-38.61)
 for(let k=-2;k<=2;k++){
 let X=x+1.07*k
 box(hills,slate,X,land(X,z)-.025,z,1.055,.149,.546,cr(0xd5c8ac))
 }
}
for(let i=0;i<360;i++){
 let a=i*TA/360
 if(abs(wrap(a))<.058)continue
 for(let j=0;j<3;j++)rbox(hills,rock,a,0,-.27,36.775+j*.571,.63,.109,.548,cr(0xd2c8af))
}
for(let [x,z,h] of [[-16,41,10.8],[22,40,13.6],[-29,35,9.6],[32,27,7.23],[-38,-25,11.7],[6,-45,12.3],[38,19,8.9],[-34,22,6.9],[-26,45,9.21]])tree(plants,x,z,h,14)
for(let i=0;i<1750;i++){
 let x=rr(-173,173),z=rr(-160,165),r=dist(x,z)
 if(r<46||r>188||homes.some(([u,v,s])=>dist(x-u,z-v)<s)||z>19&&z<66&&abs(x)<33)continue
 if(r<118&&sin(x*.37+z*.078)<.31)continue
 let h=rr(6.1,13.983)
 if(r<84){tree(wild,x,z,h,5);continue}
 let y=land(x,z)
 span(wild,simple,[x,y,z],[x,y+h*.67,z],h*.033,0x43321a)
 clump(wild,x,y+h*.683,z,h*.446,10,pick(colors))
}
for(let j=0;j<2500;j++){
 let a=rr(-pi,pi),r=rr(38.52,52.13),[x,z]=polar(a,r)
 if(abs(x+.84*(z-38.61))<3.28&&z>0)continue
 let h=rr(.14,.748)
 add(plants,plane,grass,x,land(x,z)+.397*h,z,h*1.46,h,1,cr(pick(colors)),[0,a,rr(-.15,.15)])
}
const specks=[]
for(let i=0;i<10;i++){
 let g=group(world,'飞鸟')
 for(let j of [-1,1]){let wing=mesh(g,new T.ConeGeometry(.09,.598,4),simple,false);wing.position.x=j*.208;wing.rotation.z=j*1.149;wing.material=birdInk()}
 specks.push(g)
}
function birdInk(){return birdInk.m??=flat(0x2f3128)}
const haze=paint(256,(ctx,s)=>{for(let i=0;i<230;i++){
 let x=rr(41,220),y=rr(52,207),r=rr(11,36),k=ctx.createRadialGradient(x,y,0,x,y,r)
 k.addColorStop(0,'rgba(255,250,239,.14)');k.addColorStop(1,'rgba(255,255,255,0)');ctx.fillStyle=k;ctx.fillRect(x-r,y-r,2*r,2*r)
}})
const smoke=[]
for(let [x,y,z] of [[-41,9,-16],[45,11,1],[32,7,-35],[-13,6,-62]]){
 for(let i=0;i<9;i++){let s=new T.Sprite(new T.SpriteMaterial({map:haze,depthWrite:false,transparent:true}));world.add(s);smoke.push({s,x,y,z,i})}
}
function animate(t){
 for(let [j,g] of specks.entries()){
 let a=t*.073+j*.074
 g.position.set(64*sin(a)+sin(j*3)*2.2,30+j*.466+sin(j+t*.55),-46*cos(a)-44)
 g.rotation.y=-a;for(let k=0;k<2;k++)g.children[k].rotation.z=(k?1:-1)*(1.179+.55*sin(t*7+j))
 }
 for(let {s,x,y,z,i} of smoke){let f=(t*.061+i/9)%1;s.material.opacity=.162*sin(pi*f);s.scale.setScalar(4+f*11);s.position.set(x+f*f*9,y+f*14,z+sin(f*4))}
}
join()
const complete=construct(house)
const lights=[
 [[-69,89,67],0xffe6bd,3.58,0xe8f3ff,0xbfb7ad,1.635,0x548bbe,0xffedc8,0xf7faff,0xc2d1d0,.00338,1.11],
 [[85,39,59],0xffb265,3.88,0xffe6cc,0xc5958a,1.2,0x547699,0xffad65,0xffdbc1,0xf3bc8e,.00359,1.03],
 [[-49,94,91],0x9cbcff,1.09,0x93baff,0x927f83,1.15,0x08152e,0x515b8a,0x7776a2,0x46557d,.0035,1.16]]
function sunlight(i){
 phase=i;nightPower.value=[0,.32,1.78][i]
 let [pos,scol,si,skyC,gr,hi,top,hz,cloud,fog,den,ex]=lights[i]
 sun.position.set(...pos);sun.intensity=si;sun.color.set(scol)
 hemi.color.set(skyC);hemi.groundColor.set(gr);hemi.intensity=hi
 fill.color.set(i===2?0x9bb2ff:0xfff6e9);fill.intensity=i===2?.164:.346
 skyU.sky.value.set(top);skyU.edge.value.set(hz);skyU.solar.value.copy(sun.position).normalize();skyU.cloud.value.set(cloud)
 scene.fog.color.set(fog);scene.fog.density=den;renderer.toneMappingExposure=ex
 for(let m of [wax,paper,distantLit,silk,glow])m.emissiveIntensity=[.058,.543,2.67][i]*(m===paper?.927:m===distantLit?1.12:m===silk?.926:2.61)
 hearth.intensity=[1.96,4,9][i]
 renderer.shadowMap.needsUpdate=true
}

