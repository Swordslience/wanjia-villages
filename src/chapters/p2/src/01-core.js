import * as T from 'three'
import {OrbitControls} from 'three/addons/controls/OrbitControls.js'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {MeshoptDecoder} from 'three/addons/libs/meshopt_decoder.module.js'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
const $=id=>document.getElementById(id),PI=Math.PI,tau=2*PI,cos=Math.cos,sin=Math.sin,clamp=(n,a=0,b=1)=>Math.min(b,Math.max(a,n)),mix=(a,b,f)=>a+(b-a)*f,vec=(...v)=>new T.Vector3(...v)
let seed=1886
const rand=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296),between=(a,b)=>mix(a,b,rand()),pick=a=>a[Math.floor(rand()*a.length)]
const scene=new T.Scene(),cam=new T.PerspectiveCamera(52,1,.048,360)
const renderer=new T.WebGLRenderer({antialias:false,preserveDrawingBuffer:false,alpha:false,powerPreference:"high-performance"})
if(CLASSROOM)wjAdaptive(renderer);
renderer.setClearColor(0xd9d6cc);renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;renderer.shadowMap.autoUpdate=false
renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.04
$('stage').append(renderer.domElement)
const controls=new OrbitControls(cam,renderer.domElement)
controls.enableDamping=true;controls.dampingFactor=.135;controls.autoRotate=false;controls.maxDistance=86;controls.minDistance=.38;controls.maxPolarAngle=PI*.86;controls.rotateSpeed=.58;controls.screenSpacePanning=false;controls.zoomToCursor=true
let dirty=1,animating=true,shadowDirty=true
function request(shadow=false){dirty=1;if(shadow)shadowDirty=true}
controls.addEventListener('change',()=>request())
const root=new T.Group(),study=new T.Group();scene.add(root,study);study.visible=false
const dayLight=new T.DirectionalLight(),skyLight=new T.HemisphereLight(),rim=new T.DirectionalLight()
scene.add(dayLight,dayLight.target,skyLight,rim)
dayLight.castShadow=true;const sc=dayLight.shadow.camera;sc.near=1;sc.far=148
dayLight.shadow.mapSize.setScalar(Math.min(CLASSROOM?2048:4096,renderer.capabilities.maxTextureSize));dayLight.shadow.normalBias=.016;dayLight.shadow.bias=-.00014;dayLight.shadow.radius=2
rim.position.set(4,6,-8)
const lamps=[],lights=[]
const envMat=new T.ShaderMaterial({side:T.BackSide,depthWrite:false,uniforms:{top:{value:new T.Color()},horizon:{value:new T.Color()},sun:{value:vec()},mist:{value:new T.Color()}},
vertexShader:'varying vec3 ray;void main(){ray=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
fragmentShader:`varying vec3 ray;uniform vec3 top,horizon,sun,mist;
float hash(vec2 p){vec3 q=fract(p.xyx*vec3(.1031,.103,.0973));q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1)),f.x),f.y);}
void main(){vec3 v=normalize(ray);float h=max(0.,v.y),s=max(0.,dot(v,sun));vec3 c=mix(horizon,top,pow(h,.55));
 vec2 p=v.xz/max(.05,h)*vec2(1.35,2.95);
 float k=.5*n(p)+.26*n(p*2.1)+.14*n(p*4.3)+.065*n(p*9.)+.035*n(p*18.);
 c=mix(c,mist,smoothstep(.42,.75,k)*smoothstep(.015,.32,h)*.65);
 c+=mist*(pow(s,14.)*.34+pow(s,510.)*1.2+smoothstep(.99989,.99996,s)*4.);
 gl_FragColor=vec4(c,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}`})
