const shadowSpan=19,fogValue=.0101,hills=[0x697240,0x627157,0x61737d],piles=group('两列承重圆柱'),split=group('竖向半木墙'),framing=group('横梁与椽架'),reedRoof=group('陡坡屋盖推演'),low=group('遗存示意'),stove=group('炊事遗迹示意'),plan=group('聚落图解'),staff=group('遗存上部轮廓'),roofColor=surface('thatch_roof',0xd5b380,1,1,.817),stems=mat(0xa1874f),woodEdge=mat(0x613d27),cairn=mat(0x758578),shadowWood=surface('timber',0xab794c,.516,1.55,.799)
const clearClay=surface('daub_wall',0xe1ad88,.917,1.155,.8),earthBake=surface('daub_wall',0xffb787,1,1,.551),greenLine=luminous(0x9fc5b4,0x1a6658,.688),guideGold=luminous(0xeeaf56,0xf38718,.703)
let lake,planHouses=[],routeBox
// The flat face of a half oak trunk is on its room side, the outer face follows the semicircle.
const trunk=grid(12,4,(u,v)=>[.5*cos(u*pi),v,.5*sin(pi*u),u,v*2,.76+.24*sin(pi*u)],-1)
const splitBark=surface('timber',0xcca672,1,1,.833);splitBark.vertexColors=true;splitBark.side=T.DoubleSide
const debark=surface('timber',0xf0ce94,.561,2.993,.854)
function half(x,z,y,w,h,rot,grain,raw=false){
 place(x,y,z,rot,()=>{
 let W=w*.987
 put(trunk,splitBark,0,0,0,W,h,W,0,0,0,grain)
 box(debark,0,h*.5,.014,W,h,.031,0,0,0,grain)
 box(shadowWood,0,h*.5,.056,w,h,.079)
 if(raw){box(log,0,h,.043,W,.012,.106);put('cyl',poleWood,0,h-.002,.093,W*.69,.026,W*.561)}
 })
}
function row(x,z,length,n,rot,height,door=false,isGable=false){
 place(x,0,z,rot,()=>{
 let w=length/n
 for(let i=0;i<n;i++){
 let X=(i+.5)*w-length*.5,gap=door&&abs(X)<.611
 let y=gap?1.961+.19*cos(2.449*X):.025
 let h=isGable?7.78-1.298*abs(X):height,top=h+between(-.042,.038),tone=between(.671,1.261)
 half(X,0,y,w,top-y,0,tone)
 if(!gap){
 let H=.411+.119*sin(X*1.72+z*.694)+rand()*.229
 layer(low,()=>half(X,0,0,w,H,0,tone,true))
 for(let s=0;s<2;s++)put('tor',twine,X,.411+s*.098,.159,w*.251,.094,.294,.04,0,0)
 }
 }
 for(let s of door?[-1,1]:[0]){
 let X=s*(length*.25+.31),W=door?length*.5-.636:length
 for(let y of [.412,.508])rod(twine,X-W/2,y,.206,X+W/2,y,.206,.022)
 }
 })
}
function structure(){
 layer(stageFloor,()=>{
 for(let x of [-2.65,-1.23,.041,1.312,2.618])put('cyl',smoked,x,.074,0,.182,10.683,.196,pi/2)
 for(let j=0;j<55;j++){
 let z=(j-27)*.189
 soft(j%4===0?log:board,.014,.197,z,6.291,.152,.184,between(.663,1.153))
 }
 for(let i=0;i<11;i++){let z=5.321+i*.213,h=.267-.021*i
 soft(i%4?board:log,0,h-.077,z,4.641+rand()*.246,.151,.211,between(.652,1.192))}
 for(let i=0;i<2;i++)for(let x of [-1.94,1.96])put('cyl',wood,x,.003,5.997+i*.052,.162,1.681,.163,pi/2)
 })
 layer(split,()=>{
 for(let s of sides)row(s*3.054,0,10.522,29,s*pi/2,3.878)
 row(0,4.603,6.167,16,0,0,true,true)
 row(0,-5.029,6.13,16,pi,0,false,true)
 row(0,.648,6.126,16,0,3.136,true)
 for(let s of sides){
 for(let z of [4.603,.648]){
 stake(wood,.779*s,.245,z,1.917,.118)
 put('rod',wood,.385*s,2.051,z,.136,.871,.132,0,0,pi/2-.219*s)
 }}
 for(let z of [4.603,.648]){fence(-1.942,z,2.463,.269);fence(1.942,z,2.463,.269)}
 fence(0,-5.097,6.374,.276)
 for(let s of sides)fence(s*3.126,0,.255,10.541)
 })
 layer(piles,()=>{
 for(let s of sides)for(let i=0;i<6;i++){let z=-4.616+i*1.797
 stake(log,2.837*s,.059,z,3.852,.251,2.85*s,z,between(.84,1.337))
 wrapJoint(2.836*s,3.357,z,.298,9)
 fence(2.836*s,z,.253,.25)
 layer(low,()=>stake(log,2.837*s,.066,z,between(.3,.993),.25))}
 })
 layer(framing,()=>{
 for(let s of sides){
 put('cyl',log,s*2.843,3.63,-.169,.237,11.478,.226,pi/2)
 for(let z of [-4.61,.662,4.409]){stake(smoked,s*.983,.195,z,2.969,.152);fence(s*.983,z,.159,.159)}
 }
 for(let i=0;i<11;i++){
 let z=-5.1+i*1.021
 rod(log,-3.115,3.155,z,3.115,3.155,z,.208)
 rod(wood,0,3.164,z,0,7.534,z,.146)
 for(let s of sides){
 rod(log,s*3.779,2.415,z,-s*.366,8.21,z,.145)
 rod(poleWood,s*2.824,2.864,z,s*2.011,3.14,z,.096)}
 wrapJoint(.01,7.694,z,.283,6)
 }
 for(let i=0;i<50;i++)soft(i%4?log:board,(i-24.5)*.1214,3.31,-.184,.119,.079,10.264,between(.782,1.281))
 put('cyl',log,0,7.637,-.029,.21,11.977,.2,pi/2)
 for(let s of sides)for(let j=0;j<16;j++){let x=.177+j*.234;put('rod',poleWood,s*x,7.842-1.386*x,0,.072,11.242,.07,pi/2)}
 })
}
function skinRoof(){
 for(let s of sides){
 let at=(u,v)=>{let z=(u-.5)*11.787,x=s*(v*3.911-.084),y=8.051-5.446*v+.039*sin(14*z+.7*v)+.018*cos(32*z)-.047*v
 return [x,y,z,u*5.18,v*2.85,1-.128*v]}
 sheet(roofColor,181,64,at,s)
 for(let i=0;i<505;i++){
 let z=between(-5.839,5.83),x=between(3.628,3.877)
 rod(i%3?stems:straw,s*(x-.401),2.945,z,s*x,between(2.129,2.451),z+.038,.031)
 }
 for(let j=0;j<14;j++){
 let t=(j+1)/14,x=t*3.853,y=8.069-5.463*t
 let P=[],C=[],I=[]
 for(let i=0;i<211;i++){
 let Z=(i/211-.5)*11.781,u=Z/11.787+.5,tone=new T.Color(pick([0x947439,0xc8a157,0xaa8245,0xa58a55,0xad8749])).multiplyScalar(between(.748,1.223)),k=P.length/3
 for(let l=0;l<=2;l++)for(let m=0;m<2;m++){
 let p=at(u+m*.0056,t+[-.074,-.007,.013+rand()*.019][l])
 let h=l===0?.029:l===1?.104:.063
 P.push(p[0]+s*h,p[1]+h,p[2]+.012*rand());let r=l===0?.516:l===1?1:.88
 C.push(tone.r*r,tone.g*r,tone.b*r)
 }
 I.push(k,k+1,k+2,k+2,k+1,k+3,k+2,k+3,k+4,k+4,k+3,k+5)
 }
 let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('color',new T.Float32BufferAttribute(C,3));g.setIndex(I);g.computeVertexNormals();mesh(g,rush)
 }
 for(let j=0;j<8;j++){
 let z=-5.402+j*1.541
 rod(wood,s*.841,7.069,z,-s*.251,8.517,z,.083)}
 put('rod',log,s*.748,7.184,0,.09,11.537,.087,pi/2)
 }
}
const rush=mat(0xffffff,{vertexColors:true,side:T.DoubleSide})
function hearths(){
 // Fig. 8. Barrel-vaulted clay oven alongside a pebble bed.
 soft(adobe,2.086,.377,2.054,1.672,.264,2.126)
 const at=(u,v)=>[2.111+.764*cos(pi*u),.474+.884*sin(pi*u),1.044+1.961*v,u*1.354,v*1.337,.862+.092*sin(15*u)]
 sheet(earthBake,40,12,at)
 for(let i=0;i<31;i++){
 let u=i/31,a=u*pi
 rod(terracotta,...at(u,1).slice(0,3),...at((i+1)/31,1).slice(0,3),.12)
 }
 for(let j=0;j<6;j++)for(let i=0;i<25;i++){
 let a=at(i/25,j/6),b=at((i+1)/25,j/6)
 rod(twine,a[0],a[1]+.027,a[2],b[0],b[1]+.027,b[2],.018)}
 ball(adobe,2.109,.526,1.197,1.394,1.493,.122)
 soft(charcoal,2.111,.504,2.004,1.372,.044,1.822)
 for(let i=0;i<72;i++)put('rock',i%6?charcoal:coal,between(1.64,2.638),.566,between(1.446,2.68),.151,.118,.151,rand(),rand())
 for(let j=0;j<5;j++)put('rod',smoked,1.861+.132*j,.62,2.487,.102,.586,.098,pi/2,.071)
 soft(adobe,1.377,.328,3.674,1.144,.118,.914)
 for(let j=0;j<8;j++)for(let i=0;i<6;i++)put('rock',stoneface,.912+j*.134,.419,3.327+i*.13,.138,.106,.152,rand(),rand(),0,between(.72,1.62))
 blaze(1.331,.461,3.658,.847,true,false)
 soft(adobe,1.813,.352,-.312,1.523,.16,1.131)
 blaze(1.714,.422,-.32,1.012,false,true)
 fence(2.091,2.066,1.691,2.193);fence(1.378,3.668,1.156,.926);fence(1.821,-.315,1.536,1.15)
}
function life(){
 // Inferred rear sleeping bench and storage. Kept separate from recorded traces.
 bench(-2.066,.278,-3.466,1.041,1.821,.453)
 soft(weave,-2.06,.768,-3.47,1.053,.099,1.847)
 ball(buff,-2.101,.881,-4.074,.841,.217,.447);soft(weave,-.413,.294,-2.339,1.718,.029,1.36)
 for(let k=0;k<69;k++)for(let s of sides)put('rod',twine,-1.24+k*.024,.292,-2.339+s*.694,.013,.112,.014,pi/2,s*.087)
 for(let j=0;j<3;j++)vessel(2.175,.278,-3.929+j*.696,.763-j*.117,j===0?2:1,clay)
 bin(-2.156,.282,1.479,.734,.672,true);bin(-1.537,.288,1.291,.476,.469)
 grainStone(-2.156,.276,2.527,stoneface)
 vessel(-1.471,.292,3.437,.721,1,sunClay)
 for(let j=0;j<4;j++)for(let k=0;k<6-j;k++)put('rod',bark,-2.427+.136*k+.059*j,.346+.108*j,-.681,.129,1.493,.13,pi/2)
 fence(-2.121,-.681,.819,1.493)
 profile([[0,0],[.138,.01],[.233,.124],[.253,.239],[.211,.212],[0,.045]],poleWood,1.068,.282,1.69)
}

