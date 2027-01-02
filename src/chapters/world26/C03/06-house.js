const shadowSpan=16.829,hills=[0x39563c,0x344e49,0x62757c],fogValue=.0118
const Y=[.325,3.393,6.267],levels=Y.map((y,k)=>group(['起居层','下阁蚕室','上阁'][k])),gable=group('两端山墙'),cap=group('脊上压木'),ropeDemo=group('绳与柔枝',study),crossDemo=group('横木',study),reedDemo=group('茅与压条',study)
const kaya=surface('thatch_roof',0xbcaa85,1.3,1.66,1.1),hayBack=surface('thatch_roof',0x795e46,1,1,.745),soot=surface('shared_dark_wood',0xcca37a,1.4,.727,.742),paperGlow=luminous(0xd9c098,0xffae5a,.452),tea=mat(0x8e9452),slateSilk=mat(0x353f49)
const pitchZ=z=>10.198-1.593*abs(z),stairZ=[-1.008,.774],runHalf=1.659
function japanRoof(){
 for(let s of sides){
 layer(s>0?topping:reeds,()=>{
 let f=(u,v,t)=>{
 let x=14.998*(u-.5),z=4.657*(1-v),w=.581+.026*cos(14*x)+.028*sin(29*v+x*.703)+.056*sin(x*.773)
 return [x+.03*t*sin(v*83+x),pitchZ(z)+.269+.585*w*t-.061*sin(x*1.11)*(.1+.9*(1-v))+.017*cos(x*20+v*9),s*(z+.842*t*w+.023*cos(9*x)*(1-v))]}
 strawBlanket(f,kaya,hayBack,15,8.5,15308,[0x836947,0xa5926e,0xb19767,0x65543e,0xcbaf75])
 for(let i=0;i<88;i++){
 let x=mix(-7.393,7.393,i/87)
 rod(smoked,x,2.979,4.611*s,x,3.746,4.128*s,.067,'rod',between(.691,1.463))
 }
 })
 layer(rafters,()=>{
 for(let k=0;k<=6;k++){
 let x=(k-3)*2.091
 rod(heartWood,x,3.319,4.306*s,x,10.361,-.102*s,.266,'rod',1.225)
 for(let t of [.23,.484,.781,.988]){
 let z=mix(4.306,-.102,t),y=mix(3.319,10.361,t)
 for(let j=0;j<6;j++)put('tor',j%2?harness:ropeFiber,x+(j-2.5)*.028,y,z,.431,.433,.335,.594*s,pi/2,0)
 }}
 for(let k=0;k<17;k++){
 let z=(.224+k*.268)*s,y=pitchZ(z)+.184
 rod(log,-7.234,y,z,7.234,y,z,.077,'rod',between(.691,.984))
 }
 for(let i=0;i<=28;i++){
 let x=(i-14)*.505
 rod(smoked,x,2.865,s*4.618,x,10.264,0,.088)
 }
 for(let i=0;i<3;i++){let z=(.829+i*1.353)*s;rod(grainWood,-7.361,pitchZ(z)-.094,z,7.361,pitchZ(z)-.094,z,.179)}
 })
 }
 layer(cap,()=>{
 box(kaya,0,10.635,0,15.034,.657,1.038)
 for(let s of sides){
 rod(smoked,-7.608,10.789,.539*s,7.608,10.789,.539*s,.157)
 for(let i=0;i<25;i++){
 let x=(i-12)*.61
 rod(log,x,10.326,.726*s,x,11.196,-.273*s,.087)
 put('tor',ropeFiber,x,10.792,s*.554,.232,.238,.261,0,pi/2)
 }}
 })
 layer(rafters,()=>{rod(heartWood,-7.607,10.208,0,7.627,10.208,0,.234)})
}
function timberEnd(x){
 place(x,0,0,Math.sign(x)*pi/2,()=>{
 for(let i=-23;i<=23;i++){
 let X=i*.18,h=pitchZ(X),q=abs(X)
 for(let [a,b] of [[3.266,4.063],[4.063,5.275],[5.275,6.841],[6.841,8.001],[8.001,10.24]]){
 if(a===4.063&&q<2.552||a===6.841&&q<1.112)continue
 if(h>a)box(smoked,X,(a+min(h,b))/2,0,.178,min(h,b)-a,.102,0,0,0,between(.703,1.294))
 }}
 for(let k=0;k<2;k++){
 let z=k?6.841:4.063,w=k?2.341:5.222,h=k?1.16:1.212,count=k?3:5
 for(let u of [0,1])box(heartWood,0,z+u*h,.047,(10.216-z-u*h)*1.221,.131,.145)
 for(let j=0;j<=count;j++)box(wood,w*(j/count-.5),z+h*.5,0,.127,h,.204)
 for(let j=0;j<count;j++){
 let X=w*((j+.5)/count-.5)
 if(j%2===1)litPaper(X,z+h*.5,-.039,w/count,h-.127,paperGlow)
 else{for(let a=-2;a<=2;a++)box(smoked,X+a*(w/count/6),z+h*.5,-.011,.034,h-.08,.067)}
 }
 }
 for(let X of [0,-2.629,2.629]){
 let h=pitchZ(X)
 box(wood,X,(3.35+h)/2,.069,.146,h-3.35,.183)
 }
 for(let j=0;j<3;j++){
 let y=[3.39,6.282,8.24][j],l=(10.26-y)*.642
 box(heartWood,0,y,.152,l*2,.211,.203)
 for(let s of sides)box(log,(l-.376)*s,y,.314,.188,.176,.269)
 }
 })
}
function timberScreen(w,door=false){
 let n=8,b=w/n
 for(let i=0;i<n;i++){
 let x=w*((i+.5)/n-.5)
 if(door&&(i===3||i===4))continue
 if(i===0||i===n-1){
 for(let j=0;j<8;j++)box(heartWood,x+b*((j+.5)/8-.5),1.714,0,b/8-.006,2.714,.087,0,0,0,between(.74,1.226))
 }else{
 litPaper(x,1.752,.016,b-.035,1.637,paperGlow,6)
 for(let j=0;j<9;j++)box(smoked,x+b*((j+.5)/9-.5),.676,.026,b/9-.004,.568,.078)
 box(log,x,2.829,0,b-.015,.52,.089)
 for(let j=0;j<9;j++)box(wood,x+b*((j+.5)/9-.5),2.813,.055,.069,.501,.049)
 }
 }
 for(let i=0;i<=n;i++){
 if(i===4&&door)continue
 let x=w*(i/n-.5)
 box(soot,x,1.636,.079,.174,3.112,.186)
 put('rock',dayStone,x,.143,.079,.447,.403,.449)
 }
 for(let y of [.38,2.617,3.047])box(wood,0,y,.093,w+.372,.143,.154)
 if(door){
 for(let s of sides){litPaper(s*1.265,1.508,.225,1.064,2.073,paperGlow,8)
 box(heartWood,1.257*s,.744,.282,1.062,.488,.034)}
 box(wood,0,2.829,0,2*b,.281,.14)
 }
}
function timberLadder(k){
 let sign=k?1:-1,z=stairZ[k],a=Y[k],b=Y[k+1],d=runHalf
 for(let j=0;j<13;j++){
 let x=sign*d*((j+.5)/6.5-1),y=mix(a,b,(j+1)/13)
 box(ashWood,x,y-.064,z,d/6.5+.025,.129,1.087)
 box(smoked,x-sign*.107,y-.029,z,.053,.055,1.059)
 }
 for(let s of sides){
 let Z=z+s*.526
 rod(heartWood,-sign*d,a-.108,Z,sign*d,b-.108,Z,.131,'box')
 rod(log,-sign*d,a+.797,Z,sign*d,b+.797,Z,.067)
 for(let j=0;j<=6;j++){
 let x=sign*d*(j/3-1),y=mix(a,b,j/6)
 box(wood,x,y+.425,Z,.068,.847,.068)}
 }
}
function timberDeck(k){
 const r=[4.227,4.218,2.437][k],y=Y[k],w=6.336
 let boardAt=(x1,x2,z1,z2)=>{
 let n=Math.ceil((z2-z1)/.226)
 for(let i=0;i<n;i++){
 let z=mix(z1,z2,(i+.5)/n)
 box(k?smoked:grainWood,(x1+x2)/2,y-.081,z,x2-x1,.163,(z2-z1)/n-.006,0,0,0,between(.738,1.126))}
 }
 if(!k)boardAt(-w,w,-r,r)
 else{
 let z=stairZ[k-1]
 boardAt(-w,w,-r,z-.601);boardAt(-w,w,z+.601,r)
 for(let s of sides)boardAt(s>0?runHalf:-w,s>0?w:-runHalf,z-.601,z+.601)
 for(let s of sides){
 for(let j=-4;j<=4;j++)box(wood,j*.414,y+.413,z+s*.601,.063,.841,.068)
 box(heartWood,0,y+.851,z+s*.601,3.445,.086,.095)}
 box(wood,(k===1?1:-1)*runHalf,y+.848,z,.082,.1,1.255)
 }
 for(let i=-3;i<=3;i++){
 let l=k?max(0,abs(i)-.8):1
 if(l)box(soot,i*2.091,y-.246,0,.248,.211,r*2+.374)
 }
}
function cocoonShelf(x,y,z,w){
 rack(x,y,z,w,1.522,.692,4)
 for(let i=0;i<4;i++){
 let a=y+.169+i*(1.309/3)
 box(weave,x,a,z,w-.08,.046,.615)
 for(let s of sides)box(ropeFiber,x,a+.042,z+s*.29,w-.038,.075,.028)
 for(let j=0;j<82;j++){
 let X=x+between(-.416,.416)*w,Z=z+between(-.226,.226)
 put('leaf',tea,X,a+.041,Z,.089,.034,.132,0,j,0,between(.474,1.04))
 if(j%3===0)ball(creamPot,X,a+.081,Z,.047,.03,.027)
 }}
}
function irori(){
 let x=-3.534,z=1.48,y=.34
 box(charcoal,x,y,z,1.428,.093,1.428);fence(x,z,1.475,1.498)
 for(let s of sides){
 box(smoked,x+s*.713,y+.066,z,.119,.124,1.54)
 box(smoked,x,y+.066,z+s*.713,1.327,.124,.12)
 for(let k of sides)soft((k*s>0)?slateSilk:rust,x+s*1.326,y+.059,z+k*.426,.689,.095,.681)
 }
 blaze(x,.393,z,1.16,true,false)
 rod(heartWood,x,1.233,z,x,3.352,z,.076)
 rod(thinIron,x,.987,z,x,1.678,z,.03)
 put('leaf',smoked,x+.12,1.496,z,.678,.183,.131,0,0,.28)
 simpleCord(arcPath(x,.981,z,.261,.232),.017,thinIron)
 profile([[0,0],[.189,0],[.256,.121],[.241,.244],[.302,.283],[.306,.313],[0,.317]],thinIron,x,.682,z)
 post(soot,x,1.009,z,.541,.036);post(wood,x,1.063,z,.058,.078)
}
function binding(){
 layer(study,()=>{
 rod(heartWood,0,-1.43,1.018,0,1.423,-.799,.33)
 layer(crossDemo,()=>rod(log,-1.584,.025,.239,1.584,.025,.239,.223))
 layer(ropeDemo,()=>{
 for(let a of sides)for(let j=0;j<4;j++){
 let u=.192+.024*j
 simpleCord([[a*u,.17,.309],[a*(u+.021),-.032,.391],[-a*u,-.145,.402],[-a*u,-.139,.196],[0,-.157,.04],[a*u,.101,-.102],[a*u,.172,.169],[a*u,.17,.312]],.0127,j%2?harness:ropeFiber)
 }
 for(let i=-3;i<=3;i++)put('tor',twine,0,.106+i*.024,.024,.391,.43,.262,1.011)
 })
 layer(reedDemo,()=>{
 let thread=stalkBatch()
 for(let i=0;i<186;i++){
 let x=between(-1.471,1.471),z=between(.383,.568)
 rod(straw,x,-1.079,z+.69,x,1.242,z-.774,.052,'rod',between(.681,1.22))
 for(let j=0;j<6;j++)thread.add([x,-1.163,z+.751],[x+.02,.083,z-.054],[x,1.26,z-.789],1,0,.012,0xe4bf81)}
 thread.finish();rod(grainWood,-1.49,.069,.546,1.49,.069,.546,.074)
 for(let i=-3;i<=3;i++)simpleCord([[i*.399,-.061,.27],[i*.399,-.053,.548],[i*.399,.049,.612],[i*.399,.163,.556],[i*.399,.161,.071]],.0128,ropeFiber)
 })
 })
}
function build(){
 focusPoint.set(.122,4.993,0);japanRoof();binding()
 for(let k=0;k<3;k++){
 furnitureLevel=k
 layer(levels[k],()=>{
 timberDeck(k)
 if(k<2)timberLadder(k)
 if(k===1){for(let s of sides)for(let i of [-1,0,1])cocoonShelf(i*3.584,Y[1],s*2.326,2.605)
 bin(5.542,Y[1],-1.888,.739,.749,true);bin(4.996,Y[1],-1.838,.461,.463)}
 if(k===2){for(let s of sides){cocoonShelf(s*4.241,Y[2],.645,2.739);bin(s*5.396,Y[2],-1.117,.588,.62)}}
 })
 }
 furnitureLevel=0
 layer(gable,()=>{for(let s of sides)timberEnd(s*6.364)})
 layer(walls,()=>{
 for(let s of sides){
 place(0,0,s*4.217,s<0?pi:0,()=>timberScreen(12.561,s>0))
 place(s*6.255,0,0,s*pi/2,()=>timberScreen(8.365))
 box(soot,.001,3.105,s*4.282,14.429,.29,.279)
 for(let i=-2;i<=2;i++)put('rock',stoneface,s*6.296,.132,i*1.97,.755,.354,.491)
 }
 for(let y of [.089,.236])box(ashWood,0,y-.072,y<.2?4.721:4.447,3.441,.143,.384)
 for(let x of [-5.431,-3.56,3.558,5.431]){
 box(heartWood,x,1.833,-.527,.192,2.989,.183);fence(x,-.527,.211,.211)
 }
 for(let i of [-1,1])box(wood,i*4.441,2.922,-.523,3.692,.298,.248)
 })
 layer(fittings,()=>{
 irori()
 for(let i=0;i<4;i++)for(let j=0;j<2;j++){
 let x=-5.537+.935*i,z=-1.515-1.653*j
 box(weave,x,.35,z,.918,.044,1.637)
 for(let s of sides)box(slateSilk,x+s*.438,.373,z,.055,.01,1.629)}
 for(let i=0;i<3;i++)litPaper(-5.451+1.109*i,1.59,-.587,1.107,2.397,paperGlow)
 bench(-3.828,.385,-2.466,1.63,.84,.275,wood)
 vessel(-3.863,.671,-2.501,.241,2,jet);for(let s of sides)vessel(-3.826+s*.512,.666,-2.451,.101,3,creamPot)
 rack(4.106,.332,-3.567,3.193,1.861,.617)
 for(let j=0;j<3;j++)shelfPots(4.051,.513+.824*j,-3.567,2.892,6,.33)
 for(let j=0;j<3;j++)bin(4.742,.329,.929+j*.79,.726,.629,j===1)
 logHeap(5.42,.328,2.772,.923)
 lampGlass(-2.011,2.477,2.71,3.184);lampGlass(3.594,2.382,.743,3.206)
 reflectLight(.55,2.044,1.064,8.5,6);reflectLight(-3.74,2.17,1.937,5,5.3)
 reflectLight(-3.682,4.94,.18,9,6);reflectLight(3.093,4.817,.073,10,6.05);reflectLight(1.799,7.474,.158,9.9,7.442)
 })
 layer(outside,()=>{
 levelField('leafy_grass',175,17,0x92a369);for(let k=0;k<3;k++){
 let slope=(u,v)=>{
 let a=u*tau,peak=1+.182*sin(6*a+k)+.137*cos(11*a+k*.58)+.021*cos(42*a)
 let r=16.9+10*k+v*24+1.317*cos(a*11)+.423*cos(a*42+v*9)
 let h=-1.7+(8+8.2*k)*peak*v**1.4+.409*sin(31*a+v*5)+.064*sin(75*a-v*14)
 return [r*sin(a),h,r*cos(a),u*41,v*4,(.744+.308*v)*(.898+.091*cos(36*a+.321*v)+.078*sin(143*a+v*14)+.153*cos(9*a))]
 }
 let terrain=grid(353,54,slope),ground=mat(hills[k],{vertexColors:true,side:T.DoubleSide,map:map('leafy_grass_diff',true)})
 ground.color.multiplyScalar(3.6)
 mesh(terrain,ground).castShadow=false
 // Distant trees are batched in one mesh per ridge. Keep the local planting seed independent.
 let hold=seed,forest=new T.ConeGeometry(.5,1,8,3),canopy=mat(0xffffff,{roughness:1})
 for(let j=0;j<2180;j++){
 let u=rand(),v=between(.163,1.006),[x,y,z]=slope(u,v)
 if(y<.13||hyp(x,z)<27.65)continue
 let h=between(1.073,4.911)*(.826+.137*sin(u*133)+.204*cos(91*u+11*v)),d=h*between(.296,.568)
 let c=new T.Color(pick([0x264730,0x223f2c,0x516337,0x355337,0x425c30,0x304939,0x425343])).multiplyScalar(between(.674,1.14))
 put(forest,canopy,x,y+.21*h,z,d,h,d,0,j,.043*cos(j),c)
 put(forest,canopy,x,y+.517*h,z,d*.649,.672*h,d*.682,0,j,.01,c.clone().multiplyScalar(1.034))
 }
 seed=hold
 }
 let earlier=seed
 for(let j=0;j<37;j++){let a=2.3981*j,r=between(13.291,21.816),x=r*sin(a),z=r*cos(a)
 if(z>-.491&&x>0||z>7)continue
 tree(x,z,between(4.762,8.924),false)}
 seed=earlier
 for(let i=0;i<91;i++){let a=2.395*i,r=between(20.73,27.78),x=r*sin(a),z=r*cos(a),h=between(4.891,11.26)
 if(z>1&&x>0||z>8.003)continue
 stake(bark,x,-.84,z,h,.154,x,z)
 for(let j=0;j<10;j++){let f=j/10,q=2.943-2.533*f
 put(plume,leaflets,x+.411*sin(j),h*(.265+.687*f)-.381,z+cos(j)*.33,q*1.183,q*.82+.496,q*1.1,.1,j,0,new T.Color(pick([0x233f27,0x345029,0x3a522d,0x375742,0x475c31])))}}
 for(let x of [-8,-3.241,3.241,7.733])for(let i=0;i<3;i++)grassBed(x,7.31+1.28*i,.983,13)
 for(let i=0;i<36;i++){let z=6.83+i*.293
 put('rock',dayStone,-2.213,-.069,z,.409,.319,.426,.131,i,.13,between(.761,1.224))
 put('rock',dayStone,-3.029,-.049,z,.436,.311,.398,.152,i,.15,between(.682,1.302))}
 box(M.water,-2.62,.016,11.964,.647,.041,10.447)
 box(ashWood,-2.62,.112,8.863,1.729,.147,1.51)
 for(let x of [-7.131,-5.677,-4.16,-2.766]){
 post(bark,x,.52,6.819,.083,1.127);fence(x,6.817,.113,.149)}
 for(let h of [.391,.866]){rod(ashWood,-7.332,h,6.819,-2.631,h+.043,6.819,.063);fence(-4.991,6.819,4.615,.076)}
 paths(0,16.1,2.813,5.771,12,-.016)
 paths(0,8.941,2.881,8.584,17,-.002);paths(0,5.439,12.961,1.376,3,.015)
 for(let s of sides){
 for(let i=0;i<13;i++){
 let x=s*between(9.325,16.271),z=between(-14.112,5.849)
 if(s>0&&z> -3.481)continue
 tree(x,z,between(3.948,9.186),false);fence(x,z,.413,.442)}
 for(let j=0;j<6;j++)understory(6.829*s,j*1.642-4,.846,8,0x9dba5e,true)
 for(let i=0;i<5;i++){understory(s*(2.484+i*.817),6.459,.582,5,0x83a455,true);wildflowers(s*(2.484+i*.817),0,6.379,.36,6,[0xefaf61,0xfff8e1])}
 for(let i=0;i<21;i++){let x=between(-23.7,23.7),z=-between(9.443,23.311),h=between(5.1,13.44)
 stake(bark,x,-.45,z,h,.292,x,z)
 for(let j=0;j<19;j++){let t=j/19,d=3.06*(1-.923*t)
 put(plume,leaflets,x+.226*sin(j*2.4),h*(.361+.612*t),z+.146*cos(j),d,d*.731+.317,d,.046,j,0,new T.Color(pick([0x214636,0x245036,0x456140,0x425937])))}}
 }
 for(let x of [4.154,8.056,11.951]){box(sap,x,-.027,10.878,3.775,.055,6.626)
 let shoots=stalkBatch()
 for(let j=0;j<23;j++)for(let k=0;k<39;k++){
 let X=x+(j-11)*.155,Z=10.841+(k-19)*.161
 for(let b=0;b<7;b++){let a=b*2.371+rand(),h=between(.241,.541)
 shoots.add([X,.004,Z],[X+.053*sin(a),h*.763,Z+.054*cos(a)],[X+.117*sin(a),h,Z+.128*cos(a)],cos(a),-sin(a),.014,pick([0xb0ad43,0x888831,0xe6c45d]))}}
 shoots.finish()}
 })
}