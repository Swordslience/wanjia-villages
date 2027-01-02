const shadowSpan=16.61,hills=[0x626e47,0x69766b,0x889298],fogValue=.013
const whiteWall=surface('daub_wall',0xe0f3ff,2.331,2.517,.642),redlog=surface('timber',0xd17c58,.916,2.196,.973,.773)
whiteWall.color.setRGB(1.4,1.991,3.235);aged(whiteWall,.869);redlog.color.multiplyScalar(1.36)
const cornice=surface('shared_dark_wood',0xc88562,1.442,1.62,.592),bluepaint=mat(0x21778c),earthCap=surface('M14',0xbcab99,1.319,1.322,1)
const Y=[.131,3.204],upper=group('二楼崩科'),shell=group('石基白墙'),decor=group('门窗彩绘'),topHouse=group('屋顶木构'),turves=group('拍土层'),logs=group('上层劈木',upper),joinery=group('转角示意',study),joinParts=[]
let flight,climb
function halfTree(){
 let sh=new T.Shape()
 for(let j=0;j<=16;j++){let a=j*pi/16;if(!j)sh.moveTo(.493,0);else sh.lineTo(.493*cos(a),.521*sin(a))}
 sh.closePath()
 let g=new T.ExtrudeGeometry(sh,{depth:1,bevelEnabled:false}),p=g.attributes.position,uv=g.attributes.uv
 for(let i=0;i<p.count;i++){let z=p.getZ(i),x=p.getX(i),y=p.getY(i);p.setXYZ(i,z-.5,x,y);uv.setXY(i,z,x*.5+.5)}
 g.computeVertexNormals();return g
}
const splitLog=halfTree()
function rowsWood(width,y,z,h,holes){
 let step=h/13
 for(let j=0;j<13;j++){
 let Y0=y+(j+.5)*step,l=-width/2
 function piece(r){if(r-l>.018)put(splitLog,redlog,(l+r)/2,Y0,z,r-l,step*1.01,.341,0,0,0,between(.872,1.363))}
 for(let [x,w,b,H] of holes){if(Y0>b&&Y0<b+H){piece(x-w*.5);l=x+w*.5}}
 piece(width*.5)
 }
}
function corniceBand(x,y,z,w){
 box(cornice,x,y,z,w,.27,.185);panel(silk,x,y,z+.096,w-.098,.209)
 for(let s of sides)box(brass,x,y+s*.134,z,w+.036,.035,.203)
 for(let i=0;i<8;i++)box(bluepaint,x+(i-3.5)*w/8,y+.19,z+.048,.09,.115,.169)
}
function flowerWindow(x,y,z,w=1.755,h=1.494){
 place(x,y,z,0,()=>{
 band(heartWood,0,h/2,.081,w+.122,h+.076,.37)
 for(let s of sides){
 box(vermilion,s*w*.5,h/2,.273,.157,h+.179,.101,0,0,-s*.039)
 box(brass,s*(w/2-.081),h/2,.264,.024,h,.153)
 box(malachite,0,s===1?h:0,.261,w+.354,.098,.175)
 box(whiteWall,0,s===1?h+.086:-.104,.212,w+.457,.103,.246)}
 for(let j=-3;j<=3;j++){
 box(j?grainWood:vermilion,w*j/8,h/2,.123,j?.033:.081,h,.076)
 if(j<3)for(let k=0;k<3;k++){let X=(j+.5)*w/8,Y=h*(.665+k*.122)
 for(let a of sides)box(ochre,X,Y,.176,.213,.019,.034,0,0,a*.776)}
 }
 for(let k=0;k<=3;k++)box(grainWood,0,h*(.596+k*.124),.163,w,.047,.052)
 corniceBand(0,h+.271,.314,w+.718)
 for(let i=0;i<10;i++)box(i%2?vermilion:cobalt,(i-4.5)*(w+.579)/10,h+.464,.284,.152,.091,.55)
 })
}
function beamPost(x,y,z,h,r=.234){
 post(grainWood,x,y+h*.5,z,r,h)
 for(let [k,b,w] of [[.091,heartWood,.17],[.211,brass,.042],[h-.433,vermilion,.201],[h-.581,brass,.044],[h-.271,bluepaint,.117]])post(b,x,y+k,z,r*1.238,w)
 for(let i=0;i<3;i++){let d=.49+i*.31
 box(i===1?malachite:vermilion,x,y+h-.312+i*.117,z,d,.127,.316)
 for(let s of sides)box(brass,x+s*(d/2-.081),y+h-.294+i*.117,z+.164,.122,.061,.014,0,0,s*.41)}
}
function lower(){
 layer(stageFloor,()=>{
 box(dayStone,0,.015,0,11.998,.211,8.646,0,0,0,1.56)
 box(earth,0,.081,0,11.54,.1,8.344)
 for(let s of sides)for(let i=0;i<25;i++)if(s<0||abs(i-12)>2)soft(dayStone,(i-12)*.476,.153,s*4.22,.472,.38,.397,between(1.11,2.33))
 soft(dayStone,0,.022,4.651,2.671,.194,.602,1.686)
 })
 layer(shell,()=>{
 let W=[[-3.68,1.546,1.087,1.291],[0,1.811,.095,2.185],[3.68,1.546,1.087,1.291]]
 facade(whiteWall,-5.873,5.873,.067,3.142,4.026,.519,W)
 box(whiteWall,0,3.236,-4.033,11.741,6.392,.467)
 for(let s of sides)place(5.621*s,0,0,s*pi/2,()=>{
 let openings=[]
 for(let j of [0,1])for(let x of [-1.976,1.728])openings.push([x,1.413,Y[j]+.953,1.289])
 for(let j of [0,1]){let v=Y[j]+.955
 facade(whiteWall,-3.884,3.882,Y[j]-.129,Y[j]+2.994,0,.51,[[-1.976,1.413,v,1.289],[1.728,1.413,v,1.289]])
 for(let x of [-1.976,1.728])flowerWindow(x,v,.193,1.413,1.289)
 }
 for(let i=0;i<16;i++)soft(dayStone,(i-7.5)*.504,.206,.018,.496,.438,.548,between(1.531,2.168))
 })
 })
 layer(decor,()=>{
 for(let s of sides)flowerWindow(s*3.68,1.094,4.262,1.546,1.291)
 doorway(0,4.074,.125,1.797,2.135)
 corniceBand(0,2.502,4.458,2.673)
 for(let s of sides){beamPost(s*1.126,.131,4.414,2.311);lampGlass(s*.884,2.188,4.686,2.443)}
 box(heartWood,0,2.915,4.281,12.156,.197,.662)
 box(vermilion,0,3.075,4.188,12.31,.127,.889)
 for(let j=0;j<54;j++)box(j%2?brass:bluepaint,(j-26.5)*.218,2.844,4.567,.139,.123,.142)
 })
}
function balcony(){
 layer(upper,()=>{
 upperDeck(board,Y[1],11.653,8.462,flight)
 for(let i=-19;i<=19;i++)if(abs(i)>4)box(grainWood,i*.285,2.967,0,.154,.181,8.502)
 for(let s of sides){
 place(s*3.97,0,3.96,0,()=>{
 layer(logs,()=>rowsWood(3.603,3.194,.048,3.143,[[0,1.822,3.934,1.653]]))
 flowerWindow(0,3.913,.211,1.816,1.626)
 })
 place(s*2.223,0,.006,-s*pi/2,()=>{
 layer(logs,()=>rowsWood(8.346,3.176,0,3.181,[[.987*s,1.525,3.186,2.153]]))
 for(let k of sides)box(grainWood,.987*s+.829*k,4.331,.065,.14,2.248,.209)
 box(wood,.987*s,5.441,.09,1.913,.163,.216)
 panel(indigo,.987*s,5.465,.202,1.816,.149)
 })
 for(let i=0;i<13;i++)put(splitLog,redlog,5.562*s,3.298+.245*i,3.934,.49,.239,.265,0,s*pi/2,0,1.231)
 }
 for(let x of [-1.93,0,1.93])beamPost(x,3.215,3.909,2.946,.197)
 for(let j=-10;j<=10;j++){
 let x=j*.203
 box(grainWood,x,3.66,4.021,.091,.853,.133)
 put('soft',j%2?malachite:vermilion,x,3.665,4.05,.156,.313,.162,0,0,.031)
 put('soft',brass,x,3.674,4.132,.096,.114,.029,0,0,.74)}
 for(let y of [3.316,4.096])box(wood,0,y,4.042,4.515,.102,.225)
 for(let j=-2;j<=2;j++){
 let x=.746*j
 put('cone',clay,x,4.222,4.054,.239,.231,.246,pi)
 for(let i=0;i<13;i++){
 let t=i*2.398
 let X=x+.168*sin(t),Z=4.046+.132*cos(t),y=4.324+rand()*.191
 rod(sap,x,4.281,4.056,X,y,Z,.014);ball(i%2?vermilion:i%3?warm:sap,X,y,Z,.067)}}
 })
 layer(logs,()=>{rowsWood(4.47,3.198,2.131,3.081,[[0,1.604,3.18,2.225]])
 doorway(0,2.153,3.196,1.576,2.168,true);corniceBand(0,5.686,2.224,2.26)})
}
function terrace(){
 for(let [x,z,w,d] of [[0,-.981,12.362,7.131],[-4.121,3.616,4.122,2.089],[4.121,3.616,4.122,2.089]]){
 layer(topHouse,()=>{
 for(let j=0;j<Math.round(w/.281);j++){let X=x-w*.5+.148+j*.281
 put('rod',grainWood,X,6.077,z,.157,d+.263,.148,pi/2)
 put('rod',whiteWall,X,6.077,z+d/2+.134,.115,.032,.115,pi/2)}
 box(wood,x,6.207,z,w,.151,d)
 for(let j=0;j<Math.ceil(w/.108);j++)box(ashWood,x-w/2+.052+j*.108,6.339,z,.107,.124,d)
 for(let h of [6.149,6.387])box(heartWood,x,h,z+d/2,w,.082,.188)
 box(vermilion,x,6.265,z+d/2,w,.147,.173)
 })
 layer(turves,()=>{soft(earthCap,x,6.502,z,w+.106,.244,d+.073);box(whiteWall,x,6.514,z+d/2,w+.117,.183,.184)})
 }
 layer(topHouse,()=>{
 for(let s of sides){
 for(let j=0;j<28;j++)for(let k=0;k<3;k++){
 let z=-4.168+j*.311+(k===2?.076:0)
 put('rod',k===2?whiteWall:cornice,s*(6.071+.038*k),6.03+.118*(k===2?1:0),z+.125*(k===1?1:0),.109,.534,.116,0,0,pi*.5)}
 for(let j=0;j<2;j++)corniceBand(4.078*s,5.862+.146*j,4.33,3.85)
 }
 box(wood,0,6.069,3.414,4.467,.213,1.787)
 corniceBand(0,5.969,4.245,4.356)
 for(let j=-9;j<=9;j++)box(j%2?bluepaint:vermilion,j*.225,6.202,4.12,.159,.148,.511)
 })
}
function dRooms(){
 layer(fittings,()=>{
 interiorTable(3.495,1.667);cupboard(4.835,-2.435,1.758,1.789,-pi/2)
 stove(-4.184,-2.867,0);rack(-4.669,.131,1.136,.805,1.911,2.201)
 for(let j=0;j<3;j++)for(let k=0;k<3;k++)vessel(-4.65,.295+j*.845,.566+k*.611,.332,2,[glaze,burnt,buff][k])
 bin(-3.465,.135,2.756,.691,.716,true)
 for(let s of sides){
 beamPost(s*2.198,.132,2.834,2.842)
 beamPost(s*2.198,.132,-1.264,2.842)
 fence(s*2.198,2.834,.227,.226);fence(s*2.198,-1.264,.234,.234)
 }
 lampGlass(-2.973,2.345,.417,2.933)
 })
 furnitureLevel=1
 layer(upper,()=>{
 for(let s of sides){
 let x=s*3.754
 for(let j=0;j<3;j++){
 let X=x+(j-1)*.94
 box(heartWood,X,4.273,-3.525,.929,2.101,.43)
 for(let k=0;k<3;k++){
 let Y=3.551+k*.681
 box(vermilion,X,Y,-3.287,.877,.627,.082,0,0,0,.937+.084*cos(j*2.1+k*3.56+x))
 band(brass,X,Y,-3.232,.745,.516,.042)
 panel(k%2?indigo:silk,X,Y,-3.202,.649,.437)
 }}
 for(let j=0;j<4;j++)panel(j%2?indigo:silk,x,5.522+j*.122,-3.286,2.992,.121)
 fence(x,-3.514,2.831,.459)
 carpetFace(x,3.211,.351,2.711,4.591,malachite)
 for(let j=0;j<3;j++)corniceBand(x,5.823,-2.994+j*2.539,3.164)
 lampGlass(x,5.307,.075,6)
 }
 for(let j=0;j<2;j++){
 let z=.146+j*1.67
 soft(cornice,-4.749,3.46,z,.913,.461,1.638)
 soft(rust,-4.743,3.746,z,.876,.124,1.587);fence(-4.749,z,.884,1.633)
 for(let i=0;i<3;i++)soft(i%2?bluepaint:vermilion,-5.07,3.943,z+.49*(i-1),.23,.615,.484)
 }
 bench(-3.288,3.263,-.476,.963,1.614,.432,vermilion)
 place(-2.792,3.543,-.476,pi/2,()=>panel(silk,0,0,0,1.59,.203))
 for(let j=0;j<3;j++)vessel(-3.312,3.702,-1.024+j*.499,.148,3,j?brass:limestone)
 soft(wood,4.366,3.549,-.622,1.646,.626,2.647);fence(4.366,-.622,1.629,2.63)
 carpetFace(4.34,3.87,-.622,1.639,2.525)
 for(let i=0;i<3;i++)soft([vermilion,ochre,cobalt][i],4.327,3.973+.118*i,-1.419,1.517,.124,.627)
 })
 furnitureLevel=0
 for(let s of sides){reflectLight(s*3.727,2.272,.363,6.073,7.192);reflectLight(s*3.814,4.931,.716,7.814,6.199)}
 reflectLight(0,4.816,-1.715,6.528,6.22);reflectLight(0,1.83,2.821,4.71,6.269)
}
function corner(){
 for(let j=0;j<12;j++){
 let g=group('第 '+(j+1)+' 根',joinery),k=j%2
 joinParts.push(g)
 layer(g,()=>{place(0,floor(j/2)*.35,0,k?-pi/2:0,()=>{
 for(let [a,b,h,y] of [[-.396,-.148,.342,.171],[-.148,.169,.165,k?.262:.084],[.169,2.032,.342,.171]])
 put(splitLog,j%2?ashWood:redlog,(a+b)*.5,y,-.124,b-a,h,.448,0,0,0,between(.932,1.149))
 })})
 }
}
function ridges(){
 for(let j=0;j<3;j++){
 let m=mat(0xffffff,{vertexColors:true,side:T.DoubleSide}),shades=[]
 let mountain=grid(396,42,(u,v,i,k)=>{
 let a=u*tau,b=a+v*.129+j*3.721
 let f=sin(9*b)+.62*cos(17*b+v*2)+.427*cos(36*b)+.267*cos(69*b+v*6)+.091*sin(106*a+7*v)
 let h=5+6.19*j+.101*j*i/40+(1.19+j*.714)*f,r=22+13*j+v*(18+5*j)+1.47*f
 let y=-1.7+v*h+.086*sin(4*i+3*k)+.328*cos(9*a+25*v)
 let col=new T.Color([0x556235,0x53655a,0x728497][j]).multiplyScalar(.731+.229*v+.132*f+.08*sin(7*i+k))
 if(j===2)col.lerp(new T.Color(0xfef7e7),sm(13.63+sin(103*b)+.263*sin(61*a+49*v),18.3,y))
 shades.push(col.r,col.g,col.b)
 return [r*sin(a),y,r*cos(a),u,v,1]})
 mountain.setAttribute('color',new T.Float32BufferAttribute(shades,3))
 mesh(mountain,m).castShadow=false
 }}
