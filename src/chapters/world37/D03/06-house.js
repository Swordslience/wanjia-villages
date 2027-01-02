const shadowSpan=18.784,fogValue=.013,duration=11
const porch=group('茅草门屋'),front=group('舍廊与库房'),court=group('侧屋'),tileset=group('内宅瓦顶'),ceiling=group('椽子梁架'),timberG=group('内宅木构'),hanbyeok=group('墙与窗'),ondol=group('温突房地面'),pipe=group('烟道与石墩'),firebox=group('灶口与烟囱'),platform=group('架空木厅'),floorSlabs=group('蓄热石板'),attic=group('阁楼')
const pale=white(surface('daub_wall',0xfff9ea,2.351,2.354,.36),2.241),granite=white(surface('fc_rock',0xe5dfd6,1.211,.816,.753),1.13)
const ceramic=surface('bj_grey_tile',0x838b99,.558,.492,.55),capTile=mat(0x343c42),edgeTile=mat(0x57595a),oak=surface('timber',0xc8986e,.725,1.684,.528),paper=luminous(0xeee3ca,0xffb968,.576,{roughness:.973}),huskGold=surface('thatch_roof',0xd0a568,1,1.3,.923)
function giwa(w,d,base,hip=true,frameG=room){
 let L=w/2+.68,B=d/2+.741,upH=B*.632,delta=hip?B*.835:.124
 function pt(u,v,s,end=false){
 let x=u*(L-v*delta),z=s*B*(1-v)
 if(end){x=s*(L-v*delta);z=u*B*(1-v)}
 let y=base+upH*(.44*v+.56*v*v)+.214*(abs(x)/L)**4+.265*(abs(x)/L)**6*(abs(z)/B)**3
 return [x,y,z]
 }
 function run(n,s,e){
 let A=(u,v)=>pt(u,v,s,e)
 geoSheet(ceramic,n*2,21,(u,v)=>[...A(2*u-1,v),u*n*.24,v*3,.804+.046*cos(131*u)])
 for(let i=0;i<=n;i++){
 let u=2*i/n-1,t=e?.722:.949
 let P=samples(7,v=>{let a=A(u,v*t);a[1]+=.037;return a})
 pathStick(P,.087,capTile)
 let a=P[0]
 put('cyl',edgeTile,...a,.103,.123,.103,e?0:pi/2,0,e?pi/2:0)
 if(i%2===0)layer(frameG,()=>{let b=P[0].slice(),c=P[6].slice()
 b[1]-=.191;c[1]-=.197;rod(log,...b,...c,.128);put('cyl',warm,...b,.106,.041,.106,e?0:pi/2,0,e?pi/2:0)})
 }
 for(let j=1;j<11;j++)pathStick(samples(12,u=>A(2*u-1,j/11)),.026,edgeTile)
 for(let k of [0,1])pathStick(samples(37,u=>{let b=A(2*u-1,0);b[1]-=.082+k*.121;return b}),.155,k?heartWood:capTile)
 }
 for(let s of sides){
 run(Math.ceil(w*6.55),s,false)
 if(hip)run(Math.ceil(B*11),s,true)
 else geoSheet(pale,18,2,(u,v)=>{let p=pt(s,1-abs(2*u-1),u<.5?-1:1);p[1]=mix(base-.197,p[1],v);return [...p,u*3,v]})
 for(let a of sides)pathStick(samples(16,v=>{let p=pt(a,v,s);p[1]+=.117+.09*(v-.5)**4;return p}),.219,capTile)
 }
 for(let j=0;j<3;j++)pathStick(samples(32,u=>{let a=pt(2*u-1,1,1);a[1]+=.06+j*.079+.247*abs(2*u-1)**8;return a}),.212-.033*j,j===1?edgeTile:capTile)
}
function structure(x,z,w,d,y,h,posts){
 for(let s of sides){
 {
 box(wood,x+s*w*.489,y+h-.137,z,.198,.233,d+.56)
 box(heartWood,x,y+h-.079,z+s*d*.491,w+.591,.234,.198)
 }
 for(let dx of posts){
 soft(granite,x+dx,y+.101,z+s*d/2,.377,.213,.397)
 box(wood,x+dx,y+h*.517,z+s*d/2,.184,h-.071,.193)
 box(log,x+dx,y+h-.389,z+s*d/2,.265,.098,.329)
 box(heartWood,x+dx,y+h-.263,z+s*d/2,.411,.133,.608)
 }
 }
}
function blockBase(x,z,w,d,y){
 box(mortar,x,y*.414,z,w,y*.864,d)
 let n=Math.ceil(w/.69)
 for(let s of sides)for(let i=0;i<n;i++)soft(granite,x+((i+.5)/n-.5)*w,y*.482,z+s*d*.492,w/n-.01,y,.361,between(.69,1.18))
}
function gate(){
 layer(porch,()=>place(0,0,9.133,0,()=>{
 for(let s of sides){
 blockBase(s*3.776,0,5.124,1.721,.306)
 box(adobe,s*3.776,1.332,0,5.037,2.064,1.607)
 for(let x of [1.185,3.732,6.257])for(let z of [-.849,.849])box(wood,x*s,1.277,z,.156,2.524,.167)
 for(let y of [.511,1.947])box(heartWood,s*3.782,y,.825,5.044,.089,.103)
 litPaper(s*3.761,1.368,.887,1.241,.764,paper,7)
 fence(s*3.774,0,5.236,1.885)
 place(s*1.16,.014,.761,s*1.461,()=>{
 for(let j=0;j<8;j++)box(oak,-s*(.075+j*.141),1.099,0,.138,2.196,.086)
 for(let y of [.237,1.14,1.932])box(wood,-s*.559,y,.061,1.149,.115,.083)
 put('tor',thinIron,-s*.941,1.032,.134,.176,.176,.221)
 })
 }
 box(heartWood,0,2.339,0,12.94,.179,2.183)
 for(let s of sides){
 function F(u,v,t){
 let x=(2*u-1)*(6.91-.897*v),z=s*(1.431-.038*(abs(u-.5)*2)**6)*(1-v),y=2.466+1.054*(1-(1-v)**1.563)+.225*t+.032*sin(23*u)-.252*(2*u-1)**8
 return [x,y,z]}
 strawBlanket(F,huskGold,huskGold,13.71,1.611,4971,[0xc19b59,0xc19359,0x906234])
 for(let i=0;i<=22;i++)pathStick(samples(13,v=>F(i/22,v,1.165)),.024,ropeFiber)
 for(let j=0;j<4;j++)pathStick(samples(60,u=>F(u,.09+j*.231,1.136)),.034,rushRope)
 geoSheet(huskGold,25,6,(u,v)=>[s*(6.9-.884*v),2.23+v*(1.247-.682*(2*u-1)**2),2.826*(u-.5)*(1-.156*v),u,v])
 }
 }))
}
const rushRope=mat(0x846538)
function sideQuarters(){
 for(let s of sides){
 layer(front,()=>place(s*3.783,0,4.603,0,()=>{
 blockBase(0,0,5.582,2.831,.435);structure(0,0,5.263,2.582,.42,2.468,[-2.61,0,2.61])
 box(pale,0,1.642,0,5.244,2.333,2.525);fence(0,0,5.562,2.925)
 for(let a of sides)for(let h of sides)place(h*1.292,0,a*1.327,a>0?0:pi,()=>{
 if(s>0){
 for(let j of sides)litPaper(.517*j,1.562,.023,1.018,1.817,paper,6)
 box(oak,0,.612,0,2.21,.086,.414)
 }else{
 for(let k=-5;k<=5;k++)box(oak,k*.166,1.431,0,.161,1.816,.074,0,0,0,between(.561,1.021))
 for(let y of [.678,1.324,2.165])box(heartWood,0,y,.051,1.872,.085,.097)
 }
 })
 giwa(5.43,2.795,3.082,false)
 }))
 layer(court,()=>place(s*5.486,0,.219,-s*pi*.5,()=>{
 blockBase(0,0,5.465,1.928,.358);box(pale,0,1.597,0,5.273,2.351,1.773)
 structure(0,0,5.32,1.831,.341,2.571,[-2.642,0,2.642])
 for(let x of [-1.322,1.322])litPaper(x,1.637,.949,1.965,1.54,paper,11)
 fence(0,0,5.574,2.047);giwa(5.454,1.967,3.087,false)
 }))
 }
 layer(front,()=>{box(wood,0,2.655,4.592,2.771,.245,2.744);place(0,0,4.592,0,()=>giwa(1.697,2.454,2.874,false))})
}
function mainHouse(){
 layer(tileset,()=>place(0,0,-4.452,0,()=>giwa(12.512,4.524,3.889,true,ceiling)))
 layer(ceiling,()=>{
 for(let x of [-5.913,-3.886,-1.978,0,1.978,3.886,5.913]){
 box(wood,x,3.647,-4.459,.165,.211,4.993)
 for(let s of sides)lengthBox(oak,[x,3.802,-4.457+2.41*s],[x,5.171,-4.457],.113)
 post(wood,x,4.421,-4.456,.183,1.499)
 }
 for(let z of [-6.371,-5.451,-4.458,-3.459,-2.522])box(heartWood,0,5.412-.701*abs(z+4.458),z,11.74,.168,.168)
 })
 layer(timberG,()=>{
 structure(0,-4.459,12.183,4.469,.597,2.993,[-6.073,-4.053,-1.985,1.985,4.052,6.073])
 box(wood,-1.987,2.101,-4.459,.139,2.986,.172)
 })
 layer(hanbyeok,()=>{
 box(pale,0,2.052,-6.678,12.22,2.839,.164)
 for(let x of [-4.88,-3.012,-.924,.924,3.012,4.88])litPaper(x,2.121,-6.56,1.746,1.686,paper,8)
 for(let s of sides)box(pale,6.032*s,2.011,-4.457,.152,2.83,4.414)
 box(pale,-1.988,1.922,-4.457,.123,2.66,4.51)
 box(wood,-1.916,1.802,-4.381,.084,2.253,2.613)
 for(let z of [-5.022,-3.743])place(-1.855,0,z,pi/2,()=>litPaper(0,1.808,0,1.24,1.941,paper,7))
 place(1.988,0,-4.481,pi/2,()=>{
 facade(pale,-2.211,2.211,.653,3.41,0,.143,[[0,1.718,.653,2.112]])
 for(let s of sides)for(let a of sides)litPaper(s*1.513,1.771,a*.112,1.17,2.11,paper,7)
 })
 for(let x of [2.989,5.038]){
 for(let j of sides)litPaper(x+.449*j,1.781,-2.23,.897,2.188,paper,5)
 box(pale,x,3.169,-2.247,2.047,.567,.146)
 }
 for(let x of [-5.024,-3.047]){
 for(let j=-5;j<=5;j++)box(oak,x+j*.161,1.474,-2.237,.156,1.884,.124)
 box(adobe,x,2.988,-2.239,1.971,.747,.149);litPaper(x,3.011,-2.12,1.482,.589,paper,8)
 }
 })
 layer(attic,()=>{blockBase(-4.131,-4.436,4.255,4.657,.607);rowOfPlanks(wood,-4.071,2.521,-4.436,3.882,4.37,15)
 for(let i=0;i<3;i++)bin(-3.33-i*.884,2.549,-3.012,.541,.574,true)})
 layer(platform,()=>{
 rowOfPlanks(oak,0,.664,-4.232,3.944,4.841,17)
 for(let x of [-1.877,-.631,.631,1.877]){
 box(wood,x,.493,-4.259,.206,.184,5.048)
 for(let z of [-1.995,-4.382,-6.412])soft(granite,x,.228,z,.313,.469,.341)
 }
 for(let z of [-1.809,-3.07,-4.327,-5.496,-6.612])box(wood,0,.568,z,4.178,.17,.107)
 stepsZ(0,-.679,2.396,4,.166,.301,granite)
 })
 layer(pipe,()=>{
 box(mortar,4.098,.064,-4.476,4.204,.155,4.614)
 for(let i=0;i<=6;i++)box(mortar,2.166+i*.636,.289,-4.456,.157,.331,4.046)
 for(let z of [-2.215,-6.672])box(granite,4.048,.281,z,4.112,.339,.139)
 })
 layer(floorSlabs,()=>{for(let i=0;i<6;i++)for(let j=0;j<5;j++)box(granite,2.482+.637*i,.509,-2.678-.889*j,.628,.121,.884,0,0,0,between(.709,1.11))})
 layer(ondol,()=>{box(warm,4.058,.617,-4.45,4.138,.098,4.488);carpet(4.47,.673,-4.596,2.211,2.745,[rust,creamPot,ink])
 for(let i=0;i<3;i++)soft([cobalt,rust,twine][i],5.561,.758+i*.152,-5.956,.681,.142,.891)})
 layer(firebox,()=>{
 box(adobe,6.617,.295,-2.539,1.017,.705,.841);box(ink,6.618,.237,-2.107,.667,.375,.032)
 for(let j=0;j<4;j++)rod(heartWood,6.428+j*.114,.12,-2.131,6.461+j*.116,.097,-1.706,.076)
 for(let s of sides)box(adobe,4.09+s*1.988,.298,-4.434,.163,.496,4.265)
 box(adobe,3.076,1.615,-7.025,.572,3.229,.747)
 for(let h of [2.873,3.273])box(capTile,3.076,h,-7.025,.791,.093,.971)
 for(let j of sides)box(jet,3.371,3.057,-7.024+j*.147,.017,.236,.181)
 })
 layer(fittings,()=>{
 tableSet(-1.003,.676,-5.827,1.184,.712)
 vessel(4.937,.678,-2.746,.422,2,glaze)
 lampAt(-1.411,.682,-2.748,4.418)
 reflectLight(0,2.764,-3.353,6.271,6.281);reflectLight(4.423,2.26,-4.617,6.668,5.39)
 localLight(3.568,1.419,4.484,7,6,.064)
 })
}
function build(){
 focusPoint.set(0,2.171,1.441);ondolSmoke();gate();sideQuarters();mainHouse()
 layer(outside,()=>{
 meadow(true,20,28,0xa3a665,69);patch(0,1.461,10.617,13.598,1,-.005);yardTrack(0,11.728,3.32,7.227)
 for(let s of sides){
 flatWall(s*7.882,.004,.353,1.646,.388,17.683,adobe)
 for(let i=0;i<55;i++)box(ceramic,s*7.88,1.691,-8.387+i*.321,.629,.116,.318)
 for(let z of [-8.493,-3.671,2.678,8.417,13.207]){
 tree(s*between(9.924,11.275)+(s>0&&z>1?4:0),z,between(6.653,10.858)*(s>0&&z>1?.6:1));understory(s*7.224,z,.873,8,0x8eae55)
 }
 for(let z of [-1.844,1.611,6.363,7.784])potFlowers(3.82*s,.031,z,.557)
 for(let j=0;j<3;j++)earthenPot(2.12*s+j*.686*s,.018,2.589,.707+rand()*.248,blackjar)
 }
 for(let x of [-6.521,-2.67,.63,5.042,8.147])tree(x,-10.093,between(5.934,8.441))
 })
}
const blackjar=mat(0x39271f,{roughness:.342})
const isStreet=(x,z)=>z>8.97,eye=()=>1.578,walkHeight=(x,z)=>.669*(1-sm(-1.953,-.574,z))
function free(x,z){
 if(abs(x)>7.214||z>15.117||z< -6.249||!clearPath(x,z))return false
 if(z>9.964)return abs(x)<6.08
 if(z>7.914)return abs(x)<.794
 if(z> - .536)return abs(x)<4.171
 if(z> -2.447)return abs(x)<1.056
 if(x< -1.636||x>5.692)return false
 if(abs(x-1.993)<.276)return abs(z+4.477)<.603
 return true
}
function where(x,z){return z>10?'村巷':z>7.92?'门屋':z>4?'外院':z>-.56?'内院':z> -1.87?'石阶':x>2.04?'温突房':'大木厅'}
