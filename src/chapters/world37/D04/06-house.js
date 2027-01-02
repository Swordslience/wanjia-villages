const shadowSpan=18.84,fogValue=.0082,duration=12
const ribsG=group('九道拱束'),linesG=group('纵向联结'),skinG=group('外层叠席'),endsG=group('透光端墙'),seatsG=group('客席和咖啡具'),baseG=group('铺席')
const amberReed=white(surface('timber',0xe5ae69,.31,1.173,.341),1.39)
const darkerReed=mat(0x8b5324),lightReed=mat(0xf1cc88),cordReed=mat(0x623517)
const braid=art(1024,1024,(c,w,h)=>{
 c.fillStyle='#764522';c.fillRect(0,0,w,h)
 for(let i=0;i<128;i++){
 let x=i*8,a=between(.78,1.09)
 for(let j=0;j<32;j++){
 let y=j*32,k=(Math.floor(i/3)+j)%2
 c.fillStyle='hsl('+between(33,40)+' 54% '+(a*(k?57:66))+'%)';c.fillRect(x,y,7.8,32)
 c.fillStyle='#fff3ad69';c.fillRect(x+1,y,1.2,32)
 c.fillStyle='#6533057a';c.fillRect(x+6,y,1,32)
 if(k){c.fillStyle='#49260e8f';c.fillRect(x,y+12,8,9);c.fillStyle='#edbb6b';c.fillRect(x,y+11,8,6);c.fillStyle='#ffda8a';c.fillRect(x,y+11,8,1.5)}
 }
 }
 for(let i=0;i<12044;i++){c.fillStyle=rand()>.5?'#ffeca633':'#7c412424';c.fillRect(rand()*w,rand()*h,1,rand()*22)}
})
braid.map.wrapS=braid.map.wrapT=T.RepeatWrapping
braid.bumpMap=braid.map;braid.bumpScale=.016
function vault(t,z,r=0){
 let a=t*pi*.5
 return [(3.493+r)*sin(a),(5.805+r)*cos(a),z]}
