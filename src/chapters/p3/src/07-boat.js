// Flat-bottomed skiff. The hull, gunwales, seats and bamboo pole share one moving frame.
const skiff=group(world,'河上木船'),hand=group(skiff,'撑篙'),sand=0xac7244
function widthAt(u){return .537*(1-.782*pow(abs(u),2.77))}
function sheer(u){return .235+.306*pow(abs(u),3.69)}
for(let i=0;i<36;i++){
 let a=i/18-1,b=a+1/18,v=a+1/36
 wood(skiff,3.32*v,-.082,v*.001,.198,.124,widthAt(v)*1.7,0x86715c)
 for(let d of [-1,1]){
  let pt=(u,r,h)=>[3.32*u,h+sheer(u)*r,d*widthAt(u)*(.78+.22*r)]
  for(let j=0;j<5;j++)plank(skiff,pt(a,j*.211,-.063),pt(b,j*.211,-.063),.067,cr(0xa38871),.165)
  span(skiff,timber,pt(a,1,0),pt(b,1,0),.071,0xfbdab3,oct)
 }
 if(i%3===0)wood(skiff,3.32*v,.031,0,.176,.089,widthAt(v)*1.59,0xedc095)
}
for(let i of [-1,1]){wood(skiff,i*3.3,.24,0,.15,.598,.24,0x896e58);wood(skiff,i*1.729,.183,0,.677,.068,.91,0xd6bb93)}
for(let j=0;j<24;j++)wood(skiff,rr(-.94,.07),rr(.139,.208),rr(-.176,.176),rr(.51,.88),.066,.072,cr(0xa3865a),[0,rr(-.15,.15),0])
for(let i=0;i<8;i++)add(skiff,ring,timber,.47,.066+i*.019,0,.49,.51,.49,edged)
const coat=0x254c4c,cloth=0x292824
function limb(a,b,d,c){span(hand,simple,a,b,d,c,round);add(hand,ball,simple,...b,d,d,d,c)}
for(let i of [-1,1]){
 let p=[i*.19,.065,i*.109],q=[i*.156+.068,.411,i*.108],r=[0,.815,i*.103]
 add(hand,ball,simple,p[0]+.043,p[1],p[2],.244,.126,.143,0x121813)
 limb(p,q,.153,cloth);limb(q,r,.18,cloth)
}
const jacket=new T.CylinderGeometry(.21,.242,.605,14)
add(hand,jacket,simple,.039,1.079,0,.81,1,1,coat,[0,0,-.156])
add(hand,ball,simple,.081,1.298,0,.301,.239,.498,coat)
add(hand,ball,simple,.143,1.536,0,.254,.303,.238,0x64442e)
pole(hand,.089,1.394,0,.149,.213,0x67402a)
add(hand,new T.ConeGeometry(.392,.271,32),simple,.14,1.706,0,1,1,1,0xd4a659,[0,0,-.211])
add(hand,ring,simple,.114,1.573,0,.783,.56,.785,0xefbc68,[0,0,-.211])
for(let i=0;i<4;i++)add(hand,ring,simple,.018,.927+i*.014,0,.397,.465,.496,0x262d2b,[0,0,-.067])
span(hand,simple,[.024,1.339,.181],[.197,1.153,.105],.031,0x949275,oct)
for(let i=0;i<6;i++)add(hand,ring,simple,.132,1.543+i*.017,0,.286-i*.004,.33,.281-i*.004,0x232932,[0,0,-.146])
for(let i of [-1,1]){
 let a=[.088,1.298,.205*i],b=[.247,1.106,.256*i],c=i===1?[.493,1.339,.241]:[.161,.985,.265]
 limb(a,b,.156,coat);limb(b,c,.122,coat);add(hand,ball,simple,...c,.138,.124,.121,sand)
}
span(hand,simple,[-1.187,-.46,.382],[1.37,2.29,.175],.036,0xdba456,round)
hand.position.set(-1.71,.19,0)
flush()
skiff.traverse(o=>o.castShadow=false)
const mistTex=paint(256,(c,s)=>{let a=c.createImageData(s,s);for(let y=0;y<s;y++)for(let x=0;x<s;x++){let i=(y*s+x)*4,d=((x-128)**2+(y-128)**2)/16384;a.data[i]=a.data[i+1]=a.data[i+2]=255;a.data[i+3]=pow(max(0,1-d),2.4)*clamp(.61+.47*fb(x/47,y/43))*245}c.putImageData(a,0,0)})
const vapour=[],mists=[]
function vapor(x,y,z,w,h,a,smoke=false){
 const m=new T.SpriteMaterial({map:mistTex,depthWrite:false,transparent:true,color:smoke?0xf8e8cc:0xf2f5e9,opacity:a})
 let s=new T.Sprite(m);s.position.set(x,y,z);s.scale.set(w,h,1);world.add(s);s.userData={x,y,z,w,h,a,offset:rr(0,1)};(smoke?vapour:mists).push(s)
}
for(let j=0;j<33;j++){let x=rr(-72,72);vapor(x,rr(6,27),rr(-51,-21),rr(25,61),rr(4,14),rr(.094,.26))}
for(let j=0;j<23;j++){let x=rr(-60,60);vapor(x,rr(.22,.913),rr(14.7,28),rr(11,28),rr(1.42,3.02),rr(.03,.132))}
for(let [x,y,z] of [...smokePos.slice(0,7),[-6,10.44,-2]])for(let j=0;j<9;j++)vapor(x,y,z,1.38,2,.115,true)
const dropsMat=new T.LineBasicMaterial({color:0xe0f3ff,transparent:true,opacity:.48,depthWrite:false}),dropG=new T.BufferGeometry(),dropData=[]
for(let i=0;i<62;i++){let x=rr(.15,6.37),z=9.16;if(i>22){x=.098;z=rr(2.19,8.938)}dropData.push([x,z,rr(0,6)])}
dropG.setAttribute('position',new T.Float32BufferAttribute(new Float32Array(dropData.length*6),3));const drops=new T.LineSegments(dropG,dropsMat);drops.frustumCulled=false;world.add(drops)
function animateValley(t){
 let x=5.75+16.7*sin(.022*t),z=15.26+sin(x*.11)*1.08
 skiff.position.set(x,.018+.013*sin(1.632*t),z);skiff.rotation.set(.017*sin(1.075*t),-.119*cos(x*.11),.008*sin(t*.86))
 hand.rotation.z=.05*sin(t*1.56)
 wU.boat.value.set(x,z)
 for(let s of mists){let {x,y,z,w,h,a,offset}=s.userData;s.position.x=x+3.7*sin(t*.046+offset*TA);s.material.opacity=a*(phase===0?1:.49)*sm(3,13,cam.position.distanceTo(s.position))}
 for(let s of vapour){let {x,y,z,w,h,a,offset}=s.userData;let p=(offset+t*.065)%1;s.position.set(x+p*p*3.76+.3*sin(p*9.),y+p*5.9,z+.77*p);s.scale.set(w*(.66+p*1.71),h*(.844+p),1);s.material.opacity=a*sin(p*pi)*.81}
 let a=dropG.attributes.position
 for(let [i,[x,z,k]] of dropData.entries()){let q=(t+k)%5.7,h=8.054-4.9*q*q;if(h<land(x,z))h=-10;a.setXYZ(2*i,x,h,z);a.setXYZ(i*2+1,x,h-.061*q,z)}
 a.needsUpdate=true
}

