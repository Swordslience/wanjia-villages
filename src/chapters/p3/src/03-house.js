function frontage(g,s,k,sign){
 const pt=(x,y,d=0)=>s?[k+d*sign,F+y,x]:[x,F+y,k+d*sign]
 function b(x,y,d,w,h,t,c=0xffffff,m=timber,bevel=false){box(g,m,...pt(x,y,d),s?t:w,h,s?w:t,c,null,bevel)}
 const line=(x,y,u,v,d,w,c)=>plank(g,pt(x,y,d),pt(u,v,d),w,c)
 return {pt,b,line}
}
function panels(s,k,sign,l,r,kind='window',lo=0,hi=2.93){
 const {pt,b,line}=frontage(walls,s,k,sign),mc=(l+r)/2,w=r-l
 function boards(a,e,bottom,top){if(e-a<.028||top-bottom<.02)return;let n=Math.ceil((e-a)/.22),d=(e-a)/n
  for(let j=0;j<n;j++)b(a+(j+.5)*d,(bottom+top)/2,0,d-.004,top-bottom,.092,cr(0xf8d9b9,.69,1.24))}
 if(kind==='solid'){boards(l,r,lo,hi);for(let y of [lo+.22,hi-.27])b(mc,y,.047,w,.098,.088,shadeWood);return}
 let door=kind==='door',attic=lo>2,gap=door?min(w-.32,1.83):w*(attic?.82:.734),a=mc-gap/2,e=mc+gap/2,v=door?lo:lo+(attic?.28:.81),u=lo+(attic?1.32:2.28)
 boards(l,a,lo,hi);boards(e,r,lo,hi);boards(a,e,lo,v);boards(a,e,u,hi)
 for(let t of [a,e])b(t,(u+v)/2,0,.109,u-v+.165,.162,0xe8c5a4,timber,true)
 for(let t of [v,u]){b(mc,t,.018,gap+.24,.102,.245,warm,timber,true);b(mc,t+.069,.069,gap+.178,.034,.129,shadeWood)}
 b(mc,u+.164,.086,gap+.359,.064,.221,0xcba684,timber,true)
 if(!door){
  if(kind!=='open')b(mc,(v+u)/2,-.042,gap-.08,u-v-.076,.022,attic?0x998479:0xd5cabe,paper)
  const n=attic?5:4,dx=(gap-.091)/n
  for(let j=0;j<n;j++){
   let p=a+.045+(j+.5)*dx,y=(v+u)/2
   b(p-dx/2,y,.041,.051,u-v,.086,shadeWood)
   for(let dir of [-1,1]){b(p+.243*dx*dir,y,.047,.022,u-v,.055,warm)
   let t=y+(u-v)*.264*dir;b(p,t,.05,dx,.036,.061,shadeWood)
   line(p-.426*dx,t,p,t+dx*.35*dir,.064,.026,warm);line(p,t+dx*.35*dir,p+.426*dx,t,.064,.026,warm)}
   let size=min(.208,dx*.48)
   for(let aa of [-1,1])for(let bb of [-1,1])line(p+aa*size,y,p,y+bb*size,.083,.04,edged)
   if(!attic){for(let j=0;j<6;j++){let th=TA*j/6;add(walls,bud,timber,...pt(p+cos(th)*.064,y+sin(th)*.064,.101),.064,.067,.044,edged)}
   add(walls,ball,timber,...pt(p,y,.111),.078,.078,.062,warm)}
  }
 }else{
  for(let t of [-1,1]){
   let xx=mc+t*(gap*.5-.064)
   for(let i=0;i<5;i++)b(xx,(u+v)/2,-.17-i*.174,.087,u-v-.12,.171,cr(0xe3c2ac))
   for(let yy of [.23,1.11,2.04])b(xx-.058*t,yy,-.506,.06,.105,.891,shadeWood)
   add(walls,ring,metal,...pt(xx-.118*t,1.072,-.841),.143,.162,.16,0xe3ab54,[0,0,pi/2])
  }
  b(mc,u+.319,.01,gap+.12,.21,.129,shadeWood)
  for(let x=a;x<e;x+=.109)b(x,u+.324,.091,.061,.164,.041,edged)
 }
}
// Three bays on the contour. Two opposing openings give the hall a through route.
for(let z of [-3.22,.43]){
 for(let j=0;j<3;j++){let l=[-4.9,-1.73,1.73][j],r=[-1.73,1.73,4.83][j]
 panels(false,z,z>0?1:-1,l,r,j===1?'door':z>0?'open':'window');panels(false,z,z>0?1:-1,l,r,'window',3.04,4.8)}
}
for(let x of [-4.9,-1.73,1.73,4.83]){
 panels(true,x,x<0?-1:1,-3.22,.43,abs(x)<2?'solid':'window')
 if(abs(x)>2)panels(true,x,x<0?-1:1,-3.22,.43,'window',3.04,4.8)
}
for(let x of [1.73,4.83])for(let [a,b] of [[1.68,3.18],[3.18,5.27],[5.27,7.34]]){
 panels(true,x,x===1.73?-1:1,a,b,'window');panels(true,x,x===1.73?-1:1,a,b,'window',3.04,4.71)}