function build(){
 flight=flights(Y,-.304,2.384,9);stepRails(flight,Y);lower();balcony();terrace();dRooms();corner()
 climb=teachingLine(flight.route,'楼层路线',.061)
 layer(outside,()=>{
 levelField('forest_floor',139,14,0xc3c98a);ridges()
 patch(0,7.493,2.191,6.62,1.247,-.009)
 for(let j=0;j<119;j++){let a=j*2.39,d=between(14,30),x=d*sin(a),z=d*cos(a)
 if(z>5&&abs(x)<12.5&&d<22)continue
 tree(x,z,between(4.276,10.431),false)}
 for(let s of sides){
 for(let k=0;k<3;k++)tree(s*between(7.66,10),between(-8,.619),between(5.3,8.462))
 for(let j=0;j<41;j++){let x=s*between(2.041,11),z=between(-8.511,10.34)
 if(abs(x)<6.28&&abs(z)<4.542)continue
 natural(j%3?'M01':'M06',1+j%2,x,-.062,z,between(.846,1.854),0xb6cf61,1.72);grassBed(x,z,.97,22)}
 for(let j=0;j<6;j++)for(let i=0;i<12;i++)put('rock',dayStone,s*7.128,.144+j*.212,i*.754-1.044,.54,.371,.993,rand()*.1,rand()*.4,rand()*.076,between(1.122,1.941))
 fence(s*7.127,3.144,.587,9.039)
 }
 })
}