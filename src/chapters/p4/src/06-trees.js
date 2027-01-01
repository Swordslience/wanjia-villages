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
const leaves=branches('oak'),bamboo=branches('bamboo'),grass=branches('grass')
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
