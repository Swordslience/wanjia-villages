const moduleWidth=2*31*Math.tan(D/2)
const tintMud=0xffda91,ivory=0xfce6c8
function envelope(g,i,a,f){
 let y=Y[f],t=Y[f+1],ri=spec.R-spec.thickness[f],R=spec.R,b=D/2,c=tintMud
 const wall=(l,h,z,v)=>{if(v-z>.001&&h-l>.0001)sector(g,mud,a+l,a+h,ri,R,z,v,c,Math.ceil((h-l)*38),4)}
 const gate=f===0&&spec.gates.includes(i),opening=gate||f>=2&&!(f===2&&(i<=1||i===71))
 const x=gate?(i?.97:1.16):i===0&&f===3?.685:.438
 let p=x/R,bot=gate?0:y+.871,top=gate?(i?2.7:3.14):bot+(f===2?.96:1.17)
 if(opening){
  wall(-b,-p,y,t);wall(p,b,y,t);wall(-p,p,y,bot);wall(-p,p,top,t)
  if(!gate){
   let h=top-bot,w=x*2,m=(bot+top)/2
   for(let q of [-1,1]){
    rbox(g,slate,a,0,m+q*(h+.148)/2,R+.01,w+.3,.15,.064,cr(0xffedd7,1.43,2.69))
    rbox(g,slate,a,q*(x+.075),m,R+.01,.16,h,.063,cr(0xffedd7,1.66,2.29))
    stick(g,a,q*(x-.04),m,R-.09,.08,h,.127,umber)
    stick(g,a,0,m+q*(h-.08)/2,R-.088,w,.08,.13,umber)
   }
   for(let k=-1;k<=1;k++)stick(g,a,k*x*.52,m,R-.104,.038,h,.046,0x68442e)
   if(i!==8&&i%5!==3)rbox(g,(i+f*4)%7<3?paper:timber,a,0,m,R-.23,w,h,.036,cr(i%2?0x6e4429:0x935134,.48,1.05))
  }
 }else wall(-b,b,y,t)
 if(!f){
 for(let j=0;j<7;j++){
  let off=(j-3)*D/7
  if(gate&&abs(off)*R<x+.14)continue
  for(let t=0;t<2;t++)rbox(g,rock,a+off+.0018*t,0,.165+t*.329,R-.01,.464,rr(.294,.365),rr(.189,.251),cr(0xa99e82),[0,0,rr(-.039,.039)])
 }
 }
}
function stairs(g,a,f){
 let y=Y[f],t=Y[f+1],n=f?16:19,rise=(t-y)/n,run=3/n
 for(let j=0;j<n;j++){
  stick(g,a,-.59,y+(j+1)*rise-.05,31.12+(j+.5)*run,1.104,.104,run+.026,cr(0xf4c898))
  stick(g,a,-.59,y+(j+.5)*rise,31.127+j*run,1.09,rise,.044,umber)
  if(j%3===0)rod(g,a,31.16+j*run,-.053,y+(j+1)*rise+.38,.061,.846,beam)
 }
 for(let x of [-1.124,-.054]){
  plank(g,at(a,x,y-.079,31.08),at(a,x,t-.059,34.18),.12,umber,.16)
  plank(g,at(a,x,y+1,31.08),at(a,x,t+.958,34.18),.088,beam)
 }
}
function home(g,a,f){
 let y=Y[f]
 const obj=(m,x,h,r,w,H,d,c,geo)=>rbox(g,m,a,x,y+h,r,w,H,d,c,0,geo)
 const W=(x,h,r,w,H,d,c=beam)=>obj(timber,x,h,r,w,H,d,c)
 if(f===0){
  obj(rock,-.782,.354,33.84,1.08,.7,1.82,0xb49a77)
  obj(slate,-.78,.742,33.84,1.17,.122,1.9,0xc9c0a7)
  for(let r of [33.43,34.25]){
   obj(clay,-.78,.818,r,.806,.062,.806,0x262421,round)
   obj(metal,-.78,.91,r,.699,.254,.699,0x453b36,ball)
   obj(metal,-.78,1.026,r,.69,.069,.69,0x3a3021,round)
   obj(timber,-.78,1.081,r,.61,.06,.61,0xf6c88c,round)
   W(-.78,1.139,r,.188,.068,.054)
   obj(clay,-.232,.333,r,.028,.329,.51,0x24180e)
   obj(wax,-.215,.23,r,.026,.072,.216,0xff8741)
  }
  for(let j=0;j<7;j++)obj(timber,-.706+rr(-.32,.32),.067+.095*floor(j/3),32.56,.122,.126,.651,cr(0xd3ae84),oct)
  for(let r of [33.35,34.11,34.64])pot(g,a,1,y,r,rr(.81,1.24),pick([0x665225,0x734934,0x465455]))
 }else if(f===1){
  for(let x of [-.86,.86])for(let r of [32.45,33.62,34.64]){
   let h=rr(.82,1.32);obj(timber,x,.5*h,r,.85,h,.85,cr(0xe2ae63),round)
   for(let k of [.16,.78,.974])obj(metal,x,h*k,r,.877,.038,.877,0x50412c,round)
   obj(clay,x,h,r,.786,.105,.78,0xe6bd62,ball)
   for(let j=0;j<169;j++){let u=rr(-pi,pi),d=rr(.06,.36);obj(clay,x+sin(u)*d,h+.046,r+cos(u)*d,.026,.018,.036,cr(0xdbad59),bud)}
  }
 }else{
  W(-.684,.424,33.79,1.35,.202,2.18)
  for(let x of [-1.299,-.066])for(let r of [32.802,34.763]){
   W(x,1.049,r,.089,2.092,.087);W(x,2.03,33.77,.075,.077,2.106)
   W(-.68,2.028,r,1.246,.075,.085)
  }
  obj(clay,-.68,.601,33.77,1.25,.169,2.04,f===3?0x778991:0x94563a,soft)
  obj(clay,-.68,.74,34.452,.784,.162,.396,0xf8e2b8,soft)
  obj(clay,-.68,.737,33.222,1.27,.166,.84,f===2?0xd4a265:0x46586f,soft)
  for(let j=-3;j<=3;j++)obj(clay,-.68,.824,33.222+j*.121,1.27,.009,.032,ivory)
  W(.967,.749,34.38,.704,.116,1.268)
  for(let x of [.702,1.23])for(let r of [33.89,34.87])W(x,.361,r,.084,.729,.082)
  for(let j=0;j<3;j++)obj(clay,.986,.84+j*.057,34.36,.377,.049,.558,0xcdb281)
  pot(g,a,.974,y+.816,33.98,.432,0x46635d)
 }
 for(let side of [-1,1]){
 let [x,z]=polar(a,33.5,side*.823)
 ao(g,x,y+.015,z,1.68,3.52)
}
if(f===0){
 for(let p=0;p<4;p++){
 let x=1.215,z=33.55+p*.321
 W(x,2.081,z,.096,.649,.072)
 obj(clay,x-.076,1.93,z,.247,.235,.245,0xd9af70,bud)
 }
 W(-1.18,1.817,34.58,.271,2.04,.378,0x503120)
 W(-.8,2.46,33.643,1.194,.23,2.168,0x5f432c)
 W(-.8,2.729,33.643,.861,.376,1.411,0x432e26)
 for(let k=-3;k<4;k++){
  let X=.986+.18*sin(k)
  obj(clay,X,.079,32.93+k*.096,.13,.116,.12,k%2?0xdc7013:0xc93319,bud)
 }
}
if(f!==1){
  W(.996,1.72,32.73,.753,.075,1.058)
  for(let r of [32.28,33.18])W(1.288,1.511,r,.095,.5,.085)
  for(let k=0;k<3;k++)pot(g,a,1,y+1.76,32.39+k*.339,.49,k===1?0x4b4e39:0x94644c)
 }
}
function facade(g,a,f,i){
 let y=Y[f],t=Y[f+1],h=t-y,b=moduleWidth,open=i===8||i===26||i===44||i===62,l=open?0:(i%2?.585:-.566),w=1.079,top=2.15
 let pigment=pick([0xf3cead,0xcb9e71,0xdbb88a,0xf4d9b0,0xeac9ae,0xcba286])
 for(let side of [-1,1]){
 let u=side*b*.5,v=l+side*w*.5,W=abs(u-v),x=(u+v)/2
 if(W<.01)continue
 if(W>1.01){
  stick(g,a,x,y+.493,31,W,.986,.105,pigment)
  stick(g,a,x,y+2.065,31,W,.206,.106,pigment)
  rbox(g,(i+f)%5<2?paper:timber,a,x,y+1.467,31.02,W,.996,.03,cr(0x9b623e,.51,1.21))
  for(let j=-3;j<=3;j++)stick(g,a,x+j*W/7,y+1.46,30.969,.041,.982,.058,umber)
  for(let k of [1.04,1.683,1.905])stick(g,a,x,y+k,30.964,W,.051,.062,beam)
 }else{
  stick(g,a,x,y+1.08,31,W,2.16,.107,pigment)
  if(W>.41)for(let k=-1;k<=1;k++)stick(g,a,x+k*W*.251,y+1.07,30.941,.021,2.127,.019,umber)
 }
 stick(g,a,v,y+1.075,30.985,.098,2.15,.15,beam)
 if((open||i%7===3)&&!f)rbox(g,clay,a,v,y+1.18,30.907,.108,1.71,.014,0xab3116)
 }
 if(!open){
 stick(g,a,l,y+1.076,31.035,w,2.15,.085,cr(i%3?0x9b5340:0x7a5134))
 for(let k of [-1,1]){
 stick(g,a,l+k*.25,y+1.14,30.975,.439,1.686,.044,pigment)
 stick(g,a,l+k*.25,y+1.39,30.947,.446,.083,.037,umber)
 rbox(g,metal,a,l+k*.109,y+1.12,30.917,.065,.065,.069,bronze,0,bud)
 }
 }
 stick(g,a,0,t-(h-top)/2,31,b,h-top,.141,cr(0xcc926f))
 for(let k of [2.161,t-y-.274])stick(g,a,0,y+k,30.92,b,.122,.134,beam)
 if(i%3!==0){
 let c=cr(i%4===2?0xb66531:0xf3c288)
 for(let k=-2;k<=2;k++)stick(g,a,k*.466,y+2.397,30.917,.046,.331,.04,c)
 }
 if(f===0&&i%4===1)pot(g,a,-.949,y,30.637,.9)
}
function outside(layers,i,a,single=false){
 let l=a-D/2,r=a+D/2,b=moduleWidth,stair=spec.stairs.includes(i)
 for(let f=0;f<4;f++){
 let {body:g,earth}=layers[f],y=Y[f],h=Y[f+1]-y
 envelope(earth,i,a,f)
 let gateway=!f&&spec.gates.includes(i)
 if(!stair||f===0)sector(g,f?boards:pave,l,r,29.35,35+.2*f,y-.142,y,0xe6d2bf,3,2)
 else{
  sector(g,boards,l,r,29.35,31.12,y-.14,y,0xf2ddbf,3,2)
  sector(g,boards,l,r,34.12,35+.2*f,y-.14,y,0xe9c9a3,3,2)
  sector(g,boards,a,r,31.12,34.12,y-.14,y,0xffdbad,2,2)
  for(let j=0;j<=10;j++)rod(g,a,31.16+j*.29,.024,y+.452,.051,.91)
  stick(g,a,.024,y+.904,32.619,.081,.082,3.054,beam)
 }
 if(stair&&f<3)stairs(g,a,f)
 if(stair&&f===3){
 for(let j=0;j<=4;j++)rod(g,a,31.13,-.293*j,y+.466,.06,.91)
 stick(g,a,-.56,y+.916,31.13,1.24,.073,.09)
 }
 if(!stair&&!gateway)facade(g,a,f,i)
 if([8,26,44,62].includes(i))home(g,a,f)
 if(!single)rbox(g,lime,l,0,y+h*.5,33.15+f*.105,.11,h,4.19+f*.2,cr(gateway?0xffdeaa:0xe8caaa))
 if(single&&stair)rbox(g,lime,a-D*.5,0,y+h*.5,33.15+f*.105,.101,h,4.19+f*.2,0xffd9a8)
 rod(g,l,30.91,0,y+h*.5,.192,h,beam)
 stick(g,l,0,y+h-.237,32.317,.188,.255,6.5,beam)
 stick(g,a,0,y+h-.198,29.498,2.62,.202,.209,beam)
 if(f>0){
  rod(g,l,29.416,0,y+h*.5,.151,h,beam)
  for(let k of [.121,.683,.965])stick(g,a,0,y+k,29.39,2.614,k>.9?.093:.061,k>.9?.123:.067,cr(0xe7ba89))
  for(let j=-6;j<=6;j++)stick(g,a,j*.188,y+.412,29.39,.046,.548,.051,cr(0xe8b77e))
  for(let j=-2;j<=2;j++)stick(g,a,j*.466,y+.83,29.39,.056,.266,.056,beam)
  if(!single&&i%8===3)rbox(g,clay,a,0,y+.67,29.287,1.027,.666,.048,pick([0x5e7484,0xb8895a,0x884134]))
  if(f===1||f===3)sector(g,cap,l,r,29.04,29.698,y-.154,y-.082,0x938e80,3,2)
 }
 if((i+f*3)%4===0||stair||i===8)lantern(g,a,-.948,y+h-.735,29.705,.96)
 }
 sector(layers[3].earth,mud,l,r,35.6,36.5,12.92,13.633,tintMud,3,4)
 let g=layers[4].body
 for(let R of [30.898,33.49,35.784]){
 let H=2.39-abs(R-33.1)*.471;rod(g,l,R,0,12.803+H/2,.185,H,beam)
 }
 stick(g,l,0,13.104,33.4,.19,.221,8.377)
 roofing(g,l,r,28.16,33.064,38.16,12.938,15.51,14,cr(0xc4bdae,.81,1.084))
}



