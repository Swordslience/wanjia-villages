// Furnishings are confined to the right and left thirds of the cave.
const o=interior,indigo=0x324e68,redOchre=0xa42d19,bone=0xe1c795
function cloth(col,print){
 let tx=paint(512,(c,n)=>{
 c.fillStyle=col;c.fillRect(0,0,n,n)
 for(let i=0;i<8;i++)for(let j=0;j<8;j++){
  c.save();c.translate(31+64*i,31+64*j);c.rotate(((j+i)%2)*pi/6);c.fillStyle=print;c.strokeStyle=print
  for(let d=0;d<6;d++){c.rotate(pi/3);c.beginPath();c.ellipse(12,0,7,3.7,.16,0,TA);c.fill()}
  c.beginPath();c.arc(0,0,4,0,TA);c.fill();c.rotate(pi/4);c.strokeRect(-18,-18,36,36);c.restore()
 }
 c.globalAlpha=.147;for(let j=0;j<512;j++){c.fillStyle=j%2?'#1e1008':'#ffedde';c.fillRect(0,j,512,1);c.fillRect(j,0,1,512)}
 })
 return std(0xffffff,{map:tx,roughness:.98})
}
const covers=[cloth('#233c54','#cebc91'),cloth('#862819','#e2b474'),cloth('#543947','#c4ab85')]
function cupboard(g,x,y,z,w,h,rx=0){
 let l=placeGroup(g,'木柜',x,y,z,rx)
 wood(l,0,h*.556,0,w,h*.84,.484,0x865e43,null,true)
 wood(l,0,h,0,w+.094,.075,.566,rare,null,true)
 for(let s of [-1,1])for(let t of [-1,1])wood(l,(w*.5-.075)*s,.157,t*.179,.091,.313,.095)
 for(let i=0;i<3;i++){
 let X=w*.318*(i-1)
 for(let j=0;j<2;j++){
 let H=(j?.806:.405)*h
 wood(l,X,H,.253,w*.297,j?.217*h:.465*h,.049,walnut,null,true)
 wood(l,X,H,.285,w*.253,j?.159*h:.368*h,.023,rare)
 box(l,metal,X,H,.305,.087,.081,.02,0xc6a26a)
 add(l,ring,metal,X,H-.027,.337,.081,.159,.081,0xd4b37e,[pi*.49,0,0])
 }}
}
function teaTable(g,x,y,z,l,b,h){
 wood(g,x,y+h,z,l+.086,.073,b+.071,rare,null,true)
 for(let s of [-1,1]){
 wood(g,x,y+h-.086,z+s*b*.428,l,.134,.059,walnut)
 for(let t of [-1,1])wood(g,x+t*l*.438,y+h*.5,z+s*b*.399,.078,h,.078,rare)}
 ao(g,x,y,z,l*1.77,b*1.91)
}
box(o,brick,1.139,.757,-3.868,1.24,.796,4.513,0xd6ae87)
box(o,slate,1.137,1.151,-3.857,1.289,.074,4.61,tan)
wood(o,.501,1.16,-3.877,.068,.117,4.564,rare)
for(let z of [-5.64,-3.899,-2.08]){
 box(o,clay,.51,.667,z,.035,.321,.383,0x4e311c)
 box(o,iron,.483,.69,z,.036,.215,.248)
}
box(o,covers[0],1.128,1.215,-4.27,1.198,.075,3.504,bone,null,true)
for(let j=0;j<4;j++){
 let h=1.323+j*.135
 box(o,covers[(j+1)%3],1.179,h,-5.473,1.087,.147,.808,0xffffff,rr(-.045,.05),true)
 box(o,clay,.636,h,-5.456,.013,.048,.774,cr(0xe0bb79))
}
box(o,covers[1],1.209,1.981,-5.502,.735,.198,.432,0xebc696,.037,true)
teaTable(o,1.135,1.255,-3.38,.71,.68,.275)
crock(o,1.11,1.57,-3.46,.516,0x673921);crock(o,.927,1.571,-3.235,.381,0xe4dccc,2)
box(o,brick,1.163,.796,-1.656,1.215,.863,.947,0xbba38d)
box(o,slate,1.137,1.233,-1.66,1.286,.089,1.024,0x7d6550)
box(o,iron,.551,.687,-1.63,.074,.349,.446)
add(o,ring,iron,1.204,1.29,-1.697,.724,1.1,.724)
crock(o,1.201,1.24,-1.696,1.412,0x221f20,2,iron)
add(o,ball,timber,1.201,1.556,-1.696,.685,.094,.685,rare)
wood(o,1.201,1.624,-1.696,.24,.055,.083)
crock(o,.773,1.28,-1.457,.487,0xe1d2b8,2)
cupboard(o,.135,base,-7.067,2.383,1.006)
cupboard(o,-1.487,base,-2.438,2.12,.924,pi/2)
for(let s of [-1,1]){
 crock(o,.13+.829*s,1.406,-7.038,1.077,0xd8d5c4,1)
 for(let k=0;k<2;k++)add(o,ring,clay,.13+.829*s,1.556+k*.057,-7.038,.397,.821,.397,indigo)
 wood(o,.13+s*.634,2.413,-7.403,.057,1.625,.072,rare)
}
stamp(o,'福',.13,2.452,-7.391,.948,.948,'#8c1e12','#e8c888',0,.785)
for(let i=0;i<3;i++)crock(o,-1.499,1.324,-2.844+i*.485,.577,cr(0x79513c))
teaTable(o,-1.198,base,-4.686,.782,1.42,.792)
for(let z of [-3.697,-5.68])teaTable(o,-1.224,base,z,.575,.34,.399)
for(let j of [0,1])crock(o,-1.171,1.196,-4.327-.725*j,.586,0xf9dbab,2)
pole(o,-1.142,1.24,-4.752,.176,.142,0xee9f46,round,metal)
pole(o,-1.142,1.362,-4.752,.045,.172,0xf7aa37,round,metal)
crock(o,-1.142,1.426,-4.751,.479,0x612e1a,2,metal)
add(o,ball,wax,-1.142,1.572,-4.752,.056,.139,.051)
hearth.position.set(-1.123,1.731,-4.715)
for(let s of [-1,1]){
 wood(o,s*1.754,.521,-3.96,.048,.266,6.871,walnut)
 wood(o,s*1.765,1.186,-3.935,.036,1.387,6.96,0x967656)
 wood(o,s*1.752,1.906,-3.96,.048,.079,6.98,rare)
 for(let j=0;j<11;j++)wood(o,s*1.737,1.196,-.801-j*.636,.044,1.387,.046)
 ao(o,s*1.61,base,-3.84,1.314,7.92)
}
ao(o,1.011,base,-3.839,2.672,5.54);ao(o,.316,base,-3.876,.617,5.786);ao(o,0,base,-7.212,3.66,1.581)
for(let s of [-1,1]){
 for(let j=0;j<=6;j++)wood(o,s*1.208+(j-3)*.149,1.715,-.493,.031,.948,.052)
 for(let j=0;j<=6;j++)wood(o,s*1.208,1.347+j*.141,-.5,1.042,.031,.059)
}
overdoor(o,0,base,-.53,R,1,true)
// Fieldstone mill with hardwood axle. A second stone rests on its rolling edge.
const mx=-2.653,mz=5.647,my=yardRise(mx,mz)
for(let j=0;j<4;j++){
 const a=TA*j/4+.559
 pole(court,mx+.545*cos(a),my+.307,mz+.545*sin(a),.321,.651,cr(tan),oct,archMat)
}
pole(court,mx,my+.672,mz,1.94,.223,0xebcbab,new T.CylinderGeometry(.5,.5,1,64),archMat)
const drum=new T.CylinderGeometry(.5,.5,1,48)
add(court,drum,archMat,mx-.12,my+1.163,mz,.749,.651,.749,0xeccaa6,[0,0,pi/2])
add(court,round,timber,mx,my+1.166,mz,.103,1.843,.103,rare,[0,0,pi/2])
pole(court,mx+.309,my+1.025,mz,.115,.782,walnut)
for(let j=0;j<24;j++) {
 let a=TA*j/24
 box(court,archMat,mx-.12,my+1.166+.377*cos(a),mz+.377*sin(a),.625,.008,.014,0xb6987a,[a,0,0])
}
ao(court,mx,my,mz,2.736,2.492)
function basket(g,x,y,z,r,fruit=true){
 for(let j=0;j<11;j++)add(g,ring,timber,x,y+j*r*.044,z,r*(1.52+.048*j),r*1.29,r*(1.52+.048*j),cr(0xffd391))
 add(g,round,timber,x,y+.208*r,z,1.69*r,.397*r,1.69*r,0xd29658)
 if(fruit)for(let j=0;j<56;j++){
 let d=rr(.09,.826)*r,a=j*2.416
 add(g,ball,ceramic,x+d*cos(a),y+.463*r+.154*(r-d)+rr(-.032,.038),z+d*sin(a),.222*r,.189*r,.212*r,cr(pick([0xb63e0d,0xe47814,0xd94809,0xedaf36])))
 }
 ao(g,x,y,z,r*2.371,r*2.326)
}
basket(court,3.394,-.031,5.274,.619);basket(court,2.564,-.03,5.825,.416)
basket(porch,3.553,base,.976,.367);basket(upper,-3.76,topY,-3.074,.742);basket(upper,-2.411,topY,-3.231,.56)
for(let j=0;j<9;j++){
 let x=rr(3.21,5.22),z=rr(-3.82,-1.64)
 add(upper,ball,clay,x,topY+.142,z,.372,.285,.334,cr(0xe37e16))
 pole(upper,x,topY+.291,z,.045,.111,0x897654,oct)
}
for(let s of [-1,1])for(let i=0;i<3;i++){
 let x=s*(5.495+.394*i)
 crock(porch,x,base,1.061+cos(i*4)*.21,rr(.699,1.61),cr(0x664232))
}
for(let j=0;j<14;j++){
 add(court,round,timber,-6.43+rr(-.126,.149),.088+.138*(j%5),1.483+.204*floor(j/5),.167,rr(1.344,1.771),.167,cr(0xebc190),[0,.033,pi/2])
}
const kernels=paint(512,(c,n)=>{
 c.fillStyle='#864c1a';c.fillRect(0,0,n,n)
 for(let j=0;j<32;j++)for(let i=0;i<16;i++){
 const u=i*32+16,v=j*16+8,shade=c.createLinearGradient(u,v-8,u+4,v+8)
 shade.addColorStop(0,'#e3b374');shade.addColorStop(.33,'#fffceb');shade.addColorStop(.76,j%3===0?'#ffe1a1':'#fff7d3');shade.addColorStop(1,'#c99354')
 c.fillStyle=shade;c.beginPath();c.roundRect(u-15.9,v-7.9,31.8,15.8,5);c.fill()
 }
})
const cobMat=std(0xffffff,{map:kernels,bumpMap:kernels,bumpScale:.0029}),pepperMat=std(0xffffff,{roughness:.57})
function hangingShape(chili){
 const g=gridGeo(chili?8:11,10,(u,v)=>{
 let a=u*TA,h=(chili?.195:.236)*(v-.5)
 let r=chili?.024*pow(v,.71)*(1+.173*sin(4*a+v*7)):(.032+.011*v)*(.77+.25*sin(pi*v))
 if(v===0||v===1)r=.0003
 let bend=chili?.058*(1-v)**2:.003*cos(4*v)
 return [r*sin(a)+bend,h,r*cos(a)]
 })
 return g
}
const corn=hangingShape(false),pepper=hangingShape(true)
cobMat.side=pepperMat.side=T.DoubleSide
function harvest(g,x,y,z,n,chili){
 for(let i=0;i<n;i++){
 let X=x+.176*i+.012*sin(i*4.718),L=rr(.68,1.354)
 pole(g,X,y-L*.53,z,.012,L,0xffb464,oct)
 for(let j=0;j<14;j++){
 let a=j*2.49,q=chili?.063:.077,h=y-L*(.157+.84*j/14)
 let u=X+q*sin(a),v=z+q*cos(a)
 let q1=1+.126*sin(a*2+i*7),b=.31+.166*sin(17*a+5*i)
 add(g,chili?pepper:corn,chili?pepperMat:cobMat,u,h,v,q1,q1,q1,cr(chili?pick([0xdb270e,0x992c13,0xa51d10]):pick([0xf5bb4e,0xe48823,0xfdd36a])),[-b,a,.187*cos(i*5+j)])
 span(g,clay,[u-.033*sin(a),h+(chili?.075:.09)*q1,v-.033*cos(a)],[X,h+.122*q1,z],chili?.008:.014,chili?0x6f692d:0xb98d54,oct)
 }
 }}
harvest(porch,-6.212,4.102,1.79,12,false)
harvest(porch,3.519,4.113,1.818,9,true)
harvest(upper,.904,topY+4.186,-8.53,11,false)
for(let j=0;j<371;j++){
 let x=rr(-6.8,4.42),z=rr(2.981,9.52),y=yardRise(x,z)
 if(abs(x)<1.8&&rand()<.861)continue
 add(court,bud,clay,x,y+.012,z,rr(.028,.089),.012,rr(.056,.166),cr(pick([0xcba756,0xa66a22,0xb28837,0x845227])),[.067,rr(0,pi),.07])
}

