const shadowSpan=15.634,hills=[0x5f763f,0x7a905a,0x799184],fogValue=.012
const ridge=group('平脊与木压条'),hip=group('右端小斜面'),first=group('楼板与卧处'),chimney=group('壁炉和烟囱'),laths=group('横条'),hazelBars=group('压条与木钉',study),spars=group('弯木钉',study),sheaf=group('覆草',study),strip=group('新梳麦秆',study)
const wheat=surface('thatch_roof',0x998268,1.32,1.544,1.073),oat=surface('thatch_roof',0xbfa071,1.173,1.403,.76),hazel=surface('timber',0xac7d4d,.84,.7,.684),greenOak=surface('timber',0x689886,.83,1.421,.48)
const renderCob=white(surface('daub_wall',0xeaf4ff,1.793,1.664,.361),2.356),lead=mat(0x405457,{metalness:.558}),pane=luminous(0x86a3a8,0xff983f,.883,{roughness:.223,transparent:true,opacity:.305,depthWrite:false})
aged(renderCob,.688)
const UKY=2.836,ladZ=-1.388,stairX=1.679,ukRoof=z=>6.49-1.033*abs(z),rightTip=z=>min(5.58,4.013+abs(z))
function devonRoof(){
 let hump=x=>.092*sin(.96*x)-.036*cos(2.46*x)+.124*exp(-x*x*1.82)
 let roof=(s,u,v,t)=>{
 let z=(1-v)*3.873,x=mix(-6.957,rightTip(z),u)
 let h=hump(x),k=.512-.033*sin(x*6)*(.4+.6*(1-v))-.024*cos(24*v+x)
 return [x+t*.067*(2*u-1),ukRoof(z)+.421*t+.109+h+.022*sin(x*11+v*1.53)+.092*exp(-v*17),s*(z+t*k*(.711+.175*exp(-v*21))+.041*cos(x*1.78)*(1-v)+.058*sin(3*t)*exp(-v*29))]
 }
 for(let s of sides)layer(s===1?topping:reeds,()=>{
 let f=(u,v,t)=>roof(s,u,v,t);strawBlanket(f,wheat,oat,12.41,5.564,17411,[0x7a5331,0x97704b,0xd4b279,0x857459,0x9c8769])
 })
 layer(hip,()=>{
 for(let s of sides)sheet(wheat,34,44,(u,v)=>{
 let [x,y,z]=roof(s,1,1-1.568*v/3.873,1)
 return [x,y+.039,z*u,x*.719,u*z*.747,1.021+.085*cos(99*u)]})
 rod(heartWood,4.026,6.416,0,5.393,4.88,0,.193)
 })
 layer(ridge,()=>{
 sheet(wheat,171,18,(u,v)=>{
 let a=pi*v,x=mix(-7.006,4.173,u)
 return [x,6.896+.224*sin(a)+hump(x)+.024*cos(22*x+v),.468*cos(a),x*.811,v,.956+.07*sin(x*28)]
 })
 for(let s of sides){
 for(let j=0;j<28;j++){
 let x=-6.213+j*.368,d=.367
 const loc=(X,k)=>[X,7.111+hump(X)-k,.477*s+s*k*.953]
 for(let k of [.287,.714])rod(hazel,...loc(x,k),...loc(x+d,k),.036)
 for(let m of [0,1])rod(log,...loc(x,m?.741:.263),...loc(x+d,m?.263:.741),.028)
 for(let k of [.287,.714])put('tor',harness,...loc(x,k),.081,.093,.115,.755*s,0)
 }}
 })
 layer(rafters,()=>{
 for(let j=0;j<23;j++){
 let x=-6.48+j*.523,principal=j%5===0
 let lo=max(0,x-4.074)
 for(let s of sides){
 rod(principal?wood:smoked,x,ukRoof(3.637)+hump(x),s*3.637,x,ukRoof(lo)+hump(x),s*lo,principal?.196:.088,'box')
 }
 if(principal&&x<4.134)box(heartWood,x,4.918+hump(x),0,.191,.216,3.259)
 }
 for(let z of [-2.38,-1.245,0,1.245,2.38])box(wood,(-6.79+rightTip(z))/2,ukRoof(z)-.134,z,rightTip(z)+6.79,.184,.162)
 })
 layer(laths,()=>{
 for(let j=0;j<33;j++){
 let z=(j-16)*.231
 for(let k=0;k<6;k++){
 let a=mix(-6.897,rightTip(z),k/6),b=mix(-6.897,rightTip(z),(k+1)/6)
 rod(ashWood,a,ukRoof(z)+.081+hump(a),z,b,ukRoof(z)+.081+hump(b),z,.055)
 }}
 })
}
function ledWindow(x,z,y,w,h,turn=false){
 place(x,y,z,0,()=>{
 for(let s of sides){
 box(greenOak,s*w/2,0,0,.087,h+.061,.143)
 box(greenOak,0,s*h/2,0,w+.11,.094,.149)
 }
 box(dayStone,0,-h/2-.036,.063,w+.32,.106,.576)
 box(smoked,0,h/2+.097,-.036,w+.372,.122,.469)
 let n=w>1.306?3:2
 for(let j=0;j<n;j++)place(w*((j+.5)/n-.5),0,0,turn&&j===0?-.414:0,()=>{
 let b=w/n
 box(pane,0,0,.002,b-.036,h-.046,.022)
 for(let s of sides)box(greenOak,b*s*.486,0,0,.047,h,.081)
 for(let k=1;k<3;k++)box(lead,b*(k/3-.5),0,.021,.017,h-.037,.031)
 for(let k=1;k<5;k++)box(lead,0,h*(k/5-.5),.021,b-.039,.018,.037)
 })
 })
}
function endCob(s,stoneWall){
 let x=s>0?5.011:-6.417
 place(x,0,0,s*pi/2,()=>{
 let panes=s<0?[-1.364,1.364]:[-1.348,1.348]
 let h=s<0?6.41:5.342
 box(renderCob,0,1.821,0,6.73,2.757,.451)
 stoneWall(-3.38,3.38,0,-.038,.491,.496,[],3)
 facade(renderCob,-2.557,2.557,3.2,4.266,0,.451,panes.map(z=>[z,.784,3.247,.826]))
 for(let z of panes)ledWindow(z,.176,3.66,.78,.826)
 let n=82
 for(let j=0;j<n;j++){
 let u=-3.383+6.766*(j+.5)/n,b=abs(u)>2.557?3.19:4.249,t=min(h,ukRoof(u)+.081)
 if(t>b)box(renderCob,u,(t+b)/2,0,6.766/n+.002,t-b,.446)}
 })
}
function stack(s){
 let x=s<0?-6.234:4.841,w=s<0?2.128:1.679,y=s<0?7.976:6.586
 box(renderCob,x,y/2,0,1.181,y,w*.417)
 box(renderCob,x,5.022,0,1.346,2.233,w*.514)
 for(let k=0;k<5;k++){
 let a=y-.087+k*.081
 box(k%2?terracotta:dayStone,x,a,0,1.296+.046*(k%2),.087,w*.446+.098+.047*(k%2))}
 for(let k of sides){
 post(sunClay,x+k*.292,y+.519,0,.277,.481)
 post(sunClay,x+k*.292,y+.742,0,.321,.083)
 post(ink,x+k*.292,y+.791,0,.256,.02)}
 let X=x-s*.967
 place(X,0,0,-s*pi*.5,()=>{
 box(charcoal,0,.996,-.264,w,.987+.74,.243)
 box(stoneface,0,.182,.196,w+.461,.166,1.099)
 for(let k of sides){
 for(let i=0;i<9;i++)box(dayStone,k*(w*.5-.12),.311+.166*i,.161,.243,.161,.829,0,0,0,between(.605,1.212))
 }
 box(heartWood,0,1.81,.209,w+.167,.242,.977)
 box(renderCob,0,2.276,.039,w+.037,.756,.771)
 for(let j=0;j<3;j++)box(dayStone,0,1.478+j*.077,.221,w-.27,.087,.775)
 blaze(0,.266,.171,s<0?.964:.674,true,false)
 rod(thinIron,-w*.347,1.338,.297,w*.347,1.338,.297,.047)
 rod(thinIron,-.035,1.352,.307,-.035,.845,.307,.018)
 vessel(-.028,.682,.291,.372,2,thinIron)
 for(let i=0;i<3;i++)vessel((i-1)*.407,1.931,.549,.284,i,pick([creamPot,glaze]))
 })
 fence(X,0,1.686,w+.291)
 localLight(X-s*.471,.876,.01,5,3.816,1.172)
}
function devonHouse(){
 let stoneWall=mason(true)
 layer(walls,()=>{
 for(let s of sides){
 let front=s===1,z=3.157*s
 let wins=front?[[-5.144,1.213],[-2.694,1.782],[2.934,1.884]]:[[-4.059,1.681],[3.218,1.481]]
 let holes=wins.map(([x,w])=>[x,w,.885,1.137])
 if(front)holes.splice(2,0,[0,1.32,.083,2.115])
 facade(renderCob,-6.641,5.232,.484,3.111,z,.416,holes)
 stoneWall(-6.641,5.232,z,-.083,.513,.519,front?[[-.661,.661,0,.6]]:[],3)
 for(let [x,w] of wins)ledWindow(x,z+.137*s,1.456,w,1.129,x>0)
 endCob(s,stoneWall)
 }
 for(let s of sides){
 box(heartWood,.689*s,1.169,3.369,.126,2.146,.163)
 place(1.074*s,0,0,pi/2,()=>{
 facade(wash,-3.033,.631,.103,2.612,0,.184,[[-1.159,1.471,.103,2.063]])
 for(let x of [-2.87,-1.913,-.413,.583])box(heartWood,x,1.387,.021,.118,2.566,.254)
 box(wood,-1.155,2.207,.021,1.631,.166,.234)})
 }
 box(wood,0,2.298,3.342,1.686,.206,.263)
 place(-.626,.114,3.268,1.473,()=>{
 for(let j=0;j<9;j++)box(greenOak,.069+.134*j,1.021,0,.13,2.01,.073,0,0,0,between(.852,1.239))
 for(let y of [.234,1.724])box(thinIron,.481,y,-.053,.866,.068,.035)
 put('tor',bronze,1.057,.945,-.066,.141,.142,.136)})
 box(dayStone,0,.079,3.439,1.661,.146,.636)
 for(let i=0;i<11;i++){
 let x=-6.094+i*1.056
 if(abs(x)>stairX+.115)box(wood,x,2.548,0,.177,.189,6.193)
 else box(wood,x,2.548,1.135,.177,.189,3.874)
 }
 })
 layer(stageFloor,()=>paths(-.703,0,11.583,6.552,15,.115))
 layer(chimney,()=>{for(let s of sides)stack(s)})
 layer(first,()=>{
 for(let j=0;j<30;j++){
 let z=(j-14.5)*.203
 if(abs(z-ladZ)<.639){
 span(ashWood,-6.325,-stairX,UKY-.161,UKY,z,.2)
 span(ashWood,stairX,4.876,UKY-.161,UKY,z,.2)
 }else box(ashWood,-.723,UKY-.081,z,11.271,.162,.2,0,0,0,between(.724,1.131))
 }
 for(let j=0;j<13;j++){
 let x=stairX*(1-(j+.5)/6.5),y=mix(.115,UKY,(j+1)/13)
 box(grainWood,x,y-.079,ladZ,.286,.159,1.143)}
 for(let s of sides){
 let z=ladZ+s*.539
 for(let y of [-.127,.733])rod(heartWood,stairX,y+.115,z,-stairX,y+UKY,z,.094,'box')
 for(let j=0;j<9;j++)box(wood,mix(stairX,-stairX,j/8),mix(.115,UKY,j/8)+.39,z,.064,.8,.064)
 for(let j=0;j<11;j++)box(wood,mix(stairX,-stairX,j/10),UKY+.424,ladZ+s*.633,.061,.814,.061)
 box(log,0,UKY+.856,ladZ+s*.633,3.426,.085,.091)}
 box(wood,stairX,UKY+.856,ladZ,.083,.092,1.338)
 furnitureLevel=1
 smoothBed(-4.199,UKY,.109,1.622,2.112,slateBlanket)
 bench(-5.61,UKY,1.465,.529,.453,.661);lampAt(-5.651,UKY+.661,1.44)
 bench(2.664,UKY,1.08,1.983,.731,.48)
 for(let i=0;i<3;i++)soft(i%2?warm:rust,2.192,UKY+.546+i*.111,1.038,.998,.139,.659)
 bin(3.134,UKY,-1.466,.81,.773)
 furnitureLevel=0
 })
 layer(fittings,()=>{
 tableSet(-3.284,.12,1.859,1.806,.842)
 for(let s of sides){rusticChair(-3.225+s*.645,.117,1.193,.084*s);rusticChair(-3.235+s*.484,.116,2.573,pi+.134*s)}
 rack(-4.178,.115,-2.611,2.579,1.989,.492,4)
 for(let k=0;k<4;k++)shelfPots(-4.19,.28+k*.594,-2.592,2.413,6,.279)
 logHeap(-5.616,.115,-1.911,.957)
 bench(2.782,.115,2.493,1.988,.736,.67);bin(2.318,.79,2.445,.599,.446,true);vessel(3.256,.791,2.516,.365,1,creamPot)
 bench(3.062,.114,-2.558,1.981,.626,.753);shelfPots(3.074,.872,-2.527,1.79,5,.293)
 lampGlass(-2.93,2.121,.771,2.681,thinIron);lampGlass(2.129,2.144,.982,2.695,thinIron)
 reflectLight(.128,1.91,1.528,4.13,4.665);reflectLight(-3.59,1.966,.078,4.391,5.349);reflectLight(2.318,1.956,-.237,3.99,4.716)
 reflectLight(-2.651,4.197,.173,7.377,6.265);reflectLight(2.137,4.044,-.033,6.357,5.99)
 })
}
const slateBlanket=mat(0x3b686c)
function thatchLesson(){
 layer(study,()=>{
 place(0,0,0,0,()=>{
 for(let s of sides)rod(wood,.992*s,-1.381,1.233,.992*s,1.381,-1.222,.158,'box')
 for(let i=-4;i<=4;i++)rod(hazel,-1.346,.281*i+.053,-i*.252+.068,1.346,.281*i+.053,-i*.252+.068,.084)
 const loose=(g,z,m,yr)=>{
 layer(g,()=>{
 let thin=stalkBatch()
 for(let j=0;j<251;j++){
 let x=between(-1.266,1.269),h=between(.052,.205),y=between(-1.136,-1.002)+yr
 rod(m,x,y,z-y*.887+h,x,y+1.624,z-(y+1.624)*.887+h,.06,'rod',between(.766,1.26))
 for(let i=0;i<4;i++)thin.add([x,y-.11,z-y*.887+h+.077],[x+.017,y+.803,z-(y+.803)*.887+h],[x,y+1.654,z-(y+1.654)*.887+h],1,0,.012,pick([0xd3a969,0xa27e4a,0xe4bb7c]))
 }thin.finish()})}
 loose(sheaf,.126,oat,-.094);loose(strip,.539,straw,.569)
 layer(hazelBars,()=>{rod(hazel,-1.313,-.073,.468,1.313,-.073,.468,.072)})
 layer(spars,()=>{for(let j=-3;j<=3;j++){
 let x=j*.36
 simpleCord([[x,-.378,.319],[x,-.147,.513],[x,-.059,.524],[x,.019,.438],[x,-.169,.117]],.0216,ropeFiber)}})
 })
 })
}
function cottageGarden(){
 levelField('leafy_grass',166,15,0x929855);hillside(5.244,hills,40)
 paths(0,8.423,1.924,9.589,23,-.001)
 for(let s of sides){
 for(let j=0;j<13;j++){
 let x=s*(1.31+.713*j)
 box(renderCob,x,.498,8.854,.11,1.067,.113)
 put('cone',renderCob,x,1.096,8.854,.148,.164,.148)
 if(j<12)for(let y of [.327,.793])box(ashWood,x+s*.353,y,8.877,.717,.084,.067)
 if(j%2===1)understory(x,8.476,.613,7,0x8aa335)
 }
 fence(s*5.612,8.854,8.727,.179)
 for(let j=0;j<10;j++){
 let x=s*(1.18+j*.494)
 understory(x,3.95,.663,7,0x799451,true)
 wildflowers(x,0,3.966,.49,11,[0xffffde,0xbb334e,0xfee7ae,0x8a548e])
 }
 for(let k=0;k<3;k++){
 let x=s*(1.733+k*1.475)
 for(let j=0;j<4;j++){
 let X=x+sin(j*2.41)*.149,Z=3.706+cos(j)*.166
 rod(sap,X,0,Z,X,1.171+.083*j,Z,.019)
 for(let i=0;i<12;i++){
 let y=.32+i*.089,ang=i*2.4
 put('leaf',sap,X+.066*cos(ang),y,Z+.07*sin(ang),.22,.086,.121,0,-ang,.465)
 if(i>5)ball(j%2?rust:creamPot,X+.097*cos(ang),y+.013,Z+sin(ang)*.081,.103)
 }}}
 for(let j=0;j<9;j++){
 let x=between(8.62,14.413)*s,z=between(-11.353,5.771)
 tree(x,z,between(3.31,6.891),j%4===0);fence(x,z,.442,.451);understory(x,z,.975,4)
 }}
 for(let j=0;j<39;j++){let a=j*2.414,d=between(15.67,23.3);if(cos(a)>.34&&sin(a)>-.58)continue;tree(sin(a)*d,cos(a)*d,between(4.22,8.796),false)}
 for(let s of sides)for(let j=0;j<38;j++){
 let x=s*between(7.256,8.153),z=between(-7.19,8.51),h=between(.764,1.51)
 put(plume,leaflets,x,h*.565,z,h*1.485,h*1.48,h*1.77,rand(),rand(),rand(),new T.Color(pick([0x596031,0x4f6f36,0x394816,0x405724])))
 }
 for(let j=0;j<62;j++){
 let z=between(-6.99,-6.337),x=between(-9.182,8.133)
 put(plume,leaflets,x,.476,z,1.68,1.74,1.95,rand(),rand(),rand(),new T.Color(pick([0x455e2b,0x4a622a,0x455c32,0x4e6927])))}
 for(let x of [-7.685,7.685])fence(x,.564,1.021,14.632)
 fence(0,-6.68,15.357,1.23)
 for(let s of sides)for(let j=0;j<7;j++){let x=s*(1.506+.794*j)
 wildflowers(x,.01,8.469,.378,8,[0xffffde,0xb43241,0x987aa1]);grassBed(x,8.417,.524,8)}
 potFlowers(1.099,0,3.729,.498);potFlowers(-1.185,0,3.79,.624)
 for(let x of [-6.06,-1.616,1.174,4.534]){
 let z=3.381
 for(let i=0;i<173;i++){
 let y=between(.135,2.936),X=x+.204*sin(2.9*y)+between(-.197,.197)
 put('leaf',sap,X,y,z+rand()*.136,.136,.077,.136,.795,rand()*6,rand(),between(.518,1.761))
 if(i%7===0)ball(i%3?rust:warm,X,y,z+.151,.099)
 }
 }
}
function build(){focusPoint.set(-.44,2.867,0);devonHouse();devonRoof();thatchLesson();layer(outside,cottageGarden)}