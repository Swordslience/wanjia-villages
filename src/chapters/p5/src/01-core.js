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
const scene=new T.Scene(),cam=new T.PerspectiveCamera(52,1,.016,1050)
const renderer=new T.WebGLRenderer({antialias:!CLASSROOM,preserveDrawingBuffer:false,powerPreference:'high-performance',alpha:false})
if(CLASSROOM)wjAdaptive(renderer);
renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.05
renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;renderer.shadowMap.autoUpdate=false;renderer.localClippingEnabled=true
const canvas=renderer.domElement;$('stage').append(canvas)
const ctl=new OrbitControls(cam,canvas);ctl.enableDamping=true;ctl.dampingFactor=.17;ctl.minDistance=.098;ctl.maxDistance=30;ctl.rotateSpeed=.5;ctl.zoomSpeed=.79;ctl.maxPolarAngle=pi*.83
scene.fog=new T.FogExp2(0xdce1ce,.013)
function group(parent,name){const g=new T.Group();parent.add(g);g.name=name;return g}
const nightPower={value:0},time={value:0},wind={value:1},texs={},manager=new T.LoadingManager(),loader=new T.TextureLoader(manager)
function tex(n){if(!LOCAL_MAPS[n])return null;if(texs[n])return texs[n];let t=loader.load(LOCAL_MAPS[n],()=>{if(CLASSROOM&&t.image&&Math.max(t.image.width,t.image.height)>1024){const im=t.image,k=1024/Math.max(im.width,im.height),c=document.createElement('canvas');c.width=Math.max(1,Math.round(im.width*k));c.height=Math.max(1,Math.round(im.height*k));c.getContext('2d').drawImage(im,0,0,c.width,c.height);t.image=c;t.needsUpdate=true}});if(n.endsWith('diff'))t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=min(CLASSROOM?2:12,renderer.capabilities.getMaxAnisotropy());return texs[n]=t}
function std(color,more={}){if(CLASSROOM){const o={color};for(const k of ['map','emissive','emissiveMap','emissiveIntensity','transparent','opacity','alphaTest','side','vertexColors','depthWrite','depthTest','flatShading','toneMapped'])if(more[k]!==undefined)o[k]=more[k];if(o.emissive!==undefined&&o.emissiveIntensity===undefined)o.emissiveIntensity=1;if(more.defines){const m=new T.MeshLambertMaterial(o);Object.assign(m.defines,more.defines);return m}return new T.MeshLambertMaterial(o)}return new T.MeshStandardMaterial({color,roughness:.83,...more})}
const flat=(color,more={})=>new T.MeshLambertMaterial({color,...more})
function pbrHigh(n,k=1,bump=.5,rough=.82){
 let m=new T.MeshStandardMaterial({color:0xffffff,roughness:.83,map:tex(n+'_diff'),normalMap:tex(n+'_norm'),normalScale:new T.Vector2(bump,bump),roughnessMap:tex(n+'_rough')});m.roughness=rough
 m.color.multiplyScalar(k);return m
}
function pbr(n,k=1,bump=.5,rough=.82){
 if(CLASSROOM){let m=new T.MeshLambertMaterial({map:tex(n+'_diff'),color:0xffffff});m.color.multiplyScalar(k);return m}
 return pbrHigh(n,k,bump,rough)
}
const world=group(scene,'风积雪原'),house=group(scene,'雷索卢特 · 1993'),wild=group(world,'北方远山'),room=group(house,'起居'),sled=group(world,'木橇'),parts=group(house,'螺旋砌块'),awning=group(house,'附加的拱廊演示'),apron=group(house,'填雪'),demo=group(scene,'切雪示范'),ground=group(scene,'雪沟与卧台'),cutBase=group(house,'纵剖雪层')
const timber=pbr('shared_dark_wood',3.35),rock=pbr('fc_rock',1.18),plain=std(0xffffff),charcoal=std(0x251c16),oil=std(0x743607,{roughness:.18}),wick=std(0x522719,{emissive:0xb33b09})
const sun=new T.DirectionalLight(),hemi=new T.HemisphereLight(),fill=new T.DirectionalLight(),lamp=new T.PointLight(0xff9b44,1,4,1.66)
scene.add(sun,sun.target,hemi,fill);room.add(lamp);lamp.position.set(-.725,.39,.24)
sun.target.position.set(0,0,1.2);sun.castShadow=true;sun.shadow.mapSize.setScalar(min(CLASSROOM?2048:4096,renderer.capabilities.maxTextureSize))
Object.assign(sun.shadow.camera,{left:-10,right:10,bottom:-10,top:10,near:.1,far:78});sun.shadow.normalBias=.006;sun.shadow.bias=-.000079
const shade={value:1},explain={value:0},shelter={value:1}
function snowMat(n,k,bump){
 const m=pbrHigh(n,k,bump,1);m.vertexColors=true;m.side=T.DoubleSide;m.shadowSide=T.DoubleSide
 m.onBeforeCompile=s=>{
 Object.assign(s.uniforms,{shade,nightPower,explain,shelter})
 s.vertexShader='varying vec3 wPos;\n'+s.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\n wPos=(modelMatrix*vec4(transformed,1.)).xyz;')
 s.fragmentShader='varying vec3 wPos; uniform float shade,nightPower,explain,shelter;\n'+s.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
 vec3 wp=wPos;
 float d=length(wp.xz);
 float r=2.05-.44*wp.y-.18*wp.y*wp.y;
 float inside=(1.-smoothstep(r+.014,r+.127,d))*smoothstep(-.45,-.02,wp.y+0.46);
 float trench=(1.-smoothstep(.31,.64,abs(wp.x)))*smoothstep(1.28,2.,wp.z)*(1.-smoothstep(3.35,4.16,wp.z));
 float roomAO=max(inside,trench*.69*shelter)*shade;
 vec2 ao=mat2(.486,.874,-.874,.486)*(wp.xz-vec2(3.31,1.84));
 vec2 sq=vec2(wp.x,wp.z+.62);
 float dark=.45*exp(-dot(vec2(1.31,6.),sq*sq*sq*sq))+.27*exp(-dot(vec2(13.,40.),pow(abs(wp.xz-vec2(-.8,.19)),vec2(2.))));
 dark+=.48*exp(-3.8*ao.x*ao.x-.6*pow(abs(ao.y),4.));
 diffuseColor.rgb*=1.-shade*dark*(1.-smoothstep(.016,.15,abs(wp.y)));
 float snowNoise=texture2D(normalMap,vNormalMapUv*2.67).g;
 diffuseColor.rgb*=mix(1.,.1+smoothstep(.45,.96,vColor.r),explain*.82); diffuseColor.rgb*=.90+.19*snowNoise;
 `).replace('#include <opaque_fragment>',`
 vec3 torch=vec3(1.,.375,.090);
 float warm=exp(-1.37*length((wp-vec3(-.72,.41,.24))*vec3(.82,.55,.99)));
 float nearGate=exp(-3.3*abs(wp.x)-3.96*abs(wp.y+.33)-.87*abs(wp.z-2.07));
 float back=smoothstep(.14,.3,wp.y)*(1.-smoothstep(2.32,2.44,d));
 outgoingLight=mix(outgoingLight,reflectedLight.directSpecular+reflectedLight.directDiffuse+reflectedLight.indirectDiffuse*.12+diffuseColor.rgb*(vec3(.045,.056,.092)*(1.-nightPower*.79)+torch*warm*.42),roomAO*.96);
 outgoingLight+=torch*(nearGate*.43*(1.+nightPower*3.6)+trench*shelter*(.038+nightPower*.33)*(1.-smoothstep(.32,.64,wp.y))+nightPower*warm*1.19*back)*shade*diffuseColor.rgb;
 float sp=pow(max(0.,dot(normal,normalize(vViewPosition+vec3(1.,2.,1.)))),24.);
 outgoingLight+=vec3(.47,.68,1.)*sp*smoothstep(.635,.79,snowNoise)*(.6+.4*nightPower);
 #include <opaque_fragment>`)
 }
 m.customProgramCacheKey=()=>n
 return m
}
const snow=snowMat('M26',1.04,.37),drift=snowMat('M25',1,.64),powder=pbr('M26',1,.42)
const hyp=Math.hypot

const cube=new T.BoxGeometry(),soft=new RoundedBoxGeometry(1,1,1,1,.029),round=new T.CylinderGeometry(.5,.5,1,16),oct=new T.CylinderGeometry(.5,.5,1,8),ball=new T.SphereGeometry(.5,12,9),bud=new T.SphereGeometry(.5,7,5),ring=new T.TorusGeometry(.48,.02,6,28).rotateX(pi/2),plane=new T.PlaneGeometry(1,1),temp=new T.Object3D(),axis=new T.Quaternion(),iv=new T.Matrix4(),bins=new Map()
function add(g,geo,m,x,y,z,w,h,d,c=0xffffff,rot=null){
 if(!m?.isMaterial)throw Error("Bad material "+m+" group "+g.name+" coords "+[x,y,z,w,h,d]); let key=g.id+'_'+geo.id+'_'+m.id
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

