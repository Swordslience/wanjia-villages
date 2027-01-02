const shadowSpan=23.8,hills=[0x7a745b,0x787e77,0x767e89],fogValue=.0084
const terraces=Array.from({length:5},(_,j)=>group('第 '+(j+1)+' 层外观')),shop=group('临广场的示范商店'),vigas=group('主梁'),latillas=group('小木杆'),roofMud=group('屋面土层'),terraceAccess=group('梯与屋顶口'),rockBlock=group('土坯墙样段',study),topPole=group('小杆样段',study),earthTop=group('土层样段',study),roundPole=group('整木样段',study)
const clayWashes=[0xe9aa83,0xe2a179,0xdca583,0xd09773,0xe1b393].map((c,i)=>{let m=white(surface('daub_wall',c,1.987+.087*i,2.214,.815),1.324);aged(m,.966);return m})
const turquoise=white(surface('timber',0x4aa2ab,.53,1.91,.454),1.416),blueGreen=white(surface('timber',0x2d7681,.643,1.832,.571),1.35),logEnd=mat(0x896140),shadowWood=surface('shared_dark_wood',0xa57d5d,.794,1.87,.615),dimGlass=mat(0x282c2b,{roughness:.284}),mudTrim=clayWashes[0]
const wallShape=new RoundedBoxGeometry(1,1,1,2,.021)
{
 let p=wallShape.attributes.position
 for(let i=0;i<p.count;i++){let x=p.getX(i),y=p.getY(i),z=p.getZ(i),s=1-y*.013-.0017*cos(z*42+y*5)
 p.setXYZ(i,x*s,y+.004*cos(17*x+4*z),z*s)}wallShape.computeVertexNormals()
}
const grainDisk=art(256,256,(c,w,h)=>{
 c.fillStyle='#805439';c.fillRect(0,0,w,h)
 for(let i=1;i<31;i++){c.lineWidth=i%3?1.4:2.44;c.strokeStyle=i%3?'#60381b':'#ac7a44';c.beginPath();c.ellipse(121,137,i*4.77,i*4.38,.033*i,0,tau);c.stroke()}
 c.fillStyle='#1d1511';for(let j of [0,2.13,3.7]){c.beginPath();c.moveTo(124+24*cos(j),131+24*sin(j));c.lineTo(126+133*cos(j),128+133*sin(j));c.lineTo(126+133*cos(j+.038),128+133*sin(j+.038));c.fill()}
})
const storeSign=art(896,212,(c,w,h)=>{
 c.fillStyle='#412616';c.fillRect(0,0,w,h)
 c.strokeStyle='#d6b077';c.lineWidth=5;c.strokeRect(14,14,w-28,h-28)
 c.font='bold 132px Georgia';c.fillStyle='#f0dfb3';c.textAlign='center';c.fillText('POTTERY',448,151)
})
function roundedWall(m,x,y,z,w,h,d,q=1){put(wallShape,m,x,y,z,w,h,d,0,0,0,q)}
function vig(x,y,z,length,d,real=true){
 let Z=z+between(.257,.565)+(!real&&z>0?.076*sin(3.481*x+y*1.662):0),D=real?length:1.176
 rod(shadowWood,x,y,Z-D,x,y,Z,d,'cyl',between(.746,1.196))
 medal(grainDisk,x,y,Z+.004,d*.47)
}
function ladderP(x,y,z,h,w=.662){
 let b=1.122,H=h+1.303,n=Math.round(h/.296)
 for(let s of sides)rod(smoked,x+w*.5*s,y,z+b,x+(w*.521+.077)*s,y+H,z+b*(1-H/h),.104,'rod',1.01)
 for(let j=1;j<=n;j++){
 let v=j/n,Z=z+b*(1-v),Y=y+h*v
 rod(log,x-w*.635,Y,Z+.049,x+w*.635,Y,Z+.049,.077)
 for(let s of sides)put('tor',ropeFiber,x+s*(.5*w+.056*v),Y,Z+.024,.177,.176,.231,pi*.5-.325,0,-.093*s)}
}
function casement(x,y,z,w,h,m){
 let edge=.074
 box(jet,x,y,z,w+.034,h+.027,.075)
 box(dimGlass,x,y,z+.042,w*.853,h*.85,.02,0,0,0,1+.234*cos(x*4.421+y*2.2))
 for(let s of sides){
 box(m,x+w*.5*s,y,z+.068,edge,h+.054,.086)
 box(m,x,y+h*.5*s,z+.072,w+.086,edge,.088)}
 if(w>.53){box(m,x,y,z+.079,.037,h,.057);box(m,x,y+.053,z+.079,w,.039,.058)}
 soft(mudTrim,x,y-h*.5-.072,z+.036,w+.23,.088,.279)
}
function closedDoor(x,y,z,M){
 box(jet,x,y+.961,z,1.217,1.944,.092)
 for(let i=-3;i<=3;i++)box(M,x+i*.145,y+.936,z+.058,.143,1.761,.053,0,0,0,between(.831,1.133))
 for(let s of sides)box(log,x+s*.575,y+.975,z+.079,.086,1.92,.092)
 box(shadowWood,x,y+1.925,z+.064,1.427,.142,.203)
 ball(bronze,x+.347,y+.984,z+.134,.076)
 box(earth,x,y+.086,z+.211,1.532,.169,.592)
}
function parapet(m,x,y,z,w,d){
 for(let s of sides){
 roundedWall(m,x,y+.144,z+s*(d/2-.148),w,.346,.332,1.033)
 roundedWall(m,x+s*(w/2-.144),y+.154,z,.319,.329,d-.521,1.042)}
}
function smokeCap(x,y,z,m){
 put('cone',m,x,y+.488,z,.556,.997,.6)
 post(m,x,y+.926,z,.498,.124);post(jet,x,y+.997,z,.318,.018)
}
const roofPlug=group('现代示范间完整屋面')
const publicBounds=[[-11.527,-7.66,2.357],[-7.66,-2.703,4.553],[2.703,7.847,2.646],[7.847,12.551,4.061]]
const tierData=[
 publicBounds,
 [[-11.018,-6.924,-1.061],[-6.924,-1.889,1.497],[-1.889,3.131,-.369],[3.131,7.743,.251],[7.743,12.049,1.582]],
 [[-9.412,-4.918,-3.847],[-4.918,.251,-2.055],[.251,5.294,-2.917],[5.294,9.528,-2.112]],
 [[-6.624,-1.277,-4.728],[-1.277,3.682,-5.281]],
 [[-6.094,-1.383,-7.521]]]
