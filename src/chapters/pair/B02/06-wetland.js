const bank=(x,z)=>9.67+1.18*sin(.51*x)-.373*x+.38*cos(x*1.525)-.096*sin(z+x)
const ground=(x,z)=>{
 let a=clamp((z-5)/3),d=bank(x,z)-z
 if(z>=0&&z<=6.6&&abs(x)<1.36)return 0
 return (1-sm(1.83,1.36,abs(x))*sm(7.36,6.59,z)*sm(-.45,0,z))*(-.038+.043*cos(x*2.51)*sin(z*.81)+.027*sin(x*5.19+z*4.72)+.23*min(0,d)-.178*sm(11,14,x)+.27*sm(13,17,-x)+.84*sm(6,21,-z)+max(0,-z-12)*.18-.038*a)
}
const pondLevel=-.176,reflect=new T.WebGLRenderTarget(960,540,{type:renderer.extensions.has('EXT_color_buffer_float')?T.HalfFloatType:T.UnsignedByteType}),mirrorCam=cam.clone(),matrix=new T.Matrix4()
let pool,boat,refLast='',reedModels
function makePool(){
 const m=new T.ShaderMaterial({uniforms:{t:time,ref:{value:reflect.texture},proj:{value:matrix},glint:{value:vec()},night:{value:0}},vertexShader:`uniform mat4 proj;
 varying vec4 refl;varying vec3 pt;
 void main(){pt=(modelMatrix*vec4(position,1.)).xyz;refl=proj*vec4(pt,1.);gl_Position=projectionMatrix*viewMatrix*vec4(pt,1.);}`,
 fragmentShader:`uniform float t,night;uniform sampler2D ref;uniform vec3 glint; varying vec4 refl;varying vec3 pt;
 float hash(vec2 p){return fract(sin(dot(p,vec2(27.3,590.01)))*4971.7);}
 float n(vec2 p){vec2 u=fract(p);u=u*u*(3.-2.*u);vec2 i=floor(p);return mix(mix(hash(i),hash(i+vec2(1.,0.)),u.x),mix(hash(i+vec2(0.,1.)),hash(i+1.),u.x),u.y);}
 void main(){
 vec2 p=pt.xz*vec2(2.4,12.);
 float w=n(p+vec2(.18*t,-1.32*t))+.44*n(p*2.55+vec2(.39*t,1.57*t))-.72;
 vec3 dir=normalize(cameraPosition-pt),N=normalize(vec3(.069*w,1.,w*.157+.022*sin(pt.x*17.+pt.z*57.+t*2.)));
 vec2 st=clamp(refl.xy/refl.w*.5+.5+vec2(w*.021,w*.059),.003,.997);
 vec3 r=texture2D(ref,st).rgb;
 float gleam=pow(clamp(dot(reflect(-dir,N),normalize(glint)),0.,1.),324.);
 vec3 bed=mix(vec3(.043,.083,.057),vec3(.113,.149,.092),n(pt.xz*2.2))*(1.-.85*night);
 vec3 col=mix(bed,r,.34+.61*pow(1.-max(dot(dir,N),.001),2.31))+vec3(1.,.83,.52)*gleam*1.2;
 gl_FragColor=vec4(col,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`})
 pool=mesh(new T.PlaneGeometry(105,79),m,0,pondLevel,24);pool.rotation.x=-pi/2;pool.castShadow=false;pool.receiveShadow=false
}
function animateEnvironment(t){
 if(lab||!pool)return
 boat.position.y=pondLevel+.054+.013*sin(t*1.4);boat.rotation.x=.018*sin(t*1.71)
 let a=cam.position,sig=a.toArray().concat(cam.quaternion.toArray(),sunTime,cam.fov,cam.aspect).map(v=>v.toFixed(4)).join(',')
 if(sig===refLast||a.y<.07)return
 refLast=sig;let u=pool.material.uniforms;u.night.value=+(sunTime===2);u.glint.value.copy(dayLight.position)
 let c=mirrorCam,v=cam.getWorldDirection(vec())
 c.copy(cam);c.position.y=2*pondLevel-a.y;v.y*=-1
 c.up.set(0,1,0).applyQuaternion(cam.quaternion);c.up.y*=-1;c.lookAt(v.add(c.position));c.updateMatrixWorld()
 matrix.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse)
 let prev=renderer.getRenderTarget(),clip=renderer.clippingPlanes,flag=renderer.shadowMap.needsUpdate
 pool.visible=false;renderer.shadowMap.needsUpdate=false
 renderer.clippingPlanes=[new T.Plane(vec(0,1,0),-pondLevel)]
 renderer.setRenderTarget(reflect);renderer.render(scene,c);renderer.setRenderTarget(prev);pool.visible=true;renderer.clippingPlanes=clip;renderer.shadowMap.needsUpdate=flag
}
function habitat(){
 strata((x,z)=>ground(x,z)-sm(32,40,max(abs(x),abs(z)))*8,2.8,2.8,202,82);ridges(13);makePool()
 for(let i=0;i<42;i++){
 let z=between(-24,-6),x=between(-33,33)
 tree(x,ground(x,z)-.41,z,between(4.8,12.2),green,.413,true)
 }
 for(let s of [-1,1])for(let k=0;k<3;k++){
 let x=s*between(13.7,17.3),z=between(-7,4);tree(x,ground(x,z)-.07,z,between(5.48,10.72),green,.427)
 }
 for(let i=0;i<47;i++){let x=between(-35,-17),z=between(-11,18);tree(x,ground(x,z)-.42,z,between(5.9,10.68),green,.357,true)}
 for(let j=0;j<1251;j++){
 let x=between(-19,17),z=between(-4,14)
 if(abs(x)<1.19&&z<8.18)continue
 let y=ground(x,z)
 if(y<-.45)continue
 let w=between(.031,.198)
 put('rock',stoneface,x,y+.017,z,w*1.65,w,w*1.16,rand(),rand(),0,between(.7,1.18))
 if(y>-.22&&abs(x)>1.79&&(z>6.28||abs(x)>11.6||z< -3.47)){
 for(let k=0;k<13;k++){
 let t=rand()*tau,d=between(.057,.197)
 rod(M.cream,x,y-.024,z,x+cos(t)*d,y+between(.132,.411),z+sin(t)*d,.024,'cone',new T.Color(pick(green)))
 }}
 }
 for(let j=0;j<49;j++){
 let x=between(18,32),z=between(-25,-3.67),y=ground(x,z)
 if(y<-.14)continue
 tree(x,y-.236,z,between(5.67,10.98),green,.272,true)
 }
 for(let i=0;i<99;i++){
 let x=between(-13,15),z=bank(x,13)+between(1.375,4.88);if(hyp(x-5.76,z-10.24)<2.65)continue
 let w=between(.108,.333)
 put('disc',M.jade,x,pondLevel+.009+rand()*.016,z,w,w,.001,-pi/2,0,tau*rand(),new T.Color(0x9d9b49).multiplyScalar(between(2.34,4.5)))
 }
}
function jug(x,z,h,m=clay){
 let a=[[0,0],[.29,.006],[.311,.061],[.47,.37],[.473,.534],[.325,.799],[.259,.849],[.266,.944],[.323,.974],[.32,1],[.246,.987],[.21,.914],[.236,.804],[.378,.493],[.218,.14],[0,.108]]
 profile(a.map(([u,v])=>[u*h,v*h]),m,x,deck,z,36)
 for(let y of [.614,.667,.701])put('tor',charcoal,x,deck+h*y,z,h*(1.32-y*.765),h*(1.32-y*.765),.131*h,pi/2)
 ao(x,deck,z,h*1.68,h*1.48)
}
function basket(x,z,r,full){
 for(let i=0;i<15;i++){let k=r*(.66+.018*i);put('tor',rope,x,deck+.019+.032*r*i,z,k,k,.377*r,pi/2,0,0,between(.75,1.19))}
 for(let i=0;i<23;i++){let t=tau*i/23;rod(reedHue,x+.294*r*cos(t),deck,z+.294*r*sin(t),x+.448*r*cos(t),deck+.511*r,z+.448*r*sin(t),.022)}
 post(straw,x,deck+.025,z,r*.601,.049)
 if(full){
 post(straw,x,deck+.326*r,z,.72*r,.149*r)
 for(let i=0;i<328;i++){
 let t=rand()*tau,d=rand()**.571*r*.39
 put('leaf',rope,x+cos(t)*d,deck+.511*r-d*.299+between(-.012,.012),z+sin(t)*d,.031,.027,.063,rand(),rand()*tau,0,between(.61,1.73))
 }}
 ao(x,deck,z,r*1.5,r*1.5)
}
function interior(){
 for(let k of [-1,1]){
 for(let i=0;i<3;i++){
 let x=k*(3.69+3.097*i),z=-1.843
 put('soft',weave,x,deck+.029,z,2.514,.054,1.545)
 along(sapwood,x,deck+.161,z-.64,2.317,.297)
 if(k===-1&&i===1){basket(x+.43,1.125,1.227,true);basket(x-.559,1.051,.911,false)}else if(k*i!==1){jug(x+.83,.882,.683+i*.076);jug(x+.23,1.026,.483,sienna);basket(x-.467,.891,.846,i!==1)}
 for(let s of [-1,1]){
 let X=x+s*.941
 for(let j=0;j<4;j++){let Z=-2.97+rand()*.175;rod(sapwood,X,deck,Z,X+.468,3.248,Z-.19,.031)}
 }
 }
 }
 basket(-1.596,-1.61,.793,true);jug(-2.114,-2.074,.627);jug(1.794,-2.114,.882);jug(1.154,-2.23,.543,sienna)
 box(weave,-.089,1.635,-2.77,1.589,.037,.842)
 for(let j=0;j<6;j++)put('rock',stoneface,-.5+.163*j,deck+.103,-2.711,.172,.108,.32,0,rand()*.6)
 for(let s of [-1,1])for(let k=0;k<4;k++){
 let x=s*(1.92+k*.132)
 for(let i=0;i<24;i++){
 let z=1.893,y=3.88-k*.082
 rod(rope,x,y,z,x+between(-.08,.08),y-between(.29,.557),z+rand()*.14,.018,'cone',between(.63,1.27))
 }
 }
}
function build(){
 carpentry();layer(canopy,roofStraw);layer(objects,interior);layer(outside,habitat)
 localLight(0,3.91,.46,7.8,9,5.8);localLight(-6.28,3.81,-.21,5,8,3);localLight(6.28,3.81,-.21,5,8,3)
 makeLessons()
}
const oldDaub=surface('daub_wall',0xe6b883,1.5),oldStrata=surface('loess_strata',0xf0c691,1.8)
async function finishAssets(){
 const [base,shell,canoe,reeds]=await Promise.all(['hero_cutaway_base','hero_cutaway_shell','hero_dugout_canoe','reed_clump'].map(glb))
 const bankMap={BanpoTimber:poles,BanpoTimberDark:wetwood,BanpoDaubWall:oldDaub,BanpoThatchRoof:straw,BanpoLoessFloor:earth,BanpoCordedPot:clay,BanpoLoessStrata:oldStrata}
 for(let o of [base,shell,canoe])o.traverse(g=>{if(g.isMesh){g.material=bankMap[g.material.name]||g.material;g.castShadow=g.receiveShadow=true}})
 bpHouse.add(base,shell);bpHouse.position.z=4.965;bpHouse.rotation.y=pi/2
 boat=canoe;outside.add(boat);boat.position.set(5.78,pondLevel+.043,10.345);boat.rotation.y=-.283
 const sites=[]
 for(let i=0;i<247;i++){
 let x=between(-18,16),z=bank(x,11)+between(-1.88,.84)
 if(abs(x)<1.83||x>1&&x<8.73&&i%8!==1)continue
 sites.push([x,ground(x,z),z,between(.28,.84),rand()*tau])
 }
 reeds.traverse(m=>{if(!m.isMesh)return;let g=new T.InstancedMesh(m.geometry,m.material,sites.length)
 g.material.side=T.DoubleSide;g.material.color.setHex(m.name.includes('Plume')?0xc7aa68:0x61702f);g.material.roughness=.97;g.material.emissive.setHex(0)
 sites.forEach(([x,y,z,s,t],i)=>{obj.position.set(x,y-.036,z);obj.scale.setScalar(s);obj.rotation.set(0,t,0);obj.updateMatrix();g.setMatrixAt(i,obj.matrix);g.setColorAt(i,new T.Color().setScalar(between(.63,1.26)))})
 g.castShadow=g.receiveShadow=true;outside.add(g)})
}
