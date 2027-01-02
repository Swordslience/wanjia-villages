import * as T from 'three'
import {OrbitControls} from 'three/addons/controls/OrbitControls.js'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {MeshoptDecoder} from 'three/addons/libs/meshopt_decoder.module.js'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
const $=n=>document.getElementById(n),pi=Math.PI,TA=pi*2,{cos,sin,abs,sqrt,exp,pow,max,min,floor}=Math,clamp=(v,l=0,h=1)=>min(h,max(l,v)),mix=(a,b,t)=>a+(b-a)*t,sm=(a,b,x)=>{let t=clamp((x-a)/(b-a));return t*t*(3-2*t)}
let seed=77123
const rand=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296),rr=(a,b)=>mix(a,b,rand()),pick=a=>a[floor(rand()*a.length)],V=(...a)=>new T.Vector3(...a),C=(v,f=1)=>new T.Color(v).multiplyScalar(f),cr=(v,a=.75,b=1.15)=>C(v,rr(a,b)),up=V(0,1,0)
function noise(x,z){let i=floor(x),j=floor(z),a=sm(0,1,x-i),b=sm(0,1,z-j);function h(x,z){let n=Math.imul(x,986911)+Math.imul(z,3037003);n=Math.imul(n^n>>>15,0x45d9f3b);return ((n^n>>>11)>>>0)/2147483648-1}return mix(mix(h(i,j),h(i+1,j),a),mix(h(i,j+1),h(i+1,j+1),a),b)}
function fb(x,z){return noise(x,z)+noise(x*2.03-31,z*2.03)*.5+noise(x*4.11+13,z*4.11)*.21+noise(x*8.7,z*8.7)*.11}
const scene=new T.Scene(),cam=new T.PerspectiveCamera(52,1,.045,650)
const renderer=new T.WebGLRenderer({antialias:!CLASSROOM,preserveDrawingBuffer:false,powerPreference:'high-performance',alpha:false})
if(CLASSROOM)wjAdaptive(renderer);
renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.05
renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;renderer.shadowMap.autoUpdate=false;renderer.localClippingEnabled=true
const canvas=renderer.domElement;$('stage').append(canvas)
const ctl=new OrbitControls(cam,canvas);ctl.enableDamping=true;ctl.dampingFactor=.17;ctl.minDistance=.42;ctl.maxDistance=65;ctl.rotateSpeed=.5;ctl.zoomSpeed=.79;ctl.maxPolarAngle=pi*.83
scene.fog=new T.FogExp2(0xdce1ce,.013)
function group(parent,name){const g=new T.Group();parent.add(g);g.name=name;return g}
const world=group(scene,'山谷'),house=group(scene,'转角楼'),foot=group(house,'柱础'),deck=group(house,'楼板与枕梁'),posts=group(house,'排扇与穿枋'),walls=group(house,'门窗与板壁'),porch=group(house,'挑廊与悬柱'),life=group(house,'陈设'),frame=group(house,'檩椽'),roof=group(house,'瓦作'),hills=group(world,'山坡'),village=group(world,'邻居'),plants=group(world,'近林'),wild=group(world,'山林'),labLand=group(scene,'剖面土体')
labLand.visible=false
const sun=new T.DirectionalLight(),hemi=new T.HemisphereLight(),fill=new T.DirectionalLight(),hearth=new T.PointLight(0xffa452,6,5,1.65)
scene.add(sun,sun.target,hemi,fill);hearth.position.set(-1.05,6.48,-1.56);life.add(hearth);fill.position.set(2,4,-6)
sun.target.position.set(0,4,1);sun.castShadow=true;sun.shadow.mapSize.setScalar(Math.min(CLASSROOM?2048:4096,renderer.capabilities.maxTextureSize))
Object.assign(sun.shadow.camera,{left:-18,right:18,bottom:-18,top:18,near:1,far:118});sun.shadow.normalBias=.014;sun.shadow.bias=-.000088
const nightPower={value:0},time={value:0},wind={value:1},texs={},manager=new T.LoadingManager(),loader=new T.TextureLoader(manager)
function tex(n){if(!LOCAL_MAPS[n])return null;if(texs[n])return texs[n];let t=loader.load(LOCAL_MAPS[n],()=>{if(CLASSROOM&&t.image&&Math.max(t.image.width,t.image.height)>1024){const im=t.image,k=1024/Math.max(im.width,im.height),c=document.createElement('canvas');c.width=Math.max(1,Math.round(im.width*k));c.height=Math.max(1,Math.round(im.height*k));c.getContext('2d').drawImage(im,0,0,c.width,c.height);t.image=c;t.needsUpdate=true}});if(n.endsWith('diff'))t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=min(CLASSROOM?2:12,renderer.capabilities.getMaxAnisotropy());return texs[n]=t}
function std(color,more={}){if(CLASSROOM){const o={color};for(const k of ['map','emissive','emissiveMap','emissiveIntensity','transparent','opacity','alphaTest','side','vertexColors','depthWrite','depthTest','flatShading','toneMapped'])if(more[k]!==undefined)o[k]=more[k];if(o.emissive!==undefined&&o.emissiveIntensity===undefined)o.emissiveIntensity=1;return new T.MeshLambertMaterial(o)}return new T.MeshStandardMaterial({color,roughness:.83,...more})}
const flat=(color,more={})=>new T.MeshLambertMaterial({color,...more})
function pbr(n,k=1,bump=.5,rough=.82){
 if(CLASSROOM){let m=new T.MeshLambertMaterial({map:tex(n+'_diff'),color:0xffffff});m.color.multiplyScalar(k);return m}
 let m=new T.MeshStandardMaterial({color:0xffffff,roughness:.83,map:tex(n+'_diff'),normalMap:tex(n+'_norm'),normalScale:new T.Vector2(bump,bump),roughnessMap:tex(n+'_rough')});m.roughness=rough
 m.color.multiplyScalar(k);return m
}
const timber=pbr('shared_dark_wood',2.28,.62,.8),rock=pbr('fc_rock',1.38,.75,.78),slate=pbr('bj_flagstone',.65,.8,.64),tile=pbr('bj_grey_tile',.77,.55,.74),bark=pbr('fc_bark',1.0),clay=std(0xffffff),simple=flat(0xffffff),metal=std(0xffffff,{metalness:.32,roughness:.38}),ceramic=std(0xffffff,{roughness:.28}),wax=std(0xffd590,{emissive:0xff8e26}),paper=std(0xffe3b5,{emissive:0xffad4e}),distantLit=flat(0xffdba0,{emissive:0xffa244})
// Object axes and unique board offsets keep longitudinal wood fibres running along the piece.
function grain(m,wood,period){
 m.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace('#include <uv_vertex>','#include <uv_vertex>\n'+
 `#ifdef USE_INSTANCING
 vec3 d=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));
 vec3 a=abs(normal);vec2 f=vec2(a.x>.71?d.z:d.x,a.y>.71?d.z:d.y);
 vec2 q=uv*f;
 ${wood?'if(f.x>f.y) q=q.yx;':''}
 q=q/${period}+fract(instanceMatrix[3].xy*vec2(.742,.973)+instanceMatrix[3].zx*.281);
 vMapUv=q;
 #ifdef USE_NORMALMAP
 vNormalMapUv=q;
 #endif
 #ifdef USE_ROUGHNESSMAP
 vRoughnessMapUv=q;
 #endif
 #endif
 `)}
 const decorate=m.onBeforeCompile
 if(wood)m.onBeforeCompile=s=>{
 decorate(s);s.uniforms.nightPower=nightPower
 s.vertexShader='varying vec3 localWorld;\n'+s.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\n localWorld=(modelMatrix*instanceMatrix*vec4(transformed,1.)).xyz;')
 s.fragmentShader='uniform float nightPower;varying vec3 localWorld;\n'+s.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
 vec3 loc=localWorld;
 vec3 stain=texture2D(map,loc.xz*.271+vec2(.008*loc.y,.095*loc.y)).rgb;
 vec3 grain=texture2D(map,vMapUv*vec2(2.31,.87)).rgb;
 float dust=smoothstep(.025,.115,stain.r*.83+grain.b*.54);
 float lm=dot(diffuseColor.rgb,vec3(.31,.55,.14));
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(lm)*vec3(1.057,1.06,1.),.174+dust*.271);
 diffuseColor.rgb*=.728+.584*dust;
 diffuseColor.rgb*=.48+.52*smoothstep(.11,1.29,loc.y+stain.r*2.);
 diffuseColor.rgb*=.81+.19*smoothstep(0.,.33,abs(loc.y-5.19));
 `).replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
 if(nightPower>.0){
 vec3 a=localWorld-vec3(.91,7.5,8.53);vec3 b=localWorld-vec3(5.57,7.5,8.53);
 vec3 r=localWorld-vec3(-4.54,7.48,1.61);vec3 w=localWorld-vec3(.67,7.49,4.1);
 float lightPool=1./(.28+dot(a,a))+1./(.34+dot(b,b))+1./(.31+dot(r,r))+1./(.34+dot(w,w));
 float strip=smoothstep(4.3,6.,localWorld.y)*(1.-smoothstep(9.2,13.8,localWorld.y))*smoothstep(4.,9.,localWorld.z);
 totalEmissiveRadiance+=nightPower*diffuseColor.rgb*vec3(1.0,.48,.165)*(1.8*max(0.,lightPool-.13)+strip*(.5+.41*sin(.93*localWorld.x)));
 }
 `)
 }
 m.customProgramCacheKey=()=>String(wood)+period
}
grain(timber,true,'vec2(.89,3.75)');grain(rock,false,'vec2(1.81)');grain(slate,false,'vec2(2.93)');grain(bark,false,'vec2(1.0,3.3)');grain(tile,false,'vec2(1.74,1.59)')
const cube=new T.BoxGeometry(),soft=new RoundedBoxGeometry(1,1,1,1,.029),round=new T.CylinderGeometry(.5,.5,1,16),oct=new T.CylinderGeometry(.5,.5,1,8),ball=new T.SphereGeometry(.5,12,9),bud=new T.SphereGeometry(.5,7,5),ring=new T.TorusGeometry(.48,.02,6,28).rotateX(pi/2),plane=new T.PlaneGeometry(1,1),temp=new T.Object3D(),axis=new T.Quaternion(),iv=new T.Matrix4(),bins=new Map()
function add(g,geo,m,x,y,z,w,h,d,c=0xffffff,rot=null){
 let key=g.id+'_'+geo.id+'_'+m.id
 let batch=bins.get(key);if(!batch){batch={g,geo,m,A:[],B:[]};bins.set(key,batch)}
 temp.position.set(x,y,z);temp.scale.set(w,h,d)
 if(rot?.isQuaternion)temp.quaternion.copy(rot);else if(rot?.isMatrix4)temp.quaternion.setFromRotationMatrix(rot);else if(Array.isArray(rot))temp.rotation.set(rot[0],rot[1],rot[2],rot[3]||'YXZ');else temp.rotation.set(0,rot||0,0)
 temp.updateMatrix();batch.A.push(...temp.matrix.elements);let col=c?.isColor?c:C(c);batch.B.push(col.r,col.g,col.b)
}
function flush(){for(let {g,geo,m,A,B} of bins.values()){let a=new T.InstancedMesh(geo,m,A.length/16);a.instanceMatrix.array.set(A);a.instanceColor=new T.InstancedBufferAttribute(new Float32Array(B),3);a.castShadow=g!==wild&&!m.transparent&&!m.userData.unlit;a.receiveShadow=g!==wild&&!m.transparent;g.add(a)}bins.clear()}
function clearGroup(g){for(let c of g.children){if(c.isInstancedMesh)c.dispose();if(c.userData.once)c.geometry.dispose()}g.clear()}
function mesh(g,geo,m,sh=true){let o=new T.Mesh(geo,m);o.castShadow=sh;o.receiveShadow=true;g.add(o);return o}
function box(g,m,x,y,z,w,h,d,c,r,bevel=false){add(g,bevel?soft:cube,m,x,y,z,w,h,d,c,r)}
function wood(g,x,y,z,w,h,d,c=0xffffff,r=null,bevel=false){box(g,timber,x,y,z,w,h,d,c,r,bevel)}
function pole(g,x,y,z,r,h,c=0xffffff,geo=round,m=timber){add(g,geo,m,x,y,z,r,h,r,c)}
function span(g,m,a,b,w,c,geo=cube,d=w){
 let u=V(...b).sub(V(...a)),l=u.length();axis.setFromUnitVectors(up,u.normalize())
 add(g,geo,m,(a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2,w,l,d,c,axis)
}
function plank(g,a,b,w,c,d=w){span(g,timber,a,b,w,c,cube,d)}
const gridGeo=(nx,nz,func,uvx=1,uvz=1)=>{
 let pos=[],uv=[],idx=[],cols=[]
 for(let j=0;j<=nz;j++)for(let i=0;i<=nx;i++){let u=i/nx,v=j/nz,[x,y,z,c]=func(u,v,i,j);pos.push(x,y,z);uv.push(u*uvx,v*uvz);if(c)cols.push(c.r,c.g,c.b)
 if(i<nx&&j<nz){let a=j*(nx+1)+i,b=a+nx+1;idx.push(a,b,a+1,a+1,b,b+1)}}
 let geo=new T.BufferGeometry();geo.setIndex(idx);geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));if(cols.length)geo.setAttribute('color',new T.Float32BufferAttribute(cols,3));geo.computeVertexNormals();return geo
}
function paint(size,cb){let c=document.createElement('canvas');c.width=c.height=size;cb(c.getContext('2d'),size);let t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t}
const fuzzy=paint(128,(ctx,s)=>{let r=ctx.createRadialGradient(64,64,0,64,64,64);r.addColorStop(0,'white');r.addColorStop(.38,'#ffffff86');r.addColorStop(1,'#ffffff00');ctx.fillStyle=r;ctx.fillRect(0,0,s,s)})
const shade=new T.MeshBasicMaterial({map:fuzzy,color:0x170e09,transparent:true,opacity:.64,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1})
function ao(g,x,y,z,w,d){add(g,plane,shade,x,y+.009,z,w,d,1,0xffffff,[-pi/2,0,0])}
const F=5.2,shadeWood=0xb29c8b,edged=0xffdaa1,warm=0xffd4a6
let lab=false,mode=1,cut=0,spread=0,unearth=0,phase=0,walk=false,drag=null,theta=0,phi=0
const keys=new Set()

