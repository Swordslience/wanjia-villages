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
const scene=new T.Scene(),cam=new T.PerspectiveCamera(52,1,.026,1050)
const renderer=new T.WebGLRenderer({antialias:!CLASSROOM,preserveDrawingBuffer:false,powerPreference:'high-performance',alpha:false})
if(CLASSROOM)wjAdaptive(renderer);
renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.05
renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;renderer.shadowMap.autoUpdate=false;renderer.localClippingEnabled=true
const canvas=renderer.domElement;$('stage').append(canvas)
const ctl=new OrbitControls(cam,canvas);ctl.enableDamping=true;ctl.dampingFactor=.17;ctl.minDistance=.18;ctl.maxDistance=138;ctl.rotateSpeed=.5;ctl.zoomSpeed=.79;ctl.maxPolarAngle=pi*.76
scene.fog=new T.FogExp2(0xdce1ce,.013)
function group(parent,name){const g=new T.Group();parent.add(g);g.name=name;return g}
const world=group(scene,'黄土沟壑'),house=group(scene,'靠崖窑院'),hills=group(world,'黄土梁'),village=group(world,'聚落'),plants=group(world,'古树'),wild=group(world,'山林'),studyRoot=group(scene,'剖解')
studyRoot.visible=false
const sun=new T.DirectionalLight(),hemi=new T.HemisphereLight(),fill=new T.DirectionalLight(),hearth=new T.PointLight(0xffa452,6,5,1.65)
scene.add(sun,sun.target,hemi,fill);hearth.position.set(-.76,1.87,-4.22);house.add(hearth);fill.position.set(2,4,-6)
sun.target.position.set(0,4,1);sun.castShadow=true;sun.shadow.mapSize.setScalar(Math.min(CLASSROOM?2048:4096,renderer.capabilities.maxTextureSize))
Object.assign(sun.shadow.camera,{left:-38,right:38,bottom:-36,top:36,near:1,far:245});sun.shadow.normalBias=.014;sun.shadow.bias=-.000088
const nightPower={value:0},time={value:0},wind={value:1},texs={},manager=new T.LoadingManager(),loader=new T.TextureLoader(manager)
function tex(n){if(!LOCAL_MAPS[n])return null;if(texs[n])return texs[n];let t=loader.load(LOCAL_MAPS[n],()=>{if(CLASSROOM&&t.image&&Math.max(t.image.width,t.image.height)>1024){const im=t.image,k=1024/Math.max(im.width,im.height),c=document.createElement('canvas');c.width=Math.max(1,Math.round(im.width*k));c.height=Math.max(1,Math.round(im.height*k));c.getContext('2d').drawImage(im,0,0,c.width,c.height);t.image=c;t.needsUpdate=true}});if(n.endsWith('diff'))t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=min(CLASSROOM?2:12,renderer.capabilities.getMaxAnisotropy());return texs[n]=t}
function std(color,more={}){if(CLASSROOM){const o={color};for(const k of ['map','emissive','emissiveMap','emissiveIntensity','transparent','opacity','alphaTest','side','vertexColors','depthWrite','depthTest','flatShading','toneMapped'])if(more[k]!==undefined)o[k]=more[k];if(o.emissive!==undefined&&o.emissiveIntensity===undefined)o.emissiveIntensity=1;return new T.MeshLambertMaterial(o)}return new T.MeshStandardMaterial({color,roughness:.83,...more})}
const flat=(color,more={})=>new T.MeshLambertMaterial({color,...more})
function pbr(n,k=1,bump=.5,rough=.82){
 if(CLASSROOM){let m=new T.MeshLambertMaterial({map:tex(n+'_diff'),color:0xffffff});m.color.multiplyScalar(k);return m}
 let m=new T.MeshStandardMaterial({color:0xffffff,roughness:.83,map:tex(n+'_diff'),normalMap:tex(n+'_norm'),normalScale:new T.Vector2(bump,bump),roughnessMap:tex(n+'_rough')});m.roughness=rough
 m.color.multiplyScalar(k);return m
}
const timber=pbr('shared_dark_wood',2.82,.62,.8),rock=pbr('fc_rock',1.38,.75,.78),slate=pbr('bj_flagstone',.65,.8,.64),tile=pbr('bj_grey_tile',1.41,.55,.74),bark=pbr('fc_bark',1.0),clay=std(0xffffff),simple=flat(0xffffff),metal=std(0xffffff,{metalness:.32,roughness:.38}),ceramic=std(0xffffff,{roughness:.28}),wax=std(0xffd590,{emissive:0xff8e26}),paper=std(0xffe3b5,{emissive:0xffad4e}),distantLit=flat(0xffdba0,{emissive:0xffa244})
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
 diffuseColor.rgb*=.65+.35*smoothstep(.11,1.29,loc.y+stain.r*2.);
 `)
 }
 m.customProgramCacheKey=()=>String(wood)+period
}
grain(timber,true,'vec2(.89,3.75)');grain(rock,false,'vec2(1.81)');grain(slate,false,'vec2(2.93)');grain(bark,false,'vec2(1.0,3.3)');grain(tile,false,'vec2(1.74,1.59)')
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
const fuzzy=paint(128,(ctx,s)=>{let r=ctx.createRadialGradient(64,64,0,64,64,64);r.addColorStop(0,'white');r.addColorStop(.38,'#ffffff86');r.addColorStop(1,'#ffffff00');ctx.fillStyle=r;ctx.fillRect(0,0,s,s)})
const shade=new T.MeshBasicMaterial({map:fuzzy,color:0x170e09,transparent:true,opacity:.64,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1})
function ao(g,x,y,z,w,d){add(g,plane,shade,x,y+.009,z,w,d,1,0xffffff,[-pi/2,0,0])}
const shadeWood=0xb29c8b,edged=0xffdaa1,warm=0xffd4a6
let lab=false,mode=1,cut=0,spread=0,unearth=0,phase=0,walk=false,drag=null,theta=0,phi=0
const keys=new Set()
const hyp=Math.hypot,archMat=pbr('fc_rock',1.4,.228),pave=pbr('bj_flagstone',1.12,.58),
 brick=pbr('bj_city_brick',1.2,.71),earth=pbr('M21',1.57,.55),chalk=pbr('M21',2.08,.29),dusty=pbr('M14',1.33,.45),nightWindows=std(0xdfb16d,{emissive:0xff9826}),silk=std(0xbf1908,{emissive:0xf53805}),gold=std(0xda963b,{metalness:.38}),iron=std(0x443125,{roughness:.45,metalness:.64})
const flagInk=0x94180c,walnut=0xbc9274,rare=0xdcb07d,sepia=0x674631
const porch=group(house,'明柱厦檐'),rooms=group(house,'正窑'),court=group(house,'石坪与门楼'),upper=group(house,'窑上院落'),stairs=group(house,'两道石巷')
const interior=group(rooms,'炕灶与堂屋'),garden=group(world,'枣树与晒场')
for(let m of [brick,pave,earth,dusty,chalk,archMat,tile])m.side=T.DoubleSide
grain(brick,false,'vec2(1.87,1.47)');grain(earth,false,'vec2(2.3)');grain(chalk,false,'vec2(1.7)');grain(archMat,false,'vec2(1.38)');grain(pave,false,'vec2(2.42)')
const fireLevel={value:1},reveal={value:0}
function ambience(m){
 let prior=m.onBeforeCompile,key=m.customProgramCacheKey()
 m.customProgramCacheKey=()=>key+'-lj'+m.id
 m.onBeforeCompile=s=>{
 prior(s);Object.assign(s.uniforms,{nightPower,fireLevel,reveal})
 let vx='varying vec3 locationV;\n'
 s.vertexShader=vx+s.vertexShader.replace('#include <project_vertex>',`#include <project_vertex>
 #ifdef USE_INSTANCING
 locationV=(modelMatrix*instanceMatrix*vec4(transformed,1.)).xyz;
 #else
 locationV=(modelMatrix*vec4(transformed,1.)).xyz;
 #endif`)
 if(m===archMat)s.fragmentShader=s.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
 vec3 source=texture2D(map,vMapUv).rgb;
 float level=dot(source,vec3(.285,.511,.204));
 float pale=.193+.493*sqrt(level);
 diffuseColor.rgb=diffuseColor.rgb/max(source,.0001)*pale*vec3(.94,.989,1.);
 `)
 s.fragmentShader=vx+'uniform float reveal,fireLevel;\n'+(m===timber?'':'uniform float nightPower;\n')+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
 vec3 L=locationV;
 float courtLine=abs(L.z-.22);
 vec3 B=abs(L-vec3(0.,2.35,-3.78));
 float cell=(1.-smoothstep(1.82,2.02,B.x))*(1.-smoothstep(2.13,2.36,B.y))*(1.-smoothstep(3.61,3.83,B.z))*(1.-reveal);
 float fromGate=exp(-.447*max(0.,-L.z));
 float use=1.-smoothstep(0.,.42,abs(L.y-.36));
 float sidewall=1.-smoothstep(.03,.61,abs(abs(L.x)-1.78));
 diffuseColor.rgb*=1.-.33*(1.-smoothstep(.02,.39,courtLine))*use;
 diffuseColor.rgb*=1.-.46*sidewall*cell*use;
 `).replace('#include <opaque_fragment>',`
 vec3 p=locationV;
 float frontage=(1.-smoothstep(6.6,8.,abs(p.x)))*(1.-smoothstep(0.,3.1,abs(p.z-.91)))*(1.-smoothstep(1.9,2.8,abs(p.y-2.49)));
 vec3 lampDelta=p-vec3(-.93,1.85,-4.68);
 float spill=1./(1.+.52*dot(lampDelta,lampDelta));
 outgoingLight*=mix(1.,.317+.55*fromGate+.046*nightPower,cell);
 outgoingLight+=diffuseColor.rgb*(vec3(1.,.699,.43)*(.078+.46*fromGate)+vec3(1.,.46,.13)*spill*.87*fireLevel)*cell;
 float lane=exp(-.38*abs(p.x)-.65*abs(p.z-9.72)-.52*abs(p.y-2.6));
 float post=exp(-.95*abs(abs(p.x)-1.57)-.88*abs(p.z-2.)-.65*abs(p.y-3.39));
 outgoingLight+=diffuseColor.rgb*nightPower*vec3(1.,.36,.087)*(.42*frontage+1.14*lane+1.05*post);
 #include <opaque_fragment>`)
 }}
