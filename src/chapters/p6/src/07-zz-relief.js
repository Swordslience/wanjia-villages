// Shallow relief only on selected opaque hero materials. Heights share UVs with the three original scans.
function addSurfaceRelief(m,asset,depth){
 if(CLASSROOM)return
 const mapHeight=tex(asset+'_height'),prior=m.onBeforeCompile,cache=m.customProgramCacheKey()
 mapHeight.anisotropy=2
 m.userData.relief=asset
 m.customProgramCacheKey=()=>cache+'-pom-'+asset+'-'+depth
 m.onBeforeCompile=s=>{
  prior(s)
  s.uniforms.wjHeight={value:mapHeight};s.uniforms.wjDepth={value:depth}
  s.fragmentShader='uniform sampler2D wjHeight; uniform float wjDepth;\n'+s.fragmentShader.replace('#include <map_fragment>',`
   vec2 wjUV=vMapUv;
   vec3 wjPx=dFdx(-vViewPosition),wjPy=dFdy(-vViewPosition);
   vec2 wjUx=dFdx(vMapUv),wjUy=dFdy(vMapUv);
   vec3 wjN=cross(wjPx,wjPy);
   float wjLen=length(wjN),wjD=length(vViewPosition);
   wjN/=max(1.e-11,wjLen);
   vec3 wjV=vViewPosition/max(.001,wjD);
   float wjDot=dot(wjN,wjV);
   float wjFade=(1.-smoothstep(3.8,9.,wjD))*smoothstep(.085,.28,wjDot);
   if(wjFade>.002 && wjLen>1.e-11){
    // Invert the projected surface Jacobian. Depth stays in metres on rotated or nonuniform UV charts.
    vec2 wjRay=(wjUx*dot(wjV,cross(wjPy,wjN))+wjUy*dot(wjV,cross(wjN,wjPx)))*(wjFade*wjDepth/(max(.22,wjDot)*wjLen));
    wjRay*=min(1.,.027/max(1.e-7,length(wjRay)));
    float wjSteps=floor(mix(15.,8.,wjDot));
    float wjT=0.,wjPrev=1.,wjGap=1.;
    for(int wjI=0;wjI<=15;wjI++){
     vec2 wjAt=vMapUv+wjRay*(.5-wjT);
     wjGap=1.-textureGrad(wjHeight,wjAt,wjUx,wjUy).r-wjT;
     if(wjGap<=0.||wjT>=1.)break;
     wjPrev=wjGap;wjT+=1./wjSteps;
    }
    wjT-=clamp(-wjGap/max(.00001,wjPrev-wjGap),0.,1.)/wjSteps;
    wjUV+=wjRay*(.5-wjT);
   }
   #define vMapUv wjUV
   #define vNormalMapUv wjUV
   #define vRoughnessMapUv wjUV
   #include <map_fragment>
  `)
 }
}

addSurfaceRelief(chalk,'M21',.017)
addSurfaceRelief(field,'M14',.026)
