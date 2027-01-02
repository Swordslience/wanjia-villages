const pieces=[null,...['抱鼓石','影壁福字','太师椅','条案'].map((name,i)=>({id:i+1,name,proxy:group('手工构件·'+name),master:group('藏品·'+name),state:'idle',poses:[]}))]
function fitting(i,x,y,z,W,H,D,rot,fn){
 const piece=pieces[i]
 place(x,y,z,rot,()=>{piece.poses.push({transform:frame.clone(),W,H,D});layer(piece.proxy,fn)})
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
