// Spatial sequence based on the Old Babylonian courtyard house excavated by Otto.
// Coordinates are local. Room numbers identify parallels, not surveyed room boundaries.
const fogValue=.0128,footCourse=.486,baseMat=terracotta,brickShade=mat(0x864727),reedGold=mat(0xc28f53)
let route
const cutMark=group('屋顶采样层'),slices=group('厚墙切口')
function build(){
 layer(stageFloor,()=>{
 box(earth,0,-.612,-.549,14.73,1.17,16.971)
 box(silt,0,.005,-.54,14.051,.089,16.162)
 tileFloor(0,1.385,5.893,5.842,.081,.326)
 tileFloor(-5.056,3.947,3.414,6.803,.07,.34)
 tileFloor(5.052,1.394,3.401,5.821,.072,.287)
 tileFloor(4.995,-6.84,3.461,3.301,.074,.34)
 // Central perforated cover and concentric baked-clay collar.
 post(ink,0,.091,1.453,.526,.024)
 ring(terracotta,0,.116,1.453,.57,.596)
 for(let k=-2;k<=2;k++)soft(burnt,0,.121,1.453+k*.077,.453-abs(k)*.044,.039,.044)
 for(let i=0;i<2;i++)soft(terracotta,-5.112,.007-i*.055,7.982+.31*i,1.87,.126,.36,1.18)
 })
 layer(walls,()=>{
 X(7.56,-7.185,7.185,3.422,[[-5.11,1.537,2.374]],.524)
 X(-8.64,-7.185,7.185,3.422,[[.14,.63,.412,2.442]],.524)
 Z(-6.95,-8.409,7.326,3.422,[],.493)
 Z(6.95,-8.39,7.35,3.422,[],.493)
 // The approach turns east at 14a. The court connects directly to food and tablet rooms.
 Z(-3.12,-1.71,7.311,3.422,[[3.045,1.611,2.416]],.412)
 X(.42,-6.701,-3.307,3.422,[[-4.412,1.104,2.159]],.394)
 X(4.552,-2.911,6.733,3.422,[[-1.921,1.063,2.194],[1.396,1.437,2.371],[5.059,1.26,2.214]],.423)
 Z(3.12,-8.394,7.312,3.422,[[-2.995,1.181,2.307],[.652,1.357,2.282],[3.265,1.189,2.21]],.41)
 X(-1.714,-6.701,6.724,3.422,[[0,2.032,2.563]],.457)
 X(-4.932,-6.703,6.702,3.422,[[-3.62,1.523,2.277],[1.976,1.029,2.154],[5.121,1.252,2.212]],.467)
 // Narrow ancillary store rooms.
 Z(.983,-8.379,-5.135,3.421,[],.415)
 Z(-.946,4.756,7.296,3.42,[],.353)
 leafDoor(-5.826,.104,7.237,1.307,2.217,1.54)
 leafDoor(-4.298,.099,-5.221,1.221,2.094,1.492)
 // Lime-washed reveals around the unusually broad reception door.
 for(let s of sides){
 soft(mortar,1.164*s,1.396,-1.439,.334,2.697,.193)
 soft(wash,1.156*s,1.416,-1.374,.294,2.741,.178,1.237)
 brickwork(1.158*s,0,-1.369,.471,.526,.34,terracotta,.248,.092)
 soft(log,1.155*s,2.591,-1.352,.456,.151,.294)
 }
 for(let j of [0,1,2])soft(wood,0,2.716+.103*j,-1.392,2.881+j*.142,.099,.289,between(.93,1.287))
 for(let j=-6;j<=6;j++)box(j%2?reedGold:burnt,j*.21,2.818,-1.241,.092,.092,.042,0,0,pi/4)
 // Narrow reed porch, supported by small joists embedded above the main opening.
 for(let x of [-1.29,1.29])rod(log,x,2.019,-1.263,x,2.997,-.633,.089)
 for(let i=-4;i<=4;i++)put('rod',log,i*.344,3.009,-.988,.108,1.241,.11,pi/2)
 for(let j=0;j<33;j++)put('rod',reedGold,0,3.083,-1.512+j*.033,.035,between(3.018,3.174),.032,0,0,pi/2,between(.74,1.2))
 for(let s of sides){
 plasterBand(s*2.122,-1.471,1.387,1.229,rust,.043)
 plasterBand(s*2.122,-1.471,1.387,1.15,brickShade,.017)
 }
 })
 roof(-5.064,2.901,3.85,9.306,3.238,true)
 roof(5.061,2.902,3.878,9.314,3.238,true)
 roof(0,6.047,6.287,3.027,3.238)
 roof(0,-3.32,13.879,3.181,3.238)
 roof(0,-6.791,13.921,3.729,3.238)
 layer(topping,()=>{
 for(let s of sides){
 brickwork(0,3.586,s===1?7.564:-8.663,14.342,.359,.421,adobe)
 place(s*6.968,0,-.546,pi/2,()=>brickwork(0,3.584,0,15.846,.357,.406))
 brickwork(0,3.582,s===1?4.572:-1.693,6.474,.262,.266)
 place(s*3.132,0,1.428,pi/2,()=>brickwork(0,3.585,0,6.171,.25,.235))
 }
 })
 layer(fittings,urLife)
 layer(outside,()=>{
 dunes(5.7)
 box(silt,0,-.102,9.636,31,.181,3.996,0,0,0,1.5)
 for(let s of sides){
 for(let j=0;j<3;j++){
 let z=-5.684+j*6.304,x=s*(11.422+.281*j),H=between(3.39,5.1)
 box(adobe,x,H/2-.01,z,5.388,H,6.523)
 box(wash,x,H-.113,z,5.445,.193,6.547)
 for(let k=0;k<12;k++)put('rod',log,x-2.57*s,H-.42,z+2.903-k*.5,.163,.61,.168,0,0,pi/2)
 }
 for(let j=0;j<3;j++){
 let x=-8.939+9.121*j,z=s>0?13.74:-13.389,H=between(3.06,4.371)
 box(mortar,x,H/2-.1,z,9.139,H,4.187)
 box(adobe,x,H/2,z,9.115,H-.47,4.284)
 box(board,x+2.27,1.137,z-s*2.158,1.36,2.174,.086)
 }
 }
 for(let p of [[-8,0,-9.47,7.54],[8.45,0,-3.78,6.12],[10,0,9.365,7.05],[-9.436,0,10.13,7.47],[3.07,0,-12.1,8.38]])palm(...p)
 chips(1.967,-.009,8.196,9.743,.718,211)
 })
 localLight(.194,2.42,-2.534,26,6,6.8);localLight(-3.487,2.187,-6.009,23,7,5.87)
 localLight(-4.77,1.923,3.341,17,5,3);localLight(4.392,2.132,.792,23,5,4)
 localLight(1.323,1.665,5.486,15,4.7,3.7);localLight(-.28,3.108,.22,21,7,3.9)
 route=walkTrace([[-5.11,9.8],[-5.11,7.05],[-5.11,3.045],[-2.32,3.045],[0,2.707],[0,-1.69],[0,-3.185],[-3.62,-3.185],[-3.62,-6.48],[-1.69,-6.661]],'从巷口到内室')
 section()
}
function urLife(){
 houseCraft()
 const matTones=[burnt,ink,warm]
 // Open-court hearth, water jars, rope coils and a work table.
 for(let [x,z,h,t] of [[-2.38,-1.022,1.025,2],[-1.885,-.762,.55,1],[2.369,-.814,.821,0],[2.454,2.195,.601,1],[-2.488,1.418,.774,0],[-5.946,5.19,.974,2],[5.932,2.831,.833,2]])vessel(x,.081,z,h,t,t===1?buff:h>.92?clay:h>.78?burnt:sunClay,t===2||z<0)
 bin(1.94,-.017+.094,-.338,.664,.408,true)
 bin(-2.27,.079,.498,.614,.47,true)
 for(let i=0;i<5;i++)ring(straw,2.525,.112+i*.021,1.776,.314+.022*i,.217)
 bench(-.928,.087,3.796,1.518,.618,.464,log)
 for(let i=0;i<6;i++)vessel(-1.367+i*.157,.556,3.783,.114,3,i%2?clay:buff)
 carpet(-1.644,.086,2.694,1.849,.966,matTones)
 // Preparation room with paired ovens, bowls and a drain.
 for(let j=0;j<2;j++){
 let x=4.43+1.379*j,z=-.627,r=.639
 soft(adobe,x,.238,z,1.257,.323,1.227)
 profile([[.611,.0],[.618,.127],[.546,.377],[.443,.519],[.229,.646],[.154,.715],[.146,.798],[.087,.801],[.078,.712],[0,.089]],terracotta,x,.399,z)
 put('cyl',jet,x,.624,z+.552,.386,.048,.372,pi/2)
 soft(jet,x,.516,z+.592,.366,.237,.071)
 for(let k=0;k<11;k++){let a=pi*k/10;box(clay,x+.242*cos(a),.632+.242*sin(a),z+.553,.071,.102,.094,0,0,a-pi/2)}
 fence(x,z,1.27,1.18)
 }
 grainStone(5.818,.076,.994)
 for(let j=0;j<3;j++){post(ink,4.447+j*.251,.087,1.721,.136,.031);ring(clay,4.447+j*.251,.112,1.721,.186,.282)}
 // Room 4: modelled practice tablets, geometric wedge impressions, no invented translation.
 bench(1.12,.052,6.719,2.71,.729,.599,log)
 for(let j=0;j<6;j++){
 let x=.154+j*.278,z=6.719+between(-.126,.159)
 place(x,.659,z,rand()*.44,()=>{
 let hPad=.068+.013*sin(j*1.894)
 soft(j===2?terracotta:buff,0,.003+hPad*.5,0,.204+.013*cos(j*3.18),hPad,.275+.023*sin(j*2.811))
 for(let h=0;h<6;h++)for(let i=0;i<4;i++)put('cone',burnt,-.068+i*.044+.005*sin(i+j+h*2),hPad+.005,-.097+h*.036+.003*cos(i+2*j),.014,.023,.009,pi*.47,pick([0,.84,1.053]),0)
 })
 }
 oil(2.25,.654,6.786);bin(2.39,.053,5.56,.54,.493)
 // Reception room and main chamber.
 carpet(.316,.055,-3.248,3.59,1.721,matTones)
 soft(adobe,.119,.29,-4.411,2.283,.484,.54)
 soft(weave,.119,.556,-4.417,2.247,.056,.538)
 for(let i=0;i<3;i++)ball(i%2?rust:straw,-.614+i*.709,.67,-4.367,.565,.179,.357)
 fence(.119,-4.42,2.33,.474)
 post(jet,-1.693,.092,-2.383,.796,.066);ring(terracotta,-1.69,.143,-2.383,.917,.81)
 for(let j=0;j<7;j++)put('rod',ink,-1.73,.171,-2.388,.051,.525,.052,pi/2,j,0)
 fence(-1.69,-2.378,.814,.817)
 for(let j=0;j<5;j++)vessel(-5.891+.343*j,.057,-4.327,.325+.227*rand(),1,j%2?burnt:buff)
 bench(-5.976,.06,-2.508,1.018,.654,.632)
 oil(-5.97,.696,-2.557)
 for(let j=0;j<3;j++){
 let x=-4.807+j*1.782
 soft(mortar,x,1.394,-8.34,1.41,1.978,.164)
 soft(wash,x,1.414,-8.249,1.25,1.83,.107)
 soft(wood,x,1.212,-8.098,1.383,.091,.346)
 for(let t of sides)vessel(x+.297*t,1.266,-8.05,.352,1,j%2?clay:buff,false)
 }
 carpet(-2.714,.054,-6.756,3.843,1.761,[rust,lapis,warm])
 soft(adobe,-5.813,.284,-6.699,1.213,.473,2.391)
 soft(weave,-5.813,.552,-6.699,1.196,.087,2.374)
 ball(straw,-5.812,.689,-7.513,.922,.226,.397);fence(-5.813,-6.699,1.229,2.4)
 bench(.051,.055,-6.179,1.172,.638,.531)
 oil(.235,.591,-6.218);vessel(-.229,.592,-6.206,.252,1,buff,true)
 post(ink,5.312,.078,-6.727,.279,.022);ring(clay,5.312,.112,-6.727,.331,.18)
 for(let i=0;i<6;i++)vessel(6.11,.096,-7.709+i*.585,.51,0,clay)
}

