const shadowSpan=15.7,hills=[0x3b6546,0x446457,0x496069],fogValue=.013
const ribs=group('白藤与竹拱',rafters),high=group('三根高柱'),sidepoles=group('两列六根矮柱'),thatch=group('按坡度铺茅草片'),ends=group('端墙与门',walls),hearth=group('三石灶',fittings)
const reedTop=normalM(surface('thatch_roof',0xffe2a5,1,1,1.18)),reedDark=normalM(surface('thatch_roof',0xb49469,1,1,.84)),rawMud=surface('daub_wall',0xc57c53,1.59,1.71,.84)
let bundle,wraps=[],courses=[],halves=[]
const frameZ=[-3.48,0,3.48],grids=[-2.055,2.055],grassTints=[0x8e6839,0x9d774b,0xc4985f,0x73502b,0x876036,0xb89356]
function liftEnd(z){return .028*z*z/5+.093*sm(3.95,5.48,abs(z))}
function hull(t,z,r=0){
 const u=t*1.506
 return [(2.984+r)*sin(u),.19+(3.238+r)*cos(u)+liftEnd(z),z]
}
function arch(t,z,r){return hull(t,z,r)}
function hullStructure(){
 layer(high,()=>{
 for(let z of frameZ){
 barkPost(0,z,.04,3.327+liftEnd(z),.215,ashWood)
 wrapJoint(0,3.089+liftEnd(z),z,.264,8);wrapJoint(0,.309,z,.237,4)
 }
 for(let j=0;j<10;j++){let z=-5.072+j*1.014
 rod(log,0,3.307+liftEnd(z),z,0,3.307+liftEnd(z+1.014),z+1.014,.136)}
 })
 layer(sidepoles,()=>{
 for(let z of frameZ)for(let x of grids){
 barkPost(x,z,.056,2.403+liftEnd(z),.172)
 wrapJoint(x,2.213+liftEnd(z),z,.19,7)
 }
 for(let z of frameZ){
 let y=2.405+liftEnd(z)
 rod(log,-2.221,y,z,2.221,y,z,.124)
 for(let x of [-2.055,0,2.055]){
 for(let s of sides){
 rod(twine,x-.112,y-.084,z+.086*s,x+.111,y+.119,z+.086*s,.021)
 rod(twine,x+.112,y-.084,z+.086*s,x-.112,y+.119,z+.086*s,.021)}
 wrapJoint(x,y+.012,z,.256,5)}
 }
 })
 layer(ribs,()=>{
 for(let j=0;j<=22;j++){
 let z=-4.87+.443*j
 for(let i=-13;i<13;i++)rod(poleWood,...arch(i/13,z,-.032),...arch((i+1)/13,z,-.032),j%3===2?.082:.055)
 }
 for(let i=-10;i<=10;i++){
 let t=i/10
 for(let j=0;j<12;j++){
 let z=-5.04+j*.84
 rod(i%2?board:log,...arch(t,z,.029),...arch(t,z+.844,.029),i%5===0?.077:.041)
 }
 for(let j=0;j<=22;j++){let z=-4.87+j*.443
 let [x,y]=arch(t,z,-.038)
 for(let s of sides)rod(twine,x-.059*cos(t*1.506),y+.055*sin(t*1.506),z+s*.055,x+.066*cos(t*1.506),y-.057*sin(t*1.506),z-s*.055,.017)}
 }
 })
}
function hullCover(){
 for(let s of sides){
 let half=group(s<0?'西坡':'东坡',thatch);halves.push(half)
 layer(half,()=>{
 sheet(reedDark,95,49,(u,v)=>{let t=v*s,z=(u-.5)*(10.36-.756*v*v)
 return [...arch(t,z,.073),z*.69,1-v*2.35,.68+.098*cos(68*u)]},s)
 })
 for(let j=0;j<9;j++){
 let row=group('茅草片 '+(j+1),half);courses.push([j,row])
 layer(row,()=>{
 function point(u,v){
 let t=(j-.218+1.25*v)/9
 let z=(u-.5)*(10.632-.875*t*t)+.017*sin(27*v+j)
 let w=.037*sin(z*19+j)+.025*cos(z*31+j)+.046*sin(4*z+j*.94),R=.161+.074*v+.043*sin(v*pi)+w*.55
 let a=arch(t*s,z,R)
 a[1]+=w*v**4+.006*sin(z*84)
 return [...a,z*.688,-t*2.87,(.686+.37*v)*(.943+.074*sin(z*13.47+j)+.039*sin(z*32))]
 }
 sheet(reedTop,182,6,point,s)
 sheet(reedDark,182,1,(u,v)=>{let a=point(u,1),b=arch(s*(j+1)/9,a[2],.054);return [mix(a[0],b[0],v),mix(a[1],b[1],v),a[2],a[2],v*.3,.69]},s)
 const batch=stalkBatch()
 for(let i=0;i<1930;i++){
 let u=rand(),A=point(u,between(.29,.74)),B=point(u,1),length=between(.021,.147)*(j===8?1.7:1)
 let t=(j+1)/9*1.506,C=[B[0]+s*cos(t)*length*.65,B[1]-length*(.56+.52*sin(t)),B[2]+between(-.03,.03)]
 B[0]+=.012*s*sin(t);B[1]+=.021*cos(t)
 batch.add(A.slice(0,3),B.slice(0,3),C,0,1,between(.0028,.0081),pick(grassTints))
 }
 batch.finish()
 })
 }
 layer(half,()=>{
 for(let k of sides){
 const batch=stalkBatch()
 for(let i=0;i<1860;i++){
 let t=rand(),z=k*(5.271-.437*t*t)
 let a=arch(s*t,z-k*.16,.111),b=arch(s*t,z,.15+rand()*.084),c=arch(s*(t+.012),z+k*between(.019,.136),.14+rand()*.074)
 batch.add(a,b,c,1,0,.014,pick(grassTints))}
 batch.finish()
 for(let i=0;i<22;i++){let t=i/22
 rod(harness,...arch(s*t,k*(5.265-.43*t*t),.191),...arch(s*(t+1/22),k*(5.264-.43*(t+1/22)**2),.19),.051)}
 }
 })
 }
 layer(thatch,()=>{for(let i=0;i<86;i++){let z=-5.27+i*.124,y=3.609+liftEnd(z)
 put('rod',jute,0,y,z,.19,.164,.31,pi/2,0,0,between(.86,1.22))
 if(i%5===0)put('tor',twine,0,y,z,.207,.334,.42)}})
}
const jute=surface('thatch_roof',0xcbac72,.87,1.6,.64)
function endWall(s){
 place(0,0,s*4.26,0,()=>{
 for(let j=-48;j<=48;j++){
 let x=j*.055,h=.19+3.1*sqrt(max(0,1-(x/2.91)**2))+.094,y=x>-.052&&x<1.369?1.84:.05
 box(rawMud,x,(y+h)/2,0,.057,h-y,.18,0,0,0,between(.93,1.013))
 if(j%5===0)put('rod',ashWood,x,(h+y)/2,.093*s,.035,h-y,.032)
 }
 for(let j=0;j<13;j++){
 let y=.23+j*.236,d=min(2.682,2.898*sqrt(max(0,1-((y-.278)/3.07)**2)))
 for(let [l,r] of y<1.84?[[-d,-.054],[1.352,d]]:[[-d,d]])if(l<r){
 rod(harness,l,y,.119*s,r,y,.119*s,.028)
 for(let x=ceilStep(l,.275);x<=r;x+=.275)rod(twine,x-.021,y-.037,.141*s,x+.023,y+.031,.141*s,.013)}
 }
 doorway(.65,.038*s,.074,1.32,1.769,s<0)
 rod(poleWood,-2.488,1.974,.153*s,2.488,1.974,.153*s,.106)
 for(let x of [-2.125,1.679])for(let z of [-.07,.083])rod(log,x,.046,z,x,2.334,z,.09)
 })
}
function ceilStep(x,n){return Math.ceil(x/n)*n}
function liRooms(){
 layer(stageFloor,()=>{box(silt,0,.013,0,5.48,.128,8.711);box(earth,0,-.063,0,5.713,.151,8.775)})
 layer(ends,()=>{for(let s of sides)endWall(s)})
 layer(walls,()=>{for(let s of sides){box(rawMud,2.616*s,.751,0,.179,1.475,8.51)
 for(let j=0;j<35;j++)barkPost(s*2.504,-4.08+j*.24,.09,1.571,.041,log)
 for(let j=0;j<7;j++)rod(ashWood,2.463*s,.216+j*.214,-4.108,2.463*s,.216+j*.214,4.11,.061)
 }})
 layer(hearth,()=>{
 blaze(-1.155,.087,1.643,.98,true,false);vapor(-1.155,.322,1.643,2.35)
 for(let j=0;j<3;j++){let a=tau*j/3+.527
 put('rock',stoneface,-1.155+.44*cos(a),.22,1.643+.44*sin(a),.384,.351,.346,.143,-a,rand()*.24,.68)}
 fence(-1.155,1.643,1.231,1.204)
 for(let i=0;i<5;i++)rod(ashWood,-1.73+i*.162,1.953,1.228,-1.73+i*.162,1.953,2.052,.041)
 for(let j=0;j<2;j++)for(let k=0;k<2;k++)rod(harness,-1.732+j*.663,1.961,1.265+.772*k,-1.668+j*.64,2.756,1.265+.772*k,.016)
 for(let i=0;i<16;i++)rod(jute,-1.703,.093+1.889,1.31+.044*i,-1.067,1.993,1.31+.044*i,.039)
 })
 layer(fittings,()=>{
 for(let x of [-1.432,1.555]){
 bench(x,.077,-2.128,1.306,2.338,.205,ashWood);box(weave,x,.295,-2.128,1.267,.044,2.286)
 box(rust,x,.338,-2.931,1.134,.048,.514);for(let j=0;j<9;j++)box([ink,warm,ochre][j%3],x,.365,-3.092+j*.046,1.126,.006,.021)
 put('cyl',weave,x,.458,-3.055,.225,.84,.238,0,0,pi/2)}
 bin(-1.914,.073,-.306,.591,.525,true);earthenPot(-1.244,.08,.19,.55);bin(-.736,.076,-.442,.51,.491)
 logHeap(-1.713,.072,3.48,.93);earthenPot(-.807,.078,3.31,.738,sunClay)
 rack(1.995,.082,1.995,.81,1.612,1.189)
 for(let j=0;j<3;j++){let y=.243+j*.7
 bin(1.971,y,1.672,.416,.37,j===1);vessel(1.983,y,2.222,.311,2,clay)}
 bench(-1.937,.082,2.323,.498,.371,.231)
 })
 localLight(-1.107,.612,1.7,12,6,6.1);localLight(.64,1.74,-2.715,1.5,5.69,2.76)
 localLight(.733,1.866,3.39,2.1,4.9,2.32)
}
function rattanLesson(){
 bundle=group('藤扎节点放大',study)
 layer(bundle,()=>{
 put('cyl',poleWood,0,-.077,0,.253,3.485,.253,0,0,pi/2)
 put('cyl',log,0,.142,0,.231,2.79,.231,pi/2)
 for(let i of sides)for(let k=0;k<2;k++)put('cyl',ropeFiber,i*(.991+k*.07),-.077,0,.27,.042,.27,0,0,pi/2)
 for(let j=0;j<7;j++){
 let path=[]
 for(let i=0;i<=56;i++){
 let t=tau*i/56,k=cos(t),h=sin(t),w=.143+.005*j,offset=(j-3)*.045
 let u=w*Math.sign(k)*abs(k)**.61
 path.push([u+offset*(1-h)*.5,.034+.245*Math.sign(h)*abs(h)**.82,u-offset*(1+h)*.5])}
 wraps.push(simpleCord(path,.019,j%2?twine:harness))}
 for(let i=0;i<4;i++){
 let path=[];for(let j=0;j<=42;j++){let t=tau*j/42;path.push([.208*cos(t)+.073*sin(t),.011+i*.016,.207*cos(t)-.073*sin(t)])}
 wraps.push(simpleCord(path,.014,harness))}
 })
}
function build(){
 hullStructure();liRooms();hullCover();rattanLesson()
 layer(outside,()=>{
 field('forest_floor',127,11,2.46,0xe9c890);patch(.06,0,5.664,7.164,1.035,-.006);patch(.21,7.04,1.74,6.27,1.088,-.009)
 woods(14.2,43,true)
 for(let [x,z,h] of [[-5.51,-1.6,7.4],[-6.3,4.8,6.973],[-4.67,-6.514,7.8],[5.67,-4.24,6.37],[-9.86,6.95,10.15],[8.82,-.34,8.511],[4.43,-8.64,7.83],[-2.17,-11.62,9.65]])palm(x,-.04,z,h)
 for(let i=0;i<149;i++){
 let x=between(-11,11),z=between(-12,12)
 if(abs(x)<3.681&&abs(z)<5.78||abs(x-.65)<1.26)continue
 natural(i%3?'M01':'M06',1+i%2,x,-.056,z,between(.85,1.88),0x9fbd69,between(1,1.8))
 if(i%2===0)fan(x,-.041,z,between(.33,1.29))
 }
 for(let s of sides){grassBed(s*4.85,0,1.51,82);grassBed(s*4.485,4.82,1.01,43)
 for(let i=0;i<32;i++)fan(s*between(3.07,3.77),-.04,between(-4.626,4.234),between(.229,.5))}
 for(let i=0;i<55;i++){let t=i*2.401,d=between(10.5,15.6),x=d*sin(t),z=d*cos(t);tree(x,z,between(1.43,4.66)*(hyp(x-7.77,z-11.81)<4.56?.331:1),false);fan(x,-.041,z,between(1.16,2.25));grassBed(x,z,2.14,14)}
 chips(0,.003,5.623,4.978,2.421,63)
 for(let j=0;j<16;j++){let x=-7.27+.38*j;stake(log,x,7.61,-.025,between(.823,1.19),.072,x+between(-.191,.11),7.62);for(let k=0;k<3;k++)rod(ashWood,x,.24+k*.213,7.62,x+.392,.249+k*.213,7.62,.047)}
 })
}
