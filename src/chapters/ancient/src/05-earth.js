// Shared material workshop. Each house supplies its own room boundaries and roof spans.
const walls=group('承重与围合'),stageFloor=group('地面与台阶'),rafters=group('圆木与横杆'),reeds=group('苇席与捆扎'),topping=group('屋顶泥层'),fittings=group('起居器物'),roofParts=[rafters,reeds,topping],stopsSolid=[]
const wash=surface('M21',0xfff6e2,2.88,2.58,.61),mortar=surface('daub_wall',0x9d8972,1.67,2.33,.64)
const adobe=surface('daub_wall',0xe2d4c5,1.87,1.2,.69),terracotta=surface('M21',0xebba98,1.45,1.9,.92),silt=surface('M21',0xd1c09e,2.61,2.42,.41)
const log=surface('timber',0xe2c29e,1.41,2.57,.74),board=surface('M19',0xfce3c0,1.19,2.68,.46),wood=surface('shared_dark_wood',0xf0ceb0,1.47,1.24,.56),bark=surface('fc_bark',0xe6c19d,1.17,1.16)
const limestone=surface('M21',0xfcf6e9,1.76,1.66,.32),warm=mat(0xe4c394),ink=mat(0x3c251b),lapis=mat(0x234855),blue=mat(0x217584),rust=mat(0x94351c),straw=mat(0xb68b50),twine=mat(0xc29e68),jet=mat(0x241a16),chalk=mat(0xe5cf9e),ochre=mat(0xc7843d),bronze=mat(0x915636,{roughness:.54,metalness:.45})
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
 const p=vec(x,0,z).applyMatrix4(frame),a=abs(frame.elements[0]),b=abs(frame.elements[8])
 stopsSolid.push([p.x,p.z,.5*(a*w+b*d),.5*(a*d+b*w)])
}
function clearPath(x,z,pad=.183){return !stopsSolid.some(([X,Z,w,d])=>abs(x-X)<w+pad&&abs(z-Z)<d+pad)}
function brickwork(x,y,z,w,h,d,m=adobe,pitch=.327,course=.108){
 let layers=max(1,Math.round(h/course)),rise=h/layers
 box(mortar,x,y+h/2,z,w-.028,h-.022,d-.022)
 for(let r=0;r<layers;r++){
 let t=0
 while(t<w-.015){
 let k=min(w-t,t===0&&r%2?pitch*.51:pitch*between(.94,1.04))
 if(w-t-k<pitch*.31)k=w-t
 put('soft',m,x-w/2+t+k*.5,y+(r+.5)*rise+between(-.002,.002),z+between(-.005,.005),k-.009,rise-.006,d+between(-.009,.013),between(-.006,.006),between(-.009,.009),between(-.012,.012),between(.78,1.178))
 t+=k
 }}}
