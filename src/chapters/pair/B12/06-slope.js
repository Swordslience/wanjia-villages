// Frontages face +Z (south). The gate is displaced 5.45 m east of the centreline.
const fogValue=.0087,lower=2.24,bench=3.5,entrance=5.45,terrace=group('正房台地'),wings=group('厢房和倒座'),fences=group('巷门与围墙'),det=group('院中生活'),slope=group('垒石与回填'),routeLine=group('入院路线'),measure=group('同一把尺',study)
const basalt=surface('fc_rock',0xf7eee1,1.38,1.19,.98)
const veins=[0xc4b494,0xa9a4a4,0x917876,0xa4907f,0x9f9484,0xcebeac,0x8e8182,0x9d978c]
const stones=[]
for(let i=0;i<12;i++){
 let g=new RoundedBoxGeometry(1,1,1,1,between(.065,.149)),p=g.attributes.position
 let cut=Array.from({length:8},()=>[between(-.098,.091),between(-.077,.074),between(-.095,.088)])
 for(let j=0;j<p.count;j++){
 let x=p.getX(j),y=p.getY(j),z=p.getZ(j),k=cut[(x>0?1:0)+(y>0?2:0)+(z>0?4:0)]
 p.setXYZ(j,x+k[0]*abs(x*1.7)+.018*sin(12*y+6*z),y+k[1]*abs(1.57*y),z+k[2]*abs(1.8*z)+.021*cos(7*x-9*y))
 }
 g.computeVertexNormals();stones.push(g)
}
function revet(x,z,length,lo,hi,angle=0,white=false){
 place(x,0,z,angle,()=>{
 let h=hi-lo,n=max(1,Math.round(h/.258))
 box(M.rock,0,lo+h/2,-.17,length,h,.32)
 for(let row=0;row<n;row++){
 let k=-length/2,H=h/n,y=lo+H*(row+.5)
 while(k<length/2-.01){
 let w=between(.28,.8);if(k+w>length/2-.22)w=length/2-k
 let m=new T.Color(pick(veins)).multiplyScalar(between(1.62,2.04)*(white?1.36:1))
 put(pick(stones),basalt,k+w*.5,y,.034+.072*(1-row/n)+between(-.038,.014),w*1.018,H*1.033,between(.278,.397),between(-.06,.06),between(-.08,.08),between(-.044,.044),m);k+=w
 }}
 let N=Math.ceil(length/.68)
 for(let i=0;i<N;i++)put('soft',stoneface,((i+.5)/N-.5)*length,hi-.034,.025,length/N-.008,.096,.52,0,0,0,between(.8,1.28))
 })
}
function pavement(x,z,w,d,y){
 box(M.slate,x,y-.114,z,w,.183,d)
 let n=Math.round(d/.48)
 for(let j=0;j<n;j++){
 let u=-w/2
 while(u<w*.5-.002){
 let W=between(.54,1.23);if(w*.5-u-W<.31)W=w*.5-u
 put('soft',M.paving,x+u+W/2,y-.036+between(-.004,.002),z+d*((j+.5)/n-.5),W-.009,.07,d/n-.01,0,0,0,new T.Color(pick([0xeee0cf,0xb0a9a2,0xeceae4,0xddd4d1,0xbcbab7,0xd6c7af])))
 u+=W
 }}
}
function flight(x,foot,count,lo,step,run,width){
 for(let i=0;i<count;i++){
 let z=foot-(i+.5)*run,y=lo+step*(i+1)
 box(M.rock,x,(lo+y)/2-.06,z,width,y-lo+.08,run+.01)
 let s=between(.24,.74),w=width*s
 for(let [u,W] of [[-width/2+w/2,w],[w/2,width-w]])put('soft',M.paving,x+u,y-.064,z+.016,W-.004,.128,run+.053,between(-.01,.01),0,0,between(.75,1.11))
 for(let k of [-1,1])put(pick(stones),basalt,x+k*(width/2+.116),y-.005,z,.259,.232,run+.012,0,0,0,between(.73,1.05))
 }
}
function porch(){
 for(let k of [-1,1]){
 column(k*1.09,.48,2.6,.243);column(k*1.09,-.424,2.6,.216)
 box(M.brick,k*1.324,1.26,0,.456,2.55,1.31)
 box(M.stone,k*1.316,.19,0,.522,.394,1.486)
 box(M.redwood,k*1.01,1.29,-.062,.22,2.59,.24)
 place(.931*k,.025,-.056,-k*1.39,()=>{
 for(let j=0;j<5;j++)box(M.red,-k*(j+.5)*.18,1.18,0,.179,2.31,.107,0,0,0,between(.67,1.12))
 for(let y of [.27,2.07,1.21])box(M.ink,-k*.451,y,-.065,.895,.067,.053)
 ball(M.bronze,-k*.716,1.27,.075,.159,.179,.059);put('tor',M.bronze,-k*.716,1.184,.117,.158,.16,.17)
 })
 lantern(1.072*k,2.483,.822,.72)
 }
 lintel(0,2.554,.529,3.074,.31);box(M.oak,0,.058,0,2.2,.124,.158);roof(3.51,.984,2.889,.623,1)
 mural(0,2.557,.682,1.07,.26,'耕读传家','#ddbb87','#34251c',.715)
}
function ridgeVillage(){
 const H=(x,z)=>min(-.32+(max(0,-z-2)*.36)+max(0,abs(x)-10)*.19,15)+min(1,max(0,abs(x)-11,-z-10,z-21)*.16)*(sin(x*.32)*1.1+cos(z*.67)*.56+cos(x*.4+z*.18)*.57)+max(0,-z-21)*.52
 strata(H,4.1,4.1,178,125);ridges(28)
 for(let s of [-1,1]){
 for(let j=0;j<4;j++){
 let x=s*(15.7+rand()*1.8),z=12-j*8.37,y=max(.01,H(x,z)+1.2)
 place(x,y,z,s*between(-.036,.218),()=>{
 box(basalt,0,-3,0,10.1,6,7.85)
 box(M.wall,0,1.55,-.54,8.88,3.1,4.87)
 for(let u of [-2.76,0,2.76])lattice(u,1.997,2.29,2.71,1.19)
 roof(9.16,2.94,3.277,1.364,0);wallSeg(0,3.55,9.95,1.71)
 })
 }
 for(let j=0;j<2;j++){
 let x=s*(4.85+j*10.18),z=-16.5-rand()*2,y=H(x,z)+1.91
 place(x,y,z,-s*.094,()=>{box(basalt,0,-2.8,0,10.21,5.6,7.47);box(M.brick,0,1.51,0,9.38,3.02,4.51);roof(9.67,2.86,3.17,1.441,0)})
 }}
 for(let i=0;i<83;i++){
 let x=between(-41,41),z=between(-36,31)
 if(abs(x)<12&&z> -13&&z<23||abs(x)>11&&abs(x)<20&&z> -21&&z<16)continue
 tree(x,H(x,z)-.57,z,between(5.8,11.5),pick([amber,autumn,green,green]),.38,true)
 }
 for(let i=0;i<220;i++){
 let x=between(-33,33),z=between(-26,26);if(abs(x)<10.3&&z> -11.9&&z<21.9)continue
 let h=between(.43,2.94);put('rock',stoneface,x,H(x,z),z,h*1.73,h*1.46,h,rand(),rand()*pi,0,between(.54,1))
 }
}
function build(){
 M.red.color.setHex(0x895543);M.teal.color.setHex(0x473228);M.jade.color.setHex(0x5b4436)
 layer(slope,()=>{
 box(earth,0,-.991,5,22.2,1.96,32)
 box(earth,0,.94,2.47,17.82,2.27,16.21)
 box(earth,0,2.763,-5.94,17.82,1.134,9.18)
 pavement(0,18.42,24,4.61,0);pavement(0,4.741,17.83,12.25,lower);pavement(0,-5.97,17.82,9.26,bench)
 box(earth,-2.48,1.082,11.22,12.85,2.217,1.27);revet(-2.48,11.877,12.85,-.21,lower);revet(3.95,11.362,1.175,-.17,lower,pi/2);revet(7.836,10.85,2.214,-.21,lower)
 for(let s of [-1,1]){
 revet(8.91*s,4.81,12.32,-.47,lower,pi*.5*s);revet(8.91*s,-5.97,9.27,-.24,bench,pi*.5*s)
 revet(s*5.198,-1.308,7.43,lower-.16,bench,0,true)
 }
 // Two flights with a true middle landing, backed with earth and a retaining cheek on either side.
 flight(entrance,16.73,7,0,.16,.349,2.42);flight(entrance,13.413,7,1.12,.16,.349,2.42)
 pavement(entrance,13.85,2.52,.9,1.12);pavement(entrance,10.97,2.6,.26,lower)
 for(let j=0;j<7;j++){
 let z=13.413-(j+.5)*.349
 box(earth,entrance,.517,z,2.372,1.2,.36)
 }
 box(earth,entrance,.493,13.82,2.42,.95,.97)
 for(let s of [-1,1]){
 revet(entrance+s*1.19,12.654,3.392,-.12,1.12,pi*s/2)
 }
 flight(0,1.051,7,lower,.18,.337,2.767)
 })
 layer(wings,()=>{
 for(let s of [-1,1])place(s*6.471,lower,3.833,-s*pi/2,()=>house(7.622,3.21,3,2.946,.295,.927,'wing',{closed:true}))
 place(-2.263,lower,10.151,pi,()=>house(10.56,2.335,3,2.658,.205,.833,'wing',{closed:true}))
 })
 layer(fences,()=>{
 place(entrance,lower,10.59,0,porch)
 for(let s of [-1,1]){
 place(s*8.57,lower,4.639,0,()=>wallSeg(0,0,12.02,2.3,pi/2))
 place(s*8.57,bench,-5.819,0,()=>wallSeg(0,0,9.12,2.305,pi/2))
 place(s*7.211,bench,-1.79,0,()=>wallSeg(0,0,2.86,1.674))
 }
 place(0,bench,-10.17,0,()=>wallSeg(0,0,17.43,2.089))
 place(0,lower,10.638,0,()=>{wallSeg(7.781,0,1.666,2.345);wallSeg(3.456,0,.906,2.333);wallSeg(-8.084,0,1.04,2.333)})
 })
 layer(terrace,()=>{
 place(0,bench,-6.25,0,()=>{house(11.52,5.5,3,3.64,.54,1.52,'main')
 place(0,.54,0,0,furnish);mural(0,3.408,3.568,1.49,.482,'山居秋实')})
 })
 localLight(0,6.55,-5.23,48,8,4);localLight(0,6.26,-1.79,28,8,1.4);localLight(5.44,4.39,11.6,26,7)
 layer(det,()=>{
 jar(-2.62,lower,2.51,.914);jar(2.78,lower,1.9,.825)
 for(let i of [-1,1]){pot(2.96*i,bench,-1.91,.779);pot(i*2.195,lower,.28,.61)}
 for(let j=0;j<7;j++)for(let k=0;k<5-j*.51;k++)put('rod',M.bark,-3.332+.144*k+.03*j,lower+.077+j*.128,5.855,.153,between(1.35,1.64),.153,pi/2,between(-.033,.033))
 for(let j=0;j<2;j++){
 let x=3.81+j*.49
 for(let k=0;k<13;k++)ball(M.terra,x,lower+1.96-k*.117,11.06,.149,.19,.142,between(.88,1.5))
 }
 })
 layer(outside,()=>{
 ridgeVillage();laneDetails()
 tree(-2.545,lower,4.495,5.714,autumn,.27)
 tree(-5.79,-.021,13.69,8.45,amber,.427)
 tree(9.373,.015,13.7,4.98,green,.213)
 tree(-6.976,bench,-4.37,6.84,green,.234)
 tree(7.374,bench,-6,7.5,amber,.242)
 for(let i=0;i<385;i++){
 let x=between(-8.98,8.95),z=between(11.29,16.2)
 if(abs(x-entrance)<1.68||z>12.11&&abs(x+5.79)>1.83&&x<7.41)continue
 let w=between(.093,.451);put(pick(stones),basalt,x,0,z,w,w*between(.489,1.09),w*.84,rand(),rand())
 if(i%3===0)leafCluster(x,w*.57,z,w*.897,green,18,.071)
 }
 for(let i=0;i<547;i++){
 let x=between(-4.28,3.476),z=between(1.115,7.17)
 put('leaf',M.terra,x,lower+.011,z,.067,.008,.099,0,rand()*pi,0,new T.Color(pick(autumn)).multiplyScalar(2))
 }
 })
 makeLessons();soilSection()
}
async function finishAssets(){
 for(let k of [3,4]){
 let f=pieces[k],sculpt=await glb(k),bounds=new T.Box3().setFromObject(sculpt),size=bounds.getSize(vec()),center=bounds.getCenter(vec())
 for(let {transform,W,H,D} of f.poses){
 const parent=new T.Group(),scaled=sculpt.clone(true)
 scaled.position.sub(center);scaled.position.y=-bounds.min.y
 scaled.traverse(g=>{if(g.isMesh){g.castShadow=g.receiveShadow=true;g.material.side=T.FrontSide;g.material.metalness=0;g.material.roughness=.84}})
 parent.add(scaled);parent.rotation.y=-pi/2;parent.scale.set(D/size.x,H/size.y,W/size.z);parent.applyMatrix4(transform);f.master.add(parent)
 }
 f.state='ready';f.proxy.visible=false;terrace.add(f.master)
 }
}
function animateEnvironment(t){if(!lab){for(let l of lights)if(sunTime===2)l.intensity=l.userData.watts*(1+.029*sin(t*2.17+l.position.z)+.014*cos(t*4.2))}}

