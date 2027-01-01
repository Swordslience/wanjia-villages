// Depth-driven ambient occlusion. Screen-space distances are measured in metres.
const target=new T.WebGLRenderTarget(1,1,{type:T.HalfFloatType,depthTexture:new T.DepthTexture(1,1,T.UnsignedIntType),samples:4}),
 aoTex=new T.WebGLRenderTarget(1,1,{format:T.RedFormat,depthBuffer:false}),
 flatCam=new T.OrthographicCamera(-1,1,1,-1,0,1),quadGeo=new T.PlaneGeometry(2,2)
const vars={tex0:{value:target.texture},dep:{value:target.depthTexture},visibility:{value:aoTex.texture},stepUV:{value:new T.Vector2()},inv:{value:new T.Matrix4()},factor:{value:1}}
const vs=`varying vec2 pos;
void main(){pos=uv;gl_Position=vec4(position.xy,0.,1.);}`
const pre=`varying vec2 pos;
uniform sampler2D tex0,dep,visibility;uniform mat4 inv;uniform float factor;uniform vec2 stepUV;
vec3 readAt(vec2 coord){
 vec4 q=inv*vec4(coord*2.-1.,textureLod(dep,coord,0.).r*2.-1.,1.);
 return q.xyz/q.w;
}
`
const occ=new T.Mesh(quadGeo,new T.ShaderMaterial({uniforms:vars,vertexShader:vs,fragmentShader:pre+`
void main(){
 vec3 q=readAt(pos);
 if(q.z < -39.){gl_FragColor=vec4(1.);return;}
 vec3 a=readAt(pos+vec2(stepUV.x,0))-q,b=q-readAt(pos-vec2(stepUV.x,0));
 vec3 c=readAt(pos+vec2(0,stepUV.y))-q,d=q-readAt(pos-vec2(0,stepUV.y));
 vec3 n=normalize(cross(abs(a.z)<abs(b.z)?a:b,abs(c.z)<abs(d.z)?c:d));
 float x=6.28318*fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
 vec2 v=vec2(cos(x),sin(x));
 float finalAO=0.;
 float r=min(.105,.318*factor/(-q.z));
 for(int i=0;i<22;i++){
  v=mat2(-.73737,.67549,-.67549,-.73737)*v;
  float s=(float(i)+.5)/22.;
  vec2 uv0=pos+(1.15+r/stepUV.y*s*s)*v*stepUV;
  vec3 dir=readAt(uv0)-q;
  float l=length(dir);
  finalAO+=max(0.,(dot(n,dir)-.0016)/max(.0001,l)-.069)*max(0.,1.-l/.48);
 }
 gl_FragColor=vec4(clamp(1.-finalAO*.121,.216,1.));
}`}))
const result=new T.Mesh(quadGeo,new T.ShaderMaterial({uniforms:vars,vertexShader:vs,fragmentShader:pre+`
void main(){
 float z=readAt(pos).z, a=0.,b=0.;
 for(int i=-2;i<=2;i++)for(int j=-2;j<=2;j++){
  vec2 dx=vec2(float(i),float(j)),u=pos+dx*stepUV;
  float w=1./((1.+dot(dx,dx)*.312)*(1.+abs(z-readAt(u).z)*54.));
  a+=w*texture2D(visibility,u).r;b+=w;
 }
 vec3 col=texture2D(tex0,pos).rgb;
 gl_FragColor=vec4(col*pow(a/max(b,.0001),1.27),1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}`}))
const pix=new T.Vector2()
renderer.info.autoReset=false
function drawRoom(){
 renderer.getDrawingBufferSize(pix)
 if(target.width!==pix.x||target.height!==pix.y){
 target.setSize(pix.x,pix.y);aoTex.setSize(pix.x,pix.y);vars.stepUV.value.set(1/pix.x,1/pix.y)
 }
 vars.factor.value=.5*cam.projectionMatrix.elements[5]
 vars.inv.value.copy(cam.projectionMatrixInverse)
 renderer.info.reset()
 renderer.setRenderTarget(target);renderer.render(scene,cam)
 const prev=renderer.clippingPlanes;renderer.clippingPlanes=[]
 renderer.setRenderTarget(aoTex);renderer.render(occ,flatCam)
 renderer.setRenderTarget(null);renderer.render(result,flatCam)
 renderer.clippingPlanes=prev
}
