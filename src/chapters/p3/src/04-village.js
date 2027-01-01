let neighbours=0
const soot=0x594d43
const homes=[],smokePos=[]
function neighbour(x,z,w,d,y,levels,front,off=0){
 neighbours++
 let g=front?village:wild
 let tint=pick([0xfac29c,0xc7aa97,0xe7c6ae,0xe1b19b,0xae9281,0xd99b74,0xf1ceb2])
 let H=rr(2.39,2.96),Y=y+H*levels,a=x-w/2,b=x+w/2,mid=z-d*.5,bays=max(2,Math.round(w/2.33)),bal=rr(.65,1.22),fac=z-bal
 const wall=front?timber:simple,shade=front?cr(tint,.58,.8):cr(0x563e31)
 function beam(x,y,z,w,h,d,c=shade,r=0){box(g,wall,x,y,z,w,h,d,c,r)}
 let baseH=land(x,fac-1)
 if(front){
  let stoneZ=z-3.7,hard=rand()<.24
  if(hard)stoneZ=z-1.92
  for(let j=0;j<11;j++){
   let n=Math.ceil(w/1.39)
   for(let i=0;i<n;i++)box(g,rock,a+w*(i+.5)/n,y-.69-j*.46,stoneZ+rr(-.037,.037),w/n-.012,.453,1.18,cr(0xbdbbae,1.08,2.11),rr(-.04,.04))
  }
  for(let j=0;j<3;j++)for(let i=0;i<=bays*2;i++){
   let X=a+.17+(w-.34)*i/(bays*2),Z=z-.16-j*1.63+rr(-.058,.058),bottom=land(X,Z)-.28
   if(bottom>=y-.32)continue
   let R=rr(.148,.235),q=X+rr(-.17,.17)
   span(g,timber,[q,bottom,Z+rr(-.09,.09)],[X,y,Z],R,cr(tint,.54,1.05),oct)
   beam(X,y-.245,Z,.21,.22,.77,cr(tint))
   if(i%2===0&&j===0&&i<bays*2)plank(g,[X,bottom+(y-bottom)*.51,Z],[X+w/(2*bays),y-.16,Z],.111,shadeWood)
  }
  for(let j=0;j<3;j++)beam(x,y-.38-j*.9,z-.26,w+.08,.173,.19)
  for(let i=0;i<Math.round(w/.225);i++){let l=w/Math.round(w/.225);beam(a+(i+.5)*l,y+levels*H*.5,fac,l-.004,levels*H,.144,cr(tint,.64,1.18))}
 }else{
  let low=min(land(x,z),land(a,z),land(b,z),land(a,z-d),land(b,z-d))-1
  beam(x,(low+y)/2,z-d*.59,w-.22,y-low,d*.8,cr(0x645b50))
  for(let j=0;j<=bays;j++)beam(a+.12+(w-.24)*j/bays,y-.5*(y-low),z-.08,.17,y-low,.18)
 }
 beam(x,(y+Y)*.5,mid-bal*.5-.09,w-.08,Y-y,d-bal-.16,shade)
 for(let h=0;h<levels;h++){
  let f=y+H*h,open=front&&rand()>.37,lite=rand()<.51
  beam(x,f-.16,mid,w+.12,.304,d+.17,front?tint:0x584238)
  beam(x,f+H-.22,z,w+.06,.165,.18)
  let fret=rand()>.65
  for(let i=0;i<=bays;i++){
   let X=a+.096+(w-.192)*i/bays,B=(w-.192)/bays
   beam(X,f+H*.5,z-.081,.142,H,.136,front?cr(tint):shade)
   if(i===bays)continue
   let lit=lite&&rand()>.22,fx=open?z-.209:fac+.105
   box(g,lit?distantLit:simple,X+B*.5,f+H*.544,fx,B*.833,H*.54,.059,lit?cr(0xdfbe9b,.15,.68):0x281e1b)
   let n=front?pick([4,5,6,7]):3
   for(let j=0;j<=n;j++)beam(X+B*(.082+.837*j/n),f+H*.54,fx+.063,(j%2===0?.063:.033),H*.58,.06)
   for(let p of [.27,.67,.806])beam(X+B*.5,f+H*p,fx+.063,B*.902,.06,.064)
   if(front){
    if(fret)for(let m=0;m<3;m++)for(let t of [-1,1])plank(g,[X+B*m/3,f+.12+(t>0?.66:0),z-.028],[X+B*(m+1)/3,f+.12+(t<0?.66:0),z-.028],.059,tint)
    else for(let j=1;j<=10;j++)beam(X+B*j/11,f+.441,z-.038,.062,.704,.064,cr(tint))
    for(let u of [.12,.783,.935])beam(X+B*.5,f+u,z-.045,B,.078,.093,cr(tint))
    if(rand()<.211)lantern(g,X+.226,f+H-.57,z+.045,.68)
    for(let e of [-1,1])plank(g,[X+B*.5+e*B*.451,f+H-.51,z-.085],[X+B*.5+e*B*.337,f+H-.219,z-.085],.057,shade)
   }
  }
  if(front&&h<levels-1)porchRoof(f+H+.028,1.42,.48,z+.4,.18)
 }
 function porchRoof(elev,len,rise,edge,curve){
  const n=front?10:4
  let pt=(u,v)=>[a-.32+(w+.64)*u,elev+rise*(1-v)+curve*pow(abs(u*2-1),5)*(.41+.59*v),edge-len*(1-v)]
  let geo=gridGeo(n,3,(u,v)=>pt(u,v),w/1.85,len/1.66)
  // merge roof surfaces later by material
  townRoofs.push(geo)
  for(let j=0;j<n;j++){
   let A=pt(j/n,1),B=pt((j+1)/n,1)
   span(g,wall,[A[0],A[1]-.1,A[2]],[B[0],B[1]-.1,B[2]],.163,shade)
  }
  if(front){
   for(let i=0;i<=Math.ceil(w/.183);i++){
    let u=i/Math.ceil(w/.183)
    span(g,tcap,pt(u,.003),pt(u,1.014),.118,cr(0x4c4a46,.66,1.42),oct)
    if(i%2===0){let A=pt(u,.3),B=pt(u,1.017);A[1]-=.16;B[1]-=.14;span(g,timber,A,B,.093,tint)}
   }
  }
 }
 if(front){
  for(let X of [a-.04,b+.04]){
   for(let j=0;j<levels;j++){
    let f=y+H*j;beam(X,f+.175,mid,.133,.122,d-.03)
    for(let i=0;i<4;i++){let Z=mid+(i-1.5)*d*.22;beam(X,f+.5*H,Z,.111,H,.121,cr(tint))
     if(i%2===0){box(g,simple,X,f+1.45,Z+.62,.134,1.09,.83,0x221d18)
     for(let k=0;k<6;k++)beam(X,f+1.45,Z+.22+k*.16,.168,1.12,.04,cr(tint))
     for(let k of [-1,1])beam(X,f+1.45+k*.54,Z+.62,.208,.07,1.07)}
    }
    for(let i=0;i<23;i++)beam(X,f+.5*H,z-bal-(i+.5)*(d-bal)/23,.073,H,(d-bal)/23-.009,cr(tint,.58,1.18))
   }
  }
 }
 let pitch=rr(.39,.57),rise=pitch*d*.57,eave=Y-.03,R=rr(.216,.578)
 porchRoof(eave,d*.5+.58,rise,z+.58,R)
 porchRoof(eave,-d*.5-.57,rise,z-d-.57,R)
 for(let m=0;m<10;m++){let p=t=>[a-.42+(w+.84)*t,eave+rise+.09+pow(abs(t*2-1),6)*R,t*0+mid];span(g,tcap,p(m/10),p((m+1)/10),.245,cr(0x42403c),oct)}
 for(let bdr of [a,b]){
  for(let k=0;k<12;k++){let v=(k+.5)/12,h=rise*(1-abs(v*2-1))
   beam(bdr,eave+h*.5,mid+d*(v-.5),.11,h+.22,d/12+.01,shade)}
  if(front)for(let dir of [-1,1])span(g,tcap,[bdr,eave+rise+.09,mid],[bdr,eave+R,mid+dir*(d*.5+.57)],.169,0x444442,oct)
 }
 if(rand()<.225)smokePos.push([x-w*.25,eave+rise,mid-.54])
 homes.push([x,z,w,d])
}
const townRoofs=[]
for(let side of [-1,1]){
 let last=side>0?7.36:7.45
 for(let j=0;j<7;j++){
  let w=rr(5.28,8.54),x=side*(last+w*.5),z=shore(x)+rr(-.69,.63),d=rr(6.01,8.01)
  neighbour(x,z,w,d,rr(4.36,5.34),j===1?3:pick([2,2,2,1,3]),true)
  last+=w+rr(.26,1.43)
 }
}
for(let j=0;j<4;j++)for(let i=-5;i<=5;i++){
 if(j===0&&abs(i)<1)continue
 let x=i*11+rr(-1.3,1.3),z=-4.5-10.1*j+rr(-1.45,1.73),d=rr(6,8)
 if(abs(x)<9&&z>-9)continue
 neighbour(x,z,rr(6.45,10.02),d,land(x,z-d*.7)+.41,pick([1,1,2]),false)
}
let tm=mergeGeometries(townRoofs);mesh(village,tm,tile);townRoofs.forEach(a=>a.dispose());townRoofs.length=0
flush()