function archFrame(z,index){
 pathStick(samples(56,t=>vault(2*t-1,z)),.341,amberReed)
 for(let k=0;k<22;k++){
 let a=tau*k/22
 pathStick(samples(46,t=>{let b=a+.22*sin(t*9+index)
 return vault(2*t-1,z+.168*cos(b),.172*sin(b))}),.054,pick([lightReed,amberReed,straw,twine]))}
 for(let j=-10;j<=10;j++){
 let t=j*.096
 for(let k=-1;k<=1;k++)pathStick(samples(17,u=>vault(t+.0039*k,z+.212*sin(u*tau),.224*cos(u*tau))),.028,k?darkerReed:twine)}
}
function enclosure(){
 layer(ribsG,()=>{for(let j=-4;j<=4;j++)archFrame(j*1.89,j)})
 layer(linesG,()=>{
 for(let j=-20;j<=20;j++){
 let t=j/20
 for(let k of [-1,0,1])rod(k?straw:lightReed,...vault(t+k*.005,-7.87,.25),...vault(t+k*.005,7.87,.25),.076)
 for(let j=-4;j<=4;j++)for(let s of sides)rod(cordReed,...vault(t-.014,1.89*j+s*.132,.321),...vault(t+.014,1.89*j-s*.132,.318),.029)
 }
 })
 layer(skinG,()=>{
 for(let j=-4;j<4;j++){
 let z0=j*1.98
 geoSheet(braid,100,14,(u,v)=>{
 let t=u*2-1,z=z0+2.011*v,r=.337-.047*sin(pi*v)+.024*sin(z*2+u*54)+.009*sin(174*u+z)
 return [...vault(t,z,r),u*9.5+j*.3,v*1.3,.819+.143*cos(v*tau)+.052*sin(u*46+z)]})
 for(let d of [0,.028,.063])pathStick(samples(70,t=>vault(2*t-1,z0+d,.387)),.036,d?straw:cordReed)
 for(let s of sides)for(let i=0;i<75;i++){
 let t=between(.922,.98)*s,z=between(z0,z0+2)
 rod(pick([straw,amberReed,twine]),...vault(t,z,.403),...vault(s,z+.038,.421),.024)}
 }
 for(let s of sides)for(let i=1;i<=6;i++){
 let t=s*(i*.146-.057);pathStick(samples(36,u=>vault(t+.002*sin(u*11),mix(-8.08,8.08,u),.409)),.045,darkerReed)}
 })
}
function screenWall(s){
 let z=s*7.807
 function height(x){return 5.848*Math.sqrt(max(0,1-x*x/12.307))}
 function start(x){return s>0&&abs(x)<.869?2.41+.57*(1-abs(x)/.869):0}
 for(let i=-60;i<=60;i++){
 let x=i*.057,h=height(x),y=start(x)
 if(h<y)continue
 let open=abs(x)<2.721&&abs(x)>.956&&i%2===0
 if(open){
 post(twine,x,.396,z,.055,.792)
 post(straw,x,(h+min(h,3.084))*.5,z,.058,max(.01,h-3.084))
 }else post(pick([straw,twine,amberReed,lightReed]),x,(y+h)/2,z,.055,h-y)
 }
 for(let j=1;j<19;j++){
 let y=j*.308,X=3.47*Math.sqrt(1-(y/5.834)**2)
 for(let dir of sides){
 let x=s>0&&y<3.025?.867:0
 if(X>x)for(let face of sides)rod(j%5?straw:cordReed,x*dir,y,z+face*.048,dir*X,y,z+face*.048,j%5?.043:.078)
 }}
 for(let dir of sides){
 for(let x of [.953,1.84,2.70]){
 let h=height(x)
 post(amberReed,x*dir,h/2,z,.135,h)
 for(let i=0;i<h-.02;i+=.305)wrapJoint(dir*x,i,z,.169,3)}
 for(let face of sides){
 let off=z+face*.096
 for(let j=0;j<3;j++)for(let n=0;n<4;n++){
 let x=dir*(1.164+.431*n),y=1.16+j*.769
 pathStick([[x,y-.381,off],[x+.216,y,off],[x,y+.381,off],[x-.216,y,off],[x,y-.381,off]],.046,darkerReed)
 ball(twine,x,y+.38,off,.082)}
 for(let j=0;j<=6;j++){
 let y=3.169+j*.315,w=(6-j)*.31+.237
 pathStick([[-w,y,off],[0,y+.736,off],[w,y,off]],.069,j%2?darkerReed:twine)}
 }
 if(s===1){
 for(let i=0;i<4;i++){
 let x=(.823+.056*i)*dir
 post(lightReed,x,1.235,z+.12,.074,2.47)
 rod(amberReed,x,2.425,z+.12,0,2.981+.053*i,z+.12,.081)
 }
 for(let i=0;i<6;i++)box(cordReed,dir*.904,.16+i*.414,z+.127,.243,.048,.109)
 }}
 pathStick(samples(68,t=>vault(2*t-1,z+s*.086,.029)),.257,amberReed)
 for(let j=-19;j<=19;j++)pathStick(samples(12,u=>vault(j*.051,z+s*.086+.14*sin(u*tau),.029+.143*cos(u*tau))),.037,darkerReed)
}
function hospitality(){
 layer(baseG,()=>{
 box(silt,0,-.087,0,7.154,.148,15.831)
 for(let i=-3;i<=3;i++)box(braid,i,.003,0,.998,.018,15.51)
 })
 layer(seatsG,()=>{
 for(let j=-2;j<=2;j++)carpet(0,.014,j*2.949,3.263,2.938,[vermilion,ochre,lapis])
 for(let s of sides){
 for(let j=-4;j<=4;j++){
 let z=j*1.576,m=j%2?rust:vermilion
 put('soft',m,2.533*s,.127,z,1.158,.216,1.569)
 put('soft',m,3.044*s,.499,z,.338,.77,1.551,0,0,-s*.218)
 for(let h of [.359,.642])box(ochre,2.853*s,h,z,.032,.031,1.481,0,0,-s*.233)
 for(let k of [-1,1])put('soft',j%3?indigo:lapis,2.724*s,.472,z+.34*k,.325,.49,.613,.081,0,-s*.32)
 for(let i=0;i<8;i++)box(i%2?twine:ink,1.944*s,.169,z-.684+i*.195,.013,.092,.092,.785)
 }
 fence(2.552*s,0,1.202,14.251)
 ao(2.54*s,.023,0,2.711,16)
 for(let z of [-4.22,0,4.22])lampAt(1.693*s,.029,z,3.1)
 }
 for(let z of [-4.479,0,4.479])reflectLight(0,3.21,z,3.761,7.74)
 place(-1.268,.067,2.754,.38,()=>{
 post(brass,0,.034,0,.909,.053);wrapJoint(0,.059,0,.903,2)
 for(let i of [-1,1]){
 let x=i*.158,h=i===-1?.452:.358
 vessel(x,.057,-.108,h,1,brass)
 put('cone',brass,x,h+.063,-.108,.139,.117,.139);ball(brass,x,h+.143,-.108,.051)
 pathStick([[x,.212,-.19],[x,.203,-.31],[x,.379,-.308],[x,.379,-.144]],.028,bronze)
 pathStick([[x,.221,-.043],[x,.269,.064],[x,h+.016,.136]],.044,brass)}
 for(let i=-1;i<=1;i++)vessel(i*.122,.063,.244,.043,3,chalk)
 fence(0,0,.92,.92)
 })
 })
}
function build(){
 focusPoint.set(0,2.273,0);enclosure()
 layer(endsG,()=>sides.forEach(screenWall));hospitality()
 layer(outside,marsh);flush();skinG.children.forEach(o=>{o.material=o.material.clone()})
}
const isStreet=(x,z)=>abs(z)>7.913||abs(x)>3.8,walkHeight=()=>0,eye=()=>1.558
function free(x,z){
 if((abs(x)>3.84&&z>12.62)||!clearPath(x,z)||z>13.687||z< -9.188||abs(x)>5.25)return false
 if(z>8.484||z< -8.442||abs(x)>4.21)return true
 if(z>7.218)return abs(x)<.583
 if(z< -7.194)return false
 return abs(x)<2.81}
function where(x,z){return isStreet(x,z)?'水岸':z>6.611?'门下':z< -4.21?'端墙':z>2.13?'迎客处':'坐席之间'}