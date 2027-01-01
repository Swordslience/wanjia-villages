const atm={time,nightPower,sunDir:{value:V()},topSky:{value:C(0x5692c7)},horizon:{value:C(0xfff4e7)},sunTint:{value:C(0xffd294)},veil:{value:C(0xf3f5ff)}}
const sky=mesh(scene,new T.SphereGeometry(575,42,27),new T.ShaderMaterial({
 side:T.BackSide,depthWrite:false,uniforms:atm,
 vertexShader:`varying vec3 ray;void main(){ray=position;gl_Position=projectionMatrix*viewMatrix*vec4(cameraPosition+position,1.); }`,
 fragmentShader:`varying vec3 ray;uniform vec3 topSky,horizon,sunDir,sunTint,veil;uniform float time,nightPower;
 float hash(vec2 p){vec3 p3=fract(vec3(p.xyx)*.1031);p3+=dot(p3,p3.yzx+33.33);return fract((p3.x+p3.y)*p3.z);}
 float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+1.),f.x),f.y);}
 float fractal(vec2 p){float a=.52,x=0.;for(int i=0;i<5;i++){x+=a*ns(p);p=mat2(1.73,-1.1,1.1,1.73)*p+5.4;a*=.5;}return x;}
 void main(){
 vec3 d=normalize(ray);float y=max(d.y,0.),ds=length(d-sunDir);
 vec3 col=mix(horizon,topSky,1.-exp(-5.1*y));
 float s=exp(-3.*ds);col+=sunTint*(.9*s+.83*exp(-12.*ds)+2.35*exp(-42.*ds)+7.*(1.-smoothstep(.016,.019,ds)));
 if(d.y>0.){
 vec2 p=d.xz/(.086+y)*vec2(1.2,3.0)+vec2(time*.005,0.);
 float w=fractal(p*.73+fractal(.22*p));
 float cloud=smoothstep(.515,.851,w)*smoothstep(.025,.19,y);
 col=mix(col,veil*(1.22-.42*w)+sunTint*1.2*s,cloud*(.74-.52*nightPower));
 if(nightPower>.1){
 vec2 st=d.xz*462./(y+.96);
 float lum=hash(floor(st));
 col+=smoothstep(.981,1.,lum)*exp(-21.*dot(fract(st)-.5,fract(st)-.5))*vec3(.8,.89,1.1)*(1.-cloud*.85)*smoothstep(.04,.32,y);
 vec2 a=d.xz/(y+.038);a.x+=time*.016;
 float curve=a.y+.6*sin(a.x*2.+time*.066)+.45*sin(a.x*4.2)+.9*fractal(a*.87);
 float band=smoothstep(-4.,-3.17,curve)*exp(-1.18*abs(curve+3.45));
 float wave=.18+.8*ns(vec2(a.x*25.+curve*1.34,time*.07))+.35*ns(vec2(a.x*122.+curve,0.));
 col+=band*wave*mix(vec3(.018,.385,.242),vec3(.14,.026,.33),smoothstep(-3.41,-2.5,curve))*(1.-cloud);
 }}
 gl_FragColor=vec4(col,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`}),false)
sky.renderOrder=-10;sky.frustumCulled=false
let hourId=0
function sunlight(i){
 hourId=i
 const [dir,sc,power,hc,gc,hp,skyC,haze,tint,cloud,hFog]=[
 [[-4.25,2.46,5.08],0xffe2ba,2.36,0xb5d7ff,0x747e9b,1.38,0x2665a9,0xf4e4d2,0xffe4c6,0xe6efff,0xb7d1ed],
 [[-4.81,1.13,-5.86],0xffae6b,3.89,0xc4d0ff,0x8e7288,1.18,0x6966a9,0xe2a597,0xff9556,0xf8bfbe,0xe3b9b9],
 [[5.36,3,-3.5],0x87b9ff,.54,0x70b0ea,0x484880,.73,0x070e29,0x25447a,0x749fea,0x2a4b7d,0x233b65]
 ][i]
 nightPower.value=+(i===2);sun.color.set(sc);sun.intensity=power;hemi.color.set(hc);hemi.groundColor.set(gc);hemi.intensity=hp;fill.color.set(hc);fill.intensity=hp*.134;fill.position.set(1,2.3,-3)
 atm.sunDir.value.set(...dir).normalize();sun.position.copy(atm.sunDir.value).multiplyScalar(39).add(sun.target.position)
 atm.topSky.value.set(skyC);atm.horizon.value.set(haze);atm.sunTint.value.set(tint).multiplyScalar(i===2?.22:1);atm.veil.value.set(cloud)
 scene.fog.color.set(hFog);scene.fog.density=.0078
 renderer.shadowMap.needsUpdate=true
 for(let j=0;j<3;j++)$('sun'+j).setAttribute('aria-pressed',i===j)
}
const frost=new T.BufferGeometry(),flakes=[]
for(let i=0;i<1760;i++) flakes.push(rr(-12,12),rr(0,8),rr(-12,12))
frost.setAttribute('position',new T.Float32BufferAttribute(flakes,3))
const flurry=new T.Points(frost,new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{time,nightPower},
vertexShader:`uniform float time;varying float alpha;void main(){
 vec3 p=position;
 p.x=mod(p.x+time*.79+sin(2.3*p.z+time)*.14+12.,24.)-12.;
 p.y=mod(p.y-time*(.37+.18*sin(p.z)),8.);
 vec4 a=modelViewMatrix*vec4(p,1.);
 gl_Position=projectionMatrix*a;
 gl_PointSize=clamp(8./-a.z,1.,5.);
 alpha=smoothstep(2.45,3.1,length(p.xz))*smoothstep(0.,.48,p.y)*smoothstep(.49,2.5,-a.z);
}`,fragmentShader:`varying float alpha;uniform float nightPower;void main(){
 gl_FragColor=vec4(.94,.975,1.,(.69-.37*nightPower)*alpha*(1.-smoothstep(.17,.5,length(gl_PointCoord-.5))));}`}))
world.add(flurry)


