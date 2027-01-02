// Independent Amarna estate. Local +Z faces the yard and the northern entrance.
// Two height registers: modest side rooms around a raised roof on four timber columns.
const fogValue=.0089,footCourse=.261,baseMat=adobe,level=.411
const lime=white(surface('M21',0xfffcff,2.51,2.69,.46),2.36),ivory=mat(0xffebbd),lapisDark=mat(0x17394c),greenPaint=mat(0x1f6a54),lined=mat(0x974025),waterBasin=mat(0x23585a,{roughness:.22,metalness:.05})
const shafts=group('木柱与承梁'),raised=group('中厅高侧窗'),granaries=group('粮仓'),kitchen=group('家务院与烤炉'),courtPlants=group('庭园',outside)
let route,knead,reedPool
function stripes(x,y,z,w,rot=0){
 place(x,y,z,rot,()=>{
 let palette=[lapisDark,ivory,rust,ochre,blue,ivory,lapisDark]
 for(let j=0;j<7;j++)box(palette[j],0,j*.026,0,w,.026,.018)
 for(let j=0;j<w/.37-1;j++)box(chalk,(j+.5)*.37-w*.5,.078,.011,.028,.114,.017)
 })
}
function support(x,z,h,external){
 let r=external?.373:.331,top=level+h
 post(limestone,x,level+.064,z,.697,.114);put('cone',limestone,x,level+.171,z,.508,.121,.726)
 post(ochre,x,level+.235,z,.457,.053)
 post(log,x,(top+level)/2,z,r,h-.227,1.364)
 for(let i=0;i<9;i++){let a=tau*i/9;post(i%3===0?burnt:log,x+r*.462*cos(a),level+h*.536,z+r*.462*sin(a),.044,h-.703,1.13)}
 for(let j=0;j<2;j++)for(let k=0;k<5;k++)post([lapisDark,ochre,rust,ivory,blue][k],x,j?top-.613+k*.042:level+.265+k*.041,z,r+.048,.043)
 put('cone',greenPaint,x,top-.331,z,r+.052,.149,r+.106,pi)
 put('cone',lapis,x,top-.218,z,r+.227,.118,r+.111)
 post(ochre,x,top-.151,z,r+.235,.033)
 soft(lime,x,top-.052,z,.62,.142,.621)
 ao(x,level,z,1.534,1.595);fence(x,z,.56,.56)
}
function architecture(){
 layer(stageFloor,()=>{
 box(earth,.54,-.401,0,22.67,.81,21.934)
 box(mortar,-.174,.166,-3.22,13.03,.323,14.044)
 box(limestone,-.174,.367,-3.22,13.119,.088,14.11)
 for(let i=0;i<3;i++){
 let h=.135*(3-i)
 soft(limestone,0,h*.5,3.97+i*.373,3.363,h,.381,1.127)
 }
 // A discontinuous limestone threshold path across a sandy working yard.
 for(let j=0;j<11;j++)for(let i=0;i<2;i++)soft(limestone,i*.812-.404,.014,5.238+.485*j,.803,.041,.476,between(.77,1.059))
 for(let s of sides)for(let j=0;j<16;j++)soft(wash,s*.892,.032,5.145+j*.331,.099,.061,.329)
 })
 layer(walls,()=>{
 // Outer compound and gate, separated from the front hall by the yard.
 X(10.756,-10.556,11.616,2.229,[[0,2.539,2.166,0,'bare']],.37,0,wash)
 X(-10.778,-10.523,11.599,2.232,[],.36)
 for(let x of [-10.341,11.423])Z(x,-10.584,10.546,2.235,[],.352)
 for(let s of sides){
 soft(lime,s*1.306,1.628,10.777,.367,3.233,.68)
 soft(rust,s*1.306,.213,10.764,.386,.39,.704)
 }
 box(wood,0,2.411,10.766,2.349,.443,.408);stripes(0,2.323,10.991,2.346)
 soft(limestone,0,2.852,10.776,3.33,.473,.767)
 stripes(0,2.83,11.167,3.33)
 leafDoor(-1.103,.085,10.42,1.1,2.389,pi/2)
 leafDoor(1.103,.085,10.42,1.1,2.389,pi/2)
 // Walls of the front hall, central room and the rear rooms.
 const w=.406,y=level,H=3.046
 X(0,-6.647,6.304,H,[[-4.973,1.299,2.223,0,'stone'],[0,1.938,2.497,0,'stone'],[4.74,1.236,2.255,0,'stone']],w,y,lime)
 X(-6.786,-6.633,6.289,H,[[-2.031,1.313,2.198,0,'stone'],[4.672,1.123,2.21]],w,y,lime)
 X(-10.004,-6.643,6.282,H,[[-1.28,.611,.422,2.119],[1.318,.611,.422,2.119]],w,y,lime)
 for(let s of sides){
 Z(s*3.26,-6.578,-.21,H,[[-3.28,1.318,2.218,0,'stone']],w,y,lime)
 Z(s*3.26,-9.803,-6.99,H,s<0?[[-8.53,1.071,2.18]]:[],w,y,lime)
 Z(s<0?-6.451:6.103,-9.783,-.219,H,[[-8.262,.872,.453,2.01],[-5.132,.712,.441,2.152],[-1.744,.721,.455,2.136]],w,y,lime)
 }
 X(-4.447,-6.244,-3.449,H,[[-4.844,1.125,2.159]],w,y,lime)
 X(-4.632,3.466,5.91,H,[[4.647,1.151,2.163]],w,y,lime)
 // Painted jambs at the main entrance with narrow bands above the plaster dado.
 for(let side of sides){
 let t=side*1.097
 soft(lime,t,1.732,.253,.268,2.655,.214);soft(blue,t,1.697,.363,.083,2.556,.031)
 for(let u of sides)box(ochre,t+u*.073,1.713,.367,.021,2.553,.024)
 for(let i=0;i<9;i++)box(rust,t,.59+i*.283,.386,.044,.107,.022)
 }
 box(lime,0,3.037,.261,2.652,.238,.236);stripes(0,2.981,.39,2.622)
 for(let s of sides){
 for(let j of [-1,1]){let w=j<0?3.211:3.012,x=j*2.792
 plasterBand(x,s*.218,.934*w,.816,rust,.359);plasterBand(x,s*.22,.934*w,1.061,blue,.048)
 }
 }
 for(let s of sides){
 for(let z of [-5.36,-1.522]){
 let x=s*3.042
 plasterBand(x,z,2.222,.877,lined,.507,pi/2)
 plasterBand(x+.009*s,z,2.222,1.188,ochre,.064,pi/2)
 }
 }
 // A reconstructed red display niche in the reception room.
 soft(rust,.184,1.987,-6.551,2.873,2.868,.086)
 soft(lined,.184,1.976,-6.497,2.507,2.527,.048)
 for(let s of sides){
 let x=.184+s*1.394
 soft(lime,x,2.031,-6.448,.249,2.914,.186)
 soft(blue,x,2.09,-6.343,.139,2.56,.037)
 for(let i=0;i<16;i++){
 let y=.929+i*.151
 box(i%2?chalk:ochre,x,y,-6.316,.067,.076,.019,0,0,pi/4)
 }
 }
 stripes(.184,3.232,-6.353,3.129)
 })
 layer(shafts,()=>{
 for(let x of [-5.252,-1.804,1.804,5.252])support(x,3.294,2.689,true)
 for(let x of [-1.581,1.581])for(let z of [-1.715,-5.119])support(x,z,4.246,false)
 soft(log,-.151,3.189,3.295,12.978,.208,.316)
 stripes(-.151,3.108,3.462,12.719)
 for(let x of [-1.581,1.581])soft(log,x,4.735,-3.354,.228,.235,6.826)
 })
 layer(raised,()=>{
 let win=[-2.324,-.78,.78,2.324].map(x=>[x,.931,.793,.411,'air'])
 for(let z of [0,-6.786])X(z,-3.465,3.465,1.539,win,.403,3.456,lime)
 for(let x of [-3.26,3.26])Z(x,-6.582,-.204,1.539,win.map(([t,...a])=>[t-3.389,...a]),.404,3.456,lime)
 for(let z of [.227,-6.999])stripes(0,4.719,z,6.949)
 stripes(0,4.727,-.234,6.159);stripes(0,4.728,-6.561,6.179)
 for(let s of sides)stripes(s*3.04,4.72,-3.365,6.176,pi/2)
 })
 roof(-.173,1.87,12.929,3.78,3.352)
 roof(-.182,-8.42,12.95,3.21,3.352)
 roof(-4.877,-3.405,3.312,6.822,3.352,true)
 roof(4.716,-3.405,2.964,6.822,3.352,true)
 roof(0,-3.406,6.679,6.792,4.946,true)
 layer(topping,()=>{
 for(let s of sides){
 soft(lime,0,5.382,s>0?.023:-6.816,6.871,.156,.201)
 soft(lime,s*3.317,5.382,-3.393,.214,.155,6.723)
 }
 soft(lime,-.158,3.779,3.751,12.964,.118,.153)
 })
}
function build(){
 architecture()
 layer(blockers,()=>{
 for(let z of [0,-6.786])box(lime,0,4.264,z,6.55,.814,.202)
 for(let x of [-3.26,3.26])box(lime,x,4.264,-3.391,.202,.814,6.58)
 })
 blockers.visible=false
 layer(granaries,silos)
 layer(kitchen,bakery)
 layer(fittings,egyptLife)
 layer(outside,()=>{
 dunes(8.619)
 for(let j=0;j<22;j++){let a=tau*j/22,d=between(17.82,26.779)
 if(abs(sin(a))>.37||cos(a)<0) palm(sin(a)*d,-.05,cos(a)*d,between(4.83,8.87))}
 for(let [x,z,h] of [[-8.56,7.75,7.26],[-7.92,2.335,6.79],[3.71,8.575,5.406],[10.49,-8.829,6.831]])palm(x,.025,z,h)
 for(let j=0;j<11;j++){
 let x=j%2?-16.132:16.957,z=(j-5)*4.688,h=between(2.284,4.128)
 box(wash,x,h/2,z,6.323,h,7.93);box(lime,x,h-.138,z,6.452,.161,8.013)
 }
 chips(0,-.018,11.731,15.23,1.051,159)
 })
 localLight(.385,3.869,-3.534,32,9,8.565)
 localLight(.097,2.437,-8.412,14,6,3.361)
 localLight(-4.818,2.239,-1.933,12,5,2.416)
 localLight(4.81,2.366,-2.359,18,6,2.612)
 localLight(0,2.419,2.842,19,7,2.016)
 localLight(7.747,1.461,4.383,23,7,3.528)
 route=walkTrace([[0,12.484],[0,9.167],[0,5.67],[4.271,5.67],[6.91,5.492],[7.139,3.22],[7.139,.711],[7.139,-2.653]],'从院门到粮仓')
 knead=walkTrace([[7.38,-2.653],[7.38,1.67],[7.38,3.276],[7.077,5.366],[7.062,6.811],[8.396,7.128]],'取粮与制饼')
}

