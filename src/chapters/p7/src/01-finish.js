const frame=group(house,'三开间木构'),walls=group(house,'封火山墙'),roof=group(house,'四面屋坡'),court=group(house,'天井石作'),room=group(house,'厅堂'),garden=group(world,'石榴前院'),entry=group(garden,'青砖门罩'),rain=group(house,'四水归堂'),street=group(world,'临巷短墙')
const graphite=0x89929a,ash=0xbab9b5,ink=0x746c67,teak=0xe4b28b,bronze=0xd1a75d
const porcelain=std(0xfffcf5,{roughness:.28}),blue=std(0x264774,{roughness:.35}),wet=std(0x6c8175,{metalness:.075,roughness:.35,transparent:true,opacity:.214}),ricePaper=std(0xffe8bd,{side:T.DoubleSide,emissive:0xffab54}),dark=std(0x292526),stucco=pbr('M21',1.04,.27,.94),ashlar=pbr('bj_city_brick',1.04,.85),carve=std(0xffffff,{roughness:.72}),patio=pbr('bj_flagstone',1.1,.46,.64)
grain(ashlar,false,'vec2(1.54,1.307)');grain(stucco,false,'vec2(2.74,2.31)');grain(patio,false,'vec2(2.48,2.48)')
const chisel=paint(512,(c,s)=>{
 let pixels=c.createImageData(s,s),a=pixels.data
 for(let i=0;i<s*s;i++){let x=i%s,y=i>>9,h=128+floor(73*noise(x*.17,y*.17)+31*noise(x*.41,y*.41)+26*noise(x*.067,y*.067))
 a[i*4]=a[i*4+1]=a[i*4+2]=h;a[i*4+3]=255}
 c.putImageData(pixels,0,0)
})
chisel.colorSpace=T.NoColorSpace;chisel.wrapS=chisel.wrapT=T.RepeatWrapping
carve.bumpMap=chisel;carve.bumpScale=.006;carve.color.set(0x898e93)
// Indirect light fades with the distance to the well, and under the timber galleries.
const opening={value:1},rainU={value:0}
function shadeRoom(m,kind=''){
 const base=m.onBeforeCompile,key=m.customProgramCacheKey()
 m.customProgramCacheKey=()=>key+'np-'+m.id
 m.onBeforeCompile=s=>{
 base(s);Object.assign(s.uniforms,{opening,rainU,nightPower,stoneGrain:{value:chisel}})
 const loc='varying vec3 vPlace;\n'
 s.vertexShader=loc+s.vertexShader.replace('#include <project_vertex>',`#include <project_vertex>
 #ifdef USE_INSTANCING
 vPlace=(modelMatrix*instanceMatrix*vec4(transformed,1.)).xyz;
 #else
 vPlace=(modelMatrix*vec4(transformed,1.)).xyz;
 #endif`)
 let colour=kind==='lime'?`
 vec2 p=vec2(vPlace.x+vPlace.z,vPlace.y);
 float ran=texture2D(stoneGrain,p*.062).r;
 float t=texture2D(stoneGrain,p*vec2(.194,.016)).r;
 float cloud=texture2D(stoneGrain,p*.017).r;
 float weather=0.55*ran+.23*t+.22*cloud;
 float w=1.-smoothstep(.29,1.7,p.y+.91*weather-.49);
 float fleck=max(smoothstep(.547,.821,weather),1.-smoothstep(.186,.379,weather));
 float dirt=clamp(.55*w+.47*fleck+.16*abs(t-.5),0.,.85);
 float g=dot(diffuseColor.rgb,vec3(.3,.5,.2));
 diffuseColor.rgb=vec3(.987,.957,.876)*(.716+g*.175+(weather-.45)*.31)*mix(vec3(1.),vec3(.22,.241,.21),dirt);
 `:kind==='carved'?`float aoC=texture2D(stoneGrain,(vPlace.xy+vPlace.z*.54)*.31).r;diffuseColor.rgb*=.62+.76*aoC;`:kind==='wood'?`
 vec2 fib=vec2(vMapUv.x*2.19,vMapUv.y*.218);
 float groove=texture2D(stoneGrain,fib).r;
 float ring=(vMapUv.x+.012*groove+.065*texture2D(stoneGrain,fib*.127).r)*75.;
 float visibility=1.-smoothstep(.21,.92,fwidth(ring));
 float pores=smoothstep(.57,.92,groove);
 diffuseColor.rgb*=1.124-.34*pores-.19*smoothstep(.71,.956,fract(ring))*visibility;
 `:kind==='stone'?`
 float g=dot(diffuseColor.rgb,vec3(.33,.48,.19));
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.914,.97,1.0)*g,.83);
 `:''
 s.fragmentShader=loc+'uniform float opening,rainU; uniform sampler2D stoneGrain;\n'+(m===timber?'':'uniform float nightPower;\n')+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
 ${colour}
 `).replace('#include <opaque_fragment>',`
 vec3 q=vPlace;
 vec2 wall=vec2(abs(q.x)-5.64,abs(q.z+.88)-7.452);
 float inside=(1.-smoothstep(-.18,.07,max(wall.x,wall.y)))*(1.-smoothstep(6.35,7.11,q.y));
 float rad=length(max(abs(q.xz)-vec2(2.196,1.42),0.));
 float courtLight=exp(-.46*rad);
 float ingress=exp(-.67*length(vec2(q.x,6.56-q.z)));
 float albedo=.303+.638*courtLight+.51*ingress;
 float under=1.-.34*(1.-smoothstep(.01,.53,abs(3.71-q.y)))*smoothstep(.15,1.,rad);
 float bounce=opening*(.884*albedo+.137)*under;
 outgoingLight*=mix(vec3(1.),vec3(1.035,1.,.98)*min(1.12,bounce),inside);
 outgoingLight+=inside*diffuseColor.rgb*vec3(.97,.8,.61)*(.118+.094*courtLight)*opening;
 float gate=exp(-.96*length(vec3(abs(q.x)-1.54,q.y-2.3,q.z-12.87)));
 float veranda=exp(-.74*length(vec3(abs(q.x)-2.22,q.y-2.69,abs(q.z)-1.91)));
 float hall=exp(-.71*length(vec3(q.x,q.y-2.5,q.z+5.12)));
 float door=exp(-.91*length(vec3(abs(q.x)-1.74,q.y-2.48,q.z-6.96)));
 outgoingLight+=diffuseColor.rgb*vec3(1.,.39,.102)*nightPower*(gate*2.82+veranda*2.36+hall*3.6+door*3.41+.053*inside);
 #include <opaque_fragment>`)
 }}
