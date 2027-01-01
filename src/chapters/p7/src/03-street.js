// A brick hood in three relief depths. Branches, blossom cups, landscape, fret, eaves.
const lightAsh=0xbbbdb4,darkAsh=0x605f5d
function brickScene(g,x,y,z,w,h,floral=false){
 const F=(a,b,d=0)=>[x+a*w,y+b*h,z+d]
 molding(g,x,y,z-.071,w,.988*h,.154,0x70767a,carve)
 for(let s of [-1,1]){
 for(let t of [0,.054]){
 molding(g,x,y+s*(.483*h-t),z+.043-t,w-.019,.038,.083,ash,carve)
 molding(g,x+s*(w*.49-t),y,z+.043-t,.035,h,.077,ash,carve)
 }}
 sculpt(g,x,y,z+.036,w-.122,h-.104)
}
function portal(){
 const g=entry,z=12.296
 for(let s of [-1,1]){
 let X=3.692*s
 panel(g,X,0,z,5.118,4.182,.38)
 baseStone(g,X,-.106,z,5.105,.434,.571)
 molding(g,s*1.2,1.431,z+.057,.362,2.908,.545,ash,rock)
 for(let y of [.273,.566,2.677])molding(g,s*1.2,y,z+.106,.446,.21,.637,graphite,slate)
 molding(g,s*1.226,.228,z+.476,.425,.436,.62,0xb8b6ae,slate)
 for(let j=0;j<6;j++)wood(g,s*1.004,1.462,z-.168-j*.166,.143,2.654,.163,cr(0x925839))
 for(let y of [.38,1.103,2.361])wood(g,s*.924,y,z-.59,.109,.17,.942,walnut)
 for(let j=0;j<3;j++)add(g,ball,metal,s*.87,1.156,z-.28-.23*j,.051,.071,.071,bronze)
 lantern(g,s*1.623,2.383,z+.518,.834)
 lin(g,iron,[s*1.62,2.761,z],[s*1.62,2.761,z+.539],.034,ink)
 }
 panel(g,0,2.947,z,2.387,1.26,.37)
 wood(g,0,.177,z,2.107,.117,.324,rare)
 molding(g,0,.042,z+.24,2.608,.126,.873,ash,slate)
 molding(g,0,2.838,z+.044,2.676,.317,.667,graphite,rock)
 for(let i=0;i<4;i++)molding(g,0,3.016+i*.057,z+.124,2.92+i*.147,.06,.574+i*.057,cr(ash),carve)
 for(let s of [-1,1]){
 for(let i=0;i<4;i++)molding(g,s*(1.322+i*.068),2.83+i*.064,z+.391,.322,.093,.235,cr(ash),carve)
 scrollAt(g,(a,b,d)=>[s*(1.354+a),2.698+b,z+.443+d],ash,carve,.41)
 }
 brickScene(g,0,3.582,z+.406,3.147,.749)
 for(let s of [-1,1])for(let j=0;j<2;j++)molding(g,s*(1.597+.048*j),3.541,z+.439,.086,.828,.167,cr(graphite),carve)
 for(let j=-8;j<=8;j++)molding(g,j*.201,4.032,z+.455,.142,.189,.288,cr(ash),carve)
 for(let j of [-1,1]){molding(g,j*.824,2.844,z+.419,.171,.171,.152,ash,carve);molding(g,j*.824,2.844,z+.502,.12,.12,.054,graphite,carve)}
 for(let j=0;j<3;j++)molding(g,0,4.129+j*.053,z+.292,3.705+.091*j,.066,.646+.07*j,cr(ash),slate)
 pitch(g,0,4.521,z-.031,4.031,.942,.257)
 pitch(g,0,4.521,z-.031,4.031,.392,.256,pi)
 ridge(g,0,4.586,z,4.039,.168)
 for(let s of [-1,1]){
 pitch(g,4.086*s,4.223,z,4.182,.394,.167,0,false)
 pitch(g,4.086*s,4.223,z,4.182,.394,.167,pi,false)
 lin(g,tile,[2.046*s,4.699,z],[2.193*s,4.951,z],.147,graphite)
 lin(g,tile,[1.823*s,4.623,z],[2.099*s,4.698,z],.134,graphite)
 }
}
portal()
for(let side of [-1,1]){
 const t=placeGroup(street,'邻门',side*5.41,-.031,15.494+side*.106,pi)
 for(let s of [-1,1]){
 for(let i=0;i<6;i++)wood(t,s*(.071+i*.143),1.321,.043,.136,2.592,.121,cr(0x88563f))
 for(let h of [.175,.98,2.26])wood(t,s*.43,h,.099,.838,.098,.071,teak)
 box(t,ashlar,s*.959,1.327,.092,.208,2.733,.319,graphite)
 add(t,ring,metal,s*.138,1.252,.18,.106,.619,.185,0xc29c56,[1.57,0,0])
 }
 box(t,ashlar,0,2.729,.09,2.228,.303,.341,ash)
 pitch(t,0,3.182,-.034,2.786,.641,.258,0,false)
}
for(let j of [2.984,3.764,6.963,7.627,-3.54,-4.17]){
 let z=15.458+.106*Math.sign(j)
 box(street,ashlar,j,2.429,z,.61,1.032,.157,graphite)
 box(street,dark,j,2.429,z-.08,.483,.867,.036)
 for(let s of [-1,1])for(let u of [-1,0,1])wood(street,j,2.421+.262*u,z-.121,.311,.038,.051,teak,[0,0,s*pi/4])
}
box(street,rock,0,-.317,1,146,.29,146,0x797d72)
for(let s of [-1,1]){
 box(garden,stucco,s*6.035,2.21,9.491,.368,4.469,5.92,0xffffff)
 baseStone(garden,s*6.035,0,9.467,.411,5.924,.51)
 crest(garden,6.031*s,4.448,9.497,5.93,[])
 for(let i=0;i<3;i++){
 let x=s*(7.68+2.691*i),h=[5.12,6.46,4.081][i]
 panel(street,x,-.188,12.209-.38*i,2.706,h,.383)
 baseStone(street,x,-.227,12.197-.38*i,2.749,.452,.794)
 pitch(street,x,h-.063,12.214-.38*i,2.801,.363,.156,0,false)
 box(street,stucco,x+s*1.247,h*.5-.31,10.21-.38*i,.35,h-.201,4.216)
 box(street,ashlar,x,h*.662,12.435-.38*i,.811,.943,.131,0x888988)
 box(street,dark,x,h*.662,12.521-.38*i,.618,.779,.044)
 for(let j=-2;j<=2;j++)box(street,slate,x+.110*j,h*.662,12.563-.38*i,.027,.763,.049,ash)
 }
}
for(let j=-2;j<=2;j++){
 let x=5.442*j,h=j===0?3.719:4.163+.619*sin(j*4)
 panel(street,x,-.203,15.713+.106*j,5.452,h,.369)
 baseStone(street,x,-.231,15.72+.106*j,5.462,.418,.682)
 pitch(street,x,h-.083,15.689+.106*j,5.463,.425,.157,pi,false)
 pitch(street,x,h-.083,15.689+.106*j,5.463,.361,.157,0,false)
}
for(let i=-17;i<=17;i++)for(let j=0;j<5;j++){
 const w=.831,X=w*(i+.5*(j%2)),z=12.513+j*.684
 box(street,slate,X,-.052,z,w-.008,.098,.677,cr(0xb7b8b4,.71,1.24),[0,0,rr(-.002,.002)])
}
for(let s of [-1,1]){
 horse(street,s*14.19,10.219,20.134,6.137,1.61,true)
 for(let i=0;i<2;i++){
 let x=s*(9.36+i*3.991),y=5.521+1.07*sin(i*15+s)
 box(street,stucco,x,y*.5,6.293,4.348,y,9.083)
 pitch(street,x,y+1.365,6.293,4.76,4.81,1.348,0,false)
 pitch(street,x,y+1.365,6.293,4.76,4.81,1.348,pi,false)
 ridge(street,x,y+1.346,6.293,4.833)
 horse(street,x+s*2.068,1.704,10.97,y+2.177,1.472,true)
 }
}
box(garden,rock,0,-.107,9.503,12.006,.213,5.845,0x756f60)
for(let i=0;i<21;i++)for(let j=0;j<9;j++){
 let x=(i-10)*.562,z=7.04+.594*j
 if(x< -2.18&&z>7.86&&z<11.46)continue
 box(garden,pave,x,.017,z,.555,.051,.586,cr(0xb6b6a5,.817,1.17))
}
for(let i=0;i<10;i++){
 let z=7.508+i*.478
 molding(garden,.28*sin(i*.686),.043,z,1.704,.042,.467,cr(0xdddad0),slate)
}
for(let j=0;j<5;j++)for(let i=0;i<6;i++){
 const c=cr(0x8f9075),X=-5.528+.56*i,Z=8.204+.603*j
 if(i===5||!j||j===4)molding(garden,X,.072,Z,.545,.133,.592,c)
}
function furniture(g,x,y,z,w,d,h){
 molding(g,x,y+h,z,w+.086,.082,d+.086,teak,timber)
 wood(g,x,y+h-.071,z,w,.079,d,walnut)
 for(let s of [-1,1]){
 wood(g,x+s*(w*.5-.047),y+h*.344,z,.054,.071,d-.052,rare)
 wood(g,x,y+h*.254,z+s*(d*.5-.047),w-.069,.058,.046,walnut)
 for(let t of [-1,1]){
 let u=x+s*(w*.5-.048),v=z+t*(d*.5-.048)
 wood(g,u,y+h*.464,v,.074,h*.917,.074,teak,null,true)
 wood(g,u,y+.048,v,.091,.097,.091,walnut,null,true)
 }}
 ao(g,x,y,z,w*1.77,d*1.83)
}
furniture(room,0,.294,-5.199,1.083,.979,.779)
for(let s of [-1,1]){
 ao(room,s*1.442,.294,-5.144,1.184,1.154)
 crock(room,s*1.011,1.235,-6.349,1.177,0xf5eee2,1,porcelain)
 for(let t of [.064,.085,.135,.152,.276,.311,.449,.491])ringXZ(room,s*1.011,1.235+t,-6.349,t>.4?.148:t>.299?.318:t>.23?.398:t>.112?.411:.321,0x254b80,blue,.597)
 for(let j=0;j<12;j++){
 let a=TA*j/12
 let x=s*1.011+.189*cos(a),z=-6.349+.189*sin(a)
 add(room,bud,blue,x,1.444,z,.045,.076,.044,0x2d5283,[0,0,sin(a)*.39])
 }
 crock(room,s*.357,1.115,-5.092,.385,0xfff7dd,2,porcelain)
 furniture(room,s*2.128,.293,-3.683,.418,.416,.408)
}
crock(room,0,1.111,-5.286,.478,0x8d533b)
add(room,ring,ceramic,.142,1.265,-5.298,.144,.824,.18,0x9b5036,[pi/2,0,0]);pole(room,0,1.431,-5.286,.058,.051,0x795242,round,ceramic)
lin(room,ceramic,[-.096,1.265,-5.267],[-.211,1.386,-5.266],.043,0xa1744e)
for(let j=0;j<3;j++)wood(room,-.464,1.253+j*.029,-6.412,.414,.031,.273,rare,.048*j)
for(let s of [-1,1]){
 let x=3.179,z=9.423
 if(s<0){
 for(let j=0;j<4;j++){
 let t=.238+pi*j*.5,X=x+1.168*sin(t),Z=z+1.168*cos(t)
 for(let [h,r,d] of [[.101,.369,.144],[.227,.294,.24],[.39,.407,.113]])pole(garden,X,h+.011,Z,r,d,ash,round,archMat)
 ao(garden,X,.044,Z,.772,.731)
 }
 pole(garden,x,.426,z,.516,.762,ash,oct,rock)
 pole(garden,x,.862,z,1.427,.146,ash,round,slate)
 ringXZ(garden,x,.875,z,1.446,ash,archMat,1.284)
 ao(garden,x,.045,z,2.316,2.375)
 }
}
