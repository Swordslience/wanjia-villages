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
const amberTree=[0x969535,0xa28427,0xd19527,0xd77a21,0xb39331,0x737b24,0x747c33,0xab9322,0x70682b,0xcd5324]
const trunk=new T.CylinderGeometry(.36,.57,1,8)
function orchard(g,x,y,z,h,k=1,autumn=pick(amberTree),detailed=false){
 let main=[x,y-.14,z],bend=[x+h*.042,y+h*.245,z-h*.034],heart=[x-h*.009,y+h*.466,z+.012*h]
 let barkTone=cr(0x88705c,1,1.51)
 let stem=(a,b,r)=>span(g,bark,a,b,r,barkTone,trunk)
 stem(main,bend,.059*h);stem(bend,heart,.044*h)
 if(detailed){
 for(let j=0;j<7;j++){
 let a=TA*j/7
 stem([x+.047*h*sin(a),y,z+.055*h*cos(a)],[x+.008*h,y+.088*h,z-.009*h],.021*h)
 }ao(g,x,y,z,1.81,1.43)}
 let count=detailed?13:g===wild?6:9
 for(let j=0;j<count;j++){
 let a=j*2.403+rand()*.52,t=rr(.142,.376)*h*k,A=j%3?heart:bend
 let X=x+sin(a)*t,Z=z+cos(a)*t,H=y+h*(1.05-.51*j/count+rr(-.047,.059))
 let mid=[mix(A[0],X,.39),mix(A[1],H,.55),mix(A[2],Z,.4)],end=[X,H,Z]
 stem(A,mid,h*.022);stem(mid,end,.011*h)
 let s=rr(.126,.193)*h*sqrt(k),c=cr(autumn,.718,1.35)
 if(detailed)for(let q of [-1,1]){
 let tip=[X+q*s*.51,H+s*.45,Z-q*s*.41]
 stem(mid,tip,.006*h);clump(g,...tip,s*.63,8,c)
 }
 clump(g,X,H,Z,s,detailed?20:g===wild?5:10,c)
 }
}
orchard(garden,-4.65,-.04,5.81,6.54,1.15,0xc08d25,true)
orchard(garden,4.98,topY,-4.35,5.7,.94,0x95842a,true)
for(let s of [-1,1]){
 orchard(plants,s*6.12,low,15.22,4.94,1.07,s>0?0xa88a29:0x87872c,true)
 orchard(plants,s*8.91,low,21.863,5.22,.879,pick(amberTree),true)
}
for(let p of plots){
 let s=rand()<.72?-1:1
 orchard(plants,p.x+s*p.w*.276,p.y,p.z+p.depth*.607,rr(4.44,9.42),rr(.77,1.17))
 if(rand()<.57)orchard(plants,p.x-s*p.w*.34,p.y,p.z+p.depth*.73,rr(4.16,6.39))
}
function fieldFree(x,z){
 return !(x>-10.65&&x<10.85&&z>-17.76&&z<24.6||plots.some(p=>abs(p.x-x)<p.w/2+.9&&z>p.z-6.55&&z<p.z+p.depth+.54))
}
for(let i=0;i<1060;i++){
 let x=rr(-72,72),z=rr(-63,60)
 if(!fieldFree(x,z))continue
 let y=land(x,z)
 if(i%3===1&&noise(x*.067,z*.063)>.06)orchard(wild,x,y-.24,z,rr(2.41,7.85),rr(.57,1.28))
 else clump(wild,x,y+.26,z,rr(.48,1.96),6,pick([0x8c7d37,0x6c7031,0x6c712e,0x7b651c,0xb59839]))
}
for(let j=0;j<2150;j++){
 let x=rr(-40,40),z=rr(-34,41)
 if(!fieldFree(x,z))continue
 let h=land(x,z),r=rr(.32,.92)
 for(let k=0;k<2;k++)add(plants,plane,grass,x,h+r*.316,z,1.5*r,r,1,cr(0xc3a152),[rr(-.11,.13),rr(-pi,pi),rr(-.18,.18)])
}
for(let j=0;j<900;j++){
 let x=rr(-16,16),z=rr(-10,26)
 if(!fieldFree(x,z))continue
 let size=rr(.09,.74)
 add(plants,bud,archMat,x,land(x,z)-.06,z,size,.66*size,.71*size,cr(0xe0be92),[rr(-.44,.42),rr(-pi,pi),.21])
}

