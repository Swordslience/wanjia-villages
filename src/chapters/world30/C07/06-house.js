const shadowSpan=14.275,hills=[0x927f61,0xb4966e,0x967665],fogValue=.014
const ringR=2.751,throat=.268,reedSkin=group('外编植物纤维'),lining=group('内抹面'),hoops=group('墙腰编束'),poleSet=group('竖杆与收顶'),finial=group('顶束'),shadeRim=group('檐缘')
const bundles=group('束杆',study),ties=group('编束',study),faceIn=group('土抹面',study),faceOut=group('护面草',study)
const goldStem=surface('thatch_roof',0xdfaf76,1.042,1.543,.868),tanStem=surface('thatch_roof',0xac7950,1.037,1.87,.943),clayWhite=white(surface('daub_wall',0xfff7ee,1.384,1.331,.62),1.727)
const braid=mat(0x66351d),rustCord=mat(0x913d21),hemp=mat(0xd6b77c)
function rimLine(r,y,m,d,full=false,zig=0,l=0){
 let end=full?0:throat
 pathStick(samples(148,t=>{let a=mix(end,tau-end,t)
 return radial(a,r,y+zig*sin(52*a+l))}),d,m)
}
function reedBind(){
 layer(poleSet,()=>{
 for(let i=0;i<32;i++){
 let a=i*tau/32
 if(abs(sin(a))>.231||cos(a)<0){
 rod(grainWood,...radial(a,2.749,-.017),...radial(a,2.728,2.443),.093)
 for(let j=0;j<4;j++){
 let P=radial(a,2.749,.414+j*.527)
 knot(...P,.168)}
 }
 let Q=samples(7,v=>radial(a,2.736*(1-v**1.238)+.034,2.26+3.284*v))
 pathStick(Q,.088,log)
 }
 for(let j=1;j<9;j++){let v=j/9
 rimLine(2.736*(1-v**1.238)+.046,2.26+3.284*v,ashWood,.059,true)}
 rod(smoked,0,5.048,0,0,5.943,0,.072)
 for(let i=0;i<5;i++)rimLine(.251-.045*i,5.331+i*.061,ropeFiber,.041,true)
 })
 layer(hoops,()=>{
 for(let j=0;j<8;j++){
 let y=.264+.253*j;rimLine(2.803,y,ropeFiber,.051,false,.022,j);rimLine(2.793,y-.048,smoked,.026,false,.013,j)}
 for(let h of [2.16,2.291,2.423])rimLine(2.771,h,wood,.061,true)
 for(let i=0;i<93;i++){
 let a=i*tau/93,b=(i+1)*tau/93
 rod(ropeFiber,...radial(a,2.821,2.159),...radial(b,2.821,2.402),.024)
 }
 })
 layer(reedSkin,()=>{
 let u0=throat
 sheet(goldStem,220,20,(u,v)=>[...radial(mix(u0,tau-u0,u),2.804+.011*sin(u*149),.017+v*2.119),u*12,v*1.411,1])
 for(let j=0;j<494;j++){
 let a=mix(u0,tau-u0,j/493),h=between(2.095,2.201)
 let x=2.846+.011*sin(j)
 rod(j%5?straw:ashWood,...radial(a,x,0),...radial(a+.003*cos(j),x,h),.042,'rod',between(.769,1.12))
 }
 for(let y of [.158,.232,.723,.796,1.397,1.461,1.98,2.073,2.128])rimLine(2.89,y,y<1.5?braid:ropeFiber,.043,false,.013,y*2)
 for(let j=0;j<33;j++){
 let a=mix(throat,tau-throat,j/33),b=mix(throat,tau-throat,(j+1)/33)
 for(let [h,k] of [[.24,.727],[.792,1.387],[1.478,1.984]]){
 for(let s of sides)pathStick(samples(8,v=>radial(mix(a,b,v),2.899,s>0?mix(h,k,v):mix(k,h,v))),.026,h===.792?rustCord:braid)
 }
 }
 })
 layer(lining,()=>{
 sheet(clayWhite,164,19,(u,v)=>[...radial(mix(throat,tau-throat,u),2.658+.009*sin(u*83),v*2.119),u*10,v*1.421,.831+.107*v])
 for(let y of [.179,.268,.755,1.871,1.974])rimLine(2.621,y,clay,.04)
 for(let j=0;j<53;j++){
 let a=mix(throat+.076,tau-throat-.076,j/52)
 place(2.625*sin(a),0,2.625*cos(a),a+pi,()=>{
 box(j%2?cobalt:rustCord,0,1.832,.015,.124,.124,.027,0,0,.786)
 box(creamPot,0,1.831,.033,.058,.058,.024,0,0,.786)
 for(let s of sides)box(rustCord,.069*s,.539,0,.033,.413,.027,0,0,-s*.378)
 }) }
 for(let s of sides){let a=s*throat
 place(0,0,0,a,()=>box(adobe,0,1.092,2.75,.087,2.167,.238))}
 })
 layer(walls,()=>{
 for(let s of sides){
 let x=.722*s
 post(heartWood,x,1.148,2.661,.144,2.297)
 for(let y of [.312,1.682,2.143])knot(x,y,2.661,.201)
 }
 rod(smoked,-.913,2.173,2.74,.916,2.173,2.74,.152)
 box(wood,0,2.044,2.708,1.49,.164,.184)
 for(let i=-5;i<=5;i++)box(twine,i*.127,2.056,2.804,.069,.071,.024,0,0,.78)
 place(.663,.088,2.693,-1.323,()=>{
 for(let j=0;j<9;j++)box(log,-.064-.132*j,.934,0,.129,1.857,.063,0,0,0,between(.671,1.047))
 for(let y of [.204,1.453])box(wood,-.593,y,.047,1.18,.123,.061)
 put('tor',bronze,-1.04,.97,.069,.154,.162,.181)})
 })
}
function conical(){
 let radius=v=>2.736*(1-v**1.238)+.195+.227*(1-v)**11
 let F=(a,v,o)=>{
 let r=radius(v)+o+.036*cos(a*29+v*4)+.033*sin(a*8+v)
 return radial(a,r,2.373+v*3.281+.026*sin(a*25+v*2)+.046*sin(a*6))
 }
 layer(topping,()=>{
 let n=15
 for(let j=0;j<n;j++){
 sheet(goldStem,151,8,(u,t)=>{
 let a=u*tau
 let v=clamp((j+t*1.263+(.093*sin(7*a+2.7*j)+.079*cos(13*a-j)+.028*sin(32*a+2*j))*(j===0?.45:1))/n)
 let P=F(a,v,.117*(1-t));P[1]+=.018*sin(17*a+j)
 return [...P,u*(10-j*.503),v*3.939,.854+.15*t+.045*cos(24*a+j*9)]})
 }
 sheet(tanStem,121,38,(u,v)=>[...F(u*tau,v,-.107),u*7.941,v*3.314,.896])
 let batch=stalkBatch()
 for(let i=0;i<16523;i++){
 let a=rand()*tau,v=1-sqrt(rand()),h=between(.041,.092)
 let A=F(a,v,.146),B=F(a,min(1,v+h*.414),.118),C=F(a+.002,min(1,v+h),.079)
 A[1]-=between(.03,.169)
 batch.add(A,B,C,cos(a),-sin(a),between(.004,.014),pick([0xd4a561,0x995e33,0xb87b4d,0xe3b875]))}
 batch.finish()
 for(let j=0;j<6;j++){let v=.091+j*.142+.007*sin(2.52*j)
 pathStick(samples(144,u=>F(u*tau,v,.158)),.041,braid)}
 for(let j=0;j<21;j++){let a=tau*j/21+.012*sin(j*3.93)
 pathStick(samples(41,v=>F(a+.013*sin(v*11),v,.149)),.031,ropeFiber)}
 })
 layer(shadeRim,()=>{
 for(let i=0;i<739;i++){let a=i*tau/739
 rod(i%7?straw:ropeFiber,...F(a,.069,.118),...radial(a,3.256+rand()*.064,between(2.179,2.369)),.036,'rod',between(.662,1.124))}
 })
 layer(finial,()=>{
 for(let i=0;i<58;i++){let a=i*tau/58
 rod(ashWood,...radial(a,.351,5.626),...radial(a,.136,between(5.897,6.144)),.054)}
 for(let i=0;i<7;i++)rimLine(.269-i*.018,5.759+i*.031,braid,.044,true)
 })
}
function wallSample(){
 layer(bundles,()=>{for(let j=-2;j<=2;j++)rod(grainWood,j*.537,-1.32,0,j*.537,1.38,0,.113)})
 layer(ties,()=>{
 for(let j=-4;j<=4;j++){
 let y=j*.248
 pathStick(samples(51,u=>[-1.235+u*2.47,y,.078*cos((-1.235+u*2.47)*pi/.537+j*pi)]),.052,j%2?ashWood:ropeFiber)
 for(let k=-2;k<=2;k++)knot(k*.537,y,0,.198)
 }})
 layer(faceOut,()=>{
 for(let i=0;i<64;i++)rod(i%7?straw:log,(i-31.5)*.038,-1.291,.168,(i-31.5)*.038,1.312,.163,.039,'rod',between(.716,1.253))
 for(let y of [-1.066,-.377,.322,1.023]){
 rod(braid,-1.193,y,.215,1.193,y,.215,.037)
 if(y<1)for(let k=0;k<5;k++)for(let s of sides)rod(rustCord,-1.19+k*.481,y+(s>0?0:.689),.227,-.708+k*.481,y+(s>0?.689:0),.227,.031)}
 })
 layer(faceIn,()=>{soft(clayWhite,0,0,-.161,2.443,2.46,.172);for(let y of [-.935,1.01])box(rustCord,0,y,-.251,2.358,.061,.041)})
}
function herbageFence(){
 for(let a of [-1,1]){
 for(let [x,z,w,ang] of [[a*5.778,1.331,11.953,pi/2],[a*3.671,7.156,4.23,0],[a*2.847,-4.561,5.828,0]])place(x,0,z,ang,()=>{
 ribbons(ashWood,w,1.479,0,Math.round(w*16.5));fence(0,0,w,.16)
 for(let k=0;k<=w;k++){let X=k-w/2;post(wood,X,.808,.001,.093,1.656);knot(X,1.305,0,.166)}
 })
 for(let i=0;i<4;i++){let x=a*(2.242+i*.783);grassBed(x,6.819,.84,11)}
 }
}
function build(){
 focusPoint.set(0,2.589,.386)
 reedBind();conical();wallSample()
 layer(stageFloor,()=>dampEarth(silt,0,0,2.807,.094))
 layer(fittings,()=>{
 carpet(0,.098,.201,1.768,3.481,[rustCord,hemp,cobalt])
 for(let s of sides)place(s*1.748,0,.067,s*pi*.5,()=>{
 bench(0,.112,0,2.451,.735,.421,smoked)
 box(weave,0,.538,0,2.399,.052,.71)
 for(let j=-1;j<=1;j++){soft(j%2?rust:cobalt,j*.77,.657,-s*.165,.665,.173,.361);box(warm,j*.77,.747,-s*.165,.077,.011,.341)}
 })
 bench(0,.107,-2.139,1.711,.456,.621)
 shelfPots(0,.744,-2.126,1.663,4,.29)
 bin(-.962,.106,-1.839,.495,.583,true)
 earthenPot(1.044,.104,-1.887,.687,creamPot)
 lampAt(.428,.742,-1.88,4.226)
 reflectLight(.171,1.717,.757,7.153,5.84);reflectLight(.262,3.576,.137,5.532,4.867)
 })
 layer(outside,()=>{
 levelField('M14',154,15,0xffd396);folds(7.881,hills,31);savanna(false,18)
 yardTrack(0,7.05,2.41,9.87,0xffcf96)
 herbageFence()
 for(let s of sides){
 for(let j=0;j<5;j++)trailPalm(s*between(6.522,11.281),-9.538+j*3.374,between(4.266,8.781))
 for(let j=0;j<8;j++)understory(s*between(3.9,5.53),between(-3.778,6.18),.799,5,0xb0a358)
 }
 for(let x of [-4.482,1.998,3.863])trailPalm(x,-6.377,between(5.423,7.419))
 basketGroup(2.744,0,3.085)
 earthenPot(-1.586,0,3.262,.811,sunClay);earthenPot(-2.132,0,3.39,.443,burnt)
 logHeap(-4.494,0,2.549)
 for(let i=0;i<10;i++)dryRock(between(-4.248,-2.7),between(-2.643,.713),.44,.251,.311)
 })
}