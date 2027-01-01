// X follows the contours, Z runs from the uphill lane to the river. Heights in metres.
const shore=x=>9.54+(.77*sin(.194*x)+1.04*sin(.08*x))*sm(5,22,abs(x))+sm(23,80,abs(x))*11*sin(x*.052)
const farBank=x=>shore(x)+20.6+2.9*cos(x*.112)
function land(x,z,kind=1){
 if(kind===0)return F-.62+.045*sin(x*.9)*sin(z)
 if(kind===2)return 1.32-.075*z+.09*fb(x*.5,z*.52)
 let r=shore(x),v=z-r+9.54,back=F-.66+.039*sin(x*1.06)*sin(v*.94)
 let slope=clamp((v-1.02)/8.52),edge=sm(4,9,v)
 let y=back-slope*4.54+(.12*fb(x*.71,z*.56)+.07*sin(x*3+z))*sm(1.1,3,v)
 if(v>9.54)y-=min(3.3,(v-9.54)*.82)
 if(v<-7.1)y+=(-7.1-v)*.438+sm(-7.1,-18,v)*(1.03*fb(.077*x,.088*z)+.36*fb(.3*x,.38*z))
 y+=sm(6,12,abs(x))*sm(12,2,v)*(.36*fb(x*.124,v*.091)+sm(-1,-14,v)*1.26)
 if(z>r+9){let a=z-farBank(x);y=max(y,a*.6+sm(0,10,a)*(2*fb(x*.086,z*.08)+.85*fb(x*.24,z*.28))-.1)}
 return y
}
const bed=pbr('fc_grass',.87,.84,.84);bed.vertexColors=true;bed.side=T.DoubleSide
function earth(g,x0,x1,z0,z1,nx,nz,kind=1){
 let geo=gridGeo(nx,nz,(u,v)=>{
  let x=mix(x0,x1,u),z=mix(z0,z1,v),h=land(x,z,kind),n=fb(x*.31,z*.31),a=sm(-.3,.56,n+noise(x*1.6,z*1.6)*.28)
  let sc=kind===1?sm(-.25,1.25,h):.87
  let tint=C(0x614837).lerp(C(0x929641),a).lerp(C(0x504031),1-sc)
  if(z<-3&&z>-7&&abs(x)<8)tint=C(0x91785e)
  let dark=sm(10,7,abs(x))*sm(10,8,z)*sm(-5,-4,z)*sm(-.6,1.2,x+sm(4,1,z)*8)
  return [x,h,z,tint.multiplyScalar((1.2+n*.22)*(1-.56*dark))]
 },(x1-x0)/3.1,(z1-z0)/3.1)
 let o=mesh(g,geo,bed,false);o.userData.once=true;return o
}
earth(hills,-11,11,-10,14,142,156)
for(let [a,b] of [[-105,-11],[11,105]])earth(hills,a,b,-10,14,219,78)
earth(hills,-105,105,-90,-10,245,113);earth(hills,-105,105,14,104,276,149)
const supports=[]
for(let z of [-4.36,-3.22,.43,1.68])for(let x of [-5.85,-4.9,-1.73,1.73,4.83,5.88])supports.push([x,z])
for(let z of [3.18,5.27,7.34,8.59])for(let x of [.59,1.73,3.27,4.83,5.88])supports.push([x,z])
function base(kind){
 clearGroup(foot)
 for(let [x,z] of supports){
  let y=land(x,z,kind),t=F-.31,hh=min(.205,(t-y)*.62),top=y+hh
  box(foot,rock,x,y+hh*.5-.184,z,.505,hh+.386,.495,cr(0xeae7dd,1.4,2.05),rr(-.08,.08),true)
  box(foot,slate,x,top-.015,z,.39,.06,.39,0xc8c4b9,0,true)
  let h=t-top
  pole(foot,x,top+h/2,z,.242,h+.036,cr(0xdfc7aa,.64,1.15))
  if(h>.75){pole(foot,x,top+h*.06,z,.245,h*.12,0x766256);wood(foot,x,t-.24,z,.27,.165,.29,0xb59887)
  if(x===.59||x===5.88){let sign=x<1?1:-1
  plank(foot,[x,top+h*.52,z],[x+sign*min(1.08,h*.45),t,z],.132,shadeWood,.163)}}
  if(kind===1)ao(foot,x,y+.05,z,1.14,1.08)
 }
 for(let z of [1.68,3.18,5.27,7.34,8.59]){
  let y=land(3.27,z,kind);if(F-y<1.18)continue
  wood(foot,3.245,F-.32-(F-y)*.31,z,5.86,.155,.15,cr(0xab9484))
 }
 for(let x of [.59,1.73,3.27,4.83,5.88]){
  if(kind!==0)plank(foot,[x,F-.71,1.68],[x,F-.32-(F-land(x,8.59,kind))*.31,8.69],.123,0xab9484)
 }
 flush()
}
base(1)
function stoneWalk(){
 for(let i=-10;i<11;i++)for(let j=0;j<3;j++){let x=(i+(j%2)*.5)*.78,z=-5.18-j*.595
  box(hills,slate,x,4.573+rr(-.015,.012),z,.77,.149,.58,cr(0xb5bab6),rr(-.012,.012),true)}
 for(let j=0;j<3;j++)box(hills,slate,0,4.62+j*.18,-4.95+j*.31,2.48,.28,.36,0xb7b5a9,0,true)
 for(let i=0;i<26;i++){
  let z=9.64-i*.321,y=.164+i*.195
  box(hills,slate,-3.86+.16*sin(i*.3),y-.334,z,1.84+rr(-.085,.085),.69,.36,cr(0x9e9b86),rr(-.014,.014),true)
 }
 for(let i=0;i<8;i++)for(let j=0;j<2;j++){
  let x=-4.58+i*.62,z=9.97+j*.49;box(hills,rock,x,-.18,z,.61,.58,.49,cr(0xbeb9a6,1,2),0,true)
 }
}
stoneWalk()
for(let k=0;k<2;k++){let w=k?10.42:12.04,d=k?6.96:6.28,z0=k?1.76:-4.52,x0=k?.47:-6.02
 if(k)w=5.57
 let n=Math.ceil(w/.234)
 for(let i=0;i<n;i++)wood(deck,x0+(i+.5)*w/n,F-.054,z0+d/2,w/n-.004,.105,d,cr(0xffeddd,.77,1.16))
 for(let j=0;j<=Math.ceil(d/.53);j++){let z=z0+j*d/Math.ceil(d/.53);wood(deck,x0+w/2,F-.18,z,w+.09,.16,.144,cr(0xbcaa99))}
 for(let x of (k?[.59,1.73,3.27,4.83,5.88]:[-5.85,-4.9,-1.73,1.73,4.83,5.88]))wood(deck,x,F-.308,z0+d*.5,.223,.246,d+.24,cr(0xc6ac95))
 for(let z of [z0,z0+d]){wood(deck,x0+w/2,F-.148,z,w+.085,.278,.13,cr(0xdfbe98));wood(deck,x0+w/2,F-.058,z+.012,w+.112,.052,.16,edged)}
}
for(let x of [-4.9,-1.73,1.73,4.83])for(let z of [-3.22,.43]){pole(posts,x,F+2.472,z,.257,4.99,cr(0xfddec6));wood(posts,x,F+2.94,z,.295,.235,.347,warm)}
for(let x of [-4.9,-1.73,1.73,4.83]){
 for(let y of [2.91,4.74])wood(posts,x,F+y,-1.39,.178,.228,6.32,0xcbb49c)
}
for(let z of [-3.22,.43])for(let y of [2.91,4.78])wood(posts,0,F+y,z,11.71,.205,.184,shadeWood)
for(let x of [1.73,4.83]){
 for(let z of [1.68,3.18,5.27,7.34]){
  pole(posts,x,F+2.46,z,.225,4.93,cr(0xffe8d0))
  for(let y of [2.91,4.67])wood(posts,3.28,F+y,z,5.47,.204,.164,shadeWood)
 }
 for(let y of [2.91,4.67])wood(posts,x,F+y,4.47,.177,.208,7.81,shadeWood)
}
for(let [x,z] of supports)if((z===-4.36||z===1.68||x===.59||x===5.88||x===-5.85||z===8.59)&&!(z===1.68&&x>1&&x<5)){
 pole(posts,x,F+1.54,z,.162,3.1,cr(0xe9c1a2))
 for(let a of [.09,.94,2.62,2.89])pole(posts,x,F+a,z,.199,.073,0xe2b985,oct)
}

