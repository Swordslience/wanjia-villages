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
const mountMat=flat(0xffffff,{vertexColors:true,side:T.DoubleSide})
mountMat.onBeforeCompile=s=>{
 s.vertexShader='varying vec3 mountainPos;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n mountainPos=position;')
 s.fragmentShader=cloudNoise+'\nvarying vec3 mountainPos;\n'+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
 vec2 coord=vec2(mountainPos.z+mountainPos.x*.82,mountainPos.y-.22*mountainPos.x+.18*mountainPos.z);
 float crowns=fractal(mountainPos.xz*.838+vec2(.17,-.09)*mountainPos.y);float folds=fractal(mountainPos.xz*.13+3.53);
 float treeLine=smoothstep(.14,.83,crowns+.45*(folds-.55));
 diffuseColor.rgb*=vec3(.68,.86,.89)*(.21+1.17*treeLine);
 diffuseColor.rgb+=vec3(.006,.011,.009)*smoothstep(.64,.9,folds);
 `)
}
for(let j=0;j<4;j++){
 let geo=gridGeo(420,45,(u,v)=>{
 let a=u*TA,r=125+j*84+v*143,h=fb(4*cos(a)+j*8,4*sin(a))*.41+.83
 let x=cos(a)*r,z=sin(a)*r+9,w=abs(sin(a))
 let y=-6+sm(0,.92,v)*((j+1)*19+45)*(.35+.58*h)+v*(6*fb(x*.051,z*.051)+2.42*fb(x*.174,z*.174))
 y+=sm(.23,.85,v)*52*w+.78*v*fb(x*1.83,z*1.83)
 let col=C(0x203d32).lerp(C(0x79904a),sm(-.72,1.5,fb(x*.35,z*.35))*.71).multiplyScalar(rr(.7,1.11))
 return [x,y,z,col]
 })
 mesh(wild,geo,mountMat,false)
}
