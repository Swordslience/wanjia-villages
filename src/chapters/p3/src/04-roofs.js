tile.side=T.DoubleSide
const cap=new T.CylinderGeometry(.5,.5,1,8,1,false),tcap=std(0xffffff,{roughness:.67}),under=0x574434
function slope(s,k,sign,a,b,top,d,drop,bend=.34,trim=true,hip=0){
 const n=Math.round((b-a)/.183),m=Math.ceil(d/.21)
 function pt(u,v,offset=0){
 let w=(b-a)-2*hip*(1-v),x=(a+b)/2+(u-.5)*w
 let y=top-drop*(1.32*v-.32*v*v)+bend*pow(abs(u*2-1),6)*(.4+.6*v*v)+offset
 return s?[k+sign*v*d,y,x]:[x,y,k+sign*v*d]
 }
 let geo=gridGeo(n,m,(u,v)=>pt(u,v),(b-a)/1.87,d/1.66)
 mesh(roof,geo,tile)
 for(let i=0;i<=n;i++){
  let u=i/n
  for(let j=0;j<m;j++){
   let c=pick([0x474846,0x454846,0x505050,0x555552,0x4c504e,0x373c3c,0x454442])
   span(roof,tcap,pt(u,j/m,.027),pt(u,(j+1.055)/m,.022),.112,cr(c,.77,1.36),cap)
  }
  if(i%2===0||i===n){for(let j=0;j<4;j++)plank(frame,pt(u,j*.25,-.105),pt(u,(j+1)*.25,-.105),.097,cr(0xc5ad9b),.118)}
  if(i<n){
   plank(frame,pt(u,1,-.113),pt((i+1)/n,1,-.113),.134,0xc6a888)
   span(roof,tcap,pt(u,1.004,.006),pt(u,1.015,.003),.115,0x747067,cap)
  }
 }
 if(trim)for(let u of [0,1])for(let j=0;j<9;j++){
   let a=j/9,b=(j+1)/9
   plank(frame,pt(u,a,-.191),pt(u,b,-.191),.162,shadeWood,.174)
   span(roof,tcap,pt(u,a,.103),pt(u,b,.103),.158,0x545854,cap)
 }
 for(let j=0;j<=Math.ceil(d/1.31);j++){
  let v=j/Math.ceil(d/1.31)
  for(let i=0;i<6;i++)span(frame,timber,pt(i/6,v,-.208),pt((i+1)/6,v,-.208),.151,0xd0ad8a,round)
 }
}
function crest(s,k,a,b,y,h=.48){
 let pt=(u,t)=>{let x=mix(a,b,u),v=y+h*pow(abs(2*u-1),8)+t;return s?[k,v,x]:[x,v,k]}
 for(let j=0;j<44;j++){let p=j/44,q=(j+1)/44
 span(roof,tcap,pt(p,.087),pt(q,.087),.254,cr(0x484948))
 span(roof,tcap,pt(p,.207),pt(q,.207),.163,cr(0x636560),cap)}
 for(let u of [0,1]){
  for(let j=0;j<4;j++){let end=u+(u===1?1:-1)*j*.047/(b-a)
  span(roof,tcap,pt(end,.129+j*.111),pt(end,.257+j*.111),.21-j*.041,0x474744,oct)}
 }
}
const topY=F+6.9,wingY=F+6.48
for(let d of [-1,1]){
 slope(false,-1.39,d,-6.43,6.45,topY,3.69,2.078,.385)
 slope(true,3.28,d,-.38,9.05,wingY,3.105,1.817,.479,true,1.13)
}
crest(false,-1.39,-6.45,6.48,topY,.3);crest(true,3.28,.67,7.93,wingY,.26)
// Hip end runs down to the valley-facing gallery. Real rake boards behind the tiled cover.
for(let dir of [-1,1])for(let j=0;j<27;j++){
 let a=j/27,b=(j+1)/27,h=(1-(a+b)/2)*1.652+.06
 wood(walls,dir>0?4.83:-4.9,F+4.781+h/2,-1.39+(j+.5)*1.865/27*dir,.108,h,.069,cr(0xcdb295))
 wood(walls,dir>0?4.83:-4.9,F+4.781+h/2,-1.39-(j+.5)*1.865/27*dir,.108,h,.069,cr(0xcdb295))
 wood(walls,3.28+dir*(j+.5)*1.578/27,F+4.65+h/2,7.34,.061,h,.12,cr(0xdbc1a8))
}
for(let x of [-4.9,-1.73,1.73,4.83]){
 wood(frame,x,F+5.66,-1.39,.184,2.043,.196,0xe8cda7)
 for(let f of [-1,1])plank(frame,[x,F+4.81,-1.39+f*1.84],[x,F+6.58,-1.39],.166,shadeWood)
}
for(let z of [1.68,3.18,5.27,7.34]){wood(frame,3.28,F+5.456,z,.166,1.62,.168,warm)
 for(let f of [-1,1])plank(frame,[3.28+f*1.55,F+4.72,z],[3.28,F+6.27,z],.155,shadeWood)}
slope(false,7.919,1,.18,6.38,wingY+.153,1.133,1.492,.195,true,3.097)
slope(false,.36,1,-6.375,.475,F+3.687,1.779,.741,.191)
slope(false,-3.204,-1,-6.25,6.25,F+3.624,1.69,.666,.18)
slope(true,-4.9,-1,-4.848,2.19,F+3.66,1.53,.707,.175)
slope(true,1.73,-1,1.14,9.066,F+3.67,1.615,.75,.174)
slope(true,4.83,1,-4.85,9.066,F+3.71,1.631,.761,.185)
slope(false,7.34,1,.115,6.461,F+3.76,1.788,.798,.225)
for(let [x,z] of [[.59,8.59],[5.88,8.59],[-5.85,1.68],[-5.85,-4.36],[5.88,-4.36]]){
 const a=x<0?-1:x<1?-1:1,b=z<0?-1:1
 for(let j=0;j<4;j++)plank(frame,[x-a*.081,F+2.36+j*.086,z-b*.081],[x+a*(.49-j*.082),F+2.985+j*.037,z+b*(.49-j*.082)],.075,edged)
}
flush()

