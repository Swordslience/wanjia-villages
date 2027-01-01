let reflectionPass=()=>{}
function basin(){
 const RT=new T.WebGLRenderTarget(CLASSROOM?512:1024,CLASSROOM?512:1024,{type:renderer.extensions.has("EXT_color_buffer_float")?T.HalfFloatType:T.UnsignedByteType,minFilter:T.LinearFilter,magFilter:T.LinearFilter}),mirror=new T.PerspectiveCamera(),pv=new T.Matrix4()
 let planeY=-.257
 const m=new T.ShaderMaterial({uniforms:{interior:{value:RT.texture},pv:{value:pv},pulse:time,night:coastTime},
 vertexShader:`uniform mat4 pv;varying vec4 sampleAt;varying vec3 world;
 void main(){vec4 a=modelMatrix*vec4(position,1.);world=a.xyz;sampleAt=pv*a;gl_Position=projectionMatrix*viewMatrix*a;}`,
 fragmentShader:`uniform sampler2D interior;uniform float pulse,night;varying vec4 sampleAt;varying vec3 world;
 void main(){vec2 p=world.xz;float t=pulse;
 float w=sin(p.y*17.+3.*sin(8.*p.x+t)+t*1.5)+.63*sin(p.x*11.-t+sin(17.*p.y))+sin(p.y*87.+p.x*8.+t*2.);
 vec2 uv=sampleAt.xy/sampleAt.w*.5+.5+vec2(.00178,.0038)*w;
 float f=1.-max(dot(normalize(cameraPosition-world),vec3(0.,1.,0.)),0.);
 vec3 r=texture2D(interior,uv).rgb,c=vec3(.058,.165,.121)*(.93+.052*w);
 c*=night>1.5?.171:1.;
 gl_FragColor=vec4(mix(c,r,.35+.59*pow(f,2.33)),1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`})
 let water=mesh(new T.PlaneGeometry(345,345),m,0,planeY,0)
 water.rotation.x=-pi/2;water.castShadow=water.receiveShadow=false
 // During a continuous small orbit only, reproject the previous RT with its
 // own matrix. Never skip a cut, lighting/size change or the settled frame.
 const reflectedAt=vec(),reflectedQ=new T.Quaternion(),prevMove=new T.Matrix4()
 let skipped=0,stamp=0
 let lastMatrix=new T.Matrix4(),lastProj=new T.Matrix4(),lastLit=-1
 reflectionPass=()=>{
 water.visible=!lab
 if(lab||!outside.visible||cam.position.y<.3)return
 cam.updateMatrixWorld(true)
 if(cam.matrixWorld.equals(lastMatrix)&&lastProj.equals(cam.projectionMatrix)&&lastLit===sunTime&&!renderer.shadowMap.needsUpdate)return
 if(CLASSROOM){
  const now=performance.now()
  const small=lastLit===sunTime && lastProj.equals(cam.projectionMatrix) && !renderer.shadowMap.needsUpdate &&
   reflectedAt.distanceToSquared(cam.position)<.49 && reflectedQ.angleTo(cam.quaternion)<.035
  const moving=!prevMove.equals(cam.matrixWorld)
  prevMove.copy(cam.matrixWorld)
  if(small && moving && skipped<2 && now-stamp<48){
   ++skipped;awake=true;return
  }
  reflectedAt.copy(cam.position);reflectedQ.copy(cam.quaternion);stamp=now;skipped=0
 }
 lastMatrix.copy(cam.matrixWorld);lastProj.copy(cam.projectionMatrix);lastLit=sunTime
 let look=cam.getWorldDirection(vec()),u=vec(0,1,0).applyQuaternion(cam.quaternion)
 mirror.position.copy(cam.position);mirror.position.y=planeY*2-cam.position.y
 u.y*=-1;look.y*=-1;mirror.up.copy(u);mirror.lookAt(look.add(mirror.position));mirror.updateMatrixWorld(true)
 let P=mirror.projectionMatrix.copy(cam.projectionMatrix),a=P.elements
 // Oblique near plane, to exclude pavement below the water.
 let p=new T.Plane(vec(0,1,0),-planeY).applyMatrix4(mirror.matrixWorldInverse)
 let v=new T.Vector4(...p.normal.toArray(),p.constant),q=new T.Vector4((Math.sign(v.x)+a[8])/a[0],(Math.sign(v.y)+a[9])/a[5],-1,(1+a[10])/a[14])
 v.multiplyScalar(2/v.dot(q));a[2]=v.x;a[6]=v.y;a[10]=v.z+1;a[14]=v.w
 mirror.projectionMatrixInverse.copy(P).invert();pv.multiplyMatrices(P,mirror.matrixWorldInverse)
 water.visible=false;renderer.setRenderTarget(RT);renderer.render(scene,mirror);renderer.setRenderTarget(null);water.visible=true
 }
}