function mass(x,z,w,d,y,H,finish=wash){
 if(w<=.001||H<=.005)return
 if(y+frame.elements[13]<1.56)fence(x,z,w,d)
 const ledge=y<.25?min(H*.34,footCourse):0,crown=H>1.21?.208:0
 if(ledge)brickwork(x,y,z,w,ledge,d+.017,baseMat,.337,.097)
 if(crown)brickwork(x,y+H-crown,z,w,crown,d-.013,adobe)
 const under=H-crown-ledge
 if(under>.01){
 box(finish,x,y+ledge+under*.5,z,w,under+.005,d)
 for(let side of sides)if(ledge)box(finish,x,y+ledge+.006,z+side*d/2,w,.044,.019,0,0,0,.926)
 }
 if(crown)soft(finish,x,y+H+.014,z,w+.012,.058,d+.019,.93)
 if(y<.15)for(let s of sides){
 put('plane',shadowMat,x,.017,z+s*d*.493,w*1.564,.903,1,-pi/2)
 }
}
// Wall axis X or Z. A gap is [centre, width, clear height, sill, frame].
function wall(axis,line,a,b,height,gaps=[],d=.445,y=0,finish=wash){
 const cross=axis==='z'
 place(cross?line:0,y,cross?0:line,cross?-pi/2:0,()=>{
 let last=a
 for(let [x,w,h,s=0,kind='wood'] of gaps){
 let left=x-w/2,right=x+w/2
 if(left<last-.001||right>b+.001)throw Error('洞口越界 '+[axis,line,a,b,x])
 mass((last+left)/2,0,left-last,d,0,height,finish)
 if(s>0)mass(x,0,w,d,0,s,finish)
 if(s+h<height-.04){
 mass(x,0,w,d,h+s,height-h-s,finish)
 for(let side of sides)soft(kind==='stone'?limestone:wood,x,s+h+.068,side*(d/2+.018),w+.35,.143,.108,kind==='stone'?1.22:1)
 }
 if(s>.9||kind==="air"){
 soft(limestone,x,s-.042,0,w+.16,.096,d+.136,1.045)
 if(kind!=='air')for(let i=-2;i<=2;i++)post(log,x+i*w*.173,s+h/2,0,.034,h+.017)
 }else if(kind!=='bare'){
 for(let side of sides)soft(kind==='stone'?limestone:log,x+side*(w/2-.036),h/2,0,.115,h+.034,d+.068)
 soft(limestone,x,.049,0,w+.126,.102,d+.088)
 }
 last=right
 }
 mass((last+b)/2,0,b-last,d,0,height,finish)
 })
}
const X=(...a)=>wall('x',...a),Z=(...a)=>wall('z',...a)
function leafDoor(x,y,z,w,h,rot=0){
 place(x,y,z,rot,()=>{
 let n=Math.ceil(w/.181)
 for(let i=0;i<n;i++)soft(board,(i+.5)*w/n,h/2,0,w/n-.004,h,.073,between(.8,1.33))
 for(let q of [.14,.556,.876]){
 soft(wood,w*.5,h*q,.051,w+.012,.108,.062)
 for(let i of [.103,.884])ball(bronze,i*w,h*q,.091,.056,.056,.026)
 }
 post(log,.026,h*.5,0,.121,h+.094)
 put('tor',bronze,w-.12,h*.486,.099,.165,.165,.144)
 fence(w/2,0,w,.083)
 })
}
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
function roof(x,z,w,d,y,across=false){
 place(x,0,z,across?pi/2:0,()=>{
 let W=across?d:w,D=across?w:d,n=Math.ceil(W/.483)
 layer(rafters,()=>{
 for(let i=0;i<n;i++){
 let X=W*((i+.5)/n-.5)
 put('cyl',log,X,y-.054,0,.177,D+.152,.179,pi/2,0,0,between(.64,1.08))
 for(let s of sides)put('cyl',wood,X,y-.054,s*(D*.5+.079),.125,.011,.125,pi/2)
 }
 let k=Math.ceil(D/.213)
 for(let i=0;i<k;i++)put('rod',log,0,y+.044,((i+.5)/k-.5)*D,.058,W,.058,0,0,pi/2,between(.75,1.26))
 })
 layer(reeds,()=>{
 box(weave,0,y+.102,0,W,.047,D)
 let n=Math.round(W/.033)
 for(let i=0;i<n;i++)put('rod',straw,W*((i+.5)/n-.5),y+.136,0,.036,D+between(.02,.087),.035,pi/2,0,0,between(.651,1.267))
 for(let j=0;j<D/.28;j++)put('rod',twine,0,y+.154,-D/2+j*.28,.019,W,.021,0,0,pi/2)
 })
 layer(topping,()=>{
 soft(mortar,0,y+.242,0,W,.197,D)
 soft(silt,0,y+.336,0,W+.013,.066,D+.012,1.26)
 })
 })
}
function tileFloor(x,z,W,D,y,size=.34){
 box(mortar,x,y-.064,z,W,.093,D)
 let m=Math.round(W/size),n=Math.round(D/size)
 for(let i=0;i<m;i++)for(let j=0;j<n;j++){
 let a=x+W*((i+.5)/m-.5),b=z+D*((j+.5)/n-.5)
 put('soft',terracotta,a,y-.041+between(-.002,.002),b,W/m-.0035+.0017*sin(j*7+i*8),.081,D/n-.004+.0016*cos(i*2-j*5),0,between(-.012,.012),0,between(.76,1.17)*(.967+.064*sin(i*.819+j*.934)))
 }}
function plasterBand(x,z,w,height,color,t=.082,rot=0){
 place(x,0,z,rot,()=>box(color,0,height,0,w,t,.012))
}
function modeReset(){
 outside.visible=false;cutAt(0,false);lift=0
 for(let o of roofParts.concat([walls,stageFloor,fittings])){o.visible=true;o.position.set(0,0,0)}
}
function explode(){
 lift=val*1.54
 roofParts.forEach((p,j)=>{p.position.y=lift*(j+1);p.visible=!alternate})
 note(alternate?'已移开':Math.round(val*100)+'%')
}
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
function animateEnvironment(t){if(typeof waterWave==="function")waterWave(t);for(let l of lights)if(sunTime===2)l.intensity=l.userData.watts*(1+.026*sin(t*3.81+l.position.z)+.03*cos(t*5.43+l.position.x))}

