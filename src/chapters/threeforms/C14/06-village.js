const grilles=group('窗洞构造',study),doorsGroup=group('铁板',grilles),grate=group('铁栅',grilles),sash=group('玻璃内窗',grilles),rimWall=group('窗四周',grilles)
function cage(){
 layer(rimWall,()=>facade(cement,-1.36,1.36,-1.46,1.454,-.39,.464,[[0,1.298,-.943,1.886]]))
 layer(sash,()=>{
 let glass=mat(0x77bbcb,{transparent:true,opacity:.36,roughness:.144,depthWrite:false})
 box(glass,0,0,-.618,1.235,1.819,.017)
 band(wood,0,0,-.625,1.244,1.864,.082)
 box(ashWood,0,0,-.59,.071,1.836,.066)
 for(let i of sides)box(ashWood,0,i*.366,-.588,1.225,.066,.064)
 })
 layer(grate,()=>{
 band(thinIron,0,0,-.324,1.208,1.844,.085)
 for(let i=-3;i<=3;i++)rod(ironSill,i*.138,-.876,-.321,i*.138,.876,-.321,.039)
 for(let s of sides)box(thinIron,0,s*.557,-.321,1.232,.042,.067)
 })
 layer(doorsGroup,()=>{
 for(let s of sides){
 box(redIron,s*.339,0,-.075,.676,1.981,.059)
 for(let q of sides){
 box(thinIron,s*.339+q*.279,0,-.023,.06,1.966,.042)
 box(ironSill,s*.339,q*.704,-.028,.676,.067,.077)
 for(let k of sides)ball(brass,s*.339+q*.261,k*.699,.023,.044)}
 put('tor',brass,s*.144,0,.033,.164,.196,.319)
 }
 })
}
function setRooms(j){
 let y=Y[j],g=blocks[j]
 furnitureLevel=j
 layer(g,()=>{
 if(j===0)box(keyBlock,0,.018,0,10.889,.217,10.68)
 else upperDeck(j===5?keyBlock:cement,y,10.614,10.501,flight)
 if(j<4){
 for(let x=-8;x<=8;x++)for(let k=-7;k<=7;k++){
 let X=x*.591,Z=k*.639
 if(j&&abs(X)<1.557&&Z<flight.F+.32)continue
 box(j===1?ashWood:keyBlock,X,y-.014,Z,.589,.035,.636,0,0,0,between(.889,1.103))
 if(!j&&abs(X)<1.89&&k>0)put('soft',(x+k)%2?cobalt:rust,X,y+.013,Z,.213,.013,.213,0,pi*.25)
 }
 if(!j){
 oldFurniture.push(['4',g,-3.439,y,-3.774,2.637,.956,.626,.008])
 for(let s of sides){oldFurniture.push(['3',g,-3.483+s*.784,y,-2.884,.746,1.127,.704,-s*.106]);fence(-3.483+s*.784,-2.884,.749,.692)
 vessel(-3.441+s*.792,y+.963,-3.762,.411,1,glaze)}
 fence(-3.441,-3.774,2.779,.64)
 bench(-3.478,y,-1.891,1.277,.649,.521,sour);vessel(-3.52,y+.524,-1.939,.196,2,limestone)
 for(let s of sides)box(sour,-3.416+s*.638,y+1.957,-4.701,.134,1.794,.079)
 for(let h of [1.146,2.766])box(wood,-3.416,y+h,-4.703,1.473,.136,.088)
 panel(indigo,-3.417,y+1.916,-4.656,1.171,1.47)
 }
 for(let side of sides)if(j||side>0){
 let x=side*3.613
 if(j>0&&(j===1&&side===1||j===2&&side===-1||j===3)){
 bench(x,y,-2.807,1.972,2.818,.529,sour);carpetFace(x,y+.541,-2.807,1.921,2.673,cobalt)
 for(let s of sides)for(let k of sides)box(sour,x+s*.964,y+1.131,-2.805+k*1.374,.105,2.251,.113)
 box(sour,x,y+2.246,-2.794,2.17,.133,2.943)
 for(let k=0;k<3;k++)soft(k===1?warm:tintBlue,x,y+.691+k*.121,-3.766,1.729,.142,.593)
 }else{
 bench(x,y,-2.519,1.687,.842,.747,sour)
 for(let s of sides){bench(x+s*.731,y,-1.494,.468,.463,.443,sour);vessel(x+.386*s,y+.747,-2.656,.156,3,limestone)}
 vessel(x,y+.747,-2.249,.281,1,blue)
 cupboard(x,-4.434,2.289,1.675)}
 }
 for(let s of sides){
 let x=s*3.568,z=3.796
 soft(grainWood,x,y+.301,z,1.489,.587,.71);fence(x,z,1.517,.723)
 box(sour,x,y+.632,z,1.526,.107,.763)
 for(let b of sides)box(ironSill,x+b*.51,y+.336,z,.054,.617,.739)
 box(brass,x,y+.455,z-.367,.184,.202,.035)
 }
 if(j===2){box(ashlar,3.757,y+.483,2.146,1.369,.948,.742);put('ball',charcoal,3.757,y+.94,2.146,.644,.21,.644);post(wood,3.757,y+1.047,2.146,.557,.056);fence(3.757,2.146,1.438,.771)}
 for(let s of sides){reflectLight(s*3.422,y+2.377,-1.283,7.73,6.015)}
 reflectLight(0,y+2.429,1.724,7.738,6.813)
 for(let k of sides){let x=k*1.854
 post(brass,x,y+.951,3.613,.065,1.857)
 post(wood,x,y+.065,3.613,.319,.097)
 put('cone',warm,x,y+1.864,3.613,.439,.349,.439)}
 }
 })
 furnitureLevel=0
}
function village(){
 const paddy=mat(0x606f31),fallow=mat(0x928446),canal=mat(0x437373,{roughness:.252,metalness:.16})
 levelField('M14',177,61,0xb9af8c);hillside(11.1,hills,54)
 for(let i=-7;i<=7;i++)for(let j=-6;j<=7;j++){
 let x=i*8.77,z=j*9.01
 if(abs(x)<19&&z> -7&&z<20)continue
 box((i+2*j)%3?paddy:fallow,x,-.013,z,8.47,.103,8.682,0,0,0,between(.832,1.355))
 for(let k=-8;k<=8;k++)put('soft',paddy,x+k*.458,.016,z,.368,.219,8.441,0,0,0,between(.852,1.671))
 }
 let grass=stalkBatch()
 for(let j=0;j<17334;j++){
 let x=between(-30,31),z=between(-26,32)
 if(abs(x)<14&&z> -7.725&&z<18)continue
 let c=pick([0xa8a131,0x7d8422,0xb4a74b,0x828925,0x718932])
 for(let k=-1;k<2;k++)grass.add([x,0,z],[x+.057*k,.222,z+.018],[x+.182*k,between(.274,.603),z+.11],1,0,.044,c)}
 grass.finish()
 for(let k=0;k<33;k++)for(let j=-2;j<=2;j++)put('soft',keyBlock,j*.654,.012,5.571+k*.506,.644,.082,.497,0,0,0,between(.806,1.208))
 for(let j=0;j<18;j++)for(let i=0;i<3;i++)soft(keyBlock,-2.048-j*.542,.006,9.568+i*.576,.534,.072,.568,between(.681,1.078))
 place(-11.497,0,1.76,.06,()=>{
 box(brick,0,1.876,0,7.964,3.812,6.031)
 for(let s of sides){
 box(slate,0,4.651,s*1.669,8.963,.18,3.81,s*.526)
 for(let i=-25;i<=25;i++)rod(slate,i*.174,5.678,0,i*.174,3.745,s*3.388,.112,'rod',between(.694,1.28))
 for(let j=0;j<15;j++)box(brick,3.966*s,3.792+j*.124,0,.275,.127,6.119-j*.422)
 for(let i=0;i<5;i++)box(wood,s*2.272+i*.164-.327,1.991,3.112,.061,1.44,.104)
 box(ink,2.271*s,2.061,3.034,1.123,1.397,.086)
 }
 box(wood,0,1.284,3.046,1.668,2.567,.167);box(ashlar,0,2.68,3.06,2.087,.251,.543)
 rod(ashlar,-4.475,5.703,0,4.475,5.703,0,.241)
 })
 fence(-11.494,1.767,8.328,6.447)
 box(canal,12.831,.036,5.426,5.218,.074,21.318)
 for(let i=0;i<27;i++){let z=-4.832+i*.788
 soft(ashlar,10.245,.128,z,.393,.412,.793,between(.861,1.114))
 for(let j=0;j<4;j++)put('rock',ashlar,between(14.923,15.642),.065,z+rand()*.66,.827,.859,1.142,rand(),rand(),rand())
 box(malachite,between(10.79,14.79),.078,z,.533,.008,.045)}
 for(let i=0;i<130;i++){
 let x=between(-14,17),z=between(-13,19.3)
 if(abs(x)<5.73&&z<5.84&&z> -5.574||abs(x)<2.3||x<0&&z>9&&z<11.09||x>10&&x<15.69&&z<16.12)continue
 grassBed(x,z,between(.43,1.816),15)
 if(i%3===0)natural('M01',1+i%2,x,-.05,z,between(.82,1.663),0xbec46e,1.521)
 }
 for(let j=0;j<2;j++)for(let i=0;i<19;i++){
 soft(ashlar,10.319+i*.278,.074,j?16.047:-5.371,.359,.286,.544,between(.76,1.123))
 grassBed(10.319+i*.278,j?16.414:-5.637,.41,8)}
 for(let i=0;i<82;i++){
 let a=i*2.411,d=between(19,47),x=d*sin(a),z=d*cos(a)
 if(abs(x)<23&&z>4)continue
 tree(x,z,between(4.664,9.463),false)
 }
 for(let [x,z,h] of [[-7.98,-5.93,8.94],[9.01,-6.672,6.752],[-8.722,13.762,5.627],[16.833,2.317,6.284]]){
 tree(x,z,h);fence(x,z,.682,.731)}
 for(let i=0;i<85;i++){
 let x=pick(sides)*between(5.796,10.084),z=between(-10,14)
 if(z>8.4&&z<11.71)continue
 natural(i%3?'M01':'M06',i%2,x,-.066,z,between(.672,1.362),0xaebe75,1.94)
 if(i%3===1)grassBed(x,z,.791,16)
 }
}
function build(){
 focusPoint.set(0,7.641,0)
 flight=flights(Y,-.979,2.555,10,true);stepRails(flight,Y)
 for(let i=0;i<=5;i++){
 setRooms(i)
 if(i<4){baseFaces(i);baseChambers(i)}
 }
 upperHall();pagoda();cage()
 pathUp=teachingLine(flight.route,'五次折返',.077)
 layer(outside,village)
}