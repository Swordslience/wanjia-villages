const cloudNoise=`
float hash(vec2 p) {vec3 p3=fract(vec3(p.xyx)*.1031);p3+=dot(p3,p3.yzx+33.33);return fract((p3.x+p3.y)*p3.z);}
float noise2(vec2 p){vec2 i=floor(p);vec2 f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
float fractal(vec2 uv){float v=0.,w=.53;for(int i=0;i<5;i++){v+=w*noise2(uv);uv=mat2(1.58,1.23,-1.23,1.58)*uv+4.2;w*=.5;}return v;}`
const skyU={sky:{value:C(0x6187a2)},edge:{value:C(0xffe3b7)},cloud:{value:C(0xfff1ce)},solar:{value:V()},t:time}
const sky=new T.Mesh(new T.SphereGeometry(475,40,28),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,uniforms:skyU,vertexShader:`varying vec3 w;void main(){w=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
fragmentShader:cloudNoise+`
uniform vec3 sky,edge,cloud,solar;uniform float t;varying vec3 w;
void main(){vec3 D=normalize(w-cameraPosition);float h=max(0.,D.y);
float d=clamp(dot(D,solar),0.,1.);
vec2 uv=D.xz/(.16+h)*1.2+vec2(t*.001,0.);
float n=fractal(uv+fractal(uv*1.57));
vec3 a=mix(edge,sky,pow(smoothstep(.01,.62,h),.53));
a=mix(a,mix(sky*.72,cloud*1.1,smoothstep(.4,.82,n)),smoothstep(.34,.64,n)*smoothstep(.0,.24,h)*.85);
a+=cloud*(pow(d,18.)*.48+pow(d,250.)*.56+pow(d,3000.)*5.);
gl_FragColor=vec4(a,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}))
scene.add(sky)
const mountMat=flat(0xffffff,{vertexColors:true,side:T.DoubleSide})
mountMat.onBeforeCompile=s=>{
 s.vertexShader='varying vec3 mountainPos;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n mountainPos=position;')
 s.fragmentShader=cloudNoise+'\nvarying vec3 mountainPos;\n'+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
 vec2 coord=vec2(mountainPos.z+mountainPos.x*.82,mountainPos.y-.22*mountainPos.x+.18*mountainPos.z);
 float crowns=fractal(coord*.89);float folds=fractal(coord*.17+3.53);
 float treeLine=smoothstep(.14,.83,crowns+.45*(folds-.55));
 diffuseColor.rgb*=vec3(.68,.86,.89)*(.24+1.49*treeLine);
 diffuseColor.rgb+=vec3(.014,.021,.016)*smoothstep(.64,.9,folds);
 `)
}
for(let j=0;j<4;j++){
 let geo=gridGeo(420,45,(u,v)=>{
 let a=u*TA,r=48+j*43+v*66,h=fb(4*cos(a)+j*8,4*sin(a))*.41+.83
 let x=cos(a)*r,z=sin(a)*r+9,w=abs(sin(a))
 let y=-6+sm(0,.92,v)*((j+1)*8+26)*(.35+.58*h)+v*(6*fb(x*.051,z*.051)+2.42*fb(x*.174,z*.174))
 y+=sm(.23,.85,v)*21*w+.78*v*fb(x*1.83,z*1.83)
 let col=C(0x203d32).lerp(C(0x79904a),sm(-.72,1.5,fb(x*.35,z*.35))*.71).multiplyScalar(rr(.7,1.11))
 return [x,y,z,col]
 })
 mesh(wild,geo,mountMat,false)
}
const bounce=new T.WebGLRenderTarget(1152,648,{type:T.HalfFloatType}),mirror=new T.PerspectiveCamera(),reflectM=new T.Matrix4()
const wU={t:time,refl:{value:bounce.texture},pv:{value:reflectM},base:{value:C(0x43543e)},fade:{value:C(0xb4bca1)},boat:{value:new T.Vector2(0,19)},skyCol:skyU.edge}
const stream=new T.ShaderMaterial({uniforms:wU,vertexShader:`
varying vec3 v;varying vec4 coord;uniform mat4 pv;
void main(){v=position;coord=pv*vec4(position,1.);gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}`,
fragmentShader:cloudNoise+`
uniform float t;uniform sampler2D refl;uniform vec3 base,fade,skyCol;uniform vec2 boat;
varying vec3 v;varying vec4 coord;
void main(){
 vec3 E=cameraPosition-v;float dist=length(E);E/=max(.001,dist);
 vec2 p=v.xz;vec2 d=p-boat;float wake=smoothstep(-8.,-1.,d.x)*(1.-smoothstep(0.,.55,d.x))*exp(-pow(abs(abs(d.y)-.26*(1.-d.x)),2.)*9.);
 float a=noise2(p*vec2(1.53,8.8)+vec2(t*.42,t*.68));float b=noise2(p*vec2(2.38,16.)-t*.71+a*.8);
 float c=noise2(p*vec2(4.,22.)+t*.61+a*2.);
 float f=noise2(p*.853-vec2(t*.38,0.));float w=sin(13.*length(d)+t*1.63)*wake;
 vec2 q=vec2(b-.5+.42*(f-.5),a-.5+.47*(b-.5)+.392*(c-.5)+.23*(f-.5)+w*.31);
 vec3 n=normalize(vec3(q.x*.091,1.,q.y*.186));
 float fres=.056+.94*pow(1.-max(0.,dot(E,n)),3.35);
 vec2 uv=coord.xy/coord.w*.5+.5;
 vec2 off=q*vec2(.013,.048)*mix(1.,.39,smoothstep(28.,80.,dist));
 vec3 r=texture2D(refl,clamp(uv+off,.003,.997)).rgb;
 float m=smoothstep(0.,.075,min(min(uv.x,1.-uv.x),min(uv.y,1.-uv.y)));
 r=mix(base,r,m*.94+.06);
 vec3 water=mix(base*(.64+.52*f+.16*a),r*.91,clamp( .22+.76*fres,0.,.956));
 water+=pow(max(0.,.52*q.y+.43*q.x+.44),13.)*skyCol*.13+wake*(.042+.06*c);
 gl_FragColor=vec4(mix(water,fade,smoothstep(48.,147.,dist)),1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}`})
const river=mesh(world,gridGeo(334,4,(u,v)=>{let x=(u-.5)*210;return [x,0,mix(shore(x)-.54,farBank(x)+.8,v)]}),stream,false)
let refPending=true,lastRefl=-10
function reflect(t){
 if(lab||cam.position.y<.01)return
 if(!refPending&&t-lastRefl<.11)return
 mirror.projectionMatrix.copy(cam.projectionMatrix);mirror.position.copy(cam.position);mirror.position.y*=-1
 let target=cam.getWorldDirection(V()).add(cam.position);target.y*=-1;mirror.up.copy(up).applyQuaternion(cam.quaternion);mirror.up.y*=-1;mirror.lookAt(target);mirror.updateMatrixWorld()
 const planeR=new T.Plane(up.clone(),0).applyMatrix4(mirror.matrixWorldInverse),p=new T.Vector4(...planeR.normal.toArray(),planeR.constant)
 const a=mirror.projectionMatrix.elements,q=new T.Vector4((Math.sign(p.x)+a[8])/a[0],(Math.sign(p.y)+a[9])/a[5],-1,(1+a[10])/a[14])
 p.multiplyScalar(2/p.dot(q));a[2]=p.x;a[6]=p.y;a[10]=p.z+1-.0004;a[14]=p.w
 reflectM.multiplyMatrices(mirror.projectionMatrix,mirror.matrixWorldInverse)
 river.visible=false;renderer.setRenderTarget(bounce);let upd=renderer.shadowMap.needsUpdate;renderer.shadowMap.needsUpdate=false
 renderer.render(scene,mirror);renderer.setRenderTarget(null);river.visible=true;renderer.shadowMap.needsUpdate=upd;refPending=false;lastRefl=t
}
const lights=[
 [[-38,34,31],0xffe7c9,4.07,0xe1f1ff,0xb9b5ae,1.56,0x448ac6,0xffe2b8,0xecf3ee,0xb4c5bc,.0093,0x344238,1.086],
 [[24,14,39],0xffae67,3.12,0xe1e4ff,0xd7987a,1.15,0x476888,0xffad71,0xffdf99,0xdec0a3,.0126,0x414534,1.04],
 [[-25,29,45],0xb9cfff,1.26,0xa8c5ff,0xb3a3b7,1.19,0x0b2148,0x6a8fa4,0x7093b9,0x526b83,.0148,0x183037,1.02]]
function sunlight(i){
 nightPower.value=[0,.312,1.34][i];for(let glow of flares)glow.material.opacity=[.065,.223,.46][i]
 phase=i;let [pos,scol,si,skyC,gr,hi,top,hz,cloud,fog,den,riv,exp]=lights[i]
 sun.position.set(...pos);sun.intensity=si;sun.color.set(scol)
 hemi.color.set(skyC);hemi.groundColor.set(gr);hemi.intensity=hi
 fill.color.set(i===2?0x9dbbeb:0xe9f1fd);fill.intensity=i===2?.18:.45
 skyU.sky.value.set(top);skyU.edge.value.set(hz);skyU.solar.value.copy(sun.position).normalize();skyU.cloud.value.set(cloud)
 scene.fog.color.set(fog);scene.fog.density=den;renderer.toneMappingExposure=exp;wU.base.value.set(riv);wU.fade.value.set(fog)
 for(let m of [wax,paper,distantLit,red,silk])m.emissiveIntensity=[.031,.28,1.75][i]*(m===paper?.65:m===distantLit?.88:1.83)
 hearth.intensity=[4,8,16][i]
 renderer.shadowMap.needsUpdate=true;refPending=true
}

