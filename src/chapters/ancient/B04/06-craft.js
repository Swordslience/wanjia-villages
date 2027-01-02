function silos(){
 // Bins in the side yard, with built-up courses, round mouths and low dispensing hatches.
 for(let j=0;j<3;j++){
 let x=9.259,z=-5.867+2.681*j,r=1.074-.072*j
 let h=3.125-j*.226
 soft(wash,x,.121,z,2.424,.231,2.461)
 let shape=[[1,0],[1,.28],[.987,.42],[.963,.56],[.929,.67],[.886,.75],[.831,.813],[.748,.864],[.63,.911],[.524,.94],[.259,.966],[.218,.995],[.156,1],[.148,.964],[.289,.888],[0,.055]]
 profile(shape.map(([w,u])=>[w*r,u*h]),wash,x,.218,z,57)
 for(let i=0;i<4;i++)ring(j===1?terracotta:adobe,x,.268+i*.094,z,2.155*r,1.11)
 post(ink,x,h+.183,z,.345,.014);ring(terracotta,x,h+.218,z,.437,.367)
 let X=x-r
 soft(wood,X,.658,z,.03,.543,.499)
 for(let s of sides)box(limestone,X-.034,.671,z+s*.283,.153,.562,.076)
 box(limestone,X-.042,.945,z,.151,.104,.692)
 for(let k=0;k<4;k++)box(board,X-.048,.674,z+.12*(k-1.5),.036,.451,.108)
 box(wood,X-.076,.697,z,.056,.059,.587)
 soft(adobe,X-.211,.22,z,.578,.309,.788)
 for(let k=0;k<4;k++){let w=.141+k*.054;ring(twine,x,h+.007+k*.039,z,.903-k*.141,.184)}
 fence(x,z,2.444,2.46);ao(x,.022,z,3.61,3.61)
 }
 bin(7.981,.021,1.644,.734,.513,true)
 bin(8.977,.017,1.705,.961,.691,true)
 bin(10.097,.02,1.554,.79,.492,false)
}
function bakery(){
 // An open work area. Only the grinding and mixing benches have a light sunshade.
 for(let x of [6.296,10.684])for(let z of [2.66,5.944]){
 post(log,x,1.422,z,.148,2.857)
 for(let j=0;j<4;j++)ring(twine,x,2.545+j*.029,z,.159,.219)
 post(limestone,x,.103,z,.321,.19);fence(x,z,.156,.156)
 }
 layer(canopy,()=>{
 for(let z of [2.65,5.94])put('rod',wood,8.5,2.665,z,.149,4.979,.147,0,0,pi/2)
 for(let j=0;j<10;j++)put('rod',log,6.201+j*.513,2.763,4.277,.089,3.791,.092,pi/2)
 for(let j=0;j<85;j++)put('rod',straw,8.473,2.835,2.405+j*.044,.036,between(4.845,4.968),.036,0,0,pi/2,between(.671,1.274))
 })
 for(let x of [9.338,10.442]){
 let z=7.706
 soft(adobe,x,.127,z,1.072,.255,1.173)
 profile([[.449,0],[.439,.377],[.397,.699],[.368,.785],[.347,.807],[.288,.801],[.286,.758],[.32,.586],[.308,.078],[0,.045]],terracotta,x,.253,z,52)
 ring(burnt,x,1.038,z,.77,.322)
 ring(ochre,x,.366,z,.923,.561);post(jet,x,.699,z,.637,.06)
 for(let j=0;j<13;j++)put('rock',j%3?burnt:rust,x+between(-.176,.176),.735,z+between(-.163,.163),.13,.079,.164,rand(),rand(),0,.49)
 for(let j of [-1,1])put('ball',warm,x+j*.247,.933,z,.072,.167,.274,.13,.01,j*-.173)
 ao(x,.024,z,1.626,1.64);fence(x,z,1.121,1.146)
 }
 for(let j=0;j<3;j++)for(let k=0;k<4-j;k++)put('rod',log,8.826+j*.042+k*.097,.068+.093*j,8.638,.099,between(.64,.822),.096,pi/2)
 grainStone(8.148,.019,3.303,limestone)
 grainStone(8.786,.019,3.31,stoneface)
 bench(9.126,.021,5.08,2.057,.772,.682,log)
 vessel(9.683,.71,5.142,.222,3,clay)
 for(let j=0;j<6;j++){
 let x=8.455+j%3*.297,z=4.932+floor(j/3)*.307
 ball(j%2?warm:buff,x,.745,z,.241,.083,.214)
 for(let k=-1;k<=1;k++)put('rod',ochre,x+.047*k,.785,z,.011,.121,.012,pi/2,.261)
 }
 vessel(9.824,.027,3.372,.757,2,clay,true)
 bin(8.224,.029,4.194,.66,.377,true)
 vessel(6.458,.027,4.392,.769,1,buff);vessel(6.334,.024,4.987,.526,0,sunClay)
}
function footstool(x,y,z){
 for(let s of sides)for(let t of sides){
 rod(wood,x+.24*t,y+.029,z+s*.211,x-.243*t,y+.41,z+s*.211,.051)
 post(ochre,x+t*.235,y+.034,z+.208*s,.065,.051)}
 for(let j=0;j<16;j++){let d=(j/15-.5)*.598;box(j%2?twine:straw,x+d,y+.409+.056*(d/.31)**2,z,.036,.029,.482)}
 ao(x,y,z,.94,.86);fence(x,z,.581,.44)
}
function egyptLife(){
 // Resting and dining space. The seating platform is opposite the doorway.
 soft(lime,.28,.688,-6.021,2.812,.543,.828)
 soft(weave,.277,1.001,-6.011,2.647,.102,.776)
 for(let s of sides)ball(s>0?ochre:blue,.25+.679*s,1.124,-6.123,.717,.198,.502)
 fence(.277,-6.002,2.812,.82)
 carpet(.016,.42,-3.307,2.432,3.814,[lapisDark,rust,blue])
 footstool(2.244,level,-3.994);footstool(-2.163,level,-4.149)
 for(let [x,z,h,t,m] of [[2.527,-5.832,.953,1,clay],[2.087,-5.537,.492,0,buff],[-2.678,-1.166,.823,1,sunClay],[2.628,-1.77,.873,2,clay],[-5.528,1.193,.866,2,clay],[5.176,2.278,.945,1,buff],[4.619,2.167,.627,1,burnt],[-5.011,1.473,.736,0,buff]])vessel(x,level,z,h,t,m,true)
 // Simple low bed with woven surface, sloping frame, footboard and crescent headrest.
 place(.536,level,-8.456,0,()=>{
 for(let s of sides){
 for(let k of sides){post(wood,1.162*s,.264,-.49*k,.081,.538);post(ochre,1.162*s,.076,-.49*k,.097,.061)}
 box(log,0,.479,s*.521,2.558,.143,.124)
 }
 for(let i=0;i<54;i++)box(i%4?straw:twine,-1.188+i*.0448,.492,0,.024,.055,.967)
 box(board,1.217,.681,0,.127,.575,1.173)
 soft(wood,-.898,.568,0,.244,.078,.557)
 post(wood,-.898,.663,0,.09,.206)
 for(let j=-5;j<=5;j++)box(wood,-.898,.748+.0047*j*j,j*.043,.156,.047,.069,-j*.166)
 fence(0,0,2.463,1.092);ao(0,0,0,3.127,1.86)
 })
 carpet(-.07,.418,-7.499,2.449,.696,[ochre,blue,chalk])
 bench(-2.483,level,-9.264,.78,.591,.496)
 oil(-2.484,.911,-9.263)
 bench(-5.868,level,-2.036,.731,2.413,.526)
 for(let i=0;i<5;i++)vessel(-5.863,.951,-2.926+i*.473,.341,1,i%2?glaze:buff)
 for(let j=0;j<2;j++)bin(-5.743,level,-5.248-j*.784,.672,.591,j===0)
 for(let j=0;j<3;j++){vessel(5.359,level,-1.156-j*.776,.718,0,buff);bin(5.276,level,-5.197-j*.52,.58,.43,true)}
 // Lustration slab and a shallow stone basin in the side room.
 soft(lime,4.136,.457,-8.843,1.457,.122,1.113)
 profile([[0,0],[.25,.01],[.43,.193],[.44,.27],[.38,.303],[.236,.069],[0,.046]],limestone,4.138,.527,-8.836)
 post(M.water,4.138,.684,-8.836,.592,.009);fence(4.14,-8.837,1.478,1.125)
 for(let j=0;j<4;j++)bin(-5.47+j%2*1.283,level,-9.081+floor(j/2)*1.24,.788,.634,true)
 // Garden basin, a domestic landscape reconstruction.
 soft(mortar,-5.369,.113,6.77,4.4,.226,2.763)
 for(let s of sides){
 soft(limestone,-5.369,.254,6.77+s*1.32,4.383,.263,.181)
 soft(limestone,-5.369+s*2.119,.254,6.77,.167,.266,2.587)
 }
 let wm=new T.MeshPhysicalMaterial({roughness:.2,metalness:.19,color:0x296864,clearcoat:.42})
 reedPool=mesh(new T.PlaneGeometry(4.16,2.528,56,33),wm,-5.369,.304,6.77);reedPool.rotation.x=-pi/2
 fence(-5.369,6.77,4.459,2.833)
 // Water lilies and thin reeds at the edge of the pool.
 for(let [cx,cz] of [[-6.87,6.13],[-4.089,5.919],[-6.398,7.267]]){
 for(let i=0;i<21;i++){
 let a=i*2.4,h=.22+.39*(1-i/23)+.133*cos(5*i),x=cx+.129*sin(a),z=cz+.138*cos(a)
 let X=x+.203*sin(a),Z=z+.197*cos(a)
 rod(greenPaint,x,.288,z,X,.304+h,Z,.022)
 if(i<8)for(let k=0;k<12;k++){
 let b=k*tau/12
 rod(i%2?greenPaint:straw,X,h+.302,Z,X+.083*cos(b),h+.368+.025*sin(3*b),Z+.083*sin(b),.012)}
 else put('leaf',greenPaint,X,.294+h,Z,.062,.332,.021,.641,a,0,.77+i*.03)
 }}
 for(let [x,z] of [[-5.741,6.521],[-4.511,6.294],[-4.925,7.337],[-6.47,5.93]]){
 put('disc',greenPaint,x,.327,z,.41,.388,1,-pi/2)
 for(let k=0;k<22;k++){let a=tau*k/11,r=k<11?.095:.049
 put('leaf',k<11?blue:ivory,x+r*sin(a),k<11?.399:.426,z+r*cos(a),.057,.175,.036,k<11?1.01:.57,a)}
 ball(ochre,x,.491,z,.076,.048,.076)
 }
 for(let i=0;i<20;i++){
 let x=-5.421+between(-1.78,1.81),z=6.757+between(-1.051,1.052),r=between(.152,.348)
 put('disc',greenPaint,x,.327+.003*i% .014,z,r,r,1,-pi/2)
 if(i%4===0)for(let k=0;k<11;k++){let a=tau*k/11;put('leaf',k%3?ivory:blue,x+.051*sin(a),.402,z+.051*cos(a),.055,.148,.042,.68,a)}
 }
 for(let [x,z] of [[-8.56,7.75],[-7.92,2.335],[3.71,8.575],[10.49,-8.829]]){
 fence(x,z,.621,.621)
 for(let i=0;i<98;i++){
 let a=rand()*tau,d=between(.263,.851);put('leaf',pick([greenPaint,greenPaint,straw]),x+cos(a)*d,.18,z+sin(a)*d,.102,between(.289,.774),.052,between(.069,1.348),-a+pi/2,0,between(.5,1))
 }}
 chips(3.771,.012,9.28,2.937,1.771,87);chips(-5.633,.016,9.684,8.136,1.011,163)
}
function waterWave(t){
 let p=reedPool.geometry.attributes.position
 for(let i=0;i<p.count;i++)p.setZ(i,.009*sin(21*p.getX(i)+3*t+p.getY(i)*5)+.007*cos(28*p.getY(i)-t))
 p.needsUpdate=true;reedPool.geometry.computeVertexNormals()
}
