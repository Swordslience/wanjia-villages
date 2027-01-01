// A sculpted brick landscape. Draw its cutting depths, then form an actual continuous relief at a 5 mm pitch.
function sculpt(g,x,y,z,w,h){
 const N=1248,H=248,cn=document.createElement('canvas');cn.width=N;cn.height=H
 const c=cn.getContext('2d',{willReadFrequently:true})
 const tone=l=>'rgb('+l+','+l+','+l+')'
 function path(pts,a,lineWidth=0){
 c.beginPath();for(let [u,v] of pts)c.lineTo(u,v)
 if(lineWidth){c.strokeStyle=tone(a);c.lineWidth=lineWidth;c.stroke()}else{c.closePath();c.fillStyle=tone(a);c.fill()}
 }
 const rect=(u,v,r,d,a)=>{c.fillStyle=tone(a);c.fillRect(u,v,r,d)}
 function oval(u,v,a,b,t,l){c.fillStyle=tone(l);c.beginPath();c.ellipse(u,v,a,b,t,0,TA);c.fill()}
 rect(0,0,N,H,22);c.lineJoin='round';c.lineCap='round'
 for(let j=0;j<3;j++){
 const poly=[]
 for(let a=0;a<=N;a+=2){
 let b=68+46*j+fb(a*.009,10+j)*38+rr(-1.214,1.4)
 poly.push([a,b])
 }
 path([...poly,[N,H],[0,H]],56+27*j)
 for(let i=0;i<366;i++){
 let [u,v]=pick(poly),len=rr(13,46)
 path([[u,v],[u+6,v+7],[u+1,v+len*.48],[u+11,v+len]],floor(rr(41,87))+j*25,rr(1,5))
 }}
 function pine(x,y,dir,size,l){
 c.save();c.translate(x,y);c.scale(dir*size,size)
 function grow(u,v,r,a,d){
 let X=u+cos(a)*r,Y=v+sin(a)*r
 path([[u,v],[(u+X)*.5+rr(-6,6),(v+Y)*.5+rr(-4,4)],[X,Y]],l,1.4+d*d*.73)
 if(d>0){
 grow(X,Y,r*.71,a+rr(-.45,.34),d-1)
 grow(X,Y,r*.81,a+(d%2?-1:1)*rr(.45,1.14),d-1)
 }else{
 oval(X,Y,rr(11,25),7,-.11,l-16)
 for(let i=0;i<22;i++)oval(X+rr(-22,22),Y-rr(-2,8),rr(2,6),rr(1,4),rr(-1.2,1.2),l+floor(rr(-21,26)))
 }}
 grow(0,0,66,-1.03,4);c.restore()
 }
 function pavilion(X,Y,s,l){
 c.save();c.translate(X,Y);c.scale(s,s)
 rect(-78,0,156,9,l+22);rect(-84,9,168,5,l)
 rect(-58,-62,116,62,l-58)
 for(let j=-2;j<=2;j++){
 let x=j*31
 rect(x-4,-60,8,60,l+14)
 for(let k=0;k<6;k++)rect(x+3,-49+k*7,22,2,l-12)
 for(let k=0;k<4;k++)rect(x+5+k*6,-46,2,41,l-9)
 rect(x-7,-5,14,5,l+25)
 rect(x-9,-58,18,6,l+15)
 }
 rect(-73,-64,146,7,l+15)
 path([[-100,-73],[-53,-84],[-29,-108],[36,-108],[53,-84],[100,-73],[76,-61],[-75,-61]],l)
 for(let j=-15;j<=15;j++){
 path([[j*2.37,-105],[j*3.58,-82],[j*6,-68]],l+19,3)
 }
 for(let d of [1,-1]){
 path([[0,-67],[76*d,-65],[96*d,-72],[103*d,-84]],l+46,5)
 path([[0,-106],[37*d,-107],[44*d,-114]],l+48,5)
 }
 for(let j=-5;j<=5;j++)rect(j*15-2,-26,4,25,l+30)
 rect(-78,-23,156,4,l+30)
 c.restore()
 }
 for(let u of [118,248,472,710,895,991])pine(u,181,pick([-1,1]),rr(.48,.812),109)
 for(let [u,v,q] of [[782,116,.714],[640,162,1.07],[912,165,.67],[382,144,.756]])pavilion(u,v,q,150)
 for(let i=0;i<136;i++){
 let u=rr(0,N),v=194+fb(u*.011,.22)*14+rr(0,24)
 oval(u,v,rr(8,46),rr(4,17),rr(-.29,.29),floor(rr(87,164)))
 }
 for(let j=0;j<6;j++){
 let ps=[];for(let i=0;i<52;i++)ps.push([323+i*5,228-40*sin(i/51*pi)-j*4])
 path(ps,171+j*9,4)
 }
 for(let i=1;i<14;i++)rect(323+i*18,194-40*sin(i*18/255*pi),5,22,205)
 pine(13,211,1,1.187,186);pine(1246,247,-1,1.31,181);pine(1087,202,-1,.819,174)
 for(let u of [139,215,892,625,803,1141])pine(u,262,pick([-1,1]),.428,207)
 for(let i=0;i<145;i++)oval(rr(0,N),rr(231,249),rr(5,41),rr(4,9),rr(-.81,.71),floor(rr(116,227)))
 for(let k of [0,3,12]){c.strokeStyle=tone(212-k*4);c.lineWidth=k===12?3:6;c.strokeRect(k,k,N-2*k,H-2*k)}
 c.filter='blur(1.14px)';c.drawImage(cn,0,0)
 const data=c.getImageData(0,0,N,H).data
 function lift(u,v){return data[(min(N-1,max(0,floor(u)))+N*min(H-1,max(0,floor(v))))*4]/255}
 const surface=gridGeo(624,124,(u,v)=>{
 let a=u*N,b=v*H,L=lift(a,b)
 let s=(lift(a+8,b)+lift(a-8,b)+lift(a,b+8)+lift(a,b-8))*.25
 let ink=C(0x858785).multiplyScalar((.37+.64*L)*clamp(1.+(L-s)*1.94,.32,1.12)*rr(.91,1.093))
 return [(u-.5)*w,(.5-v)*h,L*.116+rr(-.00061,.00061),ink]
 },3,1)
 const mat=std(0xffffff,{vertexColors:true,roughness:.874,bumpMap:chisel,bumpScale:.006})
 let sc=mesh(g,surface,mat);sc.position.set(x,y,z)
}