paper.side=T.DoubleSide;paper.transparent=true;paper.opacity=.66;paper.depthWrite=false;paper.color.set(0xfff1db);distantLit.side=T.DoubleSide
for(let m of [timber,archMat,brick,rock,slate,tile,pave,earth,chalk,clay,ceramic,metal])ambience(m)
const joined=list=>{let geom=mergeGeometries(list);for(let g of list)g.dispose();return geom}
const placeGroup=(g,n,x=0,y=0,z=0,r=0)=>{let a=group(g,n);a.position.set(x,y,z);a.rotation.y=r;return a}
function pipe(g,pts,r,mat,loop=false){
 const c=new T.CatmullRomCurve3(pts.map(p=>V(...p)),loop)
 return mesh(g,new T.TubeGeometry(c,pts.length*4,r,6,loop),mat)
}
function crock(g,x,y,z,size,color,shape=0,mat=ceramic){
 const sections=[[[.14,0],[.22,.03],[.27,.27],[.25,.44],[.167,.54],[.164,.56],[.2,.58],[.2,.61],[.15,.61],[.143,.56],[.22,.4],[.18,.08],[0,.06]],[[.11,0],[.183,.11],[.16,.23],[.058,.3],[.065,.43],[.096,.45],[.056,.45],[.03,.36],[0,.25]],[[.095,0],[.101,.03],[.17,.06],[.241,.16],[.25,.22],[.229,.215],[.15,.08],[.08,.057],[0,.055]]]
 let form=crock.forms??=[]
 if(!form[shape])form[shape]=new T.LatheGeometry(sections[shape].map(([a,b])=>new T.Vector2(a,b)),28)
 add(g,form[shape],mat,x,y,z,size,size,size,color)
}
function stamp(g,t,x,y,z,w,h,bg,ink,ang=0,rot=0){
 let tx=paint(512,(c,s)=>{c.fillStyle=bg;c.fillRect(0,0,s,s);c.strokeStyle=ink;c.lineWidth=3;c.strokeRect(12,12,488,488)
 const n=Array.from(t),vertical=h>w*1.6
 c.textAlign='center';c.textBaseline='middle';c.fillStyle=ink
 c.font='bold 375px KaiTi, STKaiti, SimSun, serif'
 n.forEach((a,i)=>{c.save();c.translate(vertical?256:(i+.5)*512/n.length,vertical?(i+.5)*512/n.length:262);c.scale(vertical?1:1/n.length,vertical?1/n.length:1);c.fillText(a,0,0);c.restore()})})
 add(g,plane,flat(0xffffff,{map:tx,side:T.DoubleSide,alphaTest:.42}),x,y,z,w,h,1,0xffffff,[0,ang,rot])
}
function lantern(g,x,y,z,k=1){
 const d=(h)=>y+h*k
 pole(g,x,d(.332),z,.018*k,.33*k,0x754421)
 add(g,ball,silk,x,y,z,.51*k,.425*k,.51*k)
 for(let q of [-1,1]){pole(g,x,d(q*.203),z,.235*k,.045*k,0xdb982f,round,metal);add(g,ring,gold,x,d(q*.159),z,.351*k,.256*k,.351*k)}
 for(let j=0;j<14;j++){
 let a=j*TA/14
 for(let i=-2;i<2;i++){
 let at=h=>[x+.257*cos(a)*cos(h*.528)*k,d(.217*sin(h*.528)),z+.257*sin(a)*cos(h*.528)*k]
 span(g,clay,at(i),at(i+1),.009*k,0x891511,oct)
 }}
 for(let j=0;j<13;j++)pole(g,x+rr(-.026,.026)*k,d(-.359),z+rr(-.026,.026)*k,.011*k,rr(.19,.263)*k,cr(0xe83b0c),oct,clay)
}

