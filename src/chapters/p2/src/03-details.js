const pieces=[null,...['抱鼓石','影壁福字','太师椅','条案'].map((name,i)=>({id:i+1,name,proxy:group('手工构件·'+name),master:group('藏品·'+name),state:'idle',poses:[]}))]
function fitting(i,x,y,z,W,H,D,rot,fn){
 const piece=pieces[i]
 place(x,y,z,rot,()=>{piece.poses.push({transform:frame.clone(),W,H,D});layer(piece.proxy,fn)})
}
function drum(x,z){
 fitting(1,x,.32,z,.366,1.19,.56,0,()=>{
 box(M.stone,0,.185,0,.37,.37,.55);box(M.whiteStone,0,.367,0,.407,.079,.574)
 box(M.stone,0,.562,-.051,.26,.38,.336)
 put('cyl',M.stone,0,.892,0,.555,.283,.555,0,0,PI/2)
 for(let s of [-1,1]){put('tor',M.whiteStone,.15*s,.892,0,.534,.534,.39,0,PI/2)
 for(let i=0;i<10;i++)ball(M.trim,s*.15,.892+.164*sin(i*PI/5),.164*cos(i*PI/5),.05)}
 })
}
function frontGate(){
 let w=4.24,D=1.94;plinth(w+.1,3.62,.32,2.58);steps(0,-1.81,2.53,.32,-1)
 for(let s of [-1,1]){
  box(M.brick,s*1.923,1.92,0,.412,3.22,3.66)
  gable(s*1.93,1.813,3.46,1.04)
  box(M.wall,s*1.925,.61,0,.488,.6,3.73)
  box(M.redwood,s*1.518,1.85,.2,.573,2.98,.23)
  for(let dz of [-1.35,.25,1.35])column(s*1.201,dz,2.93,.268,.32)
  box(M.oak,s*1.207,3.18,.005,.265,.32,3.36)
  box(M.red,s*1.207,3.53,.005,.234,.21,2.66)
  place(s*1.087,.334,.24,-s*1.245,()=>{
   for(let j=0;j<6;j++)box(M.red,-s*(j+.5)*.177,1.232,0,.178,2.46,.106,0,0,0,between(.79,1.02))
   for(let u of [-1,1]){ball(M.bronze,-s*.828,1.32,.072*u,.21,.21,.056)
    put('tor',M.gold,-s*.828,1.233,.119*u,.154,.154,.17,0,0,0)
    for(let y of [.214,2.29])box(M.ink,-s*.518,y,.061*u,.996,.083,.018)}
  })
  block(s*1.615,0,1.39,3.61)
  spandrel(1.21*s,2.967,1.365,-s,.628,.316);drum(1.201*s,1.717);lantern(s*.944,3.12,1.592,.93)
  for(let i=0;i<4;i++)box(M.stone,s*1.94,3.04+.126*i,1.865,.51+.05*i,.13,.105+.04*i)
 }
 lintel(0,3.187,1.382,3.652,.43,true);lintel(0,3.187,-1.382,3.652,.43,true)
 box(M.oak,0,.383,.224,2.43,.15,.16)
 box(M.mahogany,0,2.96,.21,2.89,.31,.285)
 for(let k of [-3,-1,1,3])put('rod',M.redwood,k*.271,2.95,.413,.105,.29,.105,PI/2)
 roof(w,D,3.62,1.04,1)
}
function spiritWall(){
 box(M.wall,0,.25,0,4.386,.5,.531);box(M.stone,0,.473,0,4.51,.1,.648)
 box(M.brick,0,1.556,0,4.24,2.16,.364)
 box(M.stone,0,2.609,0,4.48,.15,.544)
 box(M.wall,0,2.772,0,4.555,.18,.655)
 for(let s of [-1,1]){
 box(M.wall,2.05*s,1.59,.043,.295,2.18,.367)
 box(M.trim,1.812*s,1.543,.217,.077,1.865,.11)
 box(M.trim,0,1.543+.935*s,.217,3.68,.077,.11)}
 box(M.stone,0,1.538,.224,3.566,1.788,.128)
 const faceMat=art(2048,1024,(g,w,h)=>{
 let tone=g.createRadialGradient(w/2,h/2,20,w/2,h/2,1090);tone.addColorStop(0,'#9e9c92');tone.addColorStop(1,'#777871');g.fillStyle=tone;g.fillRect(0,0,w,h)
 for(let i=0;i<120000;i++){g.fillStyle=i%2?'#fff1':'#1919191c';g.fillRect(rand()*w,rand()*h,rand()*4,rand()*3)}
 for(let k of [1,0]){
 g.save();g.translate(3*k,4*k);g.strokeStyle=k?'#373933':'#bcb8a6';g.lineWidth=7;g.strokeRect(27,27,w-54,h-54)
 for(let s of [-1,1]){
 g.save();g.translate(1024+717*s,512);g.scale(s,1)
 for(let a of [-1,1]){
 g.save();g.scale(1,a);g.beginPath();g.moveTo(-249,443);g.lineTo(250,443);g.lineTo(250,11);g.lineTo(203,11);g.lineTo(203,66);g.lineTo(168,66);g.lineTo(168,11);g.lineTo(112,11);g.lineTo(112,83);g.lineTo(139,83);g.stroke()
 g.beginPath();g.moveTo(-237,332);g.bezierCurveTo(-138,180,64,230,153,332);g.bezierCurveTo(205,385,228,218,151,232);g.bezierCurveTo(125,236,125,275,163,263);g.stroke()
 for(let j=0;j<8;j++){g.save();g.translate(-215+j*43,252+4*(j-3)**2);g.rotate((j-3.3)*.14);g.beginPath();g.moveTo(0,2);g.quadraticCurveTo(-30,53,0,97+22*cos(j));g.quadraticCurveTo(29,60,0,2);g.stroke();g.restore()}
 g.restore()}
 g.translate(-84,0);for(let i=0;i<12;i++){g.rotate(PI/6);g.beginPath();g.ellipse(0,108,26,61,0,0,tau);g.stroke()}
 g.beginPath();g.arc(0,0,41,0,tau);g.stroke();g.restore()
 }
 g.translate(1024,512);g.rotate(PI*.25);g.strokeRect(-307,-307,614,614);g.strokeRect(-285,-285,570,570)
 g.restore()
 }})
 put('plane',faceMat,0,1.538,.291,3.558,1.777,1)
 for(let s of [-1,1]){
 box(M.trim,0,1.538+.845*s,.306,3.495,.03,.054);box(M.trim,1.73*s,1.538,.306,.033,1.697,.054)
 for(let q of [-1,1])box(M.trim,.395*q,1.538+.395*s,.313,1.139,.031,.071,0,0,-q*s*PI*.25)
 }
 fitting(2,0,1.2,.31,.656,.676,.094,0,()=>{
 const mark=art(512,512,(g,w,h)=>{g.lineCap='round';g.lineJoin='round';g.lineWidth=36
 const strokes=[[40,54,180,54],[34,132,177,132],[104,132,104,464],[40,195,40,459],[172,195,172,459],[238,216,238,50,455,50,455,216],[344,51,344,281],[291,216,291,148,401,148,401,216,291,216],[223,376,223,289,464,289,464,462,223,462,223,376,464,376],[344,281,344,462]]
 for(let k=16;k>=0;k-=2){g.strokeStyle=k?'#686459':'#bbb8a8';for(let pts of strokes){
 g.beginPath();for(let i=0;i<pts.length;i+=2)g.lineTo(pts[i]+k*.46,pts[i+1]+k);g.stroke()}}},true)
 put('plane',mark,0,.338,.028,.744,.745,1)
 })
 roof(4.65,.58,2.979,.293,0);block(0,0,4.41,.49)
}
function flowerGate(){
 plinth(4,3.12,.422,2.57);steps(0,-1.56,2.54,.422,-1)
 for(let s of [-1,1]){
 for(let dz of [-1.038,.53])column(1.46*s,dz,2.881,.23,.422)
 box(M.teal,s*1.46,3.27,.163,.258,.296,3.33);box(M.red,s*1.46,3.512,.188,.22,.2,2.85)
 post(M.red,1.46*s,2.984,1.543,.245,.778)
 hangingBud(s*1.46,2.752,1.543)
 spandrel(s*1.416,2.938,1.547,-s,.628,.298)
  for(let i=0;i<4;i++)box(i%2?M.jade:M.navy,1.46*s,3.31+.079*i,1.49,.356+i*.097,.078,.46)
 rod(M.redwood,s*1.46,2.51,.52,s*1.46,3.146,1.368,.175,'box')
 for(let a of [-1,1])rod(M.mahogany,s*1.453,2.55,1.54,s*1.455+.36*a,2.943,1.54,.107,'box')
 panel(s*1.166,1.676,.495,.446,2.432)
 lantern(s*1.18,2.873,.905,.633)
 block(s*1.545,.37,1.21,.344)
 }
 for(let z of [1.537,.535,-1.038]){
 lintel(0,3.135,z,3.09,.377,true)
 box(M.red,0,3.474,z,3.723,.312,.242)
 box(M.oak,0,3.474,z+.116,3.656,.242,.023)
 for(let i=-7;i<=7;i++){
 box(M.jade,i*.233,3.47,z+.143,.054,.247,.043)
 for(let q of [-1,1])box(M.redwood,i*.233+q*.063,3.47,z+.142,.033,.18,.044,0,0,q*.684)
 if(i%2===0)ball(M.gold,i*.233,3.47,z+.164,.039,.039,.019)
 }
 }
 roof(3.995,1.884,3.703,1.135)
 mural(0,3.126,1.714,1.047,.372,'静宜门','#edc479','#244245')
}
function painting(){
 const landscape=art(640,1056,(g,w,h)=>{
 g.fillStyle='#e5d3ab';g.fillRect(0,0,w,h)
 for(let j=0;j<7;j++){
 let cy=h*(.28+j*.103);g.beginPath();g.moveTo(0,h)
 for(let i=0;i<=w;i+=2)g.lineTo(i,cy+(76*sin(i*.007+j)+43*cos(i*.018+j*3)+18*sin(i*.029-j)+between(-5,5))*(.87+j*.035))
 g.lineTo(w,h);let grad=g.createLinearGradient(0,cy-86,0,cy+97);grad.addColorStop(0,'rgba(38,55,42,'+(.19+j*.067)+')');grad.addColorStop(1,'#e5d3ab');g.fillStyle=grad;g.fill()}
 g.fillStyle='#a65339';g.beginPath();g.arc(368,173,35,0,tau);g.fill()
 g.font='40px KaiTi,serif';g.fillStyle='#443928';[...'溪山秋色'].forEach((c,i)=>g.fillText(c,508,74+46*i));g.fillStyle='#9f412d';g.fillRect(518,230,29,31)
 })
 box(M.oak,0,2.05,-2.48,1.34,2.234,.057);put('plane',landscape,0,2.05,-2.441,1.182,2.083,1)
 for(let s of [-1,1])mural(1.057*s,2.08,-2.442,.291,1.95,s>0?'诗书传家久':'忠厚继世长','#29221c','#ddc9a4',.71)
}
function vase(x,y,z,r){
 profile([[0,0],[.25,0],[.26,.05],[.34,.21],[.396,.57],[.355,.665],[.16,.765],[.14,.917],[.23,1],[.19,1],[.13,.922]].map(p=>p.map(a=>a*r)),porcelain,x,y,z,64)
 for(let [v,d] of [[.137,.611],[.571,.795],[.63,.743],[.953,.375]])post(M.blue,x,y+r*v,z,r*d,.032*r)
}
function chair(x,z){
 fitting(3,x,.042,z,.617,1.128,.626,0,()=>{
 for(let u of [-1,1])for(let v of [-1,1])post(M.oak,u*.228,v>0?.359:.528,v*.204,.058,v>0?.718:1.056)
 box(M.oak,0,.474,0,.556,.093,.539);box(M.mahogany,0,.517,0,.468,.041,.45)
 box(M.oak,0,.78,-.221,.179,.517,.046);box(M.oak,0,1.07,-.21,.655,.078,.066)
 for(let s of [-1,1]){box(M.oak,.234*s,.733,0,.072,.058,.579);box(M.oak,0,.171,.2*s,.454,.043,.052)}
 })
 ao(x,.043,z,1,.94)
}
function inkPanel(x,mirror){
 const artMat=art(384,920,(g,w,h)=>{
 g.fillStyle='#c3b391';g.fillRect(0,0,w,h);g.fillStyle='#e5d6b0';g.fillRect(16,38,w-32,h-77)
 g.save();g.beginPath();g.rect(16,38,w-32,h-77);g.clip()
 if(mirror){g.translate(w,0);g.scale(-1,1)}
 function stem(x,y,a,len,width,n,fade){
 let X=x+len*sin(a),Y=y-len*cos(a);g.lineWidth=width;g.strokeStyle='rgba(24,38,32,'+fade+')';g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);g.stroke()
 if(n>0)stem(X,Y,a+between(-.09,.096),len*.93,width*.81,n-1,fade)
 if(n<6){
 let s=n%2?-1:1,dx=between(40,117)*s,dy=between(-101,46);g.beginPath();g.lineWidth=1.8;g.moveTo(X,Y);g.quadraticCurveTo(X+dx*.43,Y+dy*.1,X+dx,Y+dy);g.stroke()
 for(let i=0;i<8;i++){
 let t=between(.39,1.15),u=X+dx*t,v=Y+dy*t*t;g.save();g.translate(u,v);g.rotate(s*(.66+i*.37+between(-.3,.3)));g.fillStyle='rgba(22,37,30,'+fade*.83+')'
 g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(34,-23,between(65,102),-6);g.quadraticCurveTo(27,-9,0,0);g.fill();g.restore()
 }
 }}
 for(let j=0;j<6;j++)stem(38+j*40+between(-22,30),890,between(-.18,.35),between(93,132),between(6,15),8,.15+.113*j)
 g.restore();g.fillStyle='#923728';g.fillRect(304,800,23,32);g.strokeStyle='#d8b98a';g.lineWidth=2;g.strokeRect(308,804,15,24)
 })
 box(M.oak,x,2.035,-2.507,.768,1.893,.04);put('plane',artMat,x,2.035,-2.476,.714,1.838,1)
 for(let d of [-1,1]){put('cyl',M.walnut,x,2.035+d*.934,-2.47,.052,.84,.052,0,0,PI*.5)
 for(let s of [-1,1])put('cyl',M.bronze,x+s*.419,2.035+d*.934,-2.47,.06,.044,.06,0,0,PI/2)}
}
function furnish(){
 painting()
 for(let j=-8;j<=8;j++)panel(.636*j,.441,-2.478,.629,.798,M.oak)
 for(let Y of [.831,.879,3.226,3.31])box(M.oak,0,Y,-2.46,10.88,.057,.104)
 for(let side of [-1,1]){
  inkPanel(side*2.669,side===1);inkPanel(side*3.768,side===-1)
  for(let b of [1.427,2.109,3.213,4.307,5.206])box(M.oak,b*side,2.046,-2.491,.058,2.296,.115)
  for(let j=0;j<5;j++)box(M.mahogany,side*4.811,1.153+.415*j,-2.517,.836,.037,.081)
 }
 fitting(4,0,.046,-1.908,2.47,.941,.652,0,()=>{
 box(M.oak,0,.857,0,2.554,.114,.682)
 for(let s of [-1,1]){box(M.mahogany,1.239*s,.936,0,.079,.073,.686)
 for(let k of [-1,1])box(M.oak,s*.936,.411,k*.213,.099,.822,.102)
 box(M.oak,s*.936,.15,0,.088,.072,.52)}
 box(M.oak,0,.743,0,2.133,.141,.52)
 })
 for(let side of [-1,1]){
 chair(1.84*side,-1.17)
 vase(.626*side,.99,-1.91,.389)
 let X=2.853*side
 box(M.oak,X,.718,-1.35,.691,.07,.655)
 box(M.mahogany,X,.632,-1.35,.588,.113,.549)
 box(M.redwood,X,.147,-1.35,.614,.05,.542)
 for(let d of [-1,1]){box(M.oak,X+d*.28,.394,-1.352,.053,.065,.545);ball(M.bronze,X+d*.13,.642,-1.065,.043)}
 for(let s of [-1,1])for(let r of [-1,1])box(M.oak,X+s*.281,.357,-1.35+r*.25,.056,.68,.06)
 post(M.cream,X,.783,-1.365,.179,.057);post(M.blue,X,.811,-1.365,.2,.018)
 profile([[0,0],[.05,0],[.079,.049],[.085,.078],[.082,.09],[.067,.09],[.064,.071],[.034,.025],[0,.025]],M.cream,X,.819,-1.365)
 post(M.blue,X,.909,-1.365,.17,.008);post(M.cream,X,.919,-1.365,.138,.018);post(M.blue,X,.941,-1.365,.038,.029)
 pot(side*3.988,.044,-1.033,.894)
 box(M.oak,side*4.928,1.028,-1.766,.922,2,.642)
 for(let d of [-1,1]){panel(side*4.928+d*.219,1.082,-1.426,.422,1.602,M.oak);ball(M.bronze,side*4.928+d*.066,1.082,-1.337,.087)}
 for(let j=0;j<=7;j++)box(M.mahogany,side*5.529,1.697,-2.35+j*.67,.08,3.27,.056)
 }
 ao(0,.04,-1.875,3.61,1.31)
 profile([[0,0],[.105,0],[.115,.038],[.161,.067],[.167,.139],[.124,.181],[.148,.213],[.142,.225],[.118,.225],[.111,.204],[.11,.115],[0,.081]],M.bronze,0,.99,-1.936)
 for(let s of [-1,1])put('tor',M.bronze,s*.161,1.15,-1.936,.134,.128,.199)
 post(M.ink,0,1.18,-1.936,.234,.014)
 for(let j=-1;j<=1;j++){post(M.walnut,j*.028,1.343,-1.936,.007,.314);post(M.coral,j*.028,1.5,-1.936,.008,.011)}
 block(0,-1.909,2.51,.664)
 for(let d of [-1,1]){block(d*1.84,-1.17,.605,.598);block(d*2.85,-1.35,.702,.66);block(d*4.928,-1.766,.933,.64)}
 lantern(0,3.49,.171,1.028)
}
function town(){
 moreHouses()
 // x east, z south. Gate axis offset to the east. World units are metres.
 box(M.paving,0,-.107,1,89,.211,85)
 box(M.slate,0,.004,4.36,10.629,.023,13.72)
 for(let s of [-1,1]){
 box(M.stone,1.116*s,.038,4.28,.164,.077,13.89)
 box(M.stone,0,.042,4.285+3.284*s,10.52,.08,.125)
 wallSeg(12*s,1.12,39.38,2.72,PI/2)
 wallSeg(s*6.929,12,10.138,2.39)
 wallSeg(s*9.886,-5.814,3.37,2.272,PI/2)
 }
 box(M.paving,0,.029,4.287,2.13,.084,13.87)
 place(0,0,-6.3,0,()=>{house(11.52,5.5,3,3.64,.54,1.52,'main')
 place(0,.54,0,0,furnish)
 mural(0,3.408,3.568,1.462,.473,'静宜堂')
 })
 for(let side of [-1,1]){
 place(7.483*side,0,-6.443,0,()=>house(3.211,4.39,1,3.01,.312,1.07,'ear',{closed:true}))
 place(8.433*side,0,4.35,-side*PI/2,()=>house(10.07,4.132,3,3.143,.42,1.172))
 walkGallery(side*3.714,11.478,3.666)
 walkGallery(side*5.682,10.54,2.28,PI/2)
 walkGallery(side*5.682,-1.55,1.794,PI/2)
 }
 place(0,0,-16.264,0,()=>house(21.926,4.29,7,3.068,.324,1.13,'normal',{closed:true}))
 wallSeg(0,-18.676,24.2,3.063)
 place(-2.83,0,18.641,PI,()=>house(16.446,3.292,5,2.931,.293,1.13,'normal',{closed:true}))
 wallSeg(11.033,20.365,2.05,3.106);wallSeg(-11.443,20.365,1.225,3.106)
 place(7.78,0,18.552,0,frontGate)
 place(7.78,0,14.45,0,spiritWall)
 place(0,0,12,0,flowerGate)
 for(let side of [-1,1]){
 wallSeg(27.31*side,20.45,30.53,3.02)
 wallSeg(26.96*side,26.62,32.75,2.88)
 box(M.stone,0,.012,23.604+side*2.728,79,.089,.387)
 }
 box(M.wall,0,.001,23.604,85,.022,5.504)
 wallSeg(0,26.62,21.26,2.93)
 for(let x of [-18.5,18.5,-31,31]){
 for(let z of [-15.68,-5.68,5.84,17.25,29.59]){
 let h=between(2.84,3.721)
 place(x,0,z,0,()=>neighbor(10.87,5.55,h))
 }}
 for(let x of [-24,-12,0,12,24])for(let z of [-37,-25.73,31.17,42.6]){
 place(x,0,z,0,()=>neighbor(11.73,6.093,between(2.8,3.6)))}
 for(let x of [-36,-12,0,12,36])for(let z of [-52,54])place(x,0,z,0,()=>neighbor(17,7,3.42))
 localLight(0,2.95,-6.19,28,6.7,8);localLight(7.71,2.552,20.152,15,4.123)
 localLight(0,2.2,13.535,19,5.88);localLight(0,2.903,-2.51,19,6.46,1.1)
}
function neighbor(w,d,h){
 box(M.brick,0,h*.5,0,w,h,d)
 for(let s of [-1,1]){
 box(M.roof,0,h+.663,s*(d*.25+.135),w+.23,.192,d*.55+.264,s*.430)
 box(M.mahogany,0,h-.12,s*(d/2+.12),w,.22,.32)
 for(let i=-2;i<=2;i++){box(M.oak,i*1.98,1.73,s*(d/2+.012),1.36,1.47,.05)
 for(let j=-2;j<=2;j++)box(M.walnut,i*1.98+j*.248,1.73,s*(d/2+.052),.056,1.454,.066)}
 }
 box(M.tile,0,h+1.444,0,w+.39,.245,.481)
}
