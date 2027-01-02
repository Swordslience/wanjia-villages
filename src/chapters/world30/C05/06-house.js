const shadowSpan=15.38,hills=[0x234e37,0x477158,0x507882],fogValue=.014
const frontFrame=group('前倾木架'),skinL=group('西谷椰子叶左坡'),skinR=group('西谷椰子叶右坡'),dryLeaves=surface('thatch_roof',0xc6995c,1.316,1.54,.961),charLeaves=surface('thatch_roof',0x92734b,.984,1.51,.71)
const sagoClips=group('叶片覆搭',study),sagoPin=group('穿绑',study),sagoRail=group('托杆',study)
const pegZ=[3.346,1.891,.466,-.941,-2.373,-3.894]
function Aline(s,u,v,w=0){
 let f=1-u,front=3.815+1.681*v,back=-4.331+.291*v
 let x=(3.508*(1-v)+(.117+.095*v)*w+.035*sin(21*u+v)+.052*sin(4*v))*s
 let z=mix(front,back,u),y=.109+v*(5.152+f*.953)+w*.112-.086*sin(pi*u)+.035*sin(u*36+v*2)
 return [x,y,z]
}
function palmCourse(F,nu,nv,c){
 let tufts=stalkBatch()
 for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){
 let u=(i+rand()*.671)/nu,v=(j+rand()*.403)/nv,r=between(.737,1.224)
 let a=F(u,v-.077/nv,.268*r),b=F(u+.001,v+.393/nv,.091),e=F(u+.0002,v+.901/nv,.035)
 a[1]-=between(.004,.065);tufts.add(a,b,e,0,1,between(.007,.032),pick(c))
 }
 tufts.finish()
}
function skinOf(s){
 // Each upper course laps over the exposed ends of the one below it.
 let n=19,F=(u,v,w)=>Aline(s,u,v,w*1.59+1.05)
 sheet(charLeaves,103,44,(u,v)=>[...Aline(s,u,v,.438),u*5.286,v*4.731,.793+.04*cos(v*53)])
 for(let j=0;j<n;j++){
 let v0=j/n,v1=min(1,(j+1.227)/n)
 sheet(dryLeaves,143,6,(u,v)=>{
 let q=mix(v0,v1,v),p=F(u,q,.572*(1-v)+.053*sin(u*132+j))
 p[1]+=.055*sin(j*317+u*63)+.028*sin(u*239)*(1-v)
 return [...p,u*5.928,q*4.923,(.765+.225*v)*(.985+.171*cos(j*3+u*37)+.079*sin(j+u*183))]})
 if(!j||j===n-1)sheet(dryLeaves,112,6,(u,t)=>[...Aline(s,u,j?1:0,.437+t*1.486),u*6,t*.258,.868])
 }
 for(let a of [0,1])sheet(dryLeaves,78,12,(v,t)=>[...Aline(s,a,v,.43+t*1.383),t*.293,v*4,.837+.217*t])
 palmCourse((u,v,w)=>F(u,v,w+.367),512,19,[0xc79864,0xb58048,0xe0c187,0x7d582f,0x6a4f2a])
 for(let j=0;j<4;j++)pathStick(samples(18,v=>Aline(s,.003+j*.004,v,1.791)),j===0?.073:.038,j===0?smoked:ropeFiber)
}
function aFrame(){
 for(let k=0;k<pegZ.length;k++){
 let z=pegZ[k],u=k/5,y=6.173-u*.961-.074*sin(u*pi),Z=z+1.531*(1-u)+.17
 layer(!k?frontFrame:rafters,()=>{
 for(let s of sides){
 let r=3.34
 rod(heartWood,r*s,-.037,z,-s*.151,y+.135,Z,.183,'rod',1.114)
 rod(log,r*s,.051,z-.069,-s*.113,y+.082,Z-.106,.082)
 knot(r*s,.252,z,.224)
 for(let v of [.194,.415,.631,.824]){let x=(r*(1-v)-.046*v)*s,Y=y*v
 for(let j=-2;j<=2;j++)put('tor',j===0?twine:ropeFiber,x,Y+j*.016,mix(z,Z,v),.266,.262,.203,pi/2+.209,0,s*.518)}
 }
 rod(wood,-1.231,y*.663,mix(z,Z,.662),1.231,y*.663,mix(z,Z,.662),.137)
 knot(0,y-.091,Z-.063,.416)
 })
 }
 layer(rafters,()=>{
 rod(wood,0,6.236,5.376,0,5.113,-4.197,.196)
 for(let s of sides){
 for(let j=0;j<17;j++){
 let v=(j+.221)/17
 pathStick(samples(11,u=>{let p=Aline(s,u,v,-.265);p[1]-=.036;return p}),j%4===0?.095:.056,j%4?ashWood:grainWood)
 }
 for(let j=0;j<24;j++)pathStick(samples(6,v=>Aline(s,(j+.5)/24,v,-.168)),.047,smoked)
 }
 })
 layer(walls,()=>{
 for(let j=-28;j<=28;j++){let x=j*.115,h=5.06*(1-abs(x)/3.4)
 rod(ashWood,x,.012,-3.981,x,h,-3.725,.117,'rod',between(.635,1.131))}
 for(let j=0;j<7;j++){let v=j*.126+.048;rod(wood,3.369*(1-v),v*5.019,-3.819+v*.221,-3.369*(1-v),v*5.019,-3.819+v*.221,.089)}
 for(let s of sides)for(let i=0;i<3;i++)knot(s*.428,.464+i*.638,-3.832,.171)
 })
 layer(skinR,()=>skinOf(1));layer(skinL,()=>skinOf(-1))
 layer(topping,()=>{
 for(let i=0;i<62;i++){let v=i/61,z=mix(5.484,-4.158,v),y=6.304-.952*v
 put('rod',dryLeaves,0,y,z,.734,.248,.592,1.45,0,rand(),between(.741,1.047))
 if(i%4===0)put('tor',ropeFiber,0,y,z,.775,.663,.382,-.104)
 }
 for(let s of sides)rod(log,s*.329,6.389,5.635,s*.329,5.307,-4.233,.083)
 })
}
function lashLesson(){
 layer(sagoRail,()=>{
 for(let s of sides)rod(heartWood,s*.888,-1.36,.743,s*.888,1.39,-.749,.135)
 for(let j=-2;j<=2;j++)rod(log,-1.39,j*.499,-j*.271,1.39,j*.499,-j*.271,.095)
 })
 layer(sagoClips,()=>{
 for(let j=0;j<3;j++){
 for(let i=0;i<52;i++){
 let x=(i-25.5)*.05,y=(j-1)*.514,t=.189-y*.539
 let a=pick([ropeFiber,straw,ashWood])
 let h=between(.774,.903)
 put('box',a,x,y-.219,t+.175,.049,h,.032,-.571,.017*cos(i),.018*sin(j+i),between(.71,1.062))
 }
 rod(hazelWood,-1.345,(j-1)*.514+.112,.111-(j-1)*.273,1.345,(j-1)*.514+.112,.111-(j-1)*.273,.054)
 }
 })
 layer(sagoPin,()=>{for(let j=-1;j<2;j++)for(let i=-3;i<=3;i++){
 let y=j*.516,x=i*.375,z=.106-j*.273
 simpleCord([[x-.051,y-.074,z-.193],[x-.069,y-.043,z+.186],[x,y+.121,z+.104],[x+.047,y+.158,z-.059],[x+.061,y+.038,z-.172]],.018,twine)
 }})
}
const hazelWood=surface('timber',0x966b3b,1,1,.611)
function build(){
 focusPoint.set(0,2.738,.63);aFrame();lashLesson()
 layer(stageFloor,()=>cropField('forest_floor',0,-.198,6.563,7.457,.064))
 layer(fittings,()=>{
 bedroll(-1.601,.081,.885,1.242,3.262,[ink,ochre,clay])
 bedroll(1.584,.081,-1.508,1.223,2.798,[rust,warm,ink])
 rack(-.005,.076,-3.396,3.348,1.655,.582,3)
 for(let j=0;j<3;j++){let y=.243+.721*j
 if(j===1){vessel(-1.04,y,-3.371,.34,3,burnt);vessel(-.381,y,-3.376,.35,2,jet)}else bin(-1.048,y,-3.374,.463,.403,j===0);vessel(.081,y,-3.421,.352,j,clay,true)
 bin(.962,y,-3.379,.52,.462)}
 basketGroup(-2.085,.085,-1.697)
 logHeap(2.374,.077,2.034,.898)
 blaze(1.304,.081,1.276,.936);fence(1.308,1.259,.96,.941);vapor(1.299,.408,1.266,2.8)
 localLight(1.282,.687,1.287,7.452,4.873,1.962)
 for(let s of sides)rod(wood,1.302+s*.581,.124,1.275,1.306+s*.421,1.347,1.279,.047)
 rod(heartWood,.598,1.208,1.275,2.036,1.212,1.275,.066)
 for(let s of sides)rod(thinIron,1.322+s*.076,1.217,1.296,1.325+s*.15,.839,1.277,.022)
 ring(thinIron,1.322,.828,1.28,.336,.146)
 vessel(1.321,.562,1.284,.451,2,jet)
 for(let i=0;i<9;i++){let z=-1.99+.362*i
 rod(log,-2.479,.13,z,-1.471,2.41,z-.112,.042);knot(-1.55,2.225,z-.111,.087)}
 reflectLight(-.44,2.346,.712,8.9,6.75);reflectLight(.476,2.091,-2.691,4.6,4.937)
 })
 layer(outside,()=>{
 levelField('leafy_grass',174,16,0x8f9c64);folds(22.73,hills);savanna(true,16.4)
 patch(0,.442,5.496,6.399,1,-.022)
 yardTrack(.214,9.083,2.231,11.42,0xe4c893)
 for(let s of sides){
 for(let j=0;j<9;j++){
 let x=s*between(4.282,7.628),z=-5.879+j*1.223
 understory(x,z,1.363,10,0x87b05e,true);fan(x,-.037,z,between(.537,1.358))}
 for(let [x,z,h] of [[5.37,-4.11,7.046],[7.62,2.71,6.573],[8.138,-.545,9.633],[2.786,-7.017,8.814]])trailPalm(x*s,z,h)
 for(let j=0;j<7;j++){let x=(2.164+j*.452)*s,z=6.432+.232*sin(j)
 grassBed(x,z,.969,8);fan(x,-.038,z,.621)
 wildflowers(x,0,z,.611,5,[0xe56926,0xd34d2c,0xffcf71])}
 }
 for(let j=0;j<14;j++){let x=between(-11.442,11.01),z=between(-14.562,-8.46);tree(x,z,between(4.7,8.11),false)}
 })
}