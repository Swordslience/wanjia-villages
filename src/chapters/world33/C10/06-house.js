const duration=9.6,shadowSpan=14.42,fogValue=.012
const boughs=group('弯曲枝条'),lashing=group('横编与结点'),mantle=group('草层'),cords=group('压草绳'),entryArch=group('门廊骨架'),entrySkin=group('门廊草皮'),corePost=group('中柱')
const mortice=mat(0x412417),rush=mat(0x795131),amberGrass=surface('thatch_roof',0xeac08a,1.01,1.512,.918),warmThatch=surface('thatch_roof',0xb47f53,.887,1.413,.97),blackPot=mat(0x352622,{roughness:.42}),polish=surface('daub_wall',0x927365,1.887,1.96,.341,.53)
const half=pi*.5,rx=3.255,ry=3.474,doorBase=.576,doorTop=1.344
function gap(t){let y=ry*sin(t),r=rx*cos(t);return y>=doorTop?0:Math.asin(.644*sqrt(max(0,1-(max(y-doorBase,0)/.768)**2))/r)}
function husk(a,t,o=0,seeded=true){
 let n=seeded?.024*cos(9*a+2.7*t)+.013*sin(22*a-3*t)+.01*cos(a*51+t*8):0
 return radial(a,(rx+o+n)*cos(t),sin(t)*(ry+o+n)+.021)
}
function curveBraces(){
 layer(boughs,()=>{
 for(let i=0;i<72;i++){
 let a=tau*i/72,b=i%3===0?.077:.048
 let from=abs(sin(a))<.201&&cos(a)>0?Math.asin((doorBase+.768*sqrt(max(0,1-(rx*sin(a)/.644)**2)))/ry):0
 pathStick(samples(29,v=>husk(a+sin(pi*v)*.017*cos(i*4.91),mix(from,half,v),-.067+.011*sin(7*v+i),false)),b,i%3?ashWood:smoked)
 }
 })
 layer(lashing,()=>{
 for(let j=0;j<19;j++){
 let t=.035+j*.079,cut=gap(t)
 pathStick(samples(132,u=>husk(mix(cut,tau-cut,u),t,-.102+.009*cos(u*138),false)),.038,j%2?ropeFiber:log)
 if(j%2)for(let i=0;i<36;i++){
 let a=tau*i/36;if(a<cut||a>tau-cut||t>1.238)continue
 for(let s of sides)pathStick(samples(3,v=>husk(a+.019*(2*v-1)/cos(t),t+.018*(v*2-1)*s,-.136,false)),.015,twine)
 }
 }
 for(let s of sides)pathStick(samples(12,t=>[s*.596,.61*t,3.114-.055*t]),.088,log)
 })
 layer(corePost,()=>{
 barkPost(0,-.655,.079,3.232,.164,heartWood)
 for(let s of sides)rod(wood,0,2.703,-.655,s*.45,3.277,-.61,.081)
 for(let y of [.269,1.618,2.763,3.143])knot(0,y,-.655,.219)
 fence(0,-.655,.189,.178)
 })
}
function grassCloak(){
 layer(mantle,()=>{
 for(let [m,o] of [[warmThatch,.021],[amberGrass,.188]]){
 geoSheet(m,244,97,(u,v)=>{let t=v*half,a=mix(gap(t),tau-gap(t),u)
 return [...husk(a,t,o),11*u,4.583*v,.812+.109*sin(a*83+2*t)+.097*v]},o<.1?-1:1)
 }
 let B=stalkBatch()
 for(let i=0;i<33588;i++){
 let t=Math.asin(rand()),a=rand()*tau
 if(a<gap(t)||a>tau-gap(t))continue
 let dt=between(.049,.178),r=between(.205,.282),k=between(-.014,.014),P=husk(a,t,r)
 P[1]-=between(.018,.091)*cos(t)
 B.add(P,husk(a+k*.6,min(t+.527*dt,half),r-.018),husk(a+k,min(t+dt,half),.155),cos(a),-sin(a),between(.005,.014),pick([0xb58952,0xcfaa66,0x9e6e3e,0xd1a767,0x93673a]))
 }
 B.finish()
 for(let i=0;i<128;i++){let a=tau*i/128
 rod(i%4?straw:ropeFiber,...radial(a,.268,3.644),...radial(a,.099+rand()*.173,between(3.798,3.967)),.04)}
 })
 layer(cords,()=>{
 for(let i=0;i<32;i++){
 let a=tau*i/32
 let t0=cos(a)>0&&abs(sin(a))<.21?.406:0
 pathStick(samples(37,x=>husk(a+.011*sin(x*7+i),mix(t0,1.514,x),.296)),.032,mortice)}
 for(let j=0;j<10;j++){
 let t=.107+j*.137,cut=gap(t)
 for(let s of sides)pathStick(samples(139,u=>husk(mix(cut,tau-cut,u),t+.004*s+.009*cos(tau*5*u+j),.289)),.021,rush)
 }
 for(let j=0;j<3;j++)pathStick(samples(45,u=>radial(u*tau,.183,3.756+j*.025)),.03,mortice)
 })
}
function lowHood(){
 function porch(u,v,o=0){
 let a=(u-.5)*pi,r=.633+o
 let x=sin(a)*r,y=doorBase+cos(a)*(.772+o)
 return [x,y,mix(sqrt(max(0,(rx+o)**2*(1-(y/(ry+o))**2)-x*x))-.03,4.199,v)]
 }
 layer(entryArch,()=>{
 for(let v of [0,.306,.615,.959]){
 pathStick(samples(40,u=>porch(u,v,-.042)),.079,heartWood)
 for(let u of [0,1]){let [x,y,z]=porch(u,v,-.042);rod(heartWood,x,0,z,x,y,z,.077)}
 }
 for(let i=0;i<=16;i++)rod(ashWood,...porch(i/16,0,0),...porch(i/16,1,0),.039)
 })
 layer(entrySkin,()=>{
 for(let v of [0,1])geoSheet(amberGrass,54,7,(u,t)=>[...porch(u,v,.025+.221*t),u*2,t*.38])
 for(let o of [.022,.233])geoSheet(o>.1?amberGrass:warmThatch,62,11,(u,v)=>[...porch(u,v,o),u*2.312,v])
 for(let s of sides){
 box(warmThatch,s*.746,.298,3.683,.225,.597,1.024)
 for(let j=0;j<60;j++){let z=3.245+j*.016
 rod(j%3?straw:ropeFiber,s*.868,0,z,s*.867,.633,z,.026)}
 }
 for(let i=0;i<166;i++){
 let u=i/165
 rod(i%7?straw:ropeFiber,...porch(u,0,.249),...porch(u,1.023+.061*rand(),.262),.022,'rod',between(.611,1.036))
 }
 for(let v of [.41,.934,1.001]){
 pathStick(samples(58,u=>porch(u,v,.265)),.046,mortice)
 for(let s of sides)rod(mortice,s*.873,0,3.186+v,s*.884,.613,3.186+v,.046)}
 })
}
function zuluPot(x,z,h){
 vessel(x,.097,z,h,2,blackPot)
 for(let j=0;j<36;j++){
 let a=tau*j/36
 for(let p of [0,1])ball(p?burnt:jet,x+.359*h*sin(a),.097+h*(.643+.064*cos(6*a)+p*.062),z+.359*h*cos(a),.018)
 }}
