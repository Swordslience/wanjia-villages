const gateBase=-.081,low=-4.95,sideBase=-.052
function lowerHeight(z){return mix(gateBase,low,clamp((z-10.64)/9.54))}
function upperHeight(z){return mix(sideBase,topY,clamp((7.16-z)/9.6))}
function flight(g,x,z,y,dest,width,length,n){
 const tread=length/n,dh=(y-dest)/n
 for(let i=0;i<n;i++){
 let Z=z+tread*(i+.5),h=y-i*dh
 box(g,brick,x,(h+6.5)/2-6.674,Z,width,h+6.5,tread+.009,0xd0b18e)
 for(let j=0;j<2;j++){
 let l=j?-.2:.2,sw=width/2
 box(g,slate,x+(j?1:-1)*sw/2+.065*sin(i*5),h-.084,Z,sw+(j?-1:1)*.13*sin(i*5)-.007,.172,tread+.005,cr(0xd4ac85,.84,1.12),null,true)}
 for(let s of [-1,1]){
 let X=x+s*(width/2+.174)
 box(g,brick,X,(h+6.71)*.5-6.5,Z,.345,h+6.71,tread+.013,cr(0xd4b099))
 box(g,slate,X,h+.23,Z,.402,.12,tread+.014,cr(0xd2ac86),null,true)
 }}
}
flight(stairs,0,10.64,gateBase,low,3.15,9.54,27)
flight(stairs,-8.38,-2.44,topY,sideBase,1.845,9.6,32)
box(stairs,pave,-8.33,-.249,8.725,2.54,.385,3.14,0xdfbc96)
box(stairs,brick,-8.355,-3.603,8.617,2.506,6.349,3.33,0xb7977d)
box(stairs,brick,-8.355,.161,10.103,2.534,.475,.339,0xdec1a1)
box(stairs,slate,-8.355,.43,10.103,2.589,.118,.399,0xd5b495)
box(stairs,brick,-9.434,.191,8.57,.359,.476,3.17,0xdaba9d)
box(stairs,pave,-8.27,topY-.123,-4.35,2.704,.245,3.92,0xecd0a8)
box(stairs,earth,-8.28,.017,-4.71,2.705,10.82,4.51,0xc69364)
box(stairs,brick,-7.113,1.932,.051,.363,6.871,5.11,tan)
box(stairs,brick,-7.113,2.76,-7.146,.36,5.54,3.42,tan)
box(stairs,brick,-7.1,-1.225,4.467,.379,2.468,3.86,tan)
box(stairs,slate,0,low-.144,22.22,21.58,.281,4.19,0xccaa89)
box(stairs,earth,0,-2.714,4.834,4.02,5.09,10.67,tan)
for(let s of [-1,1]){
 const X=4.576*s
 for(let j of [-1,1]){
 const x=X+1.327*j,k=.578
 structuralBay(stairs,x,low+.04,10.57,k,false,true)
 shutters(stairs,x,low+.04,10.57-.38*k,k,false,false,distantLit)
 }
 box(stairs,brick,X,-1.158,10.401,5.464,2.18,.38,0xcba386)
 stonework(stairs,X,-2.225,10.61,5.452,2.071,.234,.298)
 box(stairs,brick,X,-2.738,4.605,5.385,5.142,9.861,0xceae85)
 box(stairs,brick,X,low-.336,13.63,5.42,.716,6.543,0xdbae89)
 box(stairs,brick,X,low-1.643,13.23,5.413,2.661,7.468,0xb28a62)
 box(stairs,pave,X,low-.084,13.218,5.414,.166,6.703,0xd9be9b)
 stonework(stairs,X,low-.1,16.434,5.287,.907,.319,.279)
}
stonework(stairs,7.23,-5.16,5.163,10.704,5.36,.642,.384,-pi/2)
stonework(stairs,-7.29,-5.16,8.94,3.18,4.958,.534,.351,pi/2)
const simpleWindow=paint(512,(c,n)=>{
 c.fillStyle='#6e4c37';c.fillRect(0,0,n,n)
 c.fillStyle='#ffd7a2';c.fillRect(0,0,n,351)
 c.fillStyle='#372219'
 for(let j=0;j<21;j++)c.fillRect(j*25,0,6,354)
 for(let j=0;j<14;j++)c.fillRect(0,j*26,n,6)
 for(let i of [4,142,345,486])c.fillRect(i,0,21,n)
 for(let i of [211,325,345,489])c.fillRect(0,i,n,14)
 c.fillStyle='#85603f';c.fillRect(164,234,181,278)
 for(let j=0;j<12;j++){c.fillStyle=j%2?'#412d20':'#94694b';c.fillRect(164+j*15,238,3,274)}
 c.fillStyle='#2f2019';c.fillRect(246,232,14,278);c.fillRect(164,414,178,9)
})
const litFar=flat(0xffffff,{map:simpleWindow,emissive:0xffa443,emissiveMap:simpleWindow})
const nearFar=flat(0xedcfbb,{map:simpleWindow})
function row(g,X,Y,Z,num,k,level=0){
 let W=num*bay*k
 for(let i=0;i<num;i++){
 let x=X+(i-(num-1)*.5)*bay*k
 structuralBay(g,x,Y,Z,k,false,level===2)
 let bright=rand()<.45
 if(level===2)shutters(g,x,Y,Z-.368*k,k,false,false,bright?distantLit:paper)
 else {
 box(g,bright?litFar:nearFar,x,Y+k*1.844,Z-k*.395,3.6*k,3.746*k,.086,cr(0x8e765a,.62,1.34))
 for(let j of [-1,1])if(level||rand()>.75)box(g,clay,x+j*.704*k,Y+1.152*k,Z-.34*k,.131*k,1.623*k,.03,flagInk)
 if(level)voussoirs(g,x,Y,Z,k,false)
 if(level&&i===0)lantern(g,x+1.82*k,Y+3.578*k,Z+.45,.815)
 }}
 roof(g,X,Y+4.945*k,Z-.06,W+.677,level===2?1.87:1.237*k,.676*k,false,level===2,cr(0xb0a599))
 box(g,brick,X,Y+4.467*k,Z-1.199,W,.698*k,2.479,0xe0af86)
 box(g,slate,X,Y+4.845*k,Z-.864,W+.19,.103,2.1,0xb59f86)
 if(level===2||level&&X>0)balustrade(g,X,Y+4.87*k,Z-.439,W)
}
row(upper,0,topY,-8.906,3,1.009,2)
box(upper,earth,0,topY+2.344,-13.422,14.118,4.828,5.344,tan)
stonework(upper,6.831,topY,-4.529,8.788,1.22,.347,.281,pi/2)
stonework(upper,-6.815,topY,-1.357,2.42,1.19,.363,.269,pi/2)
gateway(upper,-8.41,topY,-5.798,2.963,false)
box(upper,slate,0,topY+4.82,-12.08,14.21,.204,6.1,0xb59777)
for(let j=0;j<6;j++)crock(upper,4.34+.42*(j%3),topY,-1.59-floor(j/3)*.625,rr(.69,.97),cr(0x72412b))
const plots=[]
// Each outer doorway gives onto a landing. The adjacent lane follows the
// wall down to the roof level of the next terrace, rather than ending in air.
function outerLane(g,x,y,z,w,off,detail,num){
 const s=off<0?1:-1,X=x+off,H=y-.028,land=1.514,W=.51*w+abs(off)-land
 const change=[1.39,2.92,.95,1.392,1.42,2.15,.979][num-1]||1.472+1.13*sin(num*3.71)**2
 const n=Math.ceil(change/.19),pitch=min(.368,W*.729/n)
 const spanDepth=detail?1.484:1.132,edge=z+spanDepth
 const col=num%3?0xb49982:0xc2a789
 function part(start,l,h,c,wall){
 const q=X+s*(start+.5*l),d=spanDepth
 box(g,brick,q,h-4.49,z+d*.5-.059,l+.004,8.758,d+.147,col)
 box(g,slate,q,h-.128,z+d*.5,l+.012,.25,d+.138,c)
 if(wall){
 box(g,brick,q,h+.213,edge-.083,l+.002,.451,.264,tan)
 box(g,slate,q,h+.456,edge-.079,l+.04,.09,.319,0xb7a087)
 }}
 let along=w*.5-abs(off)+.141
 part(-along,along+land,H,0xe3b995,true)
 for(let i=0;i<n;i++)part(land+i*pitch,pitch,H-change*(i+1)/n,i%3===1?0xf7d6aa:0xdfbfa0,false)
 part(land+n*pitch,W-n*pitch,H-change,0xc4a891,true)
 const A=X+s*land,B=A+s*n*pitch
 span(g,brick,[A,H-.039,edge-.102],[B,H-change-.039,edge-.102],.44,tan,cube,.264)
 span(g,slate,[A,H+.147,edge-.102],[B,H-change+.147,edge-.102],.103,0xdab487,cube,.308)
 for(let a of [A,B]){
 let h=H-(a===A?0:change)
 box(g,brick,a,h+.331,edge-.061,.321,.686,.362,0xcaa688)
 box(g,slate,a,h+.652,edge-.061,.374,.104,.39,0xd9bc9e)
 }
 for(let j of [-1,1]){
 wood(g,X+j*.526,H+1.17,z+.009,1.034,2.25,.09,num%2?0x935b43:0xcc9077)
 for(let v of [.366,1.85])wood(g,X+j*.53,H+v,z+.085,1.004,.092,.056,0x9f694f)
 box(g,iron,X+j*.155,H+1.03,z+.103,.085,.164,.085,0xc79f72)
 if(detail&&num%3!==0)box(g,clay,X+j*.986,H+1.14,z+.249,.154,1.748,.037,flagInk)
 }
 if(num%2===1){
 wood(g,X,H+2.264,z+.067,2.09,.288,.144,0x78452a)
 box(g,clay,X,H+2.278,z+.16,.94,.249,.028,0x781511)
 }
}
function estate(x,y,z,count,k,depth,detail=0,winged=false){
 let w=bay*count*k
 plots.push({x,y,z,w,depth})
 let g=village
 box(g,brick,x,y-7.19,z+depth*.5-.3,w+.63,14.09,depth+.68,cr(0xcc9f79))
 box(g,brick,x,y-3.36,z+depth-.064,w+.575,6.63,.383,cr(0xdbb090))
 box(g,pave,x,y-.1,z+depth*.5,w+.56,.191,depth+.06,cr(0xe2bf94))
 let soil=cr(0xf4cc98)
 box(g,earth,x,y-1.055,z-4.4,w,2.107+9.3*k,5.31,soil)
 row(g,x,y,z,count,k,detail)
 if(detail===1){
 if(x>0)stonework(g,x,y-2.611,z+depth+.123,w+.61,2.42,.287,.36)
 for(let j=0;j<count;j++)box(g,brick,x+w*(.47-.909*j/(count-1)),y-1.84,z+depth+.171,.52,4.03,.48,0xe7ba93)
 }
 if(winged){
 let width=.66*depth,xx=x+w/2-1.22
 box(g,brick,xx,y+1.372,z+depth*.522,2.422,2.842,width,cr(tan))
 box(g,brick,xx,y+2.944,z+depth*.522,1.09,1.01,width,0xc19a81)
 const b=placeGroup(g,'边厢',xx,y,z+depth*.522,pi/2)
 roof(b,0,3.674,0,width+.43,1.69,.845,true,false)
 }
 let gateAt=pick([-1,1])*(w*.28)
 for(let s of [-1,1]){
 let l=w/2-1.12+s*-gateAt
 box(g,brick,x+gateAt+s*(1.116+l*.5),y+.677,z+depth-.18,l,1.39,.373,cr(tan))
 box(g,slate,x+gateAt+s*(1.116+l*.5),y+1.42,z+depth-.18,l+.065,.114,.46,tan)
 box(g,brick,x+s*(w*.5),y+.87,z+depth*.5,.348,1.784,depth,cr(tan))
 }
 const gateOn=count>2||rand()>.48
 if(gateOn){
 box(g,timber,x+gateAt,y+1.094,z+depth-.152,2.264,2.264,.278,0x75432b)
 for(let j of [-1,1])box(g,brick,x+gateAt+1.104*j,y+1.231,z+depth-.144,.452,2.546,.761,tan)
 roof(g,x+gateAt,y+3,z+depth-.182,3.316,1.033,.481,true,false)
 outerLane(g,x,y,z+depth+.016,w,gateAt,detail,plots.length)
 }else{
 box(g,brick,x+gateAt,y+.676,z+depth-.18,2.268,1.39,.377,0xceaf8a)
 box(g,slate,x+gateAt,y+1.42,z+depth-.18,2.304,.114,.46,tan)
 }
 if(rand()>.45)box(g,brick,x+w*.27,y+5.879*k,z-2.83,.47,2.62,.525,tan)
}
for(let a of [
 [-16.98,-3.56,8.13,3,.918,7.5,1,true],[16.67,-2.09,6.35,3,1,8.63,1,true],
 [17.83,3.66,-3.7,4,.94,7.3,1,false],[-16.81,2.29,-3.26,3,.947,7.96,1,false],
 [15.54,9.65,-15.16,3,1.01,8.5,1,true],[-18.79,9.065,-14.93,4,.989,7.939,1,true],
 [-1.77,11.33,-17.84,3,.879,6.32,1,false],[-6.12,16.872,-26.2,4,.994,6.84,0,true],
 [13.926,16.89,-26.8,4,.886,7.14,0,true],[2.99,22.65,-35.7,3,1.01,7.4,0,true],
 [-20.25,20.31,-34.2,3,.94,8.3,0,false]
])estate(...a)
for(let side of [-1,1])for(let i=0;i<3;i++){
 let x=side*(34+i*18)
 for(let j=0;j<6;j++){
 let z=16-j*10.71+rr(-1.75,1.25)-2.35*i
 if(rand()<.26)continue
 estate(x+rr(-1,1.45),-z*.55+rr(-1.8,1.8),z,pick([2,3,3,4]),rr(.81,.941),rr(5.61,8.37),0,rand()>.52)
 }}
