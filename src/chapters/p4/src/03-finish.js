// Framed bamboo panels, made locally, no embedded photographic media.
const screens=[]
function bambooScreen(g,side,j){
 if(!screens[j]){
 let t=paint(512,(c,s)=>{
  c.fillStyle='#d4b382';c.fillRect(0,0,s,s)
  for(let k=0;k<26000;k++){c.fillStyle='rgba(80,51,15,.09)';c.fillRect(rr(0,s),rr(0,s),rr(.1,2),rr(.46,2.8))}
  c.lineCap='round';c.strokeStyle='#8d683e';c.lineWidth=6;c.strokeRect(11,13,490,486)
  c.strokeStyle='#b18246';c.lineWidth=1.8;c.strokeRect(21,18,470,474)
  c.save();c.beginPath();c.rect(24,21,464,467);c.clip()
  for(let n=0;n<4;n++){
   let x=rr(90,357),y=515,a=rr(-.54,.451)
   c.strokeStyle=c.fillStyle=n<2?'rgba(59,64,31,.48)':'rgba(44,38,21,.91)'
   for(let k=0;k<8;k++){
    let X=x+sin(a)*74,Y=y-cos(a)*74
    c.lineWidth=11-k*.938;c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.stroke()
    x=X;y=Y-3
    if(rand()>.65)continue
    let d=(k%2?-1:1)*rr(.62,1.245)
    for(let p=0;p<2;p++){
     let u=x+sin(a+d)*rr(64,147),v=y-cos(a+d)*rr(34,104)
     c.lineWidth=1.62;c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(u-21*d,v-10,u,v);c.stroke()
     for(let i=0;i<6;i++){
      c.save();c.translate(u+rr(-21,18),v+rr(-9,9));c.rotate(a+d+rr(-.27,2))
      let h=rr(33,74);c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(21,-h*.47,2,-h);c.quadraticCurveTo(4,-h*.44,0,0);c.fill();c.restore()
     }
    }
   }
  }
  c.restore();c.fillStyle='#9a3826';c.fillRect(401,414,34,24)
 })
 screens[j]=flat(0xffffff,{map:t})
 }
 panelArt(g,screens[j],side,j)
}
function panelArt(g,m,s,j){
 add(g,plane,m,s*3.418,2.096,-1.481-j*.854,.716,1.332,1,0xffffff,-s*pi/2)
}
function altar(g){
 for(let s of [-1,1]){
  for(let x of [.53,.554])wood(g,x*s,.734,-2.811,.022,.518,.019,0xffbc58)
  for(let j=0;j<14;j++)wood(g,j*.041*s,.392,-2.814,.012,.094,.011,0xffc049)
  wood(g,.77*s,.255,-3.238,.688,.074,.573,0x9a4d22)
  for(let u of [-1,1]){
   let x=1.141*s,z=-3.259+.308*u
   wood(g,x,.622,z,.043,.569,.163,beam)
   wood(g,x,.246,z,.179,.077,.169,0x6b3f22)
   wood(g,x,.359,z,.091,.078,.698,umber)
   wood(g,x,.771,z,.158,.162,.127,0xc89663,[0,0,.785])
   plank(g,[x,.59,z],[s*.862,.887,z],.069,beam)
  }
  for(let r of [.26,.33,.422])pole(g,1.132*s,1.09+r*.196,-3.158,r,.035,0xefdfaa,round,ceramic)
  for(let t=0;t<6;t++)add(g,ball,clay,1.127*s+cos(t*1.047)*.103,1.235,-3.16+.108*sin(t*1.047),.123,.119,.116,cr(0xea6b12))
  for(let x of [1.451,1.504])pole(g,x*s,.84,-5.02,.07,1.347,0xba8a4b)
  for(let k=0;k<9;k++)wood(g,1.497*s,2.785-.24*k,-5.312,.043,.127,.014,0xffdb8c)
  for(let k=0;k<5;k++){
   let x=s*(2.93-.14*k),y=3.084+k*.076
   plank(g,[x,y,-.145],[x-.184*s,y+.137,-.145],.046,0xe7bc62)
  }
 }
 for(let j=-16;j<=16;j++){
 let a=j*pi/8;wood(g,.177*cos(a),.722+.206*sin(a),-2.812,.064,.021,.02,0xffdc7b,[0,0,pi/2+a])
 }
 for(let k=-1;k<=1;k++)wood(g,.061*k,1.506,-3.269,.011,.46,.013,0xe18d51)
 wood(g,0,1.048,-2.876,2.687,.036,.069,0xf9bf7b)
 for(let j=-3;j<=3;j++){
  wood(g,.298*j,1.622,-5.183,.154,.933,.021,0xad6c27)
  wood(g,.298*j,1.628,-5.164,.136,.896,.021,0x512c12)
  for(let t=0;t<6;t++)wood(g,.298*j,1.964-t*.117,-5.142,.034,.062,.013,0xf1b656)
 }
}
function lightRibs(g,a,x,y,r,s){
 for(let k of [-2,-1,0,1,2]){
  let sz=.485*sqrt(1-(k*.36)**2)*s
  rbox(g,metal,a,x,y+k*.092*s,r,sz,.247*s,sz,0xcb6a1c,0,ring)
 }
 for(let j=0;j<5;j++)rod(g,a,r,x+(j-2)*.015*s,y-.406*s,.011*s,(.25-j%2*.031)*s,0xfe982d,clay)
}