const terraceH=[.026,3.158,6.087,8.814,11.619,14.208]
function pueblo(){
 for(let k=0;k<5;k++){
 let y=terraceH[k],Y=terraceH[k+1],base=-11.842+k*.214
 layer(terraces[k],()=>{
 for(let [i,[l,r,z]] of tierData[k].entries()){
 let x=(l+r)*.5,w=r-l,d=z-base,m=clayWashes[(k*3+i)%5]
 roundedWall(m,x,(y+Y)/2-.101,z-d*.5,w+.037,Y-y+.212,d,k<2?.947+.116*cos(3.683*i+1.7*k):1)
 parapet(m,x,Y,z-d*.5,w,d)
 if(k<3&&(i+k)%2===0||k===1&&i===1)closedDoor(x-.548,y,z+.071,i===2?blueGreen:pick([grainWood,smoked,turquoise]))
 else if(i!==2||k!==3)casement(x-w*.241,y+1.458,z+.04,.616,.766,pick([smoked,blueGreen,shadowWood]))
 if((k!==4||i!==0)&&!(k===1&&i===3)&&!(k===2&&i===0))casement(x+w*.245,y+1.496,z+.046,.681,.877,pick([turquoise,blueGreen,heartWood,shadowWood]))
 let a=ceilLocal(w/.714)
 for(let j=0;j<a;j++)vig(l+w*(j+.5)/a,Y-.514+between(-.041,.034),z,.725,between(.129,.211),false)
 for(let side of sides)if(i===(side<0?0:tierData[k].length-1)){
 let p=side<0?l:r
 place(p,y,(base+z)/2,side*pi/2,()=>{
 let N=max(1,floor(d/3.043))
 for(let j=0;j<N;j++)casement(d*((j+.5)/N-.5),1.354,.067,.56,.645,shadowWood)
 })
 }
 if((k+i)%2===0)smokeCap(r-.681,Y,z-.726,m)
 if(!k&&(i===1||i===2)){
 box(log,r-.66,Y-.114,z+.414,.194,.167,.943);box(ink,r-.66,Y-.109,z+.895,.152,.088,.019)}
 }} )
 }
 layer(terraces[0],()=>roundedWall(clayWashes[2],0,1.539,-6.872,5.432,3.182,9.82))
 for(let [k,x,z] of [[0,-4.781,4.642],[0,8.684,4.199],[1,1.973,-.281],[1,-6.253,1.644],[2,-3.711,-2.001],[3,1.241,-5.156],[4,-3.036,-7.397]]){
 layer(terraces[k],()=>ladderP(x,terraceH[k],z,terraceH[k+1]-terraceH[k]))
 if(!k)fence(x,z+.557,1.1,1.388)
 }
}
const ceilLocal=Math.ceil
function shopBody(){
 let m=clayWashes[1]
 layer(shop,()=>{
 cropField('M14',0,.821,5.372,5.689,.111)
 for(let s of sides)roundedWall(m,s*2.413,1.531,.827,.571,3.152,5.643)
 box(m,0,1.572,-1.927,4.661,3.143,.635)
 facade(m,-2.631,2.631,0,3.177,3.319,.669,[[-1.668,.72,1.073,.893],[0,1.458,0,2.23],[1.668,.72,1.073,.893]])
 for(let s of sides){let x=s*1.663
 for(let j of sides){
 box(blueGreen,x+j*.339,1.538,3.387,.074,.926,.134)
 box(blueGreen,x,1.533+j*.421,3.384,.718,.075,.132)
 }
 box(turquoise,x,1.548,3.391,.041,.906,.092)
 box(turquoise,x,1.548,3.393,.736,.038,.099)
 soft(mudTrim,x,1.036,3.387,1.001,.096,.927)
 box(blueGreen,s*.753,1.197,3.615,.116,2.223,.161)}
 box(log,0,2.239,3.582,1.821,.147,.281)
 box(dayStone,0,.092,3.672,1.842,.167,.707)
 place(-.669,.117,3.617,1.443,()=>{
 for(let i=0;i<9;i++)box(turquoise,.074+.14*i,1.01,.002,.136,1.986,.061,0,0,0,between(.792,1.24))
 for(let h of [.344,1.668])box(blueGreen,.626,h,-.047,1.267,.096,.047)
 ball(bronze,1.084,1.046,-.073,.093)})
 box(wood,0,2.456,3.782,1.572,.374,.077);panel(storeSign,0,2.461,3.826,1.571,.375)
 })
 layer(vigas,()=>{for(let i=0;i<8;i++)vig(i===5?.84:i===6?2.082:i===7?2.536:(i-3.5)*.685,2.771,3.649,6.115,.21)})
 layer(latillas,()=>{for(let j=0;j<71;j++){
 let z=3.577-j*.08,m=j%5?ashWood:grainWood
 let stick=(a,b)=>rod(m,a,2.913,z,b,2.913,z,.083,'rod',between(.7,1.141))
 if(z>1.113&&z<2.113){stick(-2.529,1.034);stick(1.988,2.529);layer(roofPlug,()=>stick(1.034,1.988))}
 else stick(-2.529,2.529)
 }})
 layer(roofMud,()=>{
 span(m,-2.711,1.034,2.945,3.161,.833,5.669)
 span(m,1.988,2.711,2.945,3.161,.833,5.669)
 for(let [z,d] of [[-.444,3.115],[2.891,1.556]])span(m,1.034,1.988,2.945,3.161,z,d)
 layer(roofPlug,()=>span(m,1.034,1.988,2.945,3.161,1.613,1))
 parapet(m,0,3.156,.837,5.396,5.661)
 })
 layer(fittings,()=>{
 rack(0,.113,-1.303,3.72,2.188,.544,4)
 let mica=mat(0x934926,{roughness:.473,metalness:.13})
 for(let j=0;j<4;j++)for(let i=-3;i<=3;i++){
 let h=between(.23,.479),x=i*.501,y=.279+j*.659
 vessel(x,y,-1.276,h,(i+j+4)%3,pick([burnt,mica,terracotta,clay,jet]),(i+j)%5===0)}
 for(let s of sides){
 place(s*1.801,.114,.916,-s*pi/2,()=>{
 bench(0,0,0,3.249,.702,.714,ashWood)
 for(let i=-2;i<=2;i++)vessel(i*.62,.717,.031,i%2?.226:.41,i%2?3:2,i===0?mica:burnt)
 for(let i of [-1,1])earthenPot(i*.634,0,.039,.517,clay)
 })}
 earthenPot(-1.064,.116,-.471,.657,burnt)
 earthenPot(1.047,.116,-.413,.533,mica)
 reflectLight(.084,2.21,1.772,4.22,5.348);reflectLight(.064,1.951,-.391,3.294,4.186)
 })
}
function sampleRoof(){
 layer(rockBlock,()=>{
 for(let s of sides){
 box(clayWashes[1],0,.728,1.414*s,3.181,1.456,.42)
 for(let j=0;j<6;j++)for(let i=0;i<6;i++)soft(i%2?adobe:terracotta,(i-2.5)*.523,.125+j*.241,1.414*s,.514,.237,.443,between(.748,1.041))}
 })
 layer(roundPole,()=>{for(let i=0;i<5;i++)vig((i-2)*.656,1.547,1.591,3.91,.221)})
 layer(topPole,()=>{for(let j=0;j<42;j++){
 let z=(j-20.5)*.079;rod(j%3?grainWood:log,-1.614,1.692,z,1.616,1.692,z,.078)}})
 layer(earthTop,()=>{
 box(weave,0,1.767,0,3.239,.071,3.29)
 box(terracotta,0,1.881,0,3.266,.175,3.335)
 box(clayWashes[4],0,2.012,0,3.266,.106,3.335)
 })
 layer(terraceAccess,()=>{
 for(let u of [-1,1])box(mudTrim,1.512+u*.491,3.232,1.613,.121,.119,1.136)
 for(let u of [-1,1])box(mudTrim,1.512,3.235,1.613+u*.51,1.067,.118,.117)
 for(let s of sides)rod(log,1.51+s*.317,.177,1.081,1.51+s*.317,3.951,1.734,.088)
 for(let j=0;j<11;j++)rod(log,1.151,.332+j*.299,1.113+.052*j,1.879,.332+j*.299,1.113+.052*j,.068)
 ladderP(1.447,.09,3.724,3.26,.736)
 })
 terraceAccess.visible=false
}
function build(){
 focusPoint.set(.171,5.386,-.478);pueblo();shopBody();sampleRoof()
 layer(outside,()=>{
 levelField('M14',192,24,0xe3b580);folds(24.5,hills,36)
 for(let i=0;i<43;i++){
 let a=between(-2.117,2.117),r=between(21.316,35.586),x=r*sin(a),z=-r*cos(a)
 tree(x,z,between(5.56,9.648),false)}
 for(let s of sides){
 for(let j=0;j<15;j++){
 let x=s*between(12.99,17.989),z=between(-7.161,7.118)
 grassBed(x,z,1.348,11);if(j%3===0)understory(x,z,1.552,5,0xa48e51)}
 for(let j=0;j<5;j++)tree(s*between(15.991,19.723),between(-10.6,9.653),between(5.412,9.644),false)
 for(let j=0;j<6;j++){let x=s*(4.352+j*1.738)
 if(j%3===1)understory(x,5.127,.576,5,0xb49953)
 chips(x,-.03,6.016,2.005,3.55,26)}
 }
 for(let x of [-10.741,-7.02,3.331,10.237]){understory(x,4.513,.681,6,0xbfa351);grassBed(x,5.183,.483,4)}
 chips(-.654,-.027,7.751,21.785,7.542,454)
 })
}