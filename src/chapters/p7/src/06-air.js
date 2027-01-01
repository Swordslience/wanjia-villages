const cloudNoise=`
float hash(vec2 p) {vec3 p3=fract(vec3(p.xyx)*.1031);p3+=dot(p3,p3.yzx+33.33);return fract((p3.x+p3.y)*p3.z);}
float noise2(vec2 p){vec2 i=floor(p);vec2 f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
float fractal(vec2 uv){float v=0.,w=.53;for(int i=0;i<5;i++){v+=w*noise2(uv);uv=mat2(1.58,1.23,-1.23,1.58)*uv+4.2;w*=.5;}return v;}`
const skyU={sky:{value:C(0x6187a2)},edge:{value:C(0xffe3b7)},cloud:{value:C(0xfff1ce)},solar:{value:V()},t:time}
const sky=new T.Mesh(new T.SphereGeometry(775,40,28),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,uniforms:skyU,vertexShader:`varying vec3 w;void main(){w=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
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
world.add(sky)
const bounceSun=new T.PointLight(0xfff3db,31,10.7,1.94),bounceGate=new T.PointLight(0xe2f1ff,10.35,5.6,1.89)
bounceSun.position.set(-.454,4.88,-.533);house.add(bounceSun)
bounceGate.position.set(-1.637,4.99,15.431);world.add(bounceGate)
const solarT={value:.395}
function direct(t){
 solarT.value=t
 sun.position.set((t-.5)*132,87,14+11*sin(pi*t))
 skyU.solar.value.copy(sun.position).normalize()
 renderer.shadowMap.needsUpdate=true
}
function sunlight(i){
 phase=i;nightPower.value=[.038,.25,1.482][i]
 direct([.397,.178,.71][i])
 if(i===1)sun.position.set(-81,51,48)
 if(i===2)sun.position.set(71,101,21)
 skyU.solar.value.copy(sun.position).normalize()
 sun.intensity=[4.12,3.521,.671][i];sun.color.set([0xffeed1,0xffb869,0xa4c8ff][i])
 hemi.color.set([0xc5daff,0xdedcff,0x89b4ff][i]);hemi.groundColor.set([0xd4bc9e,0xd5a285,0xbd8e7a][i]);hemi.intensity=[1.512,1.214,.642][i]
 fill.color.set(i===2?0xbbeaff:0xffe8c9);fill.intensity=i===2?.126:.286
 skyU.sky.value.set([0x478ab9,0x556893,0x0f2040][i]);skyU.edge.value.set([0xfff4d9,0xffaf75,0x6a7fa7][i]);skyU.cloud.value.set([0xfdf8ee,0xffc299,0x415276][i])
 scene.fog.color.set([0xd6e2e3,0xffd5ac,0x415679][i]);scene.fog.density=.0112
 renderer.toneMappingExposure=[1.137,1.167,1.211][i]
 silk.emissiveIntensity=[.099,.538,2.114][i]
 ricePaper.emissiveIntensity=[.04,.32,1.51][i];hearth.position.set(0,2.56,-5.373);hearth.intensity=[2.84,4.78,12.794][i];bounceSun.intensity=[27.2,16.5,3.6][i];bounceGate.intensity=[10.38,6.4,3.61][i]
 opening.value=1
 renderer.shadowMap.needsUpdate=true
}

