const roofCache=new Map(),ridgeMat=pbr('bj_grey_tile',1.72,.59)
ridgeMat.side=T.DoubleSide
function roof(g,x,y,z,w,d,h,both=true,detail=true,tone=0xbcb0a3){
 // y and z lie on the high arris, d is horizontal run
 let cache=[w,d,h].join('|'),sheet=roofCache.get(cache)
 let lift=(a,b)=>h*(-b*1.2+.2*b*b)+.18*abs(2*a-1)**6*(.38+b*.62)
 if(!sheet){
 let strip=(u,v)=>[(u-.5)*w,lift(u,v),v*d]
 sheet=gridGeo(26,8,strip,w/2.25,d/2.21);roofCache.set(cache,sheet)}
 for(let q of (both?[1,-1]:[1])){
 add(g,sheet,ridgeMat,x,y,z,1,1,1,tone,q<0?pi:0)
 wood(g,x,y-h-.109,z+q*(d-.171),w-.26,.182,.169,walnut)
 if(detail){
 let n=Math.round(w/.182)
 for(let j=0;j<n;j++){
 let u=(j+.5)/n,X=x+(u-.5)*w
 let Z=t=>[X,y+lift(u,t)+.033,z+q*t*d]
 for(let k=0;k<4;k++)span(g,slate,Z(k/4),Z((k+1)/4),.112,cr(tone,.67,1.22),oct)
 const top=y+lift(u,1)
 add(g,round,slate,X,top+.031,z+q*(d+.009),.148,.073,.148,cr(tone),[pi/2,0,0])
 if(j%2===0){
 span(g,timber,[X,y+lift(u,0)-.145,z],[X,top-.125,z+q*d],.119,rare,oct)
 add(g,round,timber,X,top-.131,z+q*d,.115,.089,.115,edged,[pi/2,0,0])
 }}
 }else box(g,slate,x,y-h-.007,z+d*q,w,.117,.16,tone)
 for(let s of [-1,1]){
 for(let j=0;j<3;j++){
 let f=t=>[x+s*(w/2-.071),y+lift(0,t)+.086,z+q*t*d]
 span(g,slate,f(j/3),f((j+1)/3),.213,tone,oct)
 }}
 }
 if(both){
 box(g,slate,x,y+.131,z,w,.244,.303,tone)
 for(let s of [-1,1]){box(g,slate,x+s*(w/2-.169),y+.305,z,.283,.38,.365,tone);box(g,slate,x+s*(w/2-.307),y+.471,z,.239,.097,.302,tone,[0,0,-s*.31])}
 }
}
function balustrade(g,x,y,z,w,rich=false){
 box(g,brick,x,y+.157,z,w,.314,.334,0xd2ae91)
 box(g,slate,x,y+.31,z,w,.059,.378,0xe6b486)
 const n=Math.round(w/.51)
 for(let j=0;j<n;j++){
 let X=x+(j+.5-n/2)*w/n
 box(g,brick,X,y+.525,z,.204,.413,.293,tan)
 if(rich)for(let s of [-1,1])box(g,archMat,X,y+.522+s*.135,z,.374,.109,.31,0xf7c69d)
 }
 box(g,brick,x,y+.789,z,w,.165,.361,0xddaf85)
 box(g,slate,x,y+.897,z,w+.124,.066,.431,0xe1bf93)
 for(let s of [-1,1]){
 box(g,brick,x+s*w*.478,y+.585,z,.432,1.17,.437,0xd1b08f)
 box(g,slate,x+s*w*.478,y+1.186,z,.489,.103,.529,0xe1bd95)
 }
}
function screen(g,x,y,z,w,count=3){
 for(let j=0;j<count;j++){
 let dx=x+(j-(count-1)*.5)*w/count
 box(g,brick,dx,y+1.404,z,w/count,2.81,.48,0xe9c8a9)
 box(g,slate,dx,y+2.817,z,w/count,.131,.65,tan)
 for(let i=0;i<2;i++)box(g,archMat,dx,y+2.48+.14*i,z+.086,w/count,.122,.49,0xd6af89)
 box(g,brick,dx-w/count*.5+.132,y+1.57,z+.099,.333,3.14,.582,0xe4bc92)
 }
}
function gateway(g,x,y,z,width,full){
 const a=width/3.94
 for(let s of [-1,1]){
 let X=x+s*1.428*a
 box(g,brick,X,y+1.53*a,z,.757*a,3.06*a,1.37*a,0xe9c8ab)
 for(let j=0;j<4;j++)box(g,slate,X,y+(.093+.189*j)*a,z,.862*a,.183*a,1.483*a,cr(0xbda07d))
 for(let j=0;j<3;j++)box(g,archMat,X,y+(2.55+.164*j)*a,z,(.773+j*.107)*a,.157*a,(1.41+j*.163)*a,tan)
 wood(g,x+s*1.036*a,y+1.31*a,z+.595*a,.186*a,2.62*a,.189*a,rare)
 if(full){
 for(let j=0;j<6;j++)wood(g,x+s*.98,y+1.243,z+.481-j*.16,.081,2.486,.158,cr(0x9c4a34))
 for(let h of [.32,1.235,2.21]){wood(g,x+s*.92,y+h,z+.045,.12,.14,1.02);for(let i=0;i<3;i++)add(g,bud,metal,x+s*.857,y+h,z+.35-i*.293,.049,.047,.047,0xc28c40)}
 for(let k=0;k<2;k++)wood(g,X,y+2.729+k*.184,z+.55,.864+k*.38,.177,1.066,walnut)
 lantern(g,X,y+2.215,z+1.06,1.028)
 }}
 wood(g,x,y+2.851*a,z,2.99*a,.652*a,1.21*a,walnut)
 for(let q of [-1,1])for(let h of [2.568,3.084])wood(g,x,y+a*h,z+q*.656*a,3.72*a,.141*a,.193*a,rare)
 if(full){
 box(g,clay,x,y+2.848,z+.754,1.201,.33,.102,0x322017)
 stamp(g,'耕读传家',x,y+2.85,z+.81,1.136,.302,'#37231b','#eac58a')
 }
 roof(g,x,y+3.82*a,z,width+.295,1.464*a,.54*a,true,full)
}
function wing(g,x,y,z,w,angle,high){
 let t=placeGroup(g,'硬山厢房',x,y,z,angle)
 box(t,brick,0,1.644,-1.43,w,3.288,2.74,0xc69571)
 box(t,slate,0,.35,-1.41,w+.19,.718,2.92,0x9f8877)
 for(let s of [-1,1]){
 let X=s*w*.48
 box(t,brick,X,3.57,-1.43,.245,.66,1.72,0xb69075)
 box(t,brick,X,3.94,-1.43,.245,.47,.92,0xba8766)
 }
 for(let h of [.828,2.666,2.995])wood(t,0,h,.066,w,.134,.163,rare)
 for(let i of [-1,0,1]){
 let dx=w*.305*i,l=w*.28
 box(t,i?nightWindows:timber,dx,i?1.74:1.367,.067,l,i?1.71:2.634,.108,i?0x7d644f:walnut)
 for(let s of [-1,1])wood(t,dx+l*.5*s,1.569,.16,.121,3.144,.169,rare)
 if(i){
 for(let j=-3;j<=3;j++)wood(t,dx+j*l/8,1.733,.142,.042,1.647,.059)
 for(let j=0;j<8;j++)wood(t,dx,1.026+j*.204,.142,l,.038,.065)
 }else{
 wood(t,dx,1.33,.14,.071,2.544,.089)
 for(let s of [-1,1])add(t,ring,iron,s*.139,1.141,.217,.169,.389,.169,0xffffff,[pi/2,0,0])
 }
 }
 roof(t,0,4.225,-1.41,w+.392,2.033,1.037,true,high)
}
for(let i of [-1,0,1]){
 let x=bay*i
 structuralBay(rooms,x,base,0,1,true,true)
 shutters(rooms,x,base,-.403,1,i===0,true)
}
box(rooms,earth,0,2.497,-8.25,14.31,5.68,1.46,0xefd2a6)
box(upper,pave,0,topY-.107,-4.491,13.963,.214,8.992,0xe3c29d)
balustrade(upper,0,topY,-.187,13.8,true)
roof(porch,0,5.26,-.081,14.565,2.478,.874,false,true)
for(let j of [-1,0,1]){
 let X=bay*j
 for(let k=0;k<3;k++)wood(porch,X,4.173+k*.164,1.811,bay,.166,.225,k===2?rare:walnut)
}
for(let x of [-6.63,-bay/2,bay/2,6.63]){
 pole(porch,x,2.342,1.793,.277,3.577,cr(0xb6815c))
 for(let [h,d,w] of [[.449,.555,.146],[.56,.47,.1],[.685,.386,.153],[.78,.442,.059]])pole(porch,x,h,1.793,d,w,0xffecd0,oct,rock)
 for(let i=0;i<3;i++)wood(porch,x,3.832+.136*i,1.793,.477+.307*i,.139,.329,rare)
 for(let s of [-1,1]){
 plank(porch,[x,3.31,1.792],[x+s*.782,4.123,1.792],.146,walnut)
 add(porch,ball,metal,x+s*.344,3.926,1.976,.09,.09,.043,0xd49549)
 }
 wood(porch,x,4.482,.981,.242,.213,2.167,walnut,[.31,0,0])
 ao(porch,x,base,1.793,1.25,.89)
}
for(let s of [-1,1])lantern(porch,s*1.508,3.531,1.911,.953)
box(court,pave,0,base/2,1.171,14.11,base,2.351,0xc4a181)
stonework(court,0,0,2.334,14.156,.305,.226,.176)
for(let j=0;j<2;j++)box(court,slate,0,.062*(2-j),2.588+j*.327,3.57,.121*(2-j),.344,cr(0xeed5b4),null,true)
for(let s of [-1,1]){
 box(court,slate,s*4.387,.324,2.34,5.12,.086,.284,0xd8b592)
 ao(court,s*4.39,0,2.47,6.02,.513)
}
const yardRise=(x,z)=>-.012*max(0,z-3.1)
box(court,pave,0,-.159,6.371,14.443,.242,8.426,0xf2d8b8,[.012,0,0])
// Side channel carries the water to the lane rather than into the chambers.
for(let s of [-1,1])box(court,rock,-5.57+s*.173,.025,6.13,.097,.065,7.568,0xe6bb94,[.012,0,0])
box(court,clay,-5.57,-.022,6.13,.256,.029,7.44,0x4e3926,[.012,0,0])
for(let s of [-1,1]){
 stonework(court,s*4.413,-.29,9.835,5.19,1.381,.476,.253)
 box(court,slate,s*4.413,1.138,9.835,5.357,.146,.616,0xdac39f)
}
gateway(court,0,-.078,9.82,3.94,true)
wing(court,4.592,-.052,6.02,5.636,-pi/2,true)
stonework(court,-7.011,-.24,3.142,6.3,1.996,.392,.263,pi/2)
stonework(court,-7.011,-.242,9.299,1.39,1.53,.395,.235,pi/2)
box(court,slate,-7.016,1.829,3.124,.543,.146,6.32,tan)