function build(){
 focusPoint.set(0,1.74,.53);curveBraces();grassCloak();lowHood()
 layer(stageFloor,()=>{dampEarth(polish,0,0,3.296,.096);box(polish,0,.019,3.698,1.59,.149,1.072)})
 layer(fittings,()=>{
 post(terracotta,0,.136,.133,1.136,.106);put('tor',burnt,0,.197,.133,1.119,1.119,1.274,pi/2)
 blaze(0,.196,.133,.944,true,false);localLight(.087,.761,.168,5.472,5.188,2.687)
 reflectLight(-.14,1.363,1.841,7.683,5.447);reflectLight(.071,2.534,-.116,5.427,4.984)
 for(let s of sides)place(s*1.938,0,0,s*.19,()=>{
 bedroll(0,.1,0,1.093,2.777,[burnt,twine,jet])
 for(let x of [-.14,.14])box(wood,x,.193,-.736,.062,.172,.086)
 soft(heartWood,0,.285,-.736,.439,.051,.121)
 })
 for(let [x,z,h] of [[-.63,-2.521,.637],[-.147,-2.728,.476],[.324,-2.65,.747],[.824,-2.357,.481],[-1.794,1.872,.524]])zuluPot(x,z,h)
 bin(1.637,.097,1.999,.62,.674,true)
 for(let j of [-1,1]){let X=j*1.029;rod(ropeFiber,X,1.401,-2.126,X,2.199,-2.126,.019)
 vessel(X,1.227,-2.126,.319,2,weave)
 for(let k=0;k<6;k++)ring(twine,X,1.271+k*.036,-2.126,.207,.144)}
 })
 layer(outside,()=>{
 levelField('leafy_grass',165,17,0xa3ac60);folds(11.21,[0x79804b,0x5f784b,0x738069],20);savanna(true,14)
 patch(0,.91,5.531,6.211,.862,-.01);yardTrack(0,8.114,2.401,8.78,0xd1a57d)
 for(let i=0;i<52;i++){let a=tau*(i+.5)/52,r=between(4.681,8.643)
 if(cos(a)>.89)continue
 understory(r*sin(a),r*cos(a),1.272,9,0xacc86f,i%4===2)}
 for(let [x,z,h] of [[-7.15,-1.982,7.227],[7.714,.676,6.563],[2.054,-9.003,5.193],[-9.084,8.361,7.691],[9.964,10.161,5.002]]){tree(x,z,h);fence(x,z,.61,.61)}
 for(let i=0;i<176;i++){
 let a=mix(.571,tau-.703,i/175),r=9.135+.115*sin(a*13)
 let p=radial(a,r,0);rod(bark,...p,...radial(a+.014,r+.062,between(.942,1.496)),.103)
 if(i%5===0)for(let y of [.387,.914])rod(log,...radial(a,r,y),...radial(a+.173,r,y+.06*sin(a*7)),.059)
 }
 logHeap(-3.098,0,3.082);bin(1.823,0,3.477,.682,.798,true)
 vessel(2.515,0,3.393,.449,2,burnt)
 })
}
const isStreet=(x,z)=>hyp(x,z)>4.155,walkHeight=(x,z)=>.096*(1-sm(4,4.407,hyp(x,z)))
function eye(x,z){return 1.563-.672*sm(1.707,2.932,z)*(1-sm(4.359,5.524,z))*(1-sm(.438,1.379,abs(x)))}
function free(x,z){
 let d=hyp(x,z)
 if(d>8.744&&!(abs(x)<3.631&&z>5.877&&z<12.17)||!clearPath(x,z))return false
 if(z>2.057&&z<4.452&&abs(x)<1.11)return abs(x)<.376
 if(d>3.793)return true
 return d<2.584&&hyp(x,z-.133)>.763
}
function where(x,z){return z>2.373&&z<4.386&&abs(x)<.566?'低门 · 俯身':hyp(x,z)>3.474?'草地':hyp(x,z)<1.284?'火塘旁':'圆室'}