for(let m of [wet,timber,brick,rock,slate,pave,archMat,clay,porcelain,ceramic,metal,carve,ashlar,stucco,patio,dark,blue,iron])shadeRoom(m,m===carve?'carved':m===stucco?'lime':m===timber?'wood':[rock,slate,pave,archMat,ashlar,patio].includes(m)?'stone':'')
const thin=new T.CylinderGeometry(.5,.5,1,9),lip=0xb3a896
function molding(g,x,y,z,w,h,d,c=ash,m=archMat){box(g,m,x,y,z,w,h,d,c,null,true)}
function panel(g,x,y,z,w,h,t=.24){
 box(g,stucco,x,y+h/2,z,w,h,t,0xffffff)
}
function baseStone(g,x,y,z,w,d,h=.42){
 box(g,ashlar,x,y+h*.5,z,w,h,d,0xbcb5a5)
 box(g,slate,x,y+h,z,w+.041,.074,d+.034,0xb9b7b2)
}
function onAxis(x,y,z,ang,fn){
 return (A,B,D)=>[x+A*cos(ang)+D*sin(ang),y+B,z-A*sin(ang)+D*cos(ang)]
}
function lin(g,m,p,q,r,c){span(g,m,p,q,r,c,thin)}
function ringXZ(g,x,y,z,r,c,m=ceramic,t=.89){add(g,ring,m,x,y,z,r,t,r,c)}
function rules(g,x,y,z,w,d,h,mat=slate,tone=ash){
 for(let s of [-1,1]){box(g,mat,x+s*(w*.5-.046),y,z,.092,h,d,tone);box(g,mat,x,y,z+s*(d*.5-.046),w-.18,h,.092,tone)}
}