function houseCraft(){
 // Eroded patch where a thin facing has flaked off the mud-brick bond.
 for(let [x,z,angle,n] of [[-2.913,.532,pi/2,11],[2.913,-.83,-pi/2,8],[-1.74,7.823,0,13],[-.49,-4.693,0,9]]){
 place(x,0,z,angle,()=>{
 for(let j=0;j<n;j++){
 let w=1.014+rand()*.361-.741*j/n
 for(let k=0;k<w/.317;k++){
 let v=-.525+(k+.5)*.316+.147*(j%2)
 if(v+.151<.732)soft(adobe,v,.549+j*.105,.009,.309,.099,.04,between(.66,.992))
 }
 }
 })
 }
 for(let j=0;j<3;j++)put('rod',wood,-1.253+j*.098,.81,-4.573,.068,1.616,.069,.135,0,.181)
 // Low stool and a tray with styluses and a cylindrical seal.
 bench(.067,.055,5.835,.63,.44,.381,log)
 vessel(2.055,.661,6.62,.124,3,clay)
 for(let j=0;j<3;j++)put('rod',straw,1.573,.691,6.51+.034*j,.017,.422,.018,.05,.312,.5*pi)
 put('cyl',lapis,1.492,.699,6.949,.06,.137,.059,pi/2,.421)
 for(let i=0;i<3;i++)vessel(-2.414,.057,5.219+.63*i,.614+i*.128,2,buff,i===1)
 for(let i=0;i<2;i++)bin(2.461,.055,-7.471+.89*i,.73,.52,i===1)
 // Wall-hung woven textile above reception dais.
 let x=.119
 put('rod',wood,x,2.182,-4.59,.057,1.848,.058,0,0,pi/2)
 box(weave,x,1.689,-4.568,1.601,1.007,.036)
 for(let j of [-1,1]){
 for(let k=0;k<3;k++)box([rust,ink,rust][k],x,1.689+j*(.33+k*.052),-4.543,1.606,.036,.016)
 for(let k=0;k<8;k++){let X=x-.674+k*.193;box(rust,X,1.69+j*.194,-4.536,.124,.124,.022,0,0,.785);box(warm,X,1.69+j*.194,-4.516,.059,.059,.019,0,0,.785)}
 }
 for(let k=0;k<41;k++)box(twine,x-.764+k*.038,1.124,-4.568,.017,between(.121,.212),.019)
 // Tied reeds, a grain measure and scrap fuel beside the ovens.
 for(let i=0;i<16;i++)put('rod',log,6.43,.129+floor(i/4)*.084,.785+.098*(i%4),.09,between(.411,.61),.086,0,0,pi/2)
 for(let j=0;j<31;j++)put('rod',straw,-6.34+rand()*.168,.757,3.51+rand()*.184,.03,between(1.381,1.693),.026,.053,0,.15,between(.73,1.26))
 for(let j of [.33,.93])ring(wood,-6.25-(j-.72)*.16,j,3.592,.291,.215)
 for(let j=0;j<3;j++)vessel(-5.546+.622*j,.055,-.771,.87,.0,clay)
 bin(5.972,.052,6.197,1.11,.651,true);bin(4.159,.052,6.019,.941,.588,true)
 for(let j=0;j<4;j++)vessel(6.017,.055,-4.003+j*.561,.466+j*.039,1,burnt)
}
