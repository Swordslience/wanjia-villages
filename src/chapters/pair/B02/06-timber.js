// 米。长轴沿西北至东南，+Z 为东北面的前廊。
const fogValue=.0117,deck=1.62,piles=group('桩木'),joists=group('地梁和搁栅'),flooring=group('企口板'),frameTop=group('柱架 · 推演'),matwalls=group('编织围护 · 推演'),canopy=group('屋盖 · 推演'),objects=group('生活陈设'),ramp=group('阶梯'),soil=group('地层'),bpHouse=group('半坡半地穴房',study)
const wood=(t,k=1)=>surface('timber',t,k,2.1,.63),poles=wood(0xc8a77d),boards=wood(0xe0c297,1.91),sapwood=wood(0xf1cd93,.76),wetwood=wood(0x867365,1.46)
M.bark=wood(0x89725a)
const clay=surface('pottery_corded',0x77736f,.64,.72,.75),sienna=surface('pottery_corded',0xab8263,.61,.68,.81),straw=surface('thatch_roof',0xe2c286,2.56,1.3,.87),reedHue=mat(0xb89a5d),rope=mat(0xb3945c),charcoal=mat(0x504131),grey=mat(0x707675)
const thatch=surface('thatch_roof',0xffdea9,1,1,.84)
thatch.side=T.DoubleSide;thatch.vertexColors=true
const weave=art(512,512,(g,w,h)=>{
 for(let j=0;j<32;j++)for(let i=0;i<32;i++){
 let x=i*16,y=j*16,odd=(j+i)%2,a=g.createLinearGradient(x,y,x+(odd?16:0),y+(odd?0:16))
 ;['#62462b','#aa854f','#cba76e','#8e6e3e','#51371f'].forEach((c,i)=>a.addColorStop(i/4,c))
 g.fillStyle=a;g.fillRect(x,y,16,16)
 for(let k=0;k<21;k++){g.fillStyle=rand()>.5?'#2d1b1134':'#ebdfb525';let f=rand()*16;g.fillRect(x+(odd?f:0),y+(odd?0:f),odd?.65:16,odd?16:.57)}
 }
})
weave.map.wrapS=weave.map.wrapT=T.RepeatWrapping;weave.map.repeat.set(2.5,2.31);weave.bumpMap=weave.map;weave.bumpScale=.0016
const rows=[-3.392,-.632,2.111,3.401],cols=Array.from({length:10},(_,i)=>(i-4.5)*2.56)
function block(){}
function lash(x,y,z,w=.213){for(let i=-2;i<=2;i++)put('tor',rope,x,y+i*.016,z,w,w,.196,pi/2,0,.046*i,between(.71,1.14))}
function along(m,x,y,z,w,r){put('rod',m,x,y,z,r,w,r,0,0,pi/2)}
function carpentry(){
 layer(piles,()=>{
 let tip=new T.ConeGeometry(.5,1,10)
 for(let x of cols)for(let z of rows){
 let r=between(.195,.29),y=between(-1.03,-.67),g=pick(['cyl','rod','soft'])
 put(g,poles,x,(y+1.259)/2,z,r,1.259-y,r,0,between(-.14,.14),0,between(.77,1.053))
 put(tip,wetwood,x,y-.186,z,r,.422,r,pi)
 put(g,wetwood,x,.082,z,r+.009,.335,r+.009)
 box(sapwood,x,1.285,z,.102,.206,.154)
 if(z>3)put('rod',charcoal,x,1.118,z+.124,.055,.135,.055,pi/2)
 }})
 layer(joists,()=>{
 for(let z of rows){
 put('soft',boards,0,1.27,z,23.69,.202,.227)
 for(let x of cols){box(sapwood,x,1.242,z+.146,.138,.088,.136);box(wetwood,x,1.279,z+.188,.052,.161,.056)}
 }
 for(let j=-18;j<=18;j++){
 let x=j*.65
 put('soft',sapwood,x,1.451,0,.119,.172,7.276,0,0,0,between(.68,1.084))
 for(let z of rows)box(poles,x,1.424,z,.145,.122,.345)
 }})
 layer(flooring,()=>{
 for(let j=0;j<34;j++){
 let z=((j+.5)/34-.5)*7
 for(let x=-11.7;x<11.69;){
 let w=min(11.7-x,(x===-11.7&&j%2?.65:1.3))
 put('soft',boards,x+w/2,1.574,z,w-.004,.092,7/34-.005,0,0,0,between(.74,1.14))
 box(poles,x+w/2,1.573,z+.102,w-.006,.024,.018);x+=w
 }}
 for(let s of [-1,1])box(poles,0,1.539,s*3.514,23.56,.174,.069)
 })
 layer(ramp,()=>{
 for(let k of [-1,1]){
 rod(poles,k*.67,.036,6.288,k*.67,1.535,3.497,.177)
 rod(poles,k*.68,.891,6.122,k*.68,2.447,3.471,.085)
 for(let [z,y] of [[5.98,.115],[3.564,1.489]]){post(sapwood,k*.683,y+.461,z,.099,1.14);lash(k*.683,y+.862,z,.117)}
 }
 for(let j=0;j<9;j++){
 let y=(j+1)*.18,z=6.284-(j+.5)*.308
 put('soft',boards,0,y-.061,z,1.393,.122,.318,0,0,0,between(.784,1.013))
 for(let s of [-1,1])post(charcoal,.554*s,y-.022,z,.037,.054)
 }})
 layer(frameTop,()=>{
 for(let x of cols){
 for(let z of [-3.396,2.15,3.396]){
 let h=z>0&&z<3?5.118:4.221
 post(poles,x,(h+1.62)/2,z,.184,h-1.62);lash(x,h-.185,z,.198)}
 put('rod',boards,x,4.054,0,.193,7.85,.193,pi/2)
 post(poles,x,5.559,0,.187,3.12)
 for(let s of [-1,1]){
 rod(poles,x,3.713,s*4.239,x,7.107,0,.158)
 rod(sapwood,x,3.22,s*3.38,x,3.997,s*2.669,.115)
 rod(sapwood,x,4.149,s*1.71,x,5.621,s*.035,.132)
 lash(x,4.194,s*3.396,.202)
 }
 lash(x,6.86,0,.206)
 }
 for(let s of [-1,1])for(let j=0;j<4;j++){let z=s*(j+.49)*1.023;along(poles,0,7.157-.79*abs(z),z,23.99,.113)}
 along(poles,0,7.127,0,23.811,.208)
 for(let z of [-3.396,3.396,2.15])along(poles,0,4.139,z,23.818,.178)
 for(let s of [-1,1])for(let j=0;j<74;j++){
 let x=(j-36.5)*.322;rod(sapwood,x,3.812,s*4.296,x,7.232,0,.074)
 }})
 layer(matwalls,()=>{
 for(let i=0;i<9;i++){
 let x=(i-4)*2.56
 for(let s of [-1,1]){
 let z=s>0?2.15:-3.396,door=s>0&&(i===4||i===1||i===7),win=s>0?i%3===2:(i+1)%2===1,h=s>0?2.415:2.225
 function screen(X,Y,w,H){
 box(weave,X,Y,z,w,H,.044)
 for(let j of [-1,1])box(sapwood,X,Y+j*H/2,z,w,.066,.087)
 let n=Math.round(w/.327)
 for(let j=0;j<=n;j++)post(boards,X+w*(j/n-.5),Y,z,.039,H)
 }
 if(door){
 for(let t of [-1,1]){screen(x+t*1.104,2.751,.286,2.244);post(sapwood,x+.921*t,2.762,z,.103,2.284)}
 along(straw,x,3.929,z,2.431,.212)
 }else if(win){
 screen(x,2.039,2.479,.845);screen(x,1.62+h-.151,2.479,.302)
 for(let t=-4;t<=4;t++)post(poles,x+t*.249,3.074,z,.033,1.291)
 }else screen(x,1.621+h*.5,2.445,h)
 }}
 for(let s of [-1,1])place(s*11.525,0,-.652,s*pi/2,()=>{
 for(let k of [-1,1])box(weave,k*1.35,2.798,0,2.698,2.358,.051)
 for(let j=-10;j<=10;j++){let t=.266*j,h=5.367-.81*abs(t+.652*s);post(boards,t,1.62+h/2,0,.071,h)}
 for(let j=0;j<12;j++)box(straw,-.652*s,4.144+.211*j,0,6.84-j*.523,.227,.155)
 })
 })
}
function roofStraw(){
 // Banpo add_gable_hip_thatch_roof ring algorithm adapted to this span.
 const pos=[],uv=[],idx=[],color=[],tiers=5
 for(let k=0;k<tiers;k++){
 let f=k/tiers,f1=(k+1)/tiers
 for(let side=0;side<4;side++){
 let front=side%2===0,N=front?184:74
 for(let j=0;j<=N;j++){
 let u=j/N,q=u*2-1,r=.021*sin(j*13.73+k)+.052*cos(13.8*q+k*.05)+between(-.026,.027)
 for(let row=0;row<4;row++){
 let t=mix(f,f1,max(0,row-1)*.5),ov=k>0&&row<=1?.179:0
 let X=12.523-.756*t+ov*.48,Z=4.443-4.331*t+ov
 let y=3.919+t*3.563-.136*sin(pi*t)-.096*sin(u*pi)+r*(row===3?.14:1)-(row===0?.199:0)
 let sx=side<2?1:-1,sz=side===0||side===3?1:-1
 let x=sx*(front?q*X:X),z=sz*(front?Z:q*Z)
 let c=(row===0?.53:row===3?.827:1.089)*between(.819,1.13),n=pos.length/3
 pos.push(x,y,z);uv.push(u*(front?12:4.66),row===0?-.11:(row-1)*.427);color.push(c,c*.977,c*.916)
 if(row&&j)idx.push(n-5,n-1,n-4,n-1,n,n-4)
 if(row===1&&j)for(let w=0;w<4;w++){
 let len=between(.094,.282),dt=rand()*.088
 rod(reedHue,x,y-.052,z,x+(front?dt:sx*len*.3),y-len,z+(front?sz*len*.28:dt),between(.012,.026),'cone',between(.53,1.21))
 }
 }
 }}}
 let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setAttribute('color',new T.Float32BufferAttribute(color,3));g.setIndex(idx);g.computeVertexNormals();mesh(g,thatch)
 put('rod',straw,0,7.448,0,.427,23.78,.492,0,0,pi/2)
 for(let i=-8;i<=8;i++){
 let x=i*1.444
 // Paired thatch retainers straddle the crown. The adjacent poles bear on the roll without sharing a centre line.
 for(let s of [-1,1]){
  let X=x+s*.037
  rod(poles,X,7.829,s*.218,X,7.704,s*.043,.071)
  rod(poles,X,7.704,s*.043,X,7.59,-s*.237,.071)
  rod(poles,X,7.59,-s*.237,X,3.973,-s*4.349,.071)
 }
 for(let j=-1;j<=1;j++)rod(rope,x-.087,7.742+j*.016,.021+j*.025,x+.087,7.742+j*.016,.021+j*.025,.017)
 }
}
