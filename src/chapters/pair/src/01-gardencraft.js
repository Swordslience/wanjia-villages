const gardenTimber=mat(0xab9987,{map:map('fc_bark_diff',true),roughness:.95})
const limbs=[]
function barkTube(points,first,last,count,sides,rootFlare=false){
 const curve=new T.CatmullRomCurve3(points),len=curve.getLength()
 const tmp=new T.TubeGeometry(curve,count,1,sides,false),pos=tmp.attributes.position,uv=tmp.attributes.uv,norm=tmp.attributes.normal
 let cumulative=0
 for(let j=0;j<=count;j++){
 const k=j/count,c=curve.getPointAt(k),diam=mix(first,last,k)
 for(let i=0;i<=sides;i++){
 const a=tau*i/sides,ind=j*(sides+1)+i
 const grain=.041*sin(a*4+.4*k)+.028*sin(a*7-.86*k)+.023*sin(k*22+a*3)
 const butt=rootFlare?Math.pow(1-k,13)*(.39+.207*cos(6*a)):.017*sin(a*5)
 const r=diam*(1+butt+grain)/2
 pos.setXYZ(ind,c.x+r*norm.getX(ind),c.y+r*norm.getY(ind),c.z+r*norm.getZ(ind))
 uv.setXY(ind,Math.max(.32,first*PI)*i/sides,k*len*.783)
 }}
 tmp.computeVertexNormals();tmp.clearGroups();limbs.push(tmp)
}
function rootBark(v,q,w,lv){
 const mid=v.clone().lerp(q,.47)
 mid.y+=w*.37;mid.x+=w*.33*sin(v.y*4.17);mid.z+=w*.23*cos(v.x*5.745)
 const delta=q.clone().sub(v).normalize()
 barkTube([v.clone().addScaledVector(delta,-w*.25),mid,q.clone().addScaledVector(delta,w*.19)],w,lv===0?w*.35:w*.727,lv?6:4,lv===2?13:8)
}
function flushTrunks(){
 const joint=mergeGeometries(limbs,false);mesh(joint,gardenTimber);limbs.length=0
}
function crag(x,z,h,y){
 // Eroded mass with smooth stratification and separate mineral and moss tints.
 const g=new T.SphereGeometry(1,132,90),pos=g.attributes.position,C=[]
 const v=new T.Vector3(),c=new T.Color(),moss=new T.Color(0x4f532e)
 for(let i=0;i<pos.count;i++){
 v.fromBufferAttribute(pos,i);let {x:a,y:b,z:d}=v
 const u=.722*a-.43*d,vv=.718*d+.67*a,l=b+.21*vv+.088*sin(3*u)
 let a1=.218*sin(5*l+2*u+h)+.168*cos(7*vv+3*b+2*h)
 let fissure=Math.abs(sin(7*u+1.13*sin(4*vv+b)-1.21*l))
 let worn=.056*sin(9*l+5*a+3*h)*sin(8.8*vv-b)+.035*cos(14*u+4*b)*sin(18*l)+.011*sin(43*a+21*b)*cos(27*d+44*b)
 let groove=.166*Math.pow(1-fissure,3.8)
 const r=1+a1+worn-groove
 pos.setXYZ(i,h*(a*r*.312+b*.117+.016*sin(6*d)),h*(b*.531+.074*sin(4.9*a+3.5*d)+worn*.46),h*(d*r*.28+.032*sin(a*6)))
 let pale=.76+.102*sin(40*l+43*worn)+.115*cos(9*vv-4*l)+.7*worn-1.9*groove
 c.setHex(0x998f7e).multiplyScalar(pale)
 const damp=clamp(.02-b*.92+sin(12*a-4*d)*.146+2*groove)
 c.lerp(moss,damp);C.push(c.r,c.g,c.b)
 }
 g.computeVertexNormals();g.setAttribute('color',new T.Float32BufferAttribute(C,3))
 mesh(g,stoneGarden,x,y+h*.405,z);ao(x,y+.05,z,h*1.32,h*1.28)
}
const ceramicGlaze=art(768,512,(g,w,h)=>{
 const tone=g.createLinearGradient(0,0,0,h)
 for(let [t,c] of [[0,'#483222'],[.067,'#355d58'],[.183,'#477573'],[.41,'#20433d'],[.435,'#977354'],[.448,'#385e5c'],[.51,'#437873'],[.66,'#356258'],[1,'#193732']])tone.addColorStop(t,c)
 g.fillStyle=tone;g.fillRect(0,0,w,h)
 for(let i=0;i<8000;i++){
 const a=sin(i*332)*922,b=sin(i*53.2)*1449
 g.fillStyle=i%3===1?'#a8945f27':'#13343144';g.fillRect((a-Math.floor(a))*w,(b-Math.floor(b))*h,1,i%17+1)}
});ceramicGlaze.roughness=.265
const stillWater=art(512,512,(g,w,h)=>{
 g.fillStyle='#132d2b';g.fillRect(0,0,w,h)
 for(let i=0;i<9;i++){
 let u=278+81*cos(i*1.64),v=235+113*sin(i*1.64)
 g.strokeStyle='rgba(166,198,188,.18)';g.lineWidth=1.5;g.beginPath();g.ellipse(u,v,37+i*6,42+i*4,-.6,0,tau);g.stroke()}
})
stillWater.roughness=.17
function chrysanthemum(x,y,z,r,j){
 const hu=new T.Color([0xffc044,0xfc8730,0xffeaa7,0xf2ae27][j%4])
 for(let t=0;t<17;t++){
 let a=t*2.39996,k=.009+.036*t/17
 put(petal,M.cream,x+cos(a)*k,y+.019*(1-t/16),z+sin(a)*k,.026,.063,.032,1.12-t*.022,PI/2-a,0,hu)
 }
 ball(M.bronze,x,y+.024,z,.033,.025,.033)
}

