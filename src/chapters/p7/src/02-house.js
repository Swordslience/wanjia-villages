// Local +Z runs downhill. Every pantile row has a raised roll, a concave pan and a visible drip end.
const pan=gridGeo(10,4,(u,v)=>[(u-.5),.036*cos(TA*u)-.014*v,v],.16,.31)
const lid=gridGeo(10,4,(u,v)=>[.5*cos(pi*u),.46*sin(pi*u)-.06*v,v],.25,.38)
tile.side=T.DoubleSide
function pitch(g,x,y,z,w,d,drop,rot=0,rich=true){
 const P=onAxis(x,y,z,rot),sl=hyp(d,drop),ang=Math.atan2(drop,d),r=[ang,rot,0]
 const bayCount=Math.round(w/(rich?.179:.218)),bw=w/bayCount
 box(g,timber,...P(0,-drop/2-.124,d/2),w,.116,sl,0x895d42,r)
 box(g,tile,...P(0,-drop/2-.044,d/2),w,.109,sl,0x605b56,r)
 const n=Math.ceil(sl/.302),l=sl/n
 for(let j=0;j<bayCount;j++){
 let u=-w*.5+(j+.5)*bw
 if(rich&&j%2===0)box(g,timber,...P(u,-drop*.5-.184,d*.5),.092,.162,sl+.028,cr(0xc8956d),r)
 if(rich)for(let k=0;k<n;k++){
 let v=k/n
 add(g,pan,tile,...P(u,.04-v*drop,v*d),bw,.71,l+.026,cr(0x8a8888,.7,1.32),r)
 add(g,lid,tile,...P(u+bw/2,.033-v*drop,v*d),bw*.51,.145,l+.031,cr(0x999da3,.699,1.32),r)
 }else add(g,lid,tile,...P(u+bw*.5,.03,0),.101,.145,sl+.021,cr(0x797b82),r)
 add(g,round,slate,...P(u+bw*.5,.017-drop,d+.028),.105,.069,.105,cr(0x9a9da5),[pi/2,rot,0])
 if(rich)add(g,ring,slate,...P(u+bw*.5,.017-drop,d+.064),.076,.36,.076,0xc4c4bb,[pi/2,rot,0])
 }
 box(g,timber,...P(0,-drop-.128,d-.079),w,.168,.132,teak,rot)
}
function ridge(g,x,y,z,w,d=.264,r=0){
 for(let [h,l,t,c] of [[0,.135,1.14,0x858681],[.13,.159,.75,0x898583],[.231,.08,1.0,0xbcb5a1]])box(g,ashlar,x,y+h,z,w,l,d*t,c,r)
 let pt=onAxis(x,y,z,r)
 lin(g,tile,pt(-w/2,.302,0),pt(w/2,.302,0),.148,0x818389)
}
function crest(g,x,y,z,len,out,minor=false){
 let w=minor?.272:.38
 for(let [h,d,t,c] of [[.001,w+.063,.105,0x838281],[.086,w+.172,.057,0xd7d6cf],[.146,w+.311,.08,0x858990],[.223,w+.368,.086,0x555957]])box(g,slate,x,y+h,z,d,t,len+.21,c)
 const steps=Math.round((len+.23)/.188)
 for(let k=0;k<steps;k++)lin(g,tile,[x-w*.5-.196,y+.262,z+(k+.5-steps*.5)*.19],[x+w*.5+.196,y+.262,z+(k+.5-steps*.5)*.19],.094,cr(0x7f8389))
 for(let s of out){
 const v=z+s*(len/2+.036)
 box(g,ashlar,x,y+.409,v,w+.074,.422,.237,0x959591)
 box(g,slate,x,y+.627,v,w+.165,.101,.311,0xaaa59e)
 box(g,tile,x,y+.711,v,w+.092,.097,.227,0x7c8186)
 box(g,ashlar,x,y-.223,v+s*.128,w+.107,.47,.145,0x737473)
 box(g,slate,x,y-.474,v+s*.095,w+.138,.062,.184,0xa1a298)
 for(let j of [-1,1])box(g,slate,x+j*(.043+w/2),y+.415,v,.028,.133,.133,0xdbd1bd,[pi/4,0,0])
 }
}
function horse(g,x,z0,z1,peak,drop=1.727,simple=false){
 let a=(z1-z0)*.201
 for(let i=-2;i<=2;i++){
 const y=peak-abs(i)*drop*.5,Z=(z0+z1)*.5+i*a
 box(g,stucco,x,y/2,Z,.338,y,a+.001,0xffffff)
 crest(g,x,y,Z,a,i===0?[-1,1]:[Math.sign(i)],simple)
 }
 baseStone(g,x,-.09,(z0+z1)*.5,.416,z1-z0,.794)
}
for(let s of [-1,1]){
 horse(walls,5.732*s,-8.629,-.25,9.521,1.516)
 horse(walls,5.732*s,-.238,6.842,9.137,1.462)
 box(walls,stucco,5.732*s,3.91,-.239,.343,7.82,.103)
 for(let z of [-6.124,3.794]){
 let x=s*5.93
 box(walls,ashlar,x,5.573,z,.097,1.406,.938,0xaaa6a1)
 box(walls,dark,x+s*.051,5.574,z,.071,1.156,.722,0x999999)
 for(let j=-2;j<=2;j++)box(walls,slate,x+s*.109,5.571,z+.12*j,.032,1.157,.023,0xb6b2b2)
 for(let j of [-1,1])box(walls,tile,x+s*.079,5.571+.68*j,z,.27,.086,1.021,0x90918d)
 }
}
panel(walls,0,.14,-8.374,11.397,6.855,.309)
baseStone(walls,0,-.068,-8.376,11.43,.42)
for(let s of [-1,1]){
 panel(walls,3.58*s,.083,6.553,4.192,6.756,.302)
 baseStone(walls,3.58*s,0,6.55,4.258,.39,.621)
}
panel(walls,0,3.414,6.552,3.01,3.429,.302)
for(let [z,y,d0,d1,r] of [[-4.87,8.398,3.442,3.822,1],[4.074,8.063,2.687,2.879,-1]]){
 pitch(roof,0,y,z,11.33,d0,y-6.691,r>0?0:pi)
 pitch(roof,0,y,z,11.34,d1,y-6.681,r>0?pi:0)
 ridge(roof,0,y+.088,z,11.39)
 for(let off of [0,d0*.45,-d1*.55])lin(roof,timber,[-5.652,y-.314-(y-6.691)*abs(off)/(off<0?d1:d0),z+off*r],[5.652,y-.314-(y-6.691)*abs(off)/(off<0?d1:d0),z+off*r],.183,walnut)
}
for(let s of [-1,1]){
 pitch(roof,5.636*s,7.761,-.018,4.107,3.3,1.095,-s*pi/2)
 for(let z of [-1.826,1.772])wood(roof,s*4.095,6.502,z,3.129,.192,.227,teak,[0,0,s*.322])
}
const innerW=4.696,innerD=2.884
// Stone curbs and sunken paving. The slot is continuous at all four corners.
box(court,brick,0,-.149,-.87,11.413,.319,15.021,0x847e79)
for(let [x,z,w,d] of [[0,-5.137,11.3,6.422],[0,4.301,11.3,4.798],[-4.18,0,2.942,3.849],[4.18,0,2.942,3.849]]){
 box(court,slate,x,.127,z,w,.232,d,0xa9a89f)
 let nx=Math.ceil(w/.772),nz=Math.ceil(d/.531)
 for(let i=0;i<nx;i++)for(let j=0;j<nz;j++)box(court,pave,x+w*((i+.5)/nx-.5),.263,z+d*((j+.5)/nz-.5),w/nx-.006,.057,d/nz-.005,cr(0xc5bfb6,.835,1.162))
}
for(let s of [-1,1]){
 for(let j=0;j<7;j++)molding(court,(j-3)*.734,.167,s*1.758,.728,.245,.348,cr(0xbdbdb9),slate)
 for(let j=0;j<5;j++)molding(court,s*2.584,.167,(j-2)*.771,.31,.245,.765,cr(ash),slate)
}
box(court,dark,0,.038,0,4.933,.049,3.29,0x3f4a49)
for(let i=0;i<6;i++)for(let j=0;j<4;j++)molding(court,(i-2.5)*.762,.084,(j-1.5)*.711,.756,.103,.705,cr(0xb6b5ae,.76,1.176),patio)
rules(court,0,.081,0,4.752,3.061,.022,dark,0x171917)
box(court,wet,0,.14,0,4.667,.006,2.956)
for(let i=-2;i<=2;i++)box(court,iron,2.335,.115,i*.094,.196,.034,.031,graphite)
for(let s of [-1,1]){
 for(let z of [-1.915,1.915]){
 const x=s*2.768
 for(let [y,r,h] of [[.324,.573,.088],[.416,.457,.143],[.516,.463,.091],[.577,.391,.052]])pole(frame,x,y,z,r,h,0xd1d2cd,oct,slate)
 for(let y of [.388,.49,.546])ringXZ(frame,x,y,z,.485,0xb2b5ab,slate,1.034)
 pole(frame,x,3.564,z,.298,5.984,teak)
 ao(court,x,.294,z,1.23,1.12)
 }
 if(s<0)for(let z of [-1.915,1.915])for(let h of [3.662,6.235]){
 wood(frame,0,h,z,11.39,.298,.247,teak)
 for(let dy of [-.164,.161])wood(frame,0,h+dy,z,11.39,.046,.271,rare)
 }
 for(let h of [3.663,6.231])wood(frame,s*2.768,h,0,.274,.336,4.07,teak)
 for(let [x,z,w,d] of [[0,-5.165,11.266,6.423],[-.699,4.252,9.862,4.619],[5.438,4.252,.383,4.619],[4.737,2.44,1.019,.977],[4.737,6.264,1.019,.604],[4.231,0,2.758,3.891],[-4.231,0,2.758,3.891]]){
 if(s>0)break
 box(frame,timber,x,3.882,z,w,.232,d,walnut)
 for(let i=0;i<Math.round(w/.345);i++)wood(frame,x-w/2+.166+.345*i,3.678,z,.116,.174,d,cr(teak))
 }
}
for(let z of [-6.997,-4.974,4.575,6.334]){
 for(let s of [-1,1]){
 pole(frame,s*2.774,3.53,z,.273,6.58,walnut)
 pole(frame,s*2.774,.437,z,.421,.302,0xc2c2bf,oct,slate)
 }
 for(let h of [3.557,6.343])wood(frame,0,h,z,11.372,.292,.277,teak)
}
box(frame,brick,0,6.62,-8.318,11.44,.748,.3,0xc6c3c0)
// The loft is reached by a narrow straight flight within the right-hand bay.
for(let i=0;i<18;i++){
 let z=2.296+.211*i,y=.29+(i+1)*3.708/18
 wood(frame,4.742,y-.051,z,1.021,.092,.231,teak)
 wood(frame,4.742,y-.136,z-.098,.975,.172,.047,walnut)
 if(i%2===0)wood(frame,4.304,y+.407,z,.047,.887,.047,walnut)
}
for(let s of [-1,1])plank(frame,[4.736+s*.462,.285,2.192],[4.736+s*.462,3.989,6.084],.141,walnut,.124)
plank(frame,[4.304,1.218,2.247],[4.304,4.92,6.066],.075,rare)
for(let s of [-1,1]){
 for(let z of [-4.974,4.575]){
 wood(frame,s*2.775,7.224,z,.221,1.277,.211,walnut)
 for(let q of [-1,1])plank(frame,[s*2.775,6.321,z+q*1.938],[s*2.775,z<0?8.152:7.813,z],.163,teak)
 }
 let w=3.293,x=s*4.038
 wood(frame,x,6.294,-.027,w,.268,.213,teak)
 for(let i=0;i<5;i++)wood(frame,x,6.302,i*.764-1.551,w,.165,.161,walnut)
}
