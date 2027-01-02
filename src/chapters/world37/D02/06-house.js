const shadowSpan=20.4,fogValue=.011,duration=10.57
const poles=group('柱与穿枋'),hull=group('雕板墙'),bamboo=group('叠竹屋面'),purlins=group('脊檩与斜椽'),crest=group('挑脊与顶柱'),alang=group('对面粮仓'),stair=group('前梯')
const carving=handDesign(),chestnut=surface('timber',0x87422d,.682,1.847),bambu=surface('timber',0xbb935b,.58,2.681),blackwood=surface('shared_dark_wood',0x674f37,.74,1.9),ivoryHorn=mat(0xb6a078),soot=mat(0x31241e)
const wallZ=4.717,spanZ=7.158
function arcRoof(t,q,s){
 // Longitudinal ridge and both eaves have separate rises. The inner battens follow both.
 let a=abs(t),b=abs(q),r=2.941+.378*a**3
 return [s*r*b,6.632+3.814*a**3.11-b**.92*(2.438+2.021*a**3)+.135*b**4,t*(spanZ-.762*b**1.28)]
}
function houseRoof(small){
 let c=small?alang:bamboo
 layer(c,()=>{
 for(let s of sides){
 geoSheet(blackwood,118,22,(u,v)=>[...arcRoof(u*2-1,v,s),u*6,v*3,.811+.139*cos(u*91)],s)
 for(let j=0;j<=144;j++){
 let t=2*j/144-1
 let p=samples(9,b=>{let a=arcRoof(t,b,s);a[1]+=.099+sin(j*3)*.017;return a})
 pathStick(p,.134,j%3?bambu:ashWood)
 if(j%2===0){let P=p.at(-1);rod(blackwood,P[0],P[1],P[2],P[0]+s*.066,P[1]-.045,P[2],.084)}
 }
 for(let i=0;i<=11;i++){
 let v=i/11
 pathStick(samples(72,j=>{let P=arcRoof(j*2-1,v,s);P[1]+=.187;return P}),i===11?.11:.045,blackwood)
 }
 }
 for(let i=-2;i<=2;i++)pathStick(samples(74,t=>{let p=arcRoof(2*t-1,0,1);p[0]+=.057*i;p[1]+=.244-abs(i)*.048;return p}),.166,heartWood)
 })
 layer(small?alang:purlins,()=>{
 for(let d of sides){
 for(let k=0;k<=6;k++)pathStick(samples(45,v=>{let a=arcRoof(v*2-1,k/6,d);a[1]-=.09;return a}),.122,log)
 for(let i=-12;i<=12;i++){
 let p=samples(10,t=>{let a=arcRoof(i/12,t,d);a[1]-=.178;return a})
 pathStick(p,i%3?.086:.176,wood)
 }
 }
 })
 layer(small?alang:crest,()=>{
 for(let s of sides){
 let z=5.948*s,H=arcRoof(z/spanZ,0,1)[1]
 post(blackwood,0,H/2,z,.329,H)
 box(grainWood,0,4.451,z,4.925,.201,.296)
 for(let k of sides){
 if(s<0||k<0||small)lengthBox(wood,[0,2.404,z],[k*2.311,4.461,z],.155)
 lengthBox(wood,[k*2.311,4.461,z],[k*.172,H-.146,z],.152)
 }
 for(let i=0;i<8;i++){
 let Y=4.577+i*.438,w=2.19-i*.233
 box(chestnut,0,Y+.168,z,w*2,.437,.153);panel(carving,0,Y+.194,z+s*.09,w*1.956,.358,s>0?0:pi)
 }
 for(let d of sides)for(let k=0;k<3;k++){
 let p=samples(18,t=>{let a=arcRoof(s,t,d);a[1]+=.096-k*.139;a[2]+=s*(.052+.006*k);return a})
 pathStick(p,.127,[chestnut,ink,ochre][k])
 }
 if(s>0&&!small)for(let i=0;i<9;i++){
 let y=.81+i*.376,W=.617-i*.021
 box(log,0,y,z+.239,.121,.12,.212)
 for(let side of sides){
 let f=t=>[side*W*(1.22*t-.255*t*t),y+.363*t*t,z+.363+.057*sin(4*t)]
 for(let j=0;j<9;j++)rod(i%3?soot:ivoryHorn,...f(j/9),...f((j+1)/9),.116-.0115*j)
 }}
 }
 })
}
function faceBoards(w,z,b,h,door,opposite){
 let holes=door?[[1.333,1.336,b,1.858]]:[[0,1.031,b+.742,.902]]
 facade(chestnut,-w/2,w/2,b,b+h,z,.145,holes)
 for(let [l,r] of door?[[-w/2,.673],[1.998,w/2]]:[[-w/2,-.516],[.516,w/2]]){
 for(let j=0;j<4;j++){
 panel(carving,(l+r)/2,b+.294+j*.555,z+.089,r-l-.067,.527)
 box(blackwood,(l+r)/2,b+.058+j*.559,z+.121,r-l,.054,.067)
 }
 for(let x of [l,r,(l+r)/2])box(wood,x,b+h*.5,z+.123,.094,h,.105)
 }
 for(let h0 of [b+.054,b+h-.061])box(wood,0,h0,z,5.323,.123,.416)
 if(door){
 for(let x of [.635,2.011])box(log,x,b+.921,z,.13,1.941,.268)
 panel(carving,1.322,b+2.093,z+.077,1.194,.36)
 }else{
 band(log,0,b+1.192,z+.074,1.048,.929,.184)
 for(let i=-2;i<=2;i++)box(ashWood,i*.177,b+1.19,z,.057,.853,.067)
 }
}
// The reflected earth light stays on the undercroft joinery and follows it through the cutaway.
function underWood(material,tint,gain){
 const m=material.clone()
 m.onBeforeCompile=material.onBeforeCompile
 m.customProgramCacheKey=material.customProgramCacheKey.bind(material)
 m.color.multiplyScalar(gain)
 m.emissiveMap=material.map
 m.emissive.set(tint)
 m.roughness=.83
 return m
}
const crossWood=underWood(grainWood,0x86583b,1.59),tieWood=underWood(heartWood,0x684a34,1.41),postWood=underWood(wood,0x62432e,1.32)
function tallFrame(small){
 layer(small?alang:poles,()=>{
 for(let i=-2;i<=2;i++)for(let j=-3;j<=3;j++){
 let x=i*1.124,z=j*1.458
 if(small&&i%2)continue
 put('rock',stoneface,x,.041,z,.557,.355,.576,.021,rand(),.064,1.6)
 if(small)post(log,x,.987,z,.337,1.765)
 else box(postWood,x,1.002,z,.266,1.868,.249)
 ao(x,.011,z,.931,.924)
 }
 for(let i=-3;i<=3;i++)for(let y of [.739,1.536])box(small?grainWood:crossWood,0,y,1.458*i,5.464,.211,.153)
 for(let i=-2;i<=2;i++)for(let y of [.529,1.566])box(small?heartWood:tieWood,1.124*i,y,0,.183,.187,10.105)
 })
 layer(small?alang:stageFloor,()=>{
 for(let [z,l,y] of [[3.153,3.19,1.968],[-.021,3.167,1.781],[-3.177,3.154,2.085]]){
 rowOfPlanks(log,0,y,z,4.965,l,16)
 for(let t of sides)box(wood,0,y-.167,z+t*l*.461,5.248,.227,.257)
 }
 })
 layer(small?alang:hull,()=>{
 for(let s of sides){
 place(0,0,s*wallZ,s>0?0:pi,()=>{
 faceBoards(4.91,0,s>0?1.968:2.085,s>0?2.374:2.257,s>0&&!small,s<0)
 for(let i=0;i<9;i++){let w=4.866-i*.468,y=4.512+i*.343
 box(wood,0,y,0,w,.353,.156);panel(carving,0,y,.092,w*.974,.295)}
 })
 place(s*2.393,0,0,s*pi*.5,()=>{
 for(let j=-1;j<=1;j++){
 let y=1.758
 facade(chestnut,j*3.133-1.57,j*3.133+1.57,y,4.166,0,.137,[[j*3.133,.853,2.818,.833]])
 for(let m of sides){
 let x=j*3.133+m*.991
 for(let q of [0,1])panel(carving,x,3.026+q*.442,.087,1.037,.431)
 box(wood,x+m*.527,2.986,0,.127,2.481,.251)
 }
 for(let v of [2.124,2.581,3.914]){panel(carving,j*3.133,v,.086,3.014,.392);box(wood,j*3.133,v+.231,0,3.134,.066,.218)}
 band(ashWood,j*3.133,3.237,.015,.842,.839,.172)
 for(let i=-2;i<=2;i++)box(log,j*3.133+.144*i,3.235,0,.047,.827,.041)
 }
 for(let k=-10;k<=10;k++)box(log,k*.442,2.971,-.097,.061,2.213,.066)
 })
 }
 if(!small)for(let z of [-1.589,1.597]){
 facade(wood,-2.34,2.34,1.742,4.116,z,.138,[[0,1.31,1.77,2.118]])
 for(let s of sides)for(let k=-1;k<=1;k++)panel(carving,s*1.471,2.364+k*.429+.502,z+.087,1.521,.404)
 box(log,0,3.939,z,4.781,.181,.313)
 }
 })
 houseRoof(small)
}
function build(){
 focusPoint.set(0,4.541,1.865);tallFrame(false)
 layer(stair,()=>{
 stepsZ(1.333,7.569,1.29,10,.1968,.283,log)
 for(let s of sides){let x=1.333+s*.636
 lengthBox(heartWood,[x,.016,7.642],[x,1.896,4.668],.173)
 for(let j of [0,4,9])markerPole(x,j*.1968,7.44-j*.283,.931)
 rod(wood,x,.922,7.373,x,2.697,4.785,.084)}
 })
 layer(fittings,()=>{
 bedroll(-1.312,1.981,3.138,1.398,2.411,[rust,creamPot,jet])
 bin(-1.803,1.981,1.974,.557,.593,true)
 box(adobe,-1.644,1.912,-.251,1.097,.246,1.512)
 blaze(-1.598,2.061,-.067,.754);localLight(-1.568,2.751,-.13,5.819,4.953,1.934)
 vessel(-1.638,2.051,-.824,.524,2,burnt);rack(1.866,1.787,-.092, .707,1.658,1.746)
 for(let i=0;i<3;i++)for(let j of [-.506,0,.578])vessel(1.848,1.958+i*.718,j,.343,2,j?clay:glaze)
 for(let s of sides)bedroll(s*1.304,2.094,-3.156,1.385,2.488,[rust,ink,warm])
 for(let z of [-3.276,.094,3.21])reflectLight(.28,3.71,z,8.321,5.976)
 })
 let g=group('粮仓立面',outside);g.position.set(-.186,0,15.687);g.rotation.y=pi;g.scale.set(.632,.614,.446)
 layer(alang,()=>{
 for(let s of sides){
 for(let t of [-1,0,1]){
 let x=1.745*s,z=3.56*t
 post(log,x,1.8,z,.488,3.59);post(heartWood,x,2.85,z,.947,.216)
 }
 box(wood,0,1.197,3.549*s,5.171,.216,.246)
 place(0,0,wallZ*s,s<0?pi:0,()=>{
 for(let h=0;h<10;h++){
 let w=h<3?4.923:4.954-(h-3)*.591
 box(wood,0,3.622+h*.412,0,w,.433,.187)
 panel(carving,0,3.621+h*.412,.108,w-.113,.37)
 }
 if(s>0){box(ink,0,4.217,.178,1.337,1.197,.149);band(bambu,0,4.217,.236,1.319,1.194,.143)}
 })
 box(wood,s*2.381,3.847,0,.151,.96,9.524)
 }
 rowOfPlanks(log,0,1.327,0,5.147,9.462,15);rowOfPlanks(wood,0,3.422,0,4.932,9.477,13)
 })
 houseRoof(true);g.add(alang)
 layer(outside,()=>{
 meadow(true,20,24,0x8c9c61,94);patch(0,5.988,6.161,13.174,1,-.014);savanna(true,20)
 for(let s of sides)for(let i=0;i<9;i++){let x=s*between(5.432,9.681),z=-9+i*2.791
 if(i%2===0){let X=s>0?x+10.85:x-2;tree(X,z,between(5.238,9.432));fence(X,z,.754,.714)}
 understory(x,z,1.781,9,0x8ca345,true)
 }
 logHeap(-3.241,0,3.94,1.451);basketGroup(-2.021,0,5.887)
 })
}
const isStreet=(x,z)=>z>=7.569||abs(x)>2.486||z< -4.718
function walkHeight(x,z){
 if(abs(x-1.333)<.687&&z>=4.678)return 1.968*clamp((7.559-z)/2.823)
 if(isStreet(x,z)||z>4.716)return 0
 return 1.781+.187*sm(1.471,1.761,z)+.304*(1-sm(-1.867,-1.332,z))
}
const eye=(x,z)=>1.523-.192*(1-sm(.103,.683,abs(z-4.714)))
function free(x,z){
 if(abs(x)>10.062||z>12.201||z< -10.271||!clearPath(x,z))return false
 if(z>=7.562)return true
 if(z>4.322&&abs(x-1.333)<.413)return true
 if(abs(x)>2.87||z< -5.091)return (abs(x)> .557||abs(abs(z)-5.948)>.487)&&!(abs(x)<2.89&&z>4.61)
 if(z>4.339||z< -4.34||abs(x)>2.124)return false
 if(abs(abs(z)-1.596)<.289)return abs(x)<.441
 if(abs(z)<1.548&&x< - .839)return false
 return true
}
function where(x,z){return isStreet(x,z)?'屋前空地':z>4.636?'前梯':z>1.598?'前室':z> -1.598?'中室':'后室'}
