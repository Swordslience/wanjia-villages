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
// Loess ridges separated by branching ravines.
const crags=flat(0xffffff,{side:T.DoubleSide,vertexColors:true})
for(let n=0;n<4;n++){
 let g=gridGeo(496,42,(u,v)=>{
 let a=u*TA,r=92+96*n+v*(136+15*n),x=r*sin(a),z=r*cos(a)
 let ridge=1-abs(fb(x*.023,z*.021)*.56)
 let y=-38+sm(0,.84,v)*(43+20*n+ridge*20+fb(x*.009,z*.014)*11)
 y+=fb(x*.093,z*.071)*3.14+.643*fb(x*.35,z*.49)
 return [x,y,z,C(0x916437).lerp(C(0xedbe7e),sm(-.47,1.58,fb(x*.042,z*.065))).multiplyScalar(.84+.12*noise(x*2,z*2))]
 })
 mesh(wild,g,crags,false)
}
const lights=[
 [[-45,62,83],0xffe8c2,3.257,0xe0f1ff,0xb79582,1.415,0x498fc3,0xffefce,0xfff7e6,0xe2c6ac,.0061,1.09],
 [[72,38,84],0xffb76b,3.93,0xe0e4ff,0xb58466,1.25,0x516196,0xffa455,0xffdaad,0xeab783,.0057,1.077],
 [[-51,90,70],0x90bfff,.97,0x9cbdff,0x786981,.919,0x081731,0x545e93,0x7a8baf,0x4a5b88,.0062,1.18]]
function sunlight(i){
 phase=i;nightPower.value=[0,.36,1.776][i];fireLevel.value=[.48,.78,1.31][i]
 let [pos,scol,si,skyC,gr,hi,t,hz,cloud,fog,den,ex]=lights[i]
 sun.position.set(...pos);sun.intensity=si;sun.color.set(scol)
 hemi.color.set(skyC);hemi.groundColor.set(gr);hemi.intensity=hi
 fill.color.set(i===2?0x9bb2ff:0xfff6e9);fill.intensity=i===2?.134:.277
 skyU.sky.value.set(t);skyU.edge.value.set(hz);skyU.solar.value.copy(sun.position).normalize();skyU.cloud.value.set(cloud)
 scene.fog.color.set(fog);scene.fog.density=den;renderer.toneMappingExposure=ex
 for(let m of [wax,paper,distantLit,silk,litFar,nightWindows])m.emissiveIntensity=[.075,.417,2.336][i]*(m===nightWindows?.384:m===paper?.54:m===silk?.72:m===wax?2.2:1.1)
 hearth.intensity=[1.94,4.4,6.8][i]
 renderer.shadowMap.needsUpdate=true
}

