
const pale=pbr('M21',1.62,.3,.9);pale.side=T.DoubleSide;pale.vertexColors=true
const brick=pbr('bj_flagstone',1.43,.326,.832)
grain(brick,false,'vec2(3.26)')
{
const uv=brick.onBeforeCompile
brick.onBeforeCompile=s=>{uv(s);s.fragmentShader=fine+s.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
 vec2 p=vMapUv*vec2(8.,24.);p.x+=mod(floor(p.y),2.)*.5;vec2 d=abs(fract(p)-.5);
 diffuseColor.rgb*=.56+.56*hn(floor(p));
 diffuseColor.rgb+=vec3(.033,.03,.026)*smoothstep(.439,.497,max(d.x,d.y));
`)}
brick.customProgramCacheKey=()=>'brick'
}
for(let mat of [mud,pave,brick,pale,timber,boards,lime,slate,rock,cap,tile,clay,ceramic].slice(0)){
 const before=mat.onBeforeCompile,oldKey=mat.customProgramCacheKey()
 mat.customProgramCacheKey=()=>oldKey+' bounce'+mat.id
 mat.onBeforeCompile=s=>{
 before(s)
 s.uniforms.dusk=nightPower
 s.vertexShader='varying vec3 spot;\n'+s.vertexShader.replace('#include <project_vertex>',`#include <project_vertex>
 #ifdef USE_INSTANCING
 spot=(modelMatrix*instanceMatrix*vec4(transformed,1.)).xyz;
 #else
 spot=(modelMatrix*vec4(transformed,1.)).xyz;
 #endif
 `)
 s.fragmentShader='varying vec3 spot; uniform float dusk;\n'+s.fragmentShader.replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
 vec3 po=spot;float radius=length(po.xz);float inside=1.-smoothstep(35.,36.,radius);
 vec3 light0=po-vec3(0.,2.3,-2.71);
 float court=1./(1.+.22*dot(light0,light0));
 float portal=exp(-.17*abs(po.x)-.23*abs(po.y-2.25)-.35*abs(po.z-36.5));
 float band=exp(-1.31*abs(radius-29.6)-1.03*abs(mod(po.y+.716,3.)-1.5));
 float gap=smoothstep(.15,1.43,mod(max(.01,po.y-.62),3.));
 float mask=1.-smoothstep(38.,41.,radius);
 float lift=(.042+.096*gap)*inside+.27*court;
 totalEmissiveRadiance+=diffuseColor.rgb*(vec3(1.,.773,.602)*lift*mask+vec3(1.,.318,.057)*dusk*(portal*1.85+.49*court+band*.836));
 `)
 }
}


