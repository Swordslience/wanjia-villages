// Hand-built furnishings. No scanned interiors or billboard furniture.
const thong=std(0x9d632e,{roughness:.84}),sinew=std(0xd7ad74),darkCord=std(0x462513),metal=std(0x46505a,{metalness:.71,roughness:.39})
const cords=new Map()
function tie(g,pts,r=.005,m=thong,loop=false){
 let c=new T.CatmullRomCurve3(pts.map(p=>V(...p)),loop,'catmullrom',.36)
 let t=new T.TubeGeometry(c,pts.length*4,r,6,loop),key=g.id+'/'+m.id
 if(!cords.has(key))cords.set(key,{g,m,list:[]})
 cords.get(key).list.push(t)
}
const pelts=std(0xffffff,{side:T.DoubleSide,vertexColors:true,roughness:.97})
pelts.onBeforeCompile=s=>{
 s.fragmentShader=s.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
 vec2 hair=vec2(vUv.x+.010*sin(32.*vUv.y+7.*vUv.x)+.006*sin(71.*vUv.x+15.*vUv.y),vUv.y);
 float f=fract(dot(floor(hair*vec2(1277.,21.)),vec2(.529186,.377)));
 diffuseColor.rgb*=.67+.42*f+.13*sin(hair.x*4217.);
 `)
}
pelts.defines={USE_UV:''}
const hairPos=[],hairCol=[]
function hide(g,x,y,z,a,b,tilt,base,trim,count){
 function coord(u,v){
 let t=u*TA,d=v*(1+.055*sin(t*5+tilt)+.035*noise(cos(t)*14,sin(t)*11)),q=d*Math.sign(cos(t))*pow(abs(cos(t)),.66),w=d*Math.sign(sin(t))*pow(abs(sin(t)),.66)
 let X=x+a*q*cos(tilt)-b*w*sin(tilt),Z=z+a*q*sin(tilt)+b*w*cos(tilt)
 let n=fb(X*7+4,Z*6),m=noise(X*16,Z*9),st=sm(.24,.95,abs(q+.109*n))*.81+v*.15
 let h=y+.028*(1-v**4)+n*.014+.01*m+.004*sin(q*38+w*3)
 return [X,h,Z,C(base).lerp(C(trim),st).multiplyScalar((.91+.24*n+.15*m)*(.49+.51*sm(1,.886,v)))]
 }
 let geom=gridGeo(137,32,coord)
 let p=geom.attributes.position,uv=geom.attributes.uv
 for(let i=0;i<p.count;i++)uv.setXY(i,p.getX(i),p.getZ(i))
 mesh(g,geom,pelts)
 for(let i=0;i<count;i++){
 let u=rand(),v=sqrt(rand()),[X,Y,Z,c]=coord(u,v)
 let l=rr(.017,.048),dx=rr(-.009,.009)+.012*cos(u*TA)*v,dy=l*rr(.18,.72)-.013*v**9,dz=rr(.38,1)*l+.032*sin(u*TA)*v
 let k=.48+rand()*.61
 hairPos.push(X,Y-.006,Z,X+.004,Y-.003,Z+.001,X+dx,Y+dy,Z+dz)
 for(let s of [.58,.83,1.37])hairCol.push(c.r*s*k,c.g*s*k,c.b*s*k)
 }}
hide(room,-.14,.026,-.518,1.46,.658,-.008,0x503022,0xbe956d,24500)
hide(room,.67,.064,-.568,.576,.813,.29,0x947257,0xf6deb1,14600)
hide(room,-.47,.075,-.781,.505,.649,-.08,0x482f25,0xe0c199,11200)
let hairs=new T.BufferGeometry();hairs.setAttribute('position',new T.Float32BufferAttribute(hairPos,3));hairs.setAttribute('color',new T.Float32BufferAttribute(hairCol,3));hairs.computeVertexNormals()
mesh(room,hairs,flat(0xffffff,{side:T.DoubleSide,vertexColors:true}),false)
const rawhide=std(0xffffff,{map:tex('shared_dark_wood_diff'),side:T.DoubleSide,vertexColors:true})
rawhide.color.multiplyScalar(4.67)
function bedroll(g,x,y,z,l,r,tint){
 const loc=(u,t,more=0)=>{
 let a=x+l*(u-.5),d=r*(1-.13*exp(-((abs(u-.5)-.31)**2)*780)+.046*noise(u*19,cos(t)*6))+more
 return [a,y+d*cos(t),z+d*sin(t)]
 }
 mesh(g,gridGeo(58,41,(u,v)=>[...loc(u,v*TA),C(tint,.9+.17*noise(u*18,v*17))]),rawhide)
 for(let u of [.19,.81]){
 for(let h of [-.009,.009])tie(g,Array.from({length:21},(_,i)=>loc(u+h,TA*i/21,.003)),.0055,sinew,true)
 }
 for(let s of [-1,1]){
 add(g,round,plain,x+s*l*.496,y,z,r*1.93,.008,r*1.93,tint,[0,0,pi/2])
 tie(g,Array.from({length:57},(_,i)=>[x+s*(l*.5+.005),y+cos(i*.34)*r*i/59,z+sin(i*.34)*r*i/59]),.006,darkCord)
 }
}
bedroll(room,.041,.186,-1.125,.86,.126,0xf2c792)
bedroll(room,-1.10,.145,-.425,.56,.091,0xe1e9e1)
// A shallow crescent of soapstone with a row of small flames, supported on three pegs.
const dish=group(room,'石油灯 · qulliq'),flames=[],pebble=pbr('fc_rock',.34),brass=std(0xc4a478,{metalness:.26})
dish.position.set(-.817,0,.184);dish.rotation.y=.46
for(let [x,z] of [[-.204,.037],[.204,.037],[0,-.098]])pole(dish,x,.089,z,.039,.183,0xf6e0bc)
let path=[[0,.159],[.67,.156],[.87,.177],[.988,.214],[1,.244],[.907,.238],[.834,.212],[.71,.192],[0,.19]]
function rim(t,k){return [.32*k*cos(t),.067*k*sin(t)-.114*k*max(0,-sin(t))]}
pebble.side=T.DoubleSide
mesh(dish,gridGeo(88,8,(u,v,i,j)=>{let [k,y]=path[j],[x,z]=rim(u*TA,k);return [x,y+.003*noise(x*31,z*31),z]}),pebble)
mesh(dish,gridGeo(86,6,(u,v)=>{let [x,z]=rim(u*TA,v*.857);return [x,.221,z]}),oil)
const fireMat=new T.MeshBasicMaterial({color:C(0xff9327,3.55),side:T.DoubleSide}),hot=new T.MeshBasicMaterial({color:C(0xffe69d,4.13)})
for(let j=0;j<45;j++){
 let x=mix(-.28,.28,j/44),z=.052*sqrt(1-(x/.30)**2)
 add(dish,ball,wick,x,.239,z,.022,rr(.016,.027),.023)
 let shape=gridGeo(8,5,(u,v)=>{let a=u*TA,r=(1-v**1.32)*(.82+.31*sin(v*TA));return [r*cos(a)+.5*v*v,v,r*sin(a)]})
 let f=mesh(dish,shape,fireMat,false);f.position.set(x,.243,z);f.scale.set(.0077,rr(.019,.064),.0065)
 flames.push([f,f.scale.y])
 add(dish,ball,hot,x,.253,z,.011,rr(.012,.029),.012)
}
let haloTex=paint(128,(c,n)=>{let a=c.createRadialGradient(64,64,0,64,64,64);a.addColorStop(0,'#ffce7cce');a.addColorStop(.28,'#ff862531');a.addColorStop(1,'#ff730000');c.fillStyle=a;c.fillRect(0,0,n,n)})
const glows=new T.SpriteMaterial({map:haloTex,transparent:true,depthWrite:false,blending:T.AdditiveBlending,opacity:.41})
for(let i=-2;i<=2;i++){let h=new T.Sprite(glows);dish.add(h);h.position.set(i*.104,.276,.055);h.scale.set(.43,.32,1)}
function flicker(t){
 for(let [i,[f,h]] of flames.entries()){
 f.scale.y=h*(1+.21*sin(11*t+2*i)+.13*cos(18*t+.7*i));f.rotation.z=.18*cos(8*t+i*.4)
 }
 lamp.intensity=.86+.031*sin(t*8.3)+.021*sin(t*26)
}
// A small hanging vessel and its three suspension lines.
function pot(g,x,y,z,r){
 let p=[[0,0],[.48,.026],[.86,.18],[1,.85],[.99,.95],[.89,.95],[.81,.16],[0,.12]]
 mesh(g,new T.LatheGeometry(p.map(([a,b])=>new T.Vector2(a*r,b*r)),48),pebble).position.set(x,y,z)
 add(g,ring,metal,x,y+.855*r,z,2.05*r,1.6*r,2.05*r)
 for(let i=0;i<3;i++){let a=i*TA/3;tie(g,[[x+r*cos(a),y+r*.86,z+r*sin(a)],[x+r*cos(a)*.79,y+r*1.29,z+r*sin(a)*.79],[x,y+r*2.25,z]],.0034,darkCord)}
}
pot(room,-.949,.574,.072,.135)
tie(room,[[-.949,.87,.072],[-.932,1.35,.07],[-.878,1.525,.070]],.0036,thong)
span(room,timber,[-1.116,1.476,.069],[-.71,1.56,.072],.026,0xd9b589,oct)
pot(room,1.059,.029,.427,.151)
bedroll(room,1.247,.112,.05,.408,.105,0xc9996b)

// A lashed travelling sledge and cargo.
sled.position.set(3.31,.001,1.84);sled.rotation.y=1.063
for(let s of [-1,1]){
 let x=.335*s
 let rail=[[-1.273,.007],[-1.273,.204],[.912,.204],[1.094,.24],[1.242,.34],[1.329,.45],[1.4,.44],[1.34,.253],[1.24,.114],[1.033,.034],[.777,.003]]
 let a=new T.Shape();rail.forEach(([z,y],j)=>j?a.lineTo(-z,y):a.moveTo(-z,y));a.closePath()
 let r=new T.ExtrudeGeometry(a,{depth:.051,bevelEnabled:true,bevelThickness:.005,bevelSize:.008,bevelSegments:3})
 r.rotateY(pi/2);r.translate(x-.025,0,0)
 mesh(sled,r,timber)
 tie(sled,rail.slice(6).concat([[-1.273,.007]]).map(([z,y])=>[x,y-.002,z]),.018,sinew)
 for(let i=0;i<8;i++){
 let z=1.203+.013*i,y=.22+.012*i
 tie(sled,[[x-.04,y-.05,z+.067],[x-.041,y+.1,z-.01],[x+.04,y+.1,z-.01],[x+.042,y-.05,z+.067]],.006,i%4?thong:sinew,true)
 }
 for(let i=0;i<2;i++)tie(sled,[[x,.198,1.23],[x*.95,.06,1.36],[x*.69,.013,1.6],[0,.004,1.91+i*.03]],.009,thong)
}
for(let i=0;i<12;i++){
 let z=-1.166+.184*i
 wood(sled,0,.237,z,.925,.05,.133,cr(0xffd6af),.012*sin(i),true)
 for(let s of [-1,1]){
 let x=s*.336
 for(let a of [-1,1]){
 tie(sled,[[x-.049*a,.181,z-.081],[x-.053*a,.268,z-.062],[x+.052*a,.269,z+.062],[x+.048*a,.18,z+.081],[x+.041*a,.137,z]],.0067,sinew,true)
 }
 }
}
bedroll(sled,.014,.405,-.859,.686,.143,0xfaf5eb)
bedroll(sled,-.021,.411,-.56,.712,.143,0xffe9bf)
bedroll(sled,0,.634,-.716,.64,.113,0xe7c099)
for(let i=0;i<3;i++)tie(sled,[[.431,.224,-1.18+i*.16],[.331,.669,-.914+i*.156],[.07,.767,-.829+i*.122],[-.33,.684,-.798+i*.106],[-.421,.212,-.736+i*.156]],.011,darkCord)
for(let i=0;i<8;i++){
 let t=i/8;tie(sled,Array.from({length:21},(_,j)=>[.068+.164*cos(j*TA/21),.272+.015*i+.005*sin(j*3.02),.489+.245*sin(j*TA/21)]),.009,i===7?sinew:thong,true)
}
for(let j=0;j<3;j++)span(sled,timber,[-.294+j*.051,.321,-.285],[-.27+j*.054,.317,1.196],.035,cr(0xffe6cd),round)
box(sled,timber,.058,.401,-.036,.53,.26,.415,0x9e6640,[0,.02,.029],true)
for(let s of [-1,1])tie(sled,[[.403,.221,s*.166],[.305,.55,s*.164],[.031,.551,s*.158],[-.221,.55,s*.163],[-.411,.22,s*.166]],.0095,sinew)
for(let {g,m,list} of cords.values())mesh(g,mergeGrids(list),m)
cords.clear()