const sky=new T.Mesh(new T.SphereGeometry(218,40,24),envMat);sky.renderOrder=-10;scene.add(sky);scene.fog=new T.FogExp2(0xcfc7ad,.014)
let hour=0
function setSun(i){
 hour=i;let [xyz,a,b,c,d,e,f,g,h,k,l]=[
 [[-31,43,30],0xffe9ba,4.1,0xd2e8ff,0xfbd5ac,1.91,0x3676b7,0xf1e1c2,0xe1daca,0xfff8ea,1.08],
 [[27,19,41],0xffbc73,3.85,0xd2e3ff,0xf3a574,1.14,0x7291b0,0xffc183,0xf2c591,0xffd5b5,1.08],
 [[-38,49,-22],0xaccaff,1.26,0x94b5ee,0x897978,.58,0x07142c,0x596181,0x455571,0x4770ab,.95]
 ][i];dayLight.position.set(...xyz);dayLight.target.position.set(0,0,1);dayLight.color.set(a);dayLight.intensity=b
 skyLight.color.set(c);skyLight.groundColor.set(d);skyLight.intensity=e;rim.color.set(i===2?0x94aacc:0xfff6df);rim.intensity=i===2?.11:.38
 envMat.uniforms.top.value.set(f);envMat.uniforms.horizon.value.set(g);envMat.uniforms.mist.value.set(k);envMat.uniforms.sun.value.copy(dayLight.position).normalize();scene.fog.color.set(h);scene.fog.density=i==2?.0092:.0061
 renderer.toneMappingExposure=l
 lamps.forEach(m=>m.emissiveIntensity=(i===2?1.45:i===1?.36:.093)*m.userData.glow)
 lights.forEach((p,j)=>{if(CLASSROOM&&j>=2){p.visible=false;return}p.intensity=i===2?p.userData.watts:p.userData.base});request(true)
}
function localLight(x,y,z,watts,range,base=0){let p=new T.PointLight(0xffb965,base,range,1.65);p.userData={watts,base};p.position.set(x,y,z);lights.push(p);root.add(p)}
const loader=new T.TextureLoader(),textures={}
function map(key,color=false){
 if(!LOCAL_MAPS[key])return null
 if(textures[key])return textures[key]
 const t=loader.load(LOCAL_MAPS[key],()=>{if(CLASSROOM&&t.image&&Math.max(t.image.width,t.image.height)>1024){const im=t.image,k=1024/Math.max(im.width,im.height),c=document.createElement('canvas');c.width=Math.max(1,Math.round(im.width*k));c.height=Math.max(1,Math.round(im.height*k));c.getContext('2d').drawImage(im,0,0,c.width,c.height);t.image=c;t.needsUpdate=true}request(true)});t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=Math.min(CLASSROOM?2:12,renderer.capabilities.getMaxAnisotropy());if(color)t.colorSpace=T.SRGBColorSpace
 return textures[key]=t
}
function mat(color,opt={}){
 if(CLASSROOM){const o={color};for(const k of ['map','emissive','emissiveMap','emissiveIntensity','transparent','opacity','alphaTest','side','vertexColors','depthWrite','depthTest','flatShading','toneMapped'])if(opt[k]!==undefined)o[k]=opt[k];if(o.emissive!==undefined&&o.emissiveIntensity===undefined)o.emissiveIntensity=1;return new T.MeshLambertMaterial(o)}
 return new T.MeshStandardMaterial({color,roughness:.78,...opt})
}
function surface(name,tint,px,py=px,bump=.7,rough=.85){
 const m=CLASSROOM?mat(tint,{map:map(name+'_diff',true)}):mat(tint,{map:map(name+'_diff',true),normalMap:map(name+'_norm'),normalScale:new T.Vector2(bump,bump),roughnessMap:map(name+'_rough'),roughness:rough})
 m.onBeforeCompile=s=>{
 const uv=`
 #ifdef USE_INSTANCING
 vec3 ns=abs(normal);vec3 sz=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));
 vec2 scaleUV= vec2(ns.x>.65?sz.z:sz.x,ns.y>.65?sz.z:sz.y);
 vec2 scaledUV=uv*scaleUV*vec2(${1/px},${1/py})+fract(instanceMatrix[3].xz*.171);
 vMapUv=scaledUV;
 #ifdef USE_NORMALMAP
 vNormalMapUv=scaledUV;
 #endif
 #ifdef USE_ROUGHNESSMAP
 vRoughnessMapUv=scaledUV;
 #endif
 #endif`
 s.vertexShader=s.vertexShader.replace('#include <uv_vertex>','#include <uv_vertex>\n'+uv+'\n')
 }
 m.customProgramCacheKey=()=>name+px+'/'+py;return m
}
function luminous(c,p,k,opt={}){const m=mat(c,{emissive:p,...opt});m.userData.glow=k;lamps.push(m);return m}
const M={
 brick:surface('bj_city_brick',0xb7bfca,1.37,1.07,.65),wall:surface('bj_city_brick',0x8f9ba8,1.53,1.10,.84),
 paving:surface('bj_flagstone',0xbab9b1,2.05,2.28,.72),slate:surface('bj_flagstone',0x939da6,1.8,1.9,.51),
 stone:surface('bj_hanbaiyu',0xadaba3,1.24,1.21,.53),rock:surface('bj_city_brick',0x797566,1.19,1.43,.78),
 roof:surface('bj_grey_tile',0x929ca7,1.68,1.7,.73),red:surface('bj_cinnabar',0xa37b69,1.64,1.24,.32,.6),
 oak:surface('shared_dark_wood',0xeeccb2,2.24,1.34,.37),bark:surface('fc_bark',0xa99786,1.4,1.92),
 ink:mat(0x282621),pine:mat(0x224749),teal:mat(0x2d5458),jade:mat(0x4f8279),navy:mat(0x1b3442),
 cream:mat(0xe6d4ae),plaster:mat(0xc5c1ae),coral:mat(0xa44129),mahogany:mat(0x612b1e),redwood:mat(0x773320),walnut:mat(0x452419),
 black:mat(0x271c17),gold:mat(0xd09b46,{metalness:.28,roughness:.42}),bronze:mat(0x9f7137,{metalness:.38,roughness:.4}),
 tile:mat(0x53585d,{roughness:.68}),ridge:mat(0x696d70),dusk:mat(0x34393b),trim:mat(0x999890),whiteStone:mat(0xb5b0a3),
 terra:mat(0x8e4a2d),water:mat(0x223a32,{roughness:.14}),ceramic:mat(0x254445,{roughness:.24}),blue:mat(0x1f4061),
 paper:luminous(0xad9d81,0xffad57,.72),silk:luminous(0xa72513,0xff4a0b,1.65),flame:luminous(0xffcd70,0xffb236,2.4)
}
function art(w,h,draw,transparent=false){
 const can=document.createElement('canvas');can.width=w;can.height=h;const g=can.getContext('2d');draw(g,w,h)
 const t=new T.CanvasTexture(can);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8
 return mat(0xffffff,{map:t,transparent,depthWrite:!transparent,side:T.DoubleSide})
}
const shadowMat=art(128,128,g=>{let r=g.createRadialGradient(64,64,0,64,64,64);r.addColorStop(0,'rgba(24,12,6,.65)');r.addColorStop(.6,'rgba(28,16,8,.35)');r.addColorStop(1,'rgba(19,9,3,0)');g.fillStyle=r;g.fillRect(0,0,128,128)},true)
shadowMat.depthWrite=false;shadowMat.polygonOffset=true;shadowMat.polygonOffsetFactor=-1
const geos={box:new T.BoxGeometry(),soft:new RoundedBoxGeometry(1,1,1,1,.07),cyl:new T.CylinderGeometry(.5,.5,1,20),rod:new T.CylinderGeometry(.5,.5,1,8),
 cone:new T.CylinderGeometry(.325,.5,1,12),ball:new T.SphereGeometry(.5,16,10),leaf:new T.IcosahedronGeometry(.5,0),disc:new T.CircleGeometry(.5,24),plane:new T.PlaneGeometry(),tor:new T.TorusGeometry(.455,.045,7,32),rock:new T.DodecahedronGeometry(.5,0)}