function land(x,z){
 let X=abs(x),d=hyp(x,z),k=sm(25,73,d),e=sm(65,112,d)
 let h=max(-15,-.538*z)+fb(.078*x,.061*z)*(1.75+2.61*k)+fb(.29*x,z*.32)*.521+.09*noise(x*1.47,z*1.71)
 h-=4.1*sm(8,12,X)*(1-sm(11,16,X))
 h=mix(h,-16+fb(x*.026,z*.015)*7+12*noise(x*.021,z*.016),e)
 if(X<12&&z>-18&&z<26){
 const q=X<7.3?z<-9?5.39:z<0?-.7:z<10.24?-.47:z<16.71?-5.13:low-.039:
 x<0?z<-5.5?4.92:z<7.2?upperHeight(z)-.236:z<10.47?-.53:low-.143:z<.51?-.274:z<10.4?-.837:low-.137
 let f=sm(8.84,11.9,X)
 if(x<0)f=sm(9.64,11.82,X)
 h=mix(h,min(h,q),sm(-18,-10.62,z)*(1-f))
 if(z>10.38)h=mix(h,low-.242+.106*fb(x,z),sm(10.38,11.57,z)*(1-sm(23.77,25.99,z))*(1-sm(8.52,11.95,X)))
 }
 if(hyp(x*.56,z-22)<11.6)h=mix(h,low-.074+.104*fb(x,.47*z),1-sm(6.52,11.6,hyp(x*.56,z-22)))
 let limit=Infinity
 for(let p of plots){
 let b=max(abs(p.x-x)-p.w*.5,p.z-z-1.46,z-p.z-p.depth)
 if(b<6.4&&z>p.z&&abs(x)>9.94)h=mix(h,max(h,p.y-2.72-abs(fb(x*.167,z*.121))*1.34-.86*max(0,b)),(1-sm(1.21,6.4,b))*sm(9.94,12.096,abs(x))*sm(0,2,z-p.z))
 if(b<1.53)limit=min(limit,p.y-.236+4.9*sm(.27,1.53,b))
 }
 // The low street slab spans X ±10.79 and Z 20.125–24.315. Keep the terrain under its bed.
 const edge=Math.max(X-10.79,Math.abs(z-22.22)-2.095)
 if(edge<.92)h=mix(Math.min(h,low-.117),h,sm(.19,.92,edge))
 return min(h,limit)
}
const field=pbr('M14',1.84,.57)
field.vertexColors=true;field.side=T.DoubleSide
function terrain(){
 for(let s of [-1,1]){
 let g=gridGeo(296,276,(u,v)=>{
 let x=s*143*u**1.53,z=147*Math.sign(v-.5)*pow(abs(2*v-1),1.4),h=land(x,z),k=sm(-.44,1.034,fb(.12*x,.17*z))
 let col=C(0xd79658).lerp(C(0x74763c),.83*k).multiplyScalar(.88+.117*fb(.57*x,.47*z))
 return [x,h,z,col]
 })
 let a=g.attributes.position,uv=g.attributes.uv
 for(let i=0;i<a.count;i++)uv.setXY(i,a.getX(i)*.29+a.getY(i)*.091,a.getZ(i)*.26+a.getY(i)*.113)
 mesh(hills,g,field,false)
 }}
terrain()

