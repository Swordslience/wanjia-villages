// Shared material workshop. Each house supplies its own room boundaries and roof spans.
const walls=group('承重与围合'),stageFloor=group('地面与台阶'),rafters=group('圆木与横杆'),reeds=group('苇席与捆扎'),topping=group('屋面覆盖层'),fittings=group('起居器物'),roofParts=[rafters,reeds,topping],stopsSolid=[]
let furnitureLevel=0
const wash=surface('daub_wall',0xfff6e2,2.88,2.58,.61),mortar=surface('daub_wall',0x9d8972,1.67,2.33,.64)
const adobe=surface('daub_wall',0xe2d4c5,1.87,1.2,.69),terracotta=surface('daub_wall',0xebba98,1.45,1.9,.92),silt=surface('daub_wall',0xd1c09e,2.61,2.42,.41)
const log=surface('timber',0xe2c29e,1.41,2.57,.74),board=surface('timber',0xfce3c0,1.19,2.68,.46),wood=surface('shared_dark_wood',0xf0ceb0,1.47,1.24,.56),bark=surface('fc_bark',0xe6c19d,1.17,1.16)
const limestone=surface('daub_wall',0xfcf6e9,1.76,1.66,.32),warm=mat(0xe4c394),ink=mat(0x3c251b),lapis=mat(0x234855),blue=mat(0x217584),rust=mat(0x94351c),straw=mat(0xb68b50),twine=mat(0xc29e68),jet=mat(0x241a16),chalk=mat(0xe5cf9e),ochre=mat(0xc7843d),bronze=mat(0x915636,{roughness:.54,metalness:.45})
const sunClay=surface('pottery_corded',0xd29470,.74,.91,.61),clay=mat(0xb5643c,{roughness:.69}),buff=mat(0xcd9967),burnt=mat(0x6d3727),glaze=mat(0x315260,{roughness:.39})
function white(m,f){m.color.multiplyScalar(f);return m}
white(limestone,2.17);white(wash,1.48);white(earth,1.23)
function aged(m,depth){
 const orig=m.onBeforeCompile,key=m.customProgramCacheKey()
 m.customProgramCacheKey=()=>key+'soil'+depth
 m.onBeforeCompile=s=>{
 orig(s)
 s.vertexShader='varying vec3 placeWorld;\n'+s.vertexShader.replace('#include <project_vertex>',`
 #ifdef USE_INSTANCING
 placeWorld=(modelMatrix*instanceMatrix*vec4(transformed,1.)).xyz;
 #else
 placeWorld=(modelMatrix*vec4(transformed,1.)).xyz;
 #endif
 #include <project_vertex>`)
 s.fragmentShader='varying vec3 placeWorld;\n'+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
 float h=placeWorld.y, weather=texture2D(map,vMapUv*0.64).r;
 float dirt=exp(-max(.0,h+.018*sin(placeWorld.x*6.87+placeWorld.z*4.1)) * 2.24)*(1.-weather*.55);
 diffuseColor.rgb*=vec3(1.,1.,1.)-vec3(.48,.61,.73)*dirt*${depth.toFixed(2)};
 diffuseColor.rgb*=.87+.23*weather;
 `)
 }
}
aged(wash,1);aged(adobe,.78);aged(limestone,.67)
const sides=[-1,1],soft=(m,x,y,z,w,h,d,q=1)=>put('soft',m,x,y,z,w,h,d,0,0,0,q)
function fence(x,z,w,d){
 const p=vec(x,0,z).applyMatrix4(frame),a=frame.elements[0],b=frame.elements[8]
 stopsSolid.push([p.x,p.z,.5*w,.5*d,a,b,furnitureLevel])
}
function clearPath(x,z,pad=.183,k=0){return !stopsSolid.some(([X,Z,w,d,a,b,level])=>k===level&&abs((x-X)*a-(z-Z)*b)<w+pad&&abs((x-X)*b+(z-Z)*a)<d+pad)}
const weave=art(768,768,(c,W,H)=>{
 c.fillStyle='#9e6b3c';c.fillRect(0,0,W,H)
 for(let i=0;i<96;i++)for(let j=0;j<48;j++){
 let x=i*8,y=j*16,q=(i+j)%2,shade=between(55,72)
 let g=c.createLinearGradient(x,y,x+8,y)
 for(let f of [0,.3,.65,1])g.addColorStop(f,'hsl('+between(32,39)+',41%,'+(shade+sin(pi*f)*12-9*q-7)+'%)')
 c.fillStyle=g;c.fillRect(x,y,7.7,16)
 c.fillStyle='#5b371f82';c.fillRect(x,y,8,q?2:.7)
 }})
weave.map.wrapS=weave.map.wrapT=T.RepeatWrapping;weave.map.repeat.set(3.65,2.3);weave.bumpMap=weave.map;weave.bumpScale=.0015
function walkTrace(path,label){
 let g=group(label),L=0,links=[]
 let yellow=new T.MeshBasicMaterial({color:0xffcc4b,toneMapped:false}),edge=new T.MeshBasicMaterial({color:0x883818,toneMapped:false,side:T.BackSide})
 yellow.userData.shadow=edge.userData.shadow=false
 layer(g,()=>{
 for(let i=1;i<path.length;i++){
 let [x,z]=path[i-1],[X,Z]=path[i],l=hyp(x-X,z-Z)
 links.push([L,l,x,X,z,Z]);L+=l
 let y=walkHeight(x,z)+.14,Y=walkHeight(X,Z)+.14
 rod(edge,x,y,z,X,Y,Z,.161);rod(yellow,x,y,z,X,Y,Z,.091);ball(yellow,x,y,z,.143)
 }
 })
 const point=new T.Mesh(new T.SphereGeometry(.206,20,12),yellow)
 point.add(new T.Mesh(new T.SphereGeometry(.284,20,12),edge));g.add(point);g.visible=false
 return {g,run(t){
 let [a,l,x,X,z,Z]=links.find(([a,b])=>a+b>=t*L)||links.at(-1),k=clamp((L*t-a)/l)
 let px=mix(x,X,k),pz=mix(z,Z,k);point.position.set(px,walkHeight(px,pz)+.222,pz)
 note((L*t).toFixed(1)+' 米')
 }}}
function speed(x,z){return (keys.has('shift')?1.79:1)*(isStreet(x,z)?1.59:1.22)}
function animateEnvironment(t){habitatMotion(t);roofMotion(t);for(let l of lights)if(sunTime===2)l.intensity=l.userData.watts*(1+.026*sin(t*3.81+l.position.z)+.03*cos(t*5.43+l.position.x))}

