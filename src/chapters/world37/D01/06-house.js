const duration=13,shadowSpan=12.7,fogValue=.012
const khana=group('五片哈那'),crown=group('套脑和双柱'),uni=group('乌尼'),cover=group('顶毡'),blanket=group('墙毡'),belts=group('围绳与压绳'),doorG=group('彩门'),loom=group('活动哈那',study)
const lacquer=surface('timber',0xdc522c,.49,1.661,.267),aqua=mat(0x116360),sunGold=mat(0xe1ac43),pattern=handDesign(true)
const felt=art(1024,1024,(c,w,h)=>{
 c.fillStyle='#e8deca';c.fillRect(0,0,w,h)
 for(let j=0;j<97000;j++){let x=rand()*w,y=rand()*h;c.fillStyle=pick(['#8a725025','#b28a651a','#fffdf967']);c.fillRect(x,y,between(1,6),between(1,2))}
})
felt.map.wrapS=felt.map.wrapT=T.RepeatWrapping;felt.bumpMap=felt.map;felt.bumpScale=.0013;felt.roughness=.97
const edge=.216,R=3.075,Y=1.736,roofTop=3.053,plait=[]
function lattice(){
 layer(khana,()=>{
 for(let h=0;h<5;h++){
 let l=edge+h*(tau-edge*2)/5,r=l+(tau-edge*2)/5
 for(let i=-5;i<=15;i++)for(let s of sides){
 let a=l+(r-l)*i/15,b=a+s*(r-l)*5/15
 let t=clamp((clamp(a,l,r)-a)/(b-a)),u=clamp((clamp(b,l,r)-a)/(b-a))
 if(u-t<.001)continue
 let f=v=>radial(mix(a,b,v),R+.024*s,.096+1.625*v)
 let p=samples(5,k=>f(mix(t,u,k)))
 for(let j=0;j<5;j++)lengthBox(h%2?grainWood:log,p[j],p[j+1],.046,.038)
 }
 for(let i=0;i<=30;i++)for(let j=0;j<=10;j++)if((i+j)%2===0)ball(ink,...radial(mix(l,r,i/30),R-.054,.096+1.625*j/10),.056)
 for(let a of [l,r])markerPole(...[R*sin(a),.074,R*cos(a),1.663])
 }
 for(let y of [.177,1.643,1.73])fluted(R,y,ropeFiber,.044,edge)
 })
 layer(doorG,()=>{
 for(let s of sides){
 box(lacquer,s*.649,.923,3.016,.156,1.772,.238)
 for(let y of [.206,.338,1.487,1.618])box(sunGold,s*.649,y,3.016,.171,.037,.254)
 }
 box(lacquer,0,1.734,3.037,1.532,.212,.273);panel(pattern,0,1.733,3.18,1.5,.192)
 place(.638,.096,3.06,1.981,()=>{
 box(lacquer,-.586,.772,0,1.152,1.529,.066)
 for(let j of sides)place(-.585,.771,.041*j,j>0?0:pi,()=>{
 for(let k of [-1,0,1]){box(aqua,0,k*.46,0,1.047,.413,.033);panel(pattern,0,k*.46,.021,.97,.331)}
 for(let s of sides)box(sunGold,s*.491,0,.026,.025,1.377,.02)
 put('tor',brass,.352,.042,.072,.156,.153,.18)
 })
 })
 fence(.847,3.635,.433,1.092)
 })
}
function topRing(){
 layer(crown,()=>{
 for(let x of [-.616,.616]){
 post(lacquer,x,1.553,0,.132,2.956)
 for(let h of [.189,.252,.993,1.942,2.584,2.72,2.818]){
 post(h===1.942?aqua:sunGold,x,h,0,.158,.054)
 post(aqua,x,h+.042,0,.149,.014)}
 for(let s of sides)lengthBox(lacquer,[x,2.514,0],[x,2.995,s*.484],.096)
 fence(x,0,.163,.163)
 }
 for(let j=0;j<6;j++)fluted(.792,2.937+j*.037,j%3?lacquer:sunGold,.064)
 for(let i=0;i<8;i++){let a=i*tau/8
 pathStick(samples(12,t=>radial(a,.789*t,3.312-.247*t*t)),.065,lacquer)}
 ball(sunGold,0,3.313,0,.197,.123,.197)
 })
 layer(uni,()=>{
 for(let i=0;i<80;i++){
 let a=tau*i/80
 for(let [r,t,m] of [[0,.17,vermilion],[.17,.216,sunGold],[.216,.234,aqua],[.234,.27,sunGold],[.27,.92,lacquer],[.92,1,wood]]){
 let p=v=>radial(a,mix(.784,3.123,v),mix(3.01,1.706,v))
 lengthBox(m,p(r),p(t),.062,.05)}
 }})
}
function feltRoof(){
 layer(cover,()=>{
 geoSheet(felt,256,46,(u,t)=>{
 let a=u*tau,y=3.147-1.312*t-.061*t*t+.013*sin(41*a)*sin(t*pi)+.016*cos(a*11+t*5)
 return [...radial(a,.799+2.421*t,y),u*10,t*2,.968+.031*sin(a*31)]},-1)
 fluted(3.177,1.753,felt,.137,edge)
 fluted(.869,3.102,cobalt,.098)
 for(let k=0;k<8;k++){let a=k*pi/4
 rod(felt,...radial(a,.874,3.108),...radial(a,3.179,1.743),.033)}
 })
 layer(blanket,()=>{
 geoSheet(felt,224,26,(u,v)=>{let a=mix(edge,tau-edge,u)
 return [...radial(a,3.161+.012*cos(61*a+v)+.023*sin(v*pi),.056+1.692*v),10*u,v,.78+.235*v]})
 for(let h of [.118,.237,1.493,1.687])fluted(3.207,h,cobalt,h===1.687?.081:.042,edge)
 for(let j=0;j<75;j++){
 let a=mix(edge,tau-edge,(j+.5)/75)
 place(0,0,0,a,()=>{box(cobalt,0,1.582,3.205,.097,.097,.026,0,0,.785);box(warm,0,1.582,3.222,.043,.043,.016,0,0,.785)})
 }
 })
 layer(belts,()=>{
 for(let h of [.367,.937,1.417])for(let y of [h,h+.033])fluted(3.211,y,wood,.033,edge)
 for(let j=0;j<12;j++){let a=(j+.5)*tau/12
 let p=samples(13,t=>radial(a,.881+2.326*t,3.185-1.312*t-.066*t*t))
 p.push(radial(a,3.249,1.639),radial(a,3.22,.942))
 pathStick(p,.027,wood)}
 })
}
function miniWall(){
 for(let s of sides)for(let j=-5;j<=5;j++){
 let o=new T.Mesh(geos.soft,s===1?grainWood:log)
 o.castShadow=o.receiveShadow=true;loom.add(o);plait.push([o,s,j])
 }
}
function build(){
 focusPoint.set(0,1.424,.317);lattice();topRing();feltRoof();miniWall()
 layer(stageFloor,()=>{dampEarth(board,0,0,3.194,.092);soft(wood,0,.086,3.079,1.199,.157,.187)})
 layer(fittings,()=>{
 carpetFace(0,.098,-.448,2.961,3.569)
 for(let s of sides){
 place(s*2.199,0,.016,s*pi/2,()=>{
 bench(0,.103,0,2.539,.756,.42,vermilion);soft(indigo,0,.602,0,2.534,.134,.76)
 for(let x of [-.927,.915])soft(rust,x,.778,.066,.535,.222,.433)
 })
 place(s*1.629,0,-1.953,-s*.694,()=>{
 box(lacquer,0,.51,0,1.253,.846,.542);panel(pattern,0,.533,.281,1.19,.566);fence(0,0,1.284,.569)
 vessel(-.247,.946,0,.41,0,glaze,true);vessel(.242,.946,0,.176,3,brass)
 })
 }
 bench(0,.105,-2.601,1.798,.55,.827,lacquer);panel(pattern,0,.647,-2.309,1.76,.423)
 for(let k=-2;k<=2;k++)vessel(k*.301,.941,-2.538,k===0?.443:.163,k===0?1:3,k===0?glaze:brass)
 soft(thinIron,0,.407,.268,.655,.484,.691);box(ink,0,.643,.268,.741,.052,.743)
 post(thinIron,0,2.137,.194,.113,3.018);post(thinIron,0,3.648,.194,.151,.061)
 for(let y of [.367,.424])box(M.flame,0,y,.622,.378,.024,.016)
 vessel(0,.673,.491,.232,2,bronze);fence(0,.268,.69,.682)
 reflectLight(.044,2.426,-.268,8.414,6.2);localLight(.098,.79,1.076,7.42,5,.684)
 })
 layer(outside,()=>{
 meadow(false,13,23,0xc7c678,99);patch(0,.313,4.211,4.612,.945,-.021)
 for(let j=0;j<33;j++){let a=.34+j*5.579/32,r=between(4.441,9.821)
 understory(r*sin(a),r*cos(a),.95,5,0xa7ad56)}
 logHeap(-3.346,0,2.143);vessel(-1.391,0,3.222,.657,1,burnt)
 for(let i=0;i<11;i++)dryRock(between(4.6,6.5),between(-2,1.2),.397,.166,.256)
 })
}
const isStreet=(x,z)=>hyp(x,z)>3.163,walkHeight=(x,z)=>0.094*(1-sm(3.108,3.44,hyp(x,z)))
function eye(x,z){return 1.53-.246*(1-sm(.22,1.032,abs(z-3.032)))*(1-sm(.57,.974,abs(x)))}
function free(x,z){let d=hyp(x,z);return d<12.88&&clearPath(x,z)&&(d>3.432||z>2.17&&abs(x)<.394||d<2.697)}
function where(x,z){return isStreet(x,z)?'草原':z>2.382?'门槛':'毡房内'}
