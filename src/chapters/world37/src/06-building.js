function lengthBox(m,a,b,w,d=w){
 let q=vec(...b).sub(vec(...a)),p=vec(...a).lerp(vec(...b),.5)
 if(q.length()>.0001)put('box',m,...p.toArray(),w,q.length(),d,tmpQ.setFromUnitVectors(up,q.normalize()))
}
function rowOfPlanks(m,x,y,z,w,d,num){
 for(let k=0;k<num;k++)box(m,x+(k+.5-num/2)*w/num,y-.043,z,w/num-.006,.086,d,0,0,0,between(.74,1.12))
}
function fluted(r,y,m,d,cut=0,seg=100){
 pathStick(samples(seg,t=>radial(mix(cut,tau-cut,t),r,y)),d,m)
}
function stepsZ(x,z,w,n,dh,run,m){
 for(let i=0;i<n;i++){
 let y=dh*(i+1),t=z-(i+.5)*run
 box(m,x,y-.046,t,w,.092,run+.012)
 box(m,x,y-dh*.5,t-run*.45,w,dh,.054)
 }}
function flatWall(x,y,z,h,w,d,m){box(m,x,y+h*.5,z,w,h,d);fence(x,z,w,d)}
function handDesign(ger=false){
 return art(1024,256,(g,w,h)=>{
 g.fillStyle=ger?'#aa361c':'#301a15';g.fillRect(0,0,w,h)
 for(let y of [7,21,235,249]){g.fillStyle=y%2&&y<20?'#e1bb67':'#c88b47';g.fillRect(0,y-3,w,5)}
 for(let i=0;i<5;i++){
 g.save();g.translate(102.4+204.8*i,128)
 for(let j=0;j<4;j++){
 g.rotate(pi/2);g.lineWidth=5;g.fillStyle=ger?'#184342':'#9b3521';g.strokeStyle='#f4ca79'
 if(ger){
 g.beginPath();g.moveTo(2,0);g.bezierCurveTo(77,-75,102,-21,76,5);g.bezierCurveTo(62,16,43,-1,64,-10);g.quadraticCurveTo(83,-9,65,0);g.lineTo(0,0);g.fill();g.stroke()
 g.strokeStyle='#efc059';g.strokeRect(-68,-68,18,18)
 }else{
 g.beginPath();g.moveTo(0,0);g.lineTo(-84,-84);g.quadraticCurveTo(-81,4,-43,-9);g.bezierCurveTo(-5,-23,-66,-78,-56,-34);g.lineTo(0,0);g.fill();g.stroke()
 g.beginPath();g.moveTo(-92,-92);g.lineTo(92,-92);g.stroke()
 g.beginPath();g.arc(0,-71,11,0,tau);g.fillStyle='#ecdfbb';g.fill()
 }}
 for(let j=0;j<12;j++){g.rotate(pi/6);g.fillStyle=j%2?'#f6d693':'#d76e31';g.beginPath();g.moveTo(0,5);g.lineTo(0,-36);g.lineTo(-8,-18);g.fill()}
 g.restore()
 }
 for(let j=0;j<13000;j++){g.fillStyle=j%2?'#ffffef2a':'#220b193d';g.fillRect(rand()*w,rand()*h,3,1)}
 })
}
function meadow(green,extent,near,c,n){
 levelField('leafy_grass',180,extent,c);folds(green?15.7:8.03,green?[0x465f3c,0x677e53,0x697e60]:[0x92944e,0x83804a,0x928467],near)
 for(let i=0;i<n;i++){let a=tau*(i+.5)/n,d=between(extent*.56,extent*1.28)
 if(cos(a)>.94)continue
 grassBed(d*sin(a),d*cos(a),.974,6)}
}
function orbitClamp(a,b,q){return sm(a,b,q)}