function skiff(){
 let hull=surface('timber',0x412d22,2.1,.644,.462)
 function tip(t,k){let a=t*2-1
 return [k*(1-a*a)*.531*(.846+.235*abs(k)),.19*a**4+.229*abs(k)**2+.293*abs(a)**7-.352,a*3.484]}
 geoSheet(hull,64,26,(u,v)=>tip(u,v*2-1))
 for(let s of sides){
 pathStick(samples(47,t=>tip(t,s)),.059,heartWood)
 for(let i=1;i<13;i++)pathStick(samples(9,q=>tip(i/13,s*q)),.033,log)}
 for(let z of [-1.38,0,1.38])box(smoked,0,-.121,z,.89,.061,.224)
 rod(log,-.49,-.021,-2.186,.51,.027,1.466,.064)
 box(wood,.48,.026,1.628,.177,.037,.565,0,.242)
}
function marsh(){
 basin()
 let land=surface('daub_wall',0xb39366,1,1,.864)
 geoSheet(land,128,197,(u,v)=>{
 let x=(u-.5)*20,z=(.5-v)*37+2.14,r=Math.pow((x/6.731)**4+((z-2.093)/13.456)**4,.25)
 let w=sm(.864,1.096,r+.013*sin(4*x+z)+.018*sin(1.21*z+x*.55))
 return [x,-.044-.586*w+.022*sin(4*x+sin(z*3))*cos(z*5),z,x/3,z/3,.98-w*.47+.065*cos(z+x*2)]})
 for(let j=0;j<41;j++){
 let a=j*2.398,r=between(23,65),x=r*sin(a),z=r*cos(a),big=rand()*6+3
 for(let i=0;i<26;i++)natural('reed_clump',0,x+between(-big,big),-.432,z+between(-1.65,1.65),between(.416,1.418),pick([0x859948,0xa9b753,0x778f3e]),1.31)
 if(j%4===1)palm(x,-.413,z,between(3.7,6.1))}
 for(let i=0;i<260;i++){
 let x=pick(sides)*between(5.73,8.132),z=between(-12.1,14.127)
 if(x>0&&z>-.33&&z<14.23)continue
 natural('reed_clump',0,x,-.344,z,between(.41,.933),pick([0xa4b554,0xccbf59,0x96b650]),1.38)}
 for(let s of sides)for(let j=0;j<18;j++){
 let x=s*between(4.168,5.74),z=between(-8.801,10.41)
 natural('reed_clump',0,x,-.122,z,between(.157,.376),0xc2c854,1.48)}
 for(let [x,z,h] of [[-5.23,-7.812,8.22],[-5.717,-5.216,6.11],[4.679,-9.193,6.65]])palm(x,-.277,z,h)
 place(7.985,0,5.773,.023,skiff)
 post(smoked,6.286,.23,9.459,.127,1.453);wrapJoint(6.286,.35,9.459,.156)
 pathStick([[6.33,.34,9.459],[7.21,.128,9.228],[8.059,.343,9.252]],.023,twine)
 for(let i=0;i<11;i++)box(board,6.447,-.009,5.196+i*.221,1.751,.135,.217,.02*rand(),.026*rand())
}