const parts=['台基与柱础','立柱与梁架','檩木','椽与望板','灰瓦屋面','砖墙与门窗']
const assemblies=parts.map(n=>group(n,study))
let learn=false,part=-1
const unit=(i,fn)=>learn?layer(assemblies[i],fn):fn()
const solids=[]
function block(x,z,w,d){
 if(learn)return
 let v=vec(x,0,z).applyMatrix4(frame),s=Math.abs(frame.elements[0])>.5
 solids.push([v.x,v.z,(s?w:d)*.5,(s?d:w)*.5])
}
function footing(x,z,R,b=0){
 ao(x,b,z,R*2.3,R*2.4)
 box(M.stone,x,b+.055,z,R*1.6,.11,R*1.6)
 post(M.whiteStone,x,b+.127,z,R*1.48,.064);post(M.stone,x,b+.19,z,R*1.28,.09)
 post(M.trim,x,b+.24,z,R*1.14,.027)
}
function column(x,z,high,r=.265,y=0,paint=M.red){
 block(x,z,r*.89,r*.89)
 unit(0,()=>footing(x,z,r,y))
 unit(1,()=>{post(paint,x,y+.115+high/2,z,r,high-.23)
 post(M.ink,x,y+.31,z,r*1.03,.12);post(M.bronze,x,y+.377,z,r*1.024,.015)
 box(paint,x,y+high-.15,z,r*1.55,.21,r*1.3)
 })
}
function steps(x,z,w,h,dir=1){
 let n=Math.max(1,Math.round(h/.148)),run=.32
 for(let i=0;i<n;i++){let H=(n-i)*h/n
 box(M.stone,x,H/2,z+dir*(i+.5)*run,w,H,run+.008)
 box(M.trim,x,H-.018,z+dir*((i+1)*run-.015),w+.03,.044,.082)}
 for(let s of [-1,1])box(M.stone,x+(w/2+.08)*s,h*.51,z+dir*(n*run*.5),.17,.16,Math.hypot(h,n*run),Math.atan2(h,n*run)*dir)
}
function plinth(w,d,h,stairs=2.5){
 box(M.wall,0,h*.44,0,w-.075,h*.88,d-.075);box(M.stone,0,h-.055,0,w,.11,d)
 box(M.trim,0,h*.16,0,w+.035,h*.32,d+.035)
 if(stairs)steps(0,d/2,stairs,h)
}
function mural(x,y,z,w,h,txt,col='#dcb873',bg='#231e1a',size=.69){
 const ratio=w/h,ac=art(Math.round(820*Math.min(1,ratio)),Math.round(820/Math.max(ratio,1)),(g,W,H)=>{
  g.fillStyle=bg;g.fillRect(0,0,W,H);g.lineWidth=Math.min(H,W)*.026;g.strokeStyle=col;g.strokeRect(g.lineWidth*1.7,g.lineWidth*1.7,W-g.lineWidth*3.4,H-g.lineWidth*3.4)
  g.font='bold '+Math.floor(Math.min(W,H)*size)+'px KaiTi, STKaiti, SimSun, serif';g.textAlign='center';g.textBaseline='middle';g.fillStyle=col
  ;[...txt].forEach((t,i)=>g.fillText(t,ratio>1?W*(1-(i+.5)/txt.length):W/2,ratio>1?H*.51:H*(i+.5)/txt.length))
 })
 box(M.oak,x,y,z,w+.078,h+.078,.086);put('plane',ac,x,y,z+.045,w,h,1)
}
function lintel(x,y,z,w,h,fancy=false){
 box(fancy?M.teal:M.mahogany,x,y,z,w,h,.225)
 for(let s of [-1,1]){box(fancy?M.jade:M.redwood,x,y+s*h*.435,z+.122,w,.035,.058)
 box(fancy?M.gold:M.bronze,x,y+s*h*.315,z+.116,w-.06,.012,.014)}
 if(fancy){
 put('plane',ribbon,x,y,z+.133,w-.094,h*.64,1)
 for(let u of [-1,1])box(M.bronze,x+u*(w*.5-.05),y,z+.132,.015,h*.766,.017)
 put('tor',M.bronze,x,y,z+.146,h*.395,h*.395,.109)
 
 }
}
function lattice(x,z,w,H,sill,rich=false){
 let lo=sill,hi=H,h=hi-lo,mid=(lo+hi)/2,mat=rich?M.mahogany:M.oak
 box(M.paper,x,mid,z-.044,w,h,.027)
 const f=Math.max(2,Math.round(w/.72))
 for(let i=0;i<=f;i++)box(mat,x-w/2+i*w/f,mid,z,.058,h+.06,.09)
 for(let y of [hi,lo,lo+h*.78])box(mat,x,y,z,w,.066,.10)
 let N=f*(rich?4:3),K=Math.max(4,Math.round(h*.78/(w/N)))
 for(let i=0;i<N;i++)if(i%(N/f))box(mat,x-w/2+i*w/N,mid,z,.021,h,.049)
 for(let i=1;i<K;i++)box(mat,x,lo+h*.78*i/K,z,w,.021,.046)
 for(let j=0;j<f;j++)for(let k=-1;k<=1;k++){
 let X=x-w/2+(j+.5)*w/f,Y=lo+h*.89
 if(!k){box(M.redwood,X,Y,z+.015,w/f*.37,.052,.067);continue}
 box(M.mahogany,X+k*w/f*.197,Y,z+.014,.12,.12,.045,0,0,PI/4)
 box(M.bronze,X+k*w/f*.197,Y,z+.039,.067,.067,.009,0,0,PI/4)}
}
function panel(x,y,z,w,h,mat=M.red){
 box(mat,x,y,z,w,h,.085)
 box(M.mahogany,x,y,z+.05,w-.1,h-.14,.028)
 for(let s of [-1,1]){
 box(M.redwood,x+s*(w/2-.066),y,z+.074,.028,h-.104,.036)
 box(M.redwood,x,y+s*(h/2-.066),z+.074,w-.104,.028,.036)}
}
function slidingDoor(x,z,W,h){
 for(const side of [-1,1]){
 let w=(W-1.64)*.5,X=x+side*(W/2-w/2)
 if(w>.18){panel(X,.47,z,w,.94);lattice(X,z,w,h,.94,true)}
 place(x+side*.82,0,z,-side*1.23,()=>{
 panel(-side*.384,.51,0,.768,1)
 lattice(-side*.384,0,.765,h,1.0,true)
 post(M.oak,-side*.755,h*.5,0,.077,h);ball(M.bronze,-side*.65,.96,.085,.076)})
 }
 box(M.oak,x,.05,z,W,.1,.16);box(M.redwood,x,h,z,W,.145,.19)
}
function capTile(X,Y,Z,rad=.145){
 put('cyl',M.ridge,X,Y,Z,rad,.057,rad,PI/2)
 put('cyl',M.dusk,X,Y,Z+.033,rad*.81,.023,rad*.81,PI/2)
 put('cyl',M.trim,X,Y,Z+.046,rad*.31,.018,rad*.31,PI/2)
 put('tor',M.ridge,X,Y,Z+.047,rad*.576,rad*.576,.059)
}
// Shallow concave pans and inverted covers on dwellings. Gate roof geometry is unchanged.
function panProfile(up){
 let shape=new T.Shape(),y=t=>.216*(t*t-.5)*up
 for(let i=0;i<=10;i++){let t=i/5-1;shape[i?'lineTo':'moveTo'](.5*t,y(t))}
 for(let i=10;i>=0;i--){let t=i/5-1;shape.lineTo(.5*t,y(t)-.066)}
 shape.closePath()
 return new T.ExtrudeGeometry(shape,{depth:1,steps:1,bevelEnabled:false}).translate(0,0,-.5)
}
const panBed=panProfile(1),panLid=panProfile(-1)
// Each transverse lap follows the tile curve. Only its top surface is visible.
function panLap(up){
 let g=new T.PlaneGeometry(1,1,10,1).rotateX(-PI*.5),p=g.attributes.position
 for(let i=0;i<p.count;i++){let x=p.getX(i)*2;p.setY(i,.216*(x*x-.5)*up+.017*p.getZ(i))}
 g.computeVertexNormals();return g
}
const lipBed=panLap(1),lipCover=panLap(-1)
function roof(w,D,Y,rise,mode=1){
 // A continuous curved pitch. Each roll follows the same arc as the sheathing.
 const N=mode===0?2:4,y=t=>Y+rise*(1-t*(1.34-.34*t))
 const rolls=Math.max(4,Math.round(w/(mode===0?.235:.19))),pitch=w/rolls
 unit(4,()=>{
 for(let s of [-1,1])place(0,0,0,s>0?0:PI,()=>{
  for(let j=0;j<N;j++){
   let a=j/N,b=(j+1)/N,dy=y(a)-y(b),mid=(a+b)*.5,d=Math.hypot(D/N,dy),ang=Math.atan2(dy,D/N)
   box(M.roof,0,y(mid)-.01,mid*D,w,.095,d+.044,ang)
   for(let i=0;i<=rolls;i++){
    const X=-w/2+i*pitch
    const tint=between(.76,1.09)
    if(mode===-1){
     let centerY=.087+mix(y(a),y(b),.5)
     if(i<rolls)put(panBed,M.tile,X+pitch*.5,centerY,mid*D,pitch*.81,.156,d+.072,ang,0,0,tint*.87)
     put(panLid,M.tile,X,centerY+.034,mid*D,pitch*.66,.182,d+.047,ang,0,0,tint)
    }else put('rod',M.tile,X,y(mid)+.043,mid*D,.105,d+.041,.105,PI/2+ang,0,0,tint)
   }
   const cnt=Math.ceil(d/.31)
   for(let i=0;i<cnt;i++){let p=(i+.5)/cnt
   if(mode===-1){
    for(let k=0;k<=rolls;k++){
     const X=-w/2+k*pitch,H=mix(y(a),y(b),p),z=mix(a,b,p)*D
     put(lipCover,M.tile,X,H+.125,z,pitch*.668,.196,.026,ang,0,0,.84)
     if(k<rolls)put(lipBed,M.tile,X+pitch*.5,H+.091,z,pitch*.804,.154,.025,ang,0,0,.721)
    }
   }else box(M.dusk,0,mix(y(a),y(b),p)+.041,mix(a,b,p)*D,w,.013,.014,ang)}
   for(let k of [-1,1]){box(M.ridge,k*(w/2-.046),y(mid)+.097,mid*D,.16,.16,d+.07,ang)
    box(M.trim,k*(w/2-.052),y(mid)+.167,mid*D,.176,.045,d+.068,ang)}
  }
  for(let i=0;i<=rolls;i++){
   let X=-w/2+i*pitch
   if(mode>0)capTile(X,Y+.032,D+.033,.132)
   if(i<rolls&&mode>0)box(M.tile,X+pitch/2,Y-.039,D+.044,.098,.101,.043,0,0,.785)
  }
  box(M.dusk,0,Y-.09,D+.005,w+.04,.115,.12)
  box(M.ridge,0,Y-.115,D+.054,w+.045,.037,.039)
 })
 box(M.dusk,0,Y+rise+.118,0,w+.11,.185,.36)
 box(M.ridge,0,Y+rise+.249,0,w+.19,.119,.305)
 box(M.trim,0,Y+rise+.304,0,w+.205,.039,.333)
 put('rod',M.tile,0,Y+rise+.368,0,.14,w+.18,.14,0,0,PI/2)
 for(let s of [-1,1]){
  let c=w/2-.074;box(M.tile,c*s,Y+rise+.302,0,.29,.45,.39)
  for(let i=0;i<5;i++)box(M.ridge,s*(c-.28+.098*i),Y+rise+.405+.013*i*i,0,.134,.122,.355,0,0,s*.15*i)
  put('cyl',M.dusk,s*(c+.135),Y+rise+.54,0,.24,.374,.24,PI/2)
  put('tor',M.ridge,s*(c+.135),Y+rise+.54,.199,.18,.18,.22)
 }})
 unit(3,()=>{
 for(let s of [-1,1])for(let j=0;j<N;j++){
 let a=j/N,b=(j+1)/N,mid=(a+b)/2,L=Math.hypot(D/N,y(a)-y(b)),ang=Math.atan2(y(a)-y(b),D/N)
 box(M.oak,0,y(mid)-.111,s*mid*D,w-.055,.088,L+.023,s*ang)
 for(let i=0;i<rolls;i+=2)box(M.redwood,-w/2+(i+.54)*pitch,y(mid)-.205,s*mid*D,.106,.149,L+.036,s*ang)
 }
 for(let s of [-1,1]){box(M.red,0,Y-.193,s*(D-.083),w,.16,.098);box(M.mahogany,0,Y-.28,s*(D-.064),w,.057,.1)}
 })
}
function gable(x,d,base,top){
 let sh=new T.Shape();sh.moveTo(-d,0);for(let i=-8;i<=8;i++){let t=Math.abs(i/8);sh.lineTo(t*d*Math.sign(i),.05+top*(1-t*(1.34-.34*t)))}sh.lineTo(d,0);sh.closePath()
 let geo=new T.ExtrudeGeometry(sh,{depth:.27,bevelEnabled:false});geo.rotateY(PI/2)
 mesh(geo,M.brick,x-.135,base,0)
}
function house(w,d,n,h,b,rise,type='normal',opt={}){
 const rich=type==='main',D=d/2+1.07,span=(w-.45)/n,X=(i)=>-w/2+.225+i*span,z=d/2-.2
 unit(0,()=>plinth(w+.52,d+1.8,b,rich?3.05:1.84))
 place(0,b,0,0,()=>{
 unit(0,()=>box(M.oak,0,.01,-.08,w-.22,.054,d-.09))
 unit(5,()=>{
 box(M.brick,0,h*.5,-d/2,w,h,.29)
 box(M.plaster,0,h*.475,-d/2+.16,w-.25,h*.87,.052)
 box(M.walnut,0,.195,-d/2+.21,w-.28,.39,.057)
 for(let side of [-1,1]){
 let x=side*(w/2-.095)
 box(M.brick,x,h/2,0,.29,h,d+.23)
 box(M.plaster,x-side*.155,h*.48,0,.044,h*.91,d-.23)
 gable(x,d*.5+.14,h-.05,rise+.39)
 box(M.wall,x,.25,0,.35,.49,d+.39)
 for(let k of [0,1,2])box(k==2?M.stone:M.trim,x,h-.25+.105*k,0,.34+.061*k,.09,d+.36)
 }
 for(let i=0;i<n;i++){
 let mid=X(i)+span/2
 if(i===(n-1)/2&&!opt.closed){slidingDoor(mid,z,span,h-.48);block(mid-span/2+(span-1.48)/4,z,(span-1.48)/2,.29);block(mid+span/2-(span-1.48)/4,z,(span-1.48)/2,.29)}
 else{
 box(M.brick,mid,.452,z,span,.903,.285);box(M.stone,mid,.924,z,span+.03,.078,.337)
 lattice(mid,z+.004,span,h-.48,.975,rich)
 box(M.redwood,mid,h-.452,z,span,.1,.145);block(mid,z,span,.28)}
 }
 block(0,-d/2,w,.28);block(w/2,0,.26,d);block(-w/2,0,.26,d)
 })
 const pur=q=>{let t=Math.abs(q)/D;return h+.017+(rise+.596)*(1-t*(1.34-.34*t))-.387}
 const seat=q=>pur(q)-.1125
 for(let i=0;i<=n;i++){
 let x=X(i)
 for(let zz of [-z,z,D-.475])column(x,zz,seat(zz)-(zz>z?.165:.222),rich?.284:.225)
 unit(1,()=>{
 box(M.oak,x,seat(D-.475)-.095,(z+D-.475)*.5,.218,.19,D-.475-z+.245)
 for(let j=3;j>=1;j--){
 const u=z*j/3,top=seat(u),depth=.159+.028*j
 box(M.redwood,x,top-depth/2,0,.212+j*.027,depth,2*u+.34)
 if(j>1){
 const q=z*(j-1)/3,H=seat(q)-(.159+.028*(j-1))-top
 for(let s of [-1,1]){
 box(M.oak,x,top+H/2,q*s,.186,H+.009,.188)
 box(M.mahogany,x,top+H-.039,q*s,.249,.078,.31)}
 }else {
 const H=seat(0)-top
 box(M.oak,x,top+H*.5,0,.185,H,.19)
 if(rich)for(let q of [-1,1])rod(M.mahogany,x,top-.021,q*u*.776,x,top+H*.84,q*.067,.112,'box')
 }
 }
 if(rich&&i<n)for(let s of [-1,1])spandrel(x+span*(s===1?0:1),h-.65,D-.46,s,.55,.262)
 if(i<n){lintel(x+span/2,h-.504,D-.474,span,.267,rich);lintel(x+span/2,h-.309,z,span,.27,false)
 for(let s of [-1,1])rod(M.redwood,x+span*(s>0?1:0),h-.985,D-.47,x+span*(s>0?1:0)-s*.42,h-.604,D-.47,.105,'box')}
 })
 }
 unit(2,()=>{for(let j=-3;j<=3;j++){
 let yy=pur(z*j/3)
 put('cyl',M.oak,0,yy,z*j/3,.225,w+.04,.225,0,0,PI/2)
 if(j===0)box(M.redwood,0,yy-.158,0,w,.096,.27)}
 put('cyl',M.mahogany,0,pur(D-.475),D-.475,.212,w+.08,.212,0,0,PI/2)})
 roof(w+.13,D,h+.017,rise+.596,-1)
 })
 if(!learn){
 ao(0,0,0,w*1.68,d*2.67)
 if(!opt.closed){for(let s of [-1,1])lantern(s*span*.5,b+h-.715,D-.265,rich?.82:.55)}
 }
}
function lantern(x,y,z,a){
 const r=.49*a;let h=.59*a
 rod(M.black,x,y+.22,z,x,y-.14,z,.025)
 y-=.16+h*.5
 ball(M.silk,x,y,z,r,h,r)
 for(let i=0;i<6;i++){
 let t=tau*i/12;put('tor',M.coral,x,y,z,r*1.071,h*1.077,.025,0,t,0)}
 for(let s of [-1,1]){post(M.gold,x,y+s*h*.428,z,r*.59,.057*a);post(M.black,x,y+s*h*.478,z,r*.49,.042*a)}
 post(M.gold,x,y-h*.6,z,.048*a,h*.23);finishLamp(x,y,z,r,h,a)
}
function wallSeg(x,z,w,h=2.4,yaw=0,door=false){
 place(x,0,z,yaw,()=>{
 box(M.brick,0,h/2,0,w,h,.305);box(M.wall,0,.23,0,w+.02,.46,.384)
 box(M.stone,0,.446,0,w,.042,.41);box(M.trim,0,h-.101,0,w,.1,.382)
 box(M.wall,0,h+.035,0,w+.05,.144,.48)
 for(let s of [-1,1])box(M.roof,0,h+.178,s*.168,w+.12,.073,.414,s*.38)
 put('rod',M.tile,0,h+.269,0,.119,w+.163,.119,0,0,PI/2)
 let n=Math.ceil(w/.202)
 for(let k=0;k<n;k++){
  let dx=(k+.5)*w/n-w/2
  for(let s of [-1,1])put('rod',M.tile,dx,h+.2,s*.188,.084,.442,.084,PI/2+s*.38)}
 block(0,0,w,.34)
 })
}
function walkGallery(x,z,w,yaw=0){
 place(x,0,z,yaw,()=>{
 box(M.stone,0,.134,0,w,.268,1.39);box(M.slate,0,.293,0,w,.059,1.43)
 const n=Math.max(1,Math.round(w/2.64))
 for(let s of [-1,1]){for(let j=0;j<=n;j++)column(w*(j/n-.5),.535*s,2.26,.16,.32)
 lintel(0,2.513,s*.526,w,.185);box(M.red,0,2.728,.535*s,w,.203,.19)}
 for(let j=0;j<=n;j++)box(M.oak,w*(j/n-.5),2.75,0,.175,.195,1.59)
 roof(w+.18,.94,2.95,.386,0)
 })
}