for(let z of [1.68,7.34]){panels(false,z,z>2?1:-1,1.73,4.83,z>2?'window':'solid');panels(false,z,z>2?1:-1,1.73,4.83,'window',3.04,4.71)}
wood(deck,0,F+3,-1.4,10,.102,3.8,shadeWood);wood(deck,3.28,F+3,4.51,3.32,.102,5.72,shadeWood)
function rail(s,k,sign,l,r,style=0){
 let {pt,b,line}=frontage(porch,s,k,sign),w=r-l,m=(l+r)/2,n=Math.round(w/.57),d=w/n
 for(let [y,h,t,c] of [[.114,.107,.104,shadeWood],[.696,.058,.092,warm],[.884,.105,.145,edged]])b(m,y,0,w,h,t,c,timber,true)
 for(let i=0;i<n;i++){
 let x=l+d*(i+.5);b(x-d*.5,.476,0,.066,.828,.082,warm)
 for(let j=0;j<3;j++)b(x+(j-1)*d*.295,.773,0,.042,.129,.048,edged)
 for(let f of [-1,1]){
  b(x+f*.332*d,.425,0,.033,.518,.045,0xf4dcb9)
  if(style===0){
   b(x+f*.203*d,.417,0,.039,.259,.052,warm)
   b(x,.417+.119*f,0,d*.44,.038,.052,warm)
   b(x,.417+.187*f,0,.042,.137,.053,edged)
   b(x+f*.276*d,.417,0,.156*d,.036,.048,warm)
  }else line(x-f*.322*d,.18,x+f*.322*d,.661,0,.04,warm)
 }
 }
 b(r,.476,0,.066,.828,.082,warm)
 for(let x of [l,r]){b(x,.476,0,.121,.96,.121,warm);b(x,.973,0,.15,.061,.15,edged,timber,true)}
}
rail(false,1.68,1,-5.85,-4.793);rail(false,1.68,1,-2.937,.59);rail(true,.59,-1,1.68,8.59);rail(false,8.59,1,.59,5.88);rail(true,5.88,1,-4.36,8.59,1);rail(true,-5.85,-1,-4.36,1.68,1)
for(let [a,b] of [[-5.85,-1.25],[1.25,5.88]])rail(false,-4.36,-1,a,b,1)
function frieze(s,k,sign,l,r,count){
 let {b,line,pt}=frontage(porch,s,k,sign),w=r-l,dx=w/count
 b((l+r)*.5,2.892,0,w+.2,.213,.178,shadeWood)
 b((l+r)*.5,2.751,0,w+.26,.065,.205,warm)
 for(let j=0;j<=count;j++){
  let x=l+j*dx
  b(x,2.74,0,.166,.744,.169,warm);for(let y of [2.425,2.492,2.658])b(x,y,0,.209,.055,.212,edged,timber,true)
  for(let q=0;q<8;q++){let a=q*pi/4;add(porch,ball,timber,...pt(x+cos(a)*.065,2.315,sin(a)*.065),.116,.175,.116,edged)}
  pole(porch,...pt(x,2.212,0),.078,.082,warm,oct)
  for(let f of [-1,1]){
   if((!j&&f<0)||(j===count&&f>0))continue
   line(x,2.455,x+f*.525,2.767,0,.075,0xe4c098)
   for(let i=0;i<5;i++)b(x+f*(.13+i*.064),2.61+.021*i,0,.039,.166-.023*i,.069,edged)
  }
 }
}
frieze(false,8.59,1,.59,5.88,3);frieze(true,.59,-1,1.68,8.59,3);frieze(true,5.88,1,-4.36,8.59,5);frieze(false,1.68,1,-5.85,.59,2);frieze(false,-4.36,-1,-5.85,5.88,3);frieze(true,-5.85,-1,-4.36,1.68,2)