let frame=new T.Matrix4(),room=root,queue=new Map()
function group(name,parent=root){const g=new T.Group();g.name=name;parent.add(g);return g}
function layer(g,fn){const prev=room;room=g;fn();room=prev}
function place(x,y,z,yaw,fn){const old=frame;frame=old.clone().multiply(new T.Matrix4().makeRotationY(yaw).setPosition(x,y,z));fn();frame=old}
const obj=new T.Object3D(), tmpQ=new T.Quaternion(),up=vec(0,1,0)
function put(geo,m,x,y,z,w,h,d,rx=0,ry=0,rz=0,tint=1){
 if(!m)throw Error('material missing '+geo)
 const gm=typeof geo==='string'?geos[geo]:geo
 const key=room.id+'/'+gm.id+'/'+m.id
 let a=queue.get(key);if(!a){a={gm,m,room,mat:[],colors:[]};queue.set(key,a)}
 obj.position.set(x,y,z);obj.scale.set(w,h,d)
 if(rx?.isQuaternion)obj.quaternion.copy(rx);else obj.rotation.set(rx,ry,rz,'YXZ')
 obj.updateMatrix()
 a.mat.push(new T.Matrix4().multiplyMatrices(frame,obj.matrix))
 a.colors.push(typeof tint==='number'?new T.Color().setScalar(tint):tint)
}
function box(m,x,y,z,w,h,d,r=0,ry=0,rz=0,t=1){put('box',m,x,y,z,w,h,d,r,ry,rz,t)}
function post(m,x,y,z,r,h,t=1){put('cyl',m,x,y,z,r,h,r,0,0,0,t)}
function ball(m,x,y,z,w,h=w,d=w,t=1){put('ball',m,x,y,z,w,h,d,0,0,0,t)}
function rod(m,x1,y1,z1,x2,y2,z2,w,geo='rod',t=1){const v=vec(x2-x1,y2-y1,z2-z1),len=v.length();if(len<1e-6)return;put(geo,m,(x1+x2)/2,(y1+y2)/2,(z1+z2)/2,w,len,w,tmpQ.setFromUnitVectors(up,v.normalize()),0,0,t)}
function ao(x,y,z,w,d){put('plane',shadowMat,x,y+.009,z,w,d,1,-PI/2)}
function flush(){
 for(let a of queue.values()){
 let inst=new T.InstancedMesh(a.gm,a.m,a.mat.length)
 a.mat.forEach((mt,i)=>{inst.setMatrixAt(i,mt);inst.setColorAt(i,a.colors[i])})
 inst.receiveShadow=!a.m.transparent;inst.castShadow=!a.m.transparent&&a.m.userData.shadow!==false
 inst.computeBoundingSphere();a.room.add(inst)}
 queue.clear()
}
function mesh(g,m,x=0,y=0,z=0,parent=room){
 const o=new T.Mesh(g,m);o.castShadow=o.receiveShadow=!m.transparent
 o.position.set(x,y,z);o.applyMatrix4(frame);parent.add(o);return o
}
function profile(points,m,x,y,z,steps=30){
 const g=new T.LatheGeometry(points.map(v=>new T.Vector2(...v)),steps)
 return mesh(g,m,x,y,z)
}

