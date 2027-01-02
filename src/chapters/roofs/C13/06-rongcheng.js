const shadowSpan=16,fogValue=.01,hills=[0x314f38,0x445942,0x496069]
const flag=surface('bj_flagstone',0xffecd0,1.25,1.23,.78),grassRoof=normalM(surface('thatch_roof',0xb6c2cb,1,1,1.06))
const oldHay=normalM(surface('thatch_roof',0x928a7c,1,1,1.29)),seaMud=surface('daub_wall',0xd6995b,1,1,.83)
const masonry=mason(false),court=group('围院与网架',outside),loam=group('黄泥层'),ridge=group('草脊',topping),endstones=group('山尖',walls)
const H=(z)=>5.773-1.18*abs(z),pale=[0x584e41,0x918571,0x4a453d,0x83796b,0xaaa18b,0x827665,0x867f72]
let layersSea=[],drain
function fishHouse(){
 layer(stageFloor,()=>{
 box(stoneface,0,.021,0,10.69,.202,5.642);box(earth,0,.065,0,10.134,.13,5.181)
 for(let i=-4;i<=4;i++)soft(flag,i*1.155,.022,2.966,1.146,.183,.54,between(.83,1.14))
 })
 layer(walls,()=>{
 const win=[[-4.182,-2.17,.894,2.155],[2.17,4.182,.894,2.155]]
 masonry(-5.25,5.25,2.57,.088,2.761,.42,[win[0],[-.805,.805,.088,2.233],win[1]],10)
 masonry(-5.25,5.25,-2.57,.081,2.76,.421,[],10)
 for(let s of sides){
 windowFrame(s*3.176,2.57,.894,1.261,2.012,.43)
 place(s*5.097,0,0,s*pi/2,()=>{
 masonry(-2.38,2.38,0,.081,2.761,.423,[],10)
 layer(endstones,()=>{for(let i=0;i<11;i++){let d=(5.744-2.761-(i+.5)*.268)/1.18
 masonry(-d,d,0,2.761+.268*i,3.031+.268*i,.432,[],1)}})
 })
 for(let j=0;j<20;j++){let z=-2.304+j*.242,y=abs(z)<.751?2.115:.13
 box(ashWood,s*1.763,(y+H(z))*.5,z,.088,H(z)-y,.241,0,0,0,between(.88,1.14))}
 for(let z of [-2.244,-.816,.816,2.244])box(wood,s*1.763,1.47,z,.169,2.694,.139)
 box(log,s*1.763,2.165,0,.155,.149,1.796)
 }
 doorway(0,2.655,.123,1.57,2.09)
 soft(dayStone,0,2.392,2.596,2.198,.244,.49)
 for(let s of sides)lantern(s*1.094,2.089,2.947,2.638)
 })
 layer(rafters,()=>{
 for(let x of [-4.73,-1.76,1.76,4.73]){
 rod(wood,x,2.605,-2.767,x,2.605,2.767,.21)
 rod(wood,x,2.62,0,x,5.59,0,.143)
 for(let s of sides){
 rod(log,x,2.606,2.409*s,x,5.518,0,.178)
 rod(log,x,2.715,s*1.234,x,4.004,s*1.234,.114)
 }
 rod(wood,x,4.069,-1.357,x,4.069,1.357,.167)
 }
 for(let j=-4;j<=4;j++){let z=j*.638;rod(log,-5.426,H(z)-.169,z,5.426,H(z)-.169,z,.154)}
 for(let i=-18;i<=18;i++)for(let s of sides)rod(ashWood,i*.289,H(0)-.051,0,i*.289,H(2.86)-.047,2.86*s,.086)
 })
 for(let s of sides){
 layer(reeds,()=>{
 for(let j=0;j<157;j++){let z=s*j*.01812
 rod(ropeFiber,-5.405,H(z)+.024,z,5.405,H(z)+.024,z,.034,'rod',between(.81,1.213))}
 for(let i=-31;i<=31;i++){let x=i*.172;rod(twine,x,5.777,0,x,H(2.846),s*2.846,.019)}
 })
 layer(loam,()=>{
 box(seaMud,0,H(1.415)+.119,1.415*s,10.944,.111,4.363,Math.atan(1.18)*s)
 })
 }
}
function seagrass(){
 for(let s of sides){
 let wing=group(s===1?'朝院草坡':'背海草坡',topping)
 layersSea.push(wing)
 layer(wing,()=>{
 const slope=(u,t,r=1)=>{
 let d=(u-.5)*2,z=3.24*t,x=d*(5.575-.126*abs(d)**6-.086*t*t),
 wobble=.031*sin(5*x+2*t+1.17*sin(x*1.13+t*6))+.012*sin(17*x+5*t)+.034*cos(1.74*x+3*t)
 let h=6.71-1.18*(sqrt(z*z+.146)-.382)-.139*t*t-.108*d**4+wobble
 let inner=H(z)+.161+.459*sm(2.82,3.24,z)
 return [x,mix(inner,h,r),s*z,x*.621,-t*3.02,.922+.043*cos(x*5.63+3*t+1.57*sin(3*x-t*6))+.028*sin(x*64)]
 }
 sheet(oldHay,168,41,(u,t)=>slope(u,t,.893),-s)
 for(let side of sides){
 sheet(grassRoof,83,16,(t,k)=>{
 let a=slope(side===1?1:0,t,k)
 a[0]+=.174*side*sin(pi*k);return [...a.slice(0,3),t*3,k*.815,.53+.38*k+.092*cos(k*51)]
 },side*s)
 }
 sheet(oldHay,199,13,(u,k)=>{let a=slope(u,1,k);a[2]+=s*(.093*sin(pi*k)-.392*(1-k)**2);a[1]-=.04*(1-k)**2;return [...a.slice(0,3),a[0]*.71,k,.685+.418*k]},s)
 let tufts=stalkBatch()
 for(let j=0;j<13;j++){
 let stripe=(u,v)=>{
 let drift=.084*sin(u*43+j*1.13)+.052*cos(79*u-j*2.78)+.03*sin(u*145+j)
 let a=slope(u,(j-.284+v*1.301+drift)/13,.911+.08*v+.038*sin(v*pi))
 let x=a[0],w=.012*cos(x*9+1.27*j+.85*sin(x*5))+.014*sin(4*x+j*.831)+.006*sin(31*x+j*2.6)
 a[1]+=w-.014*v**3;a[2]+=s*(w+.018*v**3);a[5]*=.841+.239*v+.036*cos(u*29-j*2.065);return a}
 sheet(grassRoof,194,5,stripe,-s)
 for(let i=0;i<2111;i++){
 let u=rand(),a=stripe(u,rand()*.66),b=stripe(u,j===12?.963+.071*sin(i*29.12):.867+.179*sin(i*42.11+u*77)),l=between(.036,.229)*(j===12?1.48+.37*sin(36*u)+.13*cos(u*115):.86+.166*sin(j+u*72))
 b[1]+=.012;b[2]+=s*.009
 let c=[b[0]+between(-.044,.051),b[1]-l,b[2]+l*s*between(.084,.617)]
 tufts.add(a,b,c,1,0,between(.003,.011),pick(pale))}
 }
 for(let k of sides)for(let i=0;i<2381;i++){
 let t=rand(),a=slope(k>0?1:0,t,.96),b=slope(k>0?1:0,t,.64)
 b[0]+=k*.183;let c=[b[0]-.026*k,b[1]-between(.131,.482),b[2]+s*between(.015,.18)]
 tufts.add(a,b,c,0,1,.014,pick(pale))}
 tufts.finish()
 })
 }
 layer(ridge,()=>{
 sheet(grassRoof,189,23,(u,v)=>{let x=10.934*(u-.5),t=(v-.5)*pi*1.28
 return [x,6.478+.316*cos(t)+.046*sin(x*2.135)+.023*cos(x*11),.435*sin(t),x*.66,v,.79+.14*cos(t)+.07*cos(x*8)]},-1)
 for(let j=0;j<95;j++){let x=-5.39+j*.114
 put('rod',grassRoof,x,6.505+.046*sin(x*2.13),0,.543,.201,.66,0,between(0,.031),pi*.5,between(.76,1.16))}
 })
 drain=teachingLine([[0,6.919,.024],[0,6.625,.52],[0,5.492,1.507],[0,4.199,2.566],[0,3.278,3.299],[0,2.576,3.553],[0,.124,3.553]],'坡面流向')
}
function rooms(){
 layer(fittings,()=>{
 stove(3.987,-1.684,0);cupboard(2.59,-2.024,1.373,1.72)
 earthenPot(4.48,.136,.06,.831,glaze);logHeap(4.234,.135,1.486)
 soft(adobe,-3.298,.434,-1.435,3.02,.613,1.778)
 carpet(-3.298,.742,-1.446,2.887,1.604,[rust,ink,ochre])
 for(let i=0;i<3;i++)soft(i===1?lapis:rust,-4.31,.824+.12*i,-1.547,.74,.129,1.31)
 fence(-3.298,-1.436,3.02,1.779)
 bench(-3.44,.13,1.698,1.67,.789,.739);lampAt(-3.78,.87,1.64)
 vessel(-3.137,.87,1.708,.257,1,glaze)
 interiorTable(0,-1.596)
 bin(-1.326,.14,1.62,.517,.463);earthenPot(1.317,.132,1.788,.57)
 })
 localLight(.21,2.497,.364,4.38,7.63,4.68)
 for(let s of sides)localLight(s*3.27,2.21,.588,4.5,6.31,5.61)
 layer(court,()=>{
 coastYard(flag,true)
 for(let s of sides){
 place(s*5.157,0,5.837,pi*.5,()=>{masonry(-3.09,3.09,0,-.087,1.279,.351,[],5);fence(0,0,6.19,.361)})
 place(s*3.14,0,8.846,0,()=>{masonry(-2.027,2.027,0,-.08,.892,.359,[],4);fence(0,0,4.081,.371)})
 place(s*1.137,0,8.862,0,()=>{masonry(-.203,.203,0,-.09,1.458,.459,[],5);soft(dayStone,0,1.487,0,.556,.125,.531);fence(0,0,.47,.553)})
 }
 for(let s of sides){
 for(let j=0;j<11;j++)put('soft',dayStone,s*5.157,1.304,3.089+j*.551,.431,.122,.551,between(-.034,.022),between(-.024,.025),.016,between(.842,1.17))
 for(let j=0;j<7;j++)put('soft',dayStone,s*(1.577+j*.549),.913,8.846,.553,.13,.413,.015,between(-.02,.022),.005,between(.87,1.16))
 for(let j=0;j<5;j++)put('soft',dayStone,.926*s,.07+.301*j,8.862,.065,.296,.446,0,.008,0,between(.743,1.153))
 }
 fishProps(-4.424,5.765,3.99,pi/2)
 logHeap(4.167,.01,3.746,1.095);earthenPot(3.216,.015,4.155,.841)
 bench(3.586,.006,6.224,1.754,.695,.441,ashWood);bin(3.192,.453,6.24,.556,.454)
 grainStone(2.214,.022,6.44);fence(2.214,6.44,.77,.77)
 for(let x of [-2.45,2.49])grassBed(x,8.393,.691,37)
 })
}
function build(){fishHouse();seagrass();rooms();layer(outside,()=>tide(true))}