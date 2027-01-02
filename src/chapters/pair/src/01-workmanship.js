// Shared joinery. Painterly detail comes from parametric curves, not photographs.
function rosette(g,x,y,r,n=8){
 g.save();g.translate(x,y)
 for(let j=0;j<n;j++){
 g.rotate(tau/n);g.beginPath();g.moveTo(0,-r*.14)
 g.bezierCurveTo(-r*.35,-r*.38,-r*.21,-r*.78,0,-r)
 g.bezierCurveTo(r*.21,-r*.78,r*.35,-r*.38,0,-r*.14)
 g.fill();g.stroke()
 }
 g.beginPath();g.arc(0,0,r*.207,0,tau);g.fillStyle=g.strokeStyle;g.fill();g.restore()
}
const ribbon=art(2048,160,(g,w,h)=>{
 const v=g.createLinearGradient(0,0,0,h)
 v.addColorStop(0,'#17242a');v.addColorStop(.3,'#244443');v.addColorStop(1,'#153438')
 g.fillStyle=v;g.fillRect(0,0,w,h);g.lineWidth=3;g.strokeStyle='#b39255'
 for(let y of [6,154]){g.beginPath();g.moveTo(0,y);g.lineTo(w,y);g.stroke()}
 g.fillStyle='#1b303e';g.beginPath();g.moveTo(535,80);g.lineTo(605,17);g.lineTo(1443,17);g.lineTo(1513,80);g.lineTo(1443,143);g.lineTo(605,143);g.closePath();g.fill();g.stroke()
 for(let s of [-1,1]){
 g.save();g.translate(1024,80);g.scale(s,1)
 g.strokeStyle='#d9b572';g.fillStyle='#ae5437';g.lineWidth=2.7
 for(let j=0;j<3;j++){
 g.save();g.translate(45+j*128,0);g.scale(1,j%2?-1:1)
 g.beginPath();g.moveTo(0,0);g.bezierCurveTo(64,75,81,-59,128,0);g.bezierCurveTo(175,59,67,51,99,18);g.bezierCurveTo(107,10,121,24,107,27);g.stroke()
 for(let i=0;i<3;i++){g.save();g.translate(19+i*17,16);g.rotate(-.26+i*.42);g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(-30,-16,-13,-47);g.quadraticCurveTo(-1,-35,0,0);g.fillStyle=i===1?'#bd7950':'#588875';g.fill();g.stroke();g.restore()}g.restore()
 }
 g.beginPath();g.moveTo(472,-57);g.lineTo(527,0);g.lineTo(472,57);g.stroke()
 for(let j=0;j<3;j++){g.strokeStyle='#c2a66a';g.fillStyle=j===1?'#a64d32':'#367369';rosette(g,598+123*j,0,j===1?54:39)}
 for(let j=0;j<4;j++){g.save();g.translate(908+29*j,0);g.lineWidth=4;g.strokeStyle=j%2?'#498578':'#dab275'
 g.beginPath();g.moveTo(0,-62);g.lineTo(0,-28);g.lineTo(-15,0);g.lineTo(0,28);g.lineTo(0,62);g.stroke();g.restore()}
 g.restore()
 }
 g.fillStyle='#87583d';rosette(g,1024,80,44,10)
 for(let i=0;i<14500;i++){let a=sin(i*10.79)*5791,b=sin(i*.1963)*711
 g.fillStyle=i%2?'#c99f5d27':'#11090034';g.fillRect((a-Math.floor(a))*w,(b-Math.floor(b))*h,2+i%6,1)}
})
ribbon.userData.shadow=false
const porcelain=art(1536,640,(g,w,h)=>{
 g.fillStyle='#e1dcc1';g.fillRect(0,0,w,h)
 g.strokeStyle='#1c3860';g.fillStyle='#4f6a77';g.lineWidth=3
 for(let i=0;i<8;i++){
 g.save();g.translate(192*i,339)
 for(let t of [-1,1]){
  g.beginPath();g.moveTo(0,0);g.bezierCurveTo(85,187*t,144,-170*t,192,0);g.stroke()
  for(let j=0;j<3;j++){g.save();g.translate(j*58+17,39*t*cos(j*1.3));g.rotate(t*(.5+j*.44));g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(-17,-62,29,-70);g.quadraticCurveTo(34,-23,0,0);g.fill();g.stroke();g.restore()}
 }
 rosette(g,96,0,41,8);g.restore()
 }
 for(let y of [22,29,115,137,177,473,482,525,557,576,613])g.fillRect(0,y,w,6)
})
porcelain.roughness=.28
const petal=(()=>{
 const g=new T.SphereGeometry(.5,14,11),pos=g.attributes.position
 for(let i=0;i<pos.count;i++){let x=pos.getX(i),y=pos.getY(i),z=pos.getZ(i)
 pos.setXYZ(i,x*(.93+y*.8),y,z*.57+(.25-y*y)*.94-y*.46)}
 g.computeVertexNormals();return g
})()
function hangingBud(x,y,z){
 const trims=[[0,.38,.086],[.039,.352,.061],[.081,.295,.042],[.114,.361,.043],[.15,.306,.041],[.201,.222,.16]]
 for(let [i,[off,r,th]] of trims.entries())post([M.teal,M.bronze,M.jade,M.gold,M.mahogany,M.red][i],x,y-off,z,r,th)
 profile([[0,0],[.047,.019],[.086,.078],[.129,.191],[.117,.25],[.072,.296],[0,.296]],M.redwood,x,y-.444,z)
 for(let j=0;j<2;j++)for(let k=0;k<10;k++){
 let a=(k+j*.5)*tau/10,r=j?.122:.093
 put(petal,j?M.jade:M.coral,x+r*sin(a),y-(j?.236:.317),z+r*cos(a),j?.096:.084,j?.192:.239,.107,.44,a)
 }
 post(M.gold,x,y-.436,z,.121,.023);ball(M.bronze,x,y-.481,z,.092,.105,.092)
}
function spandrel(x,y,z,side,w=.68,h=.353){
 const sh=new T.Shape()
 sh.moveTo(0,0);sh.lineTo(w*side,0);sh.lineTo(w*side,-.037)
 sh.bezierCurveTo(w*.935*side,-.134,w*.81*side,-.065,w*.73*side,-h*.32)
 sh.bezierCurveTo(w*.64*side,-h*.62,w*.52*side,-h*.33,w*.42*side,-h*.57)
 sh.bezierCurveTo(w*.3*side,-h*.9,w*.206*side,-h*.54,w*.163*side,-h*.86)
 sh.quadraticCurveTo(w*.14*side,-h,0,-h);sh.closePath()
 for(let i=0;i<3;i++){let p=new T.Path();p.absellipse(w*side*(.23+i*.245),-h*(.302-.058*i),w*(.078-i*.009),h*(.148-.038*i),0,tau,false,.3*side);sh.holes.push(p)}
 const geo=new T.ExtrudeGeometry(sh,{depth:.082,curveSegments:10,bevelSegments:2,bevelSize:.005,bevelThickness:.005})
 mesh(geo,M.teal,x,y,z-.041)
 box(M.mahogany,x+side*.497*w,y+.012,z,w+.032,.051,.147)
 box(M.bronze,x+side*.501*w,y-.011,z+.077,w,.01,.008)
 for(let i=0;i<3;i++){
 let xx=x+w*side*(.176+i*.233),yy=y-h*(.56-i*.128)
 put('tor',M.gold,xx,yy,z+.044,.048,.048,.042)
 ball(M.red,xx,yy,z+.049,.031,.031,.02)
 }
}
function finishLamp(x,y,z,r,h,a){
 for(let j=0;j<2;j++){
 const off=h*(.336+j*.041),d=r*Math.sqrt(1-4*(off/h)**2)
 for(let s of [-1,1])put('tor',j?M.bronze:M.gold,x,y+s*off,z,1.094*d,1.094*d,.047*a,PI*.5)
 }
 for(let j=0;j<14;j++){
 let ang=j*tau/14,u=.028*a
 rod(M.coral,x+cos(ang)*.015*a,y-.689*h,z+sin(ang)*.015*a,x+cos(ang)*u,y-(.966+.028*sin(j*3))*h,z+sin(ang)*u,.0085*a)
 }
}

