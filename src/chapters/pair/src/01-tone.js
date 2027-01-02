// Linear, multisampled scene pass. The depth pass shares its resolved texture with the colour pass.
function makePipeline(){
 const size=new T.Vector2(),hasFloat=renderer.extensions.has('EXT_color_buffer_float')
 const depth=new T.DepthTexture(1,1,T.UnsignedIntType)
 const buffer=new T.WebGLRenderTarget(1,1,{type:hasFloat?T.HalfFloatType:T.UnsignedByteType,depthTexture:depth,samples:Math.min(4,renderer.capabilities.maxSamples)})
 const ortho=new T.OrthographicCamera(-1,1,1,-1,0,2),post=new T.Scene()
 const pixel={value:new T.Vector2()},frustum={value:new T.Vector2()},focus={value:0},night={value:0}
 const shader=new T.ShaderMaterial({depthTest:false,depthWrite:false,uniforms:{pixel,frustum,night,focus,frameTex:{value:buffer.texture},depthTex:{value:depth}},
 vertexShader:'varying vec2 v; void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',
 fragmentShader:`
 varying vec2 v;uniform vec2 pixel,frustum;uniform sampler2D frameTex,depthTex;uniform float focus,night;
 float nd(vec2 p){float z=textureLod(depthTex,p,0.).r;return (.048*360.)/(360.-z*(360.-.048));}
 vec3 pt(vec2 p){return vec3((2.*p-1.)*frustum,-1.)*nd(p);}
 vec3 grad(vec3 A,vec3 B){return abs(A.z)<abs(B.z)?A:B;}
 float shadow(vec3 P){
   float z=-P.z;if(focus>.5||z>78.)return 1.;
   vec3 dx=grad(pt(v+vec2(pixel.x,0.))-P,P-pt(v-vec2(pixel.x,0.)));
   vec3 dy=grad(pt(v+vec2(0.,pixel.y))-P,P-pt(v-vec2(0.,pixel.y)));
   vec3 N=normalize(cross(dx,dy));float weight=0.;
   float angle=6.28318*fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))));
   vec2 dir=vec2(cos(angle),sin(angle));
   float rad=clamp(.52/(z*pixel.y*frustum.y*2.),5.,88.);
   for(int j=0;j<18;j++){
     float k=(float(j)+.75)/18.;dir=mat2(-.73737,-.67549,.67549,-.73737)*dir;
     vec3 delta=pt(v+dir*pixel*(1.75+rad*k*k))-P;
     float dd=dot(delta,delta);
     weight+=max(dot(N,delta)*inversesqrt(.000001+dd)-.084,0.)/(1.+dd*6.25);
   }
   return clamp(1.-weight*.161,.38,1.);
 }
 float noise(vec2 p){return fract(52.98*fract(dot(p,vec2(.06711,.00584))));}
 void main(){
 vec3 col=texture2D(frameTex,v).rgb;
 vec3 P=pt(v);float oc=shadow(P);
 vec3 bloom=vec3(0.);
 vec2 dir=vec2(1.,0.);
 for(int i=0;i<12;i++){
 dir=mat2(-.73737,-.67549,.67549,-.73737)*dir;
 vec3 l=texture2D(frameTex,v+dir*pixel*(float(i)*1.28+2.)).rgb;
 bloom+=min(max(l-.8,vec3(0.)),vec3(3.));
 }
 col*=oc;col+=(.0045+.014*night)*bloom;
 vec2 center=2.*v-1.; col*=1.-.116*dot(center,center);
 float lum=dot(col,vec3(.2126,.7152,.0722));
 col=mix(vec3(lum),col,.92);
 col+=vec3(.004,.006,.008);
 col*=mix(vec3(1.02,1.018,1.04),vec3(.96,1.,1.035),night);
 gl_FragColor=vec4(col,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 gl_FragColor.rgb+=.008*(noise(gl_FragCoord.xy)-.5);
 }`})
 const quad=new T.Mesh(new T.PlaneGeometry(2,2),shader);quad.frustumCulled=false;post.add(quad)
 return function(){
 renderer.getDrawingBufferSize(size)
 if(buffer.width!==size.x||buffer.height!==size.y)buffer.setSize(size.x,size.y)
 pixel.value.set(1/size.x,1/size.y);frustum.value.set(1/cam.projectionMatrix.elements[0],1/cam.projectionMatrix.elements[5]);focus.value=orthogonal?1:0;night.value=sunTime===2?1:0
 renderer.setRenderTarget(buffer);renderer.render(scene,cam);renderer.setRenderTarget(null);renderer.render(post,ortho)
 }
}
const film=CLASSROOM?function(){renderer.setRenderTarget(null);renderer.render(scene,cam)}:makePipeline()
