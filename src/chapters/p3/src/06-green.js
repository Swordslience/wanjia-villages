// Branches and leaves generated locally, alpha tested, with vertex-weighted movement.
function branches(kind){
 let tx=paint(768,(c,s)=>{
  c.scale(s/512,s/512);c.lineCap='round'
  function leaf(x,y,a,l,w,tone=1){
   c.save();c.translate(x,y);c.rotate(a)
   let v=clamp(floor(rr(140,257)*tone),50,255),gr=c.createLinearGradient(0,0,w,-l)
   gr.addColorStop(0,'rgb('+v*.37+','+v*.38+','+v*.29+')');gr.addColorStop(.62,'rgb('+v+','+v+','+v*.84+')');gr.addColorStop(1,'rgb('+v*.68+','+v*.74+','+v*.49+')')
   c.fillStyle=gr;c.beginPath();c.moveTo(0,0);c.bezierCurveTo(-w,-l*.35,-w*.61,-l*.67,0,-l);c.bezierCurveTo(w*.47,-l*.65,w,-l*.35,0,0);c.fill()
   c.strokeStyle='rgba(255,251,175,.34)';c.lineWidth=.95;c.beginPath();c.moveTo(0,0);c.lineTo(0,-l*.89);c.stroke();c.restore()
  }
  function twig(x,y,X,Y,w){c.strokeStyle='rgb(118,95,67)';c.lineWidth=w;c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.stroke()}
  if(kind==='willow'){
   for(let i=0;i<11;i++){let x=rr(67,446),y=rr(-116,0),a=rr(0,TA)
    let n=rr(19,33)
    for(let j=0;j<n;j++){let X=x+5*sin(a+j*.345),Y=y+rr(14,19);twig(x,y,X,Y,1.81);leaf(X,Y,pi+(j%2?1:-1)*rr(.39,1.23),rr(26,57),rr(4.3,7.2));x=X;y=Y}
   }
  }else if(kind==='grass'){
   for(let i=0;i<230;i++){let a=rr(-1.2,1.2),l=rr(111,381);leaf(256+rr(-173,173),512,a*.73,l,rr(3,11))}
  }else{
   function spray(x,y,a,l,n){let X=x+sin(a)*l,Y=y-cos(a)*l;twig(x,y,X,Y,n*1.58+.61)
    if(n>0)for(let j=-1;j<=1;j++){let t=j===0?1:.62;spray(mix(x,X,t),mix(y,Y,t),a+j*rr(.37,1.23)+rr(-.25,.25),l*rr(.52,.71),n-1)}
    else for(let j=0;j<7;j++){let u=j/7;leaf(mix(x,X,u),mix(y,Y,u),a+(j%2?1:-1)*rr(.13,1.39),rr(24,51),kind==='bamboo'?5:rr(9,17),.74+u*.39)}
   }
   for(let j=-1;j<=1;j++)spray(256,485,j*.57,rr(134,158),3)
  }
 })
 let m=flat(0xffffff,{map:tx,side:T.DoubleSide,alphaTest:.32,alphaToCoverage:true})
 m.onBeforeCompile=s=>{s.uniforms.tt=time;s.vertexShader='uniform float tt;\n'+s.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
 vec3 a=instanceMatrix[3].xyz;
 transformed.x+=sin(dot(a,vec3(.7,.34,.17))+tt*1.14)*(.014+.009*sin(tt*1.7+a.z))*(${kind==='willow'?'1.-uv.y':'uv.y'});`)}
 m.customProgramCacheKey=()=>kind;return m
}
const leaves=branches('oak'),bamboo=branches('bamboo'),grass=branches('grass'),willow=branches('willow')
const colors=[0x526f36,0x667532,0x93a345,0x466337,0x638138,0x637636,0x3b602f]
function clump(g,x,y,z,r,n,tint,mat=leaves){
 for(let i=0;i<n;i++){let a=rr(0,TA),rad=rr(.1,.81)*r,h=rr(-.49,.51),s=rr(1.07,1.68)*r
 add(g,plane,mat,x+rad*cos(a),y+h*r,z+rad*sin(a),s,s*rr(.68,1.04),1,cr(tint,.88,1.53).multiplyScalar(1+h*.61),[rr(-1.13,1.29),a+rr(-1.59,1.59),rr(-1.19,1.19)])}
}
function tree(g,x,z,h,n,weep=false){
 let y=land(x,z)-.16,c=pick(colors),cx=x+h*rr(-.077,.077),cz=z-h*(weep?.245:rr(-.061,.046)),head=[cx,y+.53*h,cz]
 span(g,bark,[x,y,z],head,.055*h,0x937b64,oct)
 for(let i=0;i<n;i++){
 let a=2.405*i,t=rr(.16,.35)*h,X=cx+t*sin(a),Z=cz+t*cos(a)-(weep?h*.192:0),Y=y+h*rr(.667,1.05)
 let fork=[mix(cx,X,.475),mix(head[1],Y,.37),mix(cz,Z,.55)]
 span(g,bark,head,fork,h*.026,0x936849,oct);span(g,bark,fork,[X,Y,Z],h*.015,0x86613f,oct)
 clump(g,X,Y,Z,rr(.158,.226)*h,g===plants?14:6,c)
 if(weep)for(let k=0;k<6;k++){let dx=rr(-.99,.99),dz=rr(-.99,.99),len=h*rr(.23,.502)
 add(g,plane,willow,X+dx,Y-len*.5,Z+dz,rr(.77,1.79),len,1,cr(0x7e9d39,.76,1.52),[rr(-.08,.08),rr(-pi,pi),rr(-.116,.116)])}
 }
}
for(let i=0;i<1160;i++){
 let x=rr(-81,81),z=i<425?rr(-66,-11):i<820?farBank(x)+rr(1.3,36):rr(-87,-29)
 if(homes.some(([X,Z,w,d])=>abs(x-X)<w*.491&&z>Z-d&&z<Z))continue
 let h=rr(3.11,9.22),y=land(x,z)
 clump(wild,x,y+h*.39,z,h*.451,8,pick(colors))
}
for(let i=0;i<84;i++){let x=rr(-54,54),z=farBank(x)+rr(.38,13.1);tree(wild,x,z,rr(4,10),4)}
for(let p of [[-6.48,5.14,6.695,8],[6.72,3.63,6.5,7],[-6.99,-5.16,8.1,9],[7.42,-4.77,9.2,9],[-11,farBank(-11)+.51,10.41,9,true],[10.52,farBank(10.52)+.21,8.78,9,true],[-4,farBank(-4)+.68,8.22,8,true],[3,farBank(3)+.81,7.9,9]])tree(plants,...p)
for(let i=0;i<165;i++){
 let x=rr(-34,34),z=rr(-7,-11)
 if(abs(x)<2.12)continue
 let y=land(x,z)-.18,h=rr(4.3,10.4),a=rr(-1.43,1.43)
 span(plants,simple,[x,y,z],[x+a,y+h,z+.08],.064,0x59621e,oct)
 for(let j=0;j<4;j++){let v=.53+j*.156;clump(plants,x+a*v,y+h*v,z,.876,3,0x79932f,bamboo)}
}
const boulder=new T.IcosahedronGeometry(.5,1)
for(let i=0;i<2100;i++){
 let x=rr(-51,51),z=(i<940?shore(x):farBank(x))+rr(-1.27,1.39),f=rr(.085,.72)
 if(x>-5&&x<.5&&z<11.9)continue
 let h=land(x,z);add(hills,boulder,rock,x,h,z,f*rr(.95,1.68),f*.83,f,cr(0xaca899,.63,2.38),[rr(-.92,.89),rr(-2,2),rr(-.21,.25)])
}
for(let i=0;i<1680;i++){
 let x=rr(-35,34),z=i<1160?rr(1.74,10):farBank(x)+rr(-.76,2.37)
 if((abs(x+3.87)<1.04&&z<11)||z<shore(x)-1&&abs(x)>7.3&&z<11||abs(x)<6&&x>0&&z<7.41&&rand()<.84)continue
 let h=land(x,z),s=rr(.31,.74);if(h<-.115)continue
 for(let j=0;j<3;j++)add(plants,plane,grass,x,h+.27*s,z,s,s*.78,1,cr(pick(colors),.72,1.47),[rr(-.63,.61),rr(0,pi),0])
 if(rand()<.114)clump(plants,x,h+.27,z,s*.82,5,0x90a33e)
}
for(let i=0;i<170;i++){
 let x=rr(-7.28,7.31),z=rr(-4.86,-4.61)
 if(abs(x)<1.47||abs(x)<6&&rand()<.89)continue
 clump(plants,x,land(x,z)+.13,z,.381,4,pick(colors))
}
// Large veined leaves, including separated strips at the tips.
const broadGeo=gridGeo(6,19,(u,v)=>[(u-.5)*pow(sin(pi*v),.64)*.31,.93*v-.822*pow(v,2.63)-.078*abs(u-.5),v*.82,C(0x677829).lerp(C(0xabc450),v*.58+.17*(u>.5?1:0))])
const broad=flat(0xffffff,{side:T.DoubleSide,vertexColors:true})
function banana(x,z,s){
 let y=land(x,z)
 span(plants,bark,[x,y-.2,z],[x,y+s*.64,z],.087*s,0x91a462,oct)
 for(let i=0;i<13;i++){let a=i*2.372,r=rr(.8,1.31)*s;add(plants,broadGeo,broad,x,y+s*.55,z,r,r,r,cr(0xe4f3a3,.62,1.1),[rr(-.873,.416),a,.03])}}
for(let a of [[-2.008,4.058,1.62],[-5.78,7.89,1.43],[7.13,7.99,1.7],[.21,2.75,1.11],[-5.88,-5.15,1.67],[5.39,-4.89,1.28],[13.83,8.43,1.54]])banana(...a)
flush()