function laneDetails(){
 // A single cart wheel, stacked split billets, a line of walking stones and grasses at the stonework.
 let wheel=mat(0x553721),iron=mat(0x2e2821,{metalness:.32}),cutWood=mat(0xab8057)
 place(-.65,.697,12.524,.23,()=>{
 put('tor',wheel,0,0,0,1.358,1.358,1.36,-.261);put('tor',iron,0,0,0,1.423,1.423,1.062,-.261)
 for(let i=0;i<14;i++){let t=i*tau/14;rod(wheel,0,0,0,.615*cos(t),.594*sin(t),-.16*sin(t),.046,'box')}
 put('cyl',wheel,0,0,0,.233,.314,.233,1.31);put('cyl',iron,0,.037,.147,.173,.053,.173,1.31)
 })
 for(let j=0;j<7;j++)for(let i=0;i<13-j;i++){
 let x=-4.19+i*.202+.091*j,y=.086+j*.159,z=12.826+rand()*.195
 put('rod',M.bark,x,y,z,.204,1.25,.19,pi/2,0,0,between(.64,1.01))
 put('rod',cutWood,x,y,z+.625,.168,.004,.163,pi/2,0,0,between(.57,1.09))
 }
 for(let i=0;i<370;i++){
 let x=between(-9.13,9.13),z=between(11.26,16.11)
 if(abs(x-entrance)<1.72)continue
 put('rock',basalt,x,.004,z,rand()*.117,.038,rand()*.085,0,rand()*pi)
 if(i>209||z>12.6&&abs(x-entrance)>2.1&&x> -4&&x<7)continue
 for(let j=0;j<11;j++){
 let t=rand()*tau,d=between(.04,.33)
 rod(M.pine,x,-.05,z,x+d*cos(t),between(.052,.372),z+d*sin(t),.022,'cone',new T.Color(pick(green)).multiplyScalar(4))
 }
 }
 for(let i=0;i<15;i++)put(pick(stones),stoneface,-8.96+i*.81,0,14.82+.174*cos(i*.81),.886,.107,between(.56,.91),.01,between(-.27,.27))
}
const soilCut=group('剖面 · 夯筑土层')
function soilSection(){
 soilCut.visible=false
 layer(soilCut,()=>{
 for(let [z,d,bot,top] of [[5,32,-1.97,-.04],[4.74,12.12,-.05,2.203],[-5.96,9.28,-.04,3.451]]){
 let n=Math.ceil((top-bot)/.386)
 for(let i=0;i<n;i++){
 let h=(top-bot)/n;box(earth,0,bot+h*(i+.5),z,.046,h+.001,d,0,0,0,between(1.45,2.38))
 }}
 })
}
