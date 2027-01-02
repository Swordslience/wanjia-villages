let reflectionPass=()=>{}
function basin(){
 const RT=new T.WebGLRenderTarget(CLASSROOM?512:1024,CLASSROOM?512:1024,{type:renderer.extensions.has("EXT_color_buffer_float")?T.HalfFloatType:T.UnsignedByteType,minFilter:T.LinearFilter,magFilter:T.LinearFilter}),mirror=new T.PerspectiveCamera(),pv=new T.Matrix4()
 let planeY=.172
 const m=new T.ShaderMaterial({uniforms:{interior:{value:RT.texture},pv:{value:pv},pulse:time,night:coastTime},
 vertexShader:`uniform mat4 pv;varying vec4 sampleAt;varying vec3 world;
 void main(){vec4 a=modelMatrix*vec4(position,1.);world=a.xyz;sampleAt=pv*a;gl_Position=projectionMatrix*viewMatrix*a;}`,
 fragmentShader:`uniform sampler2D interior;uniform float pulse,night;varying vec4 sampleAt;varying vec3 world;
 void main(){vec2 p=world.xz;float t=pulse;
 float w=sin(p.y*41.+3.*sin(8.*p.x+t)+t*1.5)+.63*sin(p.x*27.-t+sin(17.*p.y))+sin(p.y*87.+p.x*8.+t*2.);
 vec2 uv=sampleAt.xy/sampleAt.w*.5+.5+vec2(.00095,.0019)*w;
 float f=1.-max(dot(normalize(cameraPosition-world),vec3(0.,1.,0.)),0.);
 vec3 r=texture2D(interior,uv).rgb,c=vec3(.011,.244,.237)*(.93+.052*w);
 c*=night>1.5?.171:1.;
 gl_FragColor=vec4(mix(c,r,.27+.61*pow(f,2.33)),1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`})
 let water=mesh(new T.PlaneGeometry(2.38,4.99),m,0,planeY,5.19)
 water.rotation.x=-pi/2;water.castShadow=water.receiveShadow=false
 let lastMatrix=new T.Matrix4(),lastProj=new T.Matrix4(),lastLit=-1
 reflectionPass=()=>{
 water.visible=!lab
 if(lab||!wCourt.visible||cam.position.y<.3)return
 cam.updateMatrixWorld(true)
 if(cam.matrixWorld.equals(lastMatrix)&&lastProj.equals(cam.projectionMatrix)&&lastLit===sunTime&&!renderer.shadowMap.needsUpdate)return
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
function waterGarden(){
 layer(wCourt,()=>{
 box(peacock,0,.064,5.19,2.716,.103,5.294)
 basin()
 fence(0,5.19,2.781,5.376)
 for(let s of sides){
 for(let i=0;i<16;i++){
 box(ivory,s*1.304,.121,2.677+.335*i,.234,.185,.33)
 box(i%2?inkBlue:peacock,s*1.425,.119,2.677+.335*i,.021,.123,.332)
 }
 for(let i=-4;i<=4;i++)box(ivory,i*.265,.121,5.19+2.593*s,.262,.185,.212)
 for(let k of [3.158,7.138]){
 let x=s*4.259
 box(mortar,x,.049,k,2.22,.184,2.351)
 for(let j of sides){
 box(sandstone,x+j*1.141,.153,k,.153,.252,2.428)
 box(honeyBrick,x,.162,k+j*1.167,2.345,.23,.136)
 }
 fence(x,k,2.389,2.478)
 tree(x,k,k>5?3.478:3.197,false)
 for(let i=0;i<14;i++){
 let X=x+between(-.929,.946),Z=k+between(-1.002,1.041)
 fan(X,.128,Z,between(.235,.442))
 if(i%2===0)wildflowers(X,.123,Z,.21,8,[0xc84943,0xd7786b,0xfbda7a,0xfff5d7])
 if(i%4===1)natural('M01',1,X,.091,Z,.58,0x8baf5e,1.33)
 }
 }
 for(let z of [1.628,5.143,8.914])potFlowers(5.752*s,.027,z,.61)
 potFlowers(2.768*s,.351,.386,.537)
 }
 })
}
function gardenRooms(){
 layer(nearRooms,()=>{
 for(let s of sides)place(6.687*s,0,5.212,-s*pi/2,()=>{
 for(let i=-1.5;i<=1.5;i++)cellFacade(i*2.638,0,2.643,3.866)
 smallRoof(3.967,0,-1.419,10.75,3.117)
 box(stucco,0,1.834,-2.18,10.7,3.749,1.314)
 })
 place(0,0,10.681,pi,()=>{
 for(let i=-2;i<=2;i++)cellFacade(i*2.712,0,2.718,4.792,true)
 smallRoof(4.875,0,-1.393,18.871,3.4)
 box(sandstone,0,2.214,-1.961,18.878,4.468,1.781)
 })
 })
 layer(wing,()=>{
 for(let s of sides){
 cellFacade(s*5.096,0,2.96,4.562,true)
 smallRoof(4.589,6.637*s,-2.394,5.96,5.162)
 box(sandstone,s*6.518,2.227,-2.743,5.982,4.491,4.425)
 box(stucco,s*8.097,2.228,0,3.181,4.58,.401)
 }
 })
 layer(bottom,()=>{
 box(silt,0,-.103,5.238,13.662,.084,10.623)
 paths(0,5.218,13.28,10.624,23,.027)
 box(stucco,0,.147,-2.342,13.439,.415,5.348)
 box(stucco,0,.147,ez,3.059,.415,3.219)
 for(let j=0;j<3;j++)for(let k=-4;k<=4;k++){
 let y=.137+.108*j,z=1.118-.317*j
 box(ivory,k*.607,y-.072,z,.606,.143,.344)
 box(honeyBrick,k*.607,y-.059,z+.174,.604,.077,.014)
 }
 box(stucco,0,.144,.326,6.887,.415,.391)
 })
}
function summerRoom(){
 layer(fittings,()=>{
 carpetFace(0,.359,-2.229,3.913,3.812,inkBlue)
 for(let s of sides)place(s*2.537,0,-2.383,s*pi/2,()=>{
 box(weave,0,.481,0,3.964,.225,.756)
 for(let j=0;j<5;j++){
 let x=(j-2)*.783
 soft(j%2?cobalt:vermilion,x,.701,0,.773,.214,.725)
 soft(j%2?rust:peacock,x,1.022,-.262,.734,.483,.184)
 for(let q of sides)box(ochre,x+.262*q,.803,0,.024,.016,.711)
 put('disc',j%2?indigo:silk,x,1.023,-.16,.229,.229,1)
 }
 fence(0,0,3.997,.817)
 })
 let X=-1.351,Z=-2.897
 post(wood,X,.56,Z,.16,.41);post(heartWood,X,.402,Z,.489,.094)
 post(brass,X,.774,Z,.859,.036);ring(brass,X,.792,Z,.918,.184)
 vessel(X,.794,Z,.439,1,glaze,true)
 for(let j of [0,1,2])vessel(X+.276*cos(j*2.094),.793,Z+.278*sin(j*2.094),.128,3,ivory)
 fence(X,Z,.827,.82);ao(X,.404,Z,1.164,1.147)
 for(let s of sides){layer(roofVault,()=>lampGlass(s*2.157,2.517,-1.027,4.686));vessel(s*1.847,.362,-4.123,.694,1,glaze,true)}
 reflectLight(0,2.711,-2.021,10.481,7.763);reflectLight(0,2.806,-6.23,4.788,4.248)
 reflectLight(0,7.255,-6.23,5.973,6.943)
 localLight(.164,2.672,6.283,8.3,9,0)
 })
}
function build(){
 focusPoint.set(0,4.211,.458);windTower();vault();gardenRooms();summerRoom();waterGarden();makeFlow()
 layer(outside,()=>{
 levelField('M14',170,21,0xfad9aa);folds(12.314,[0xa87b62,0xb79778,0xb89e8f],34)
 for(let i=0;i<64;i++){
 let a=i*2.4,r=between(17,32),x=sin(a)*r,z=cos(a)*r,w=between(4.21,8.262),h=between(2.743,5.331)
 box(adobe,x,h*.5,z,w,h,w)
 for(let s of sides){box(adobe,x,h+.126,z+s*(w-.175)/2,w,.329,.175);box(adobe,x+s*(w-.175)/2,h+.126,z,.174,.327,w)}
 for(let v of sides)for(let k of [-1,0,1]){box(wood,x+k*w*.23,h*.557,z+v*w*.501,.643,1.208,.055);box(silt,x+k*w*.23,h*.557+.675,z+v*w*.514,.893,.138,.231)}

 if(i%5===0)ball(sandstone,x,h,z,w*.75,h*.638,w*.75)
 else if(i%8===0)tree(x,z+4,6.037,false)
 }
 })
}
const isStreet=(x,z)=>z>1.256,eye=()=>1.568,walkHeight=(x,z)=>.028+.326*(1-sm(.399,1.291,z))
function free(x,z){
 if(!clearPath(x,z))return false
 if(z>1.446)return abs(x)<6.106&&z<10.072
 if(z>.283)return abs(x)<2.539
 if(z> -4.293)return abs(x)<2.609
 return abs(x)<.978&&z> -7.166
}
function where(x,z){return z>1.323?'庭院':z>.301?'台阶':z> -4.564?'夏厅':'风塔下室'}
