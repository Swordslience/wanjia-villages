// Metric strip meshes. Stored UV coordinates never move when the apparatus is articulated.
const scans=group('压缩实景素材',outside),instances=[],sprouts=[],flames=[],haze=[]
const charcoal=mat(0x27201c),copper=mat(0x8f4429),sap=mat(0x4c682a),fiber=mat(0xd7ad75),flameMat=luminous(0xed7626,0xff6015,4),coal=luminous(0x87290e,0xf5420a,1.57),firelight=luminous(0xffb927,0xffbc54,4)
const smoked=surface('timber',0x9a6d4a,.91,2,.55),poleWood=surface('timber',0xffdfa1,.47,1.86,.7)
const endOf=(v,a,b)=>v.clone().addScaledVector(a,b)
function grid(n,h,F,norm=1){
 const P=[],U=[],I=[],C=[]
 for(let j=0;j<=h;j++)for(let i=0;i<=n;i++){
 let u=i/n,v=j/h,[x,y,z,a=u,b=v,m=1]=F(u,v,i,j),k=i+(n+1)*j
 P.push(x,y,z);U.push(a,b);C.push(m,m,m)
 if(i<n&&j<h)norm>0?I.push(k,k+1,k+n+1,k+1,k+n+2,k+n+1):I.push(k,k+n+1,k+1,k+1,k+n+1,k+n+2)
 }
 const g=new T.BufferGeometry()
 for(let [id,p,r] of [['position',P,3],['uv',U,2],['color',C,3]])g.setAttribute(id,new T.Float32BufferAttribute(p,r))
 g.setIndex(I);g.computeVertexNormals();return g
}
function sheet(m,nu,nv,F,k=1){let copy=m.clone();copy.side=T.DoubleSide;copy.vertexColors=true;return mesh(grid(nu,nv,F,k),copy)}
function pathStick(P,r,m=twine){for(let i=1;i<P.length;i++)rod(m,...P[i-1].slice(0,3),...P[i].slice(0,3),r)}
function wrapJoint(x,y,z,r,n=6){for(let j=0;j<n;j++)put('tor',j%2?twine:straw,x,y+.014*(j-n*.5),z,r,r,.159,pi*.5+.07*sin(j),0,.063*cos(j))}
function stake(m,x,y,z,h,d,endX=x,endZ=z,r=.76){
 let a=vec(x,y,z),b=vec(endX,y+h,endZ),v=b.clone().sub(a),p=a.lerp(b,.5)
 put('cyl',m,p.x,p.y,p.z,d,v.length(),d,tmpQ.setFromUnitVectors(up,v.normalize()),0,0,r)
}
function field(tex,size,rad,slope,col){
 const f=surface(tex,col,1,1,.68);f.vertexColors=true
 const g=grid(156,156,(u,v)=>{let x=(u-.5)*size,z=(.5-v)*size,d=hyp(x,z),w=sm(rad,rad+12,d),y=-.037+w*slope*(.291*sin(x*.29+z*.09)+.36*cos(z*.39)+.182*sin(x*.76+z*.635))
 return [x,y,z,x/3.12,z/3.12,.92+.143*sin(.89*x+sin(z))+.08*sin(z*3+x*.79)]})
 let meadow=mesh(g,f);meadow.castShadow=false
 const hill=mat(0xffffff,{vertexColors:true,side:T.DoubleSide})
 for(let j=0;j<3;j++){
 let R=41+j*23,geo=grid(227,6,(u,v)=>{let a=tau*u,t=a+.737*j,d=R+5*sin(3*t)+v*6
 return [d*sin(a),-1+v*(5+j*3+2.28*sin(t*4)+1.195*sin(t*8)+.617*sin(22*t)+.23*cos(55*t)),d*cos(a),u,v,1]})
 let color=geo.attributes.color
 for(let i=0;i<color.count;i++){let c=new T.Color(hills[j]).multiplyScalar(.55+.53*floor(i/228)/6+.081*sin(i*.71));color.setXYZ(i,c.r,c.g,c.b)}
 mesh(geo,hill).castShadow=false
 }
}
function patch(x,z,w,d,tone=1,y=0){
 let g=grid(98,15,(u,v)=>{let t=u*tau,q=1+.033*sin(t*6)+.014*sin(t*23),a=w*v*q*sin(t),b=d*v*q*cos(t)
 return [x+a,y-.096*sm(.88,1,v),z+b,a/2.8,b/2.8,tone*(1-.21*v+.054*sin(a*3.67))]},-1)
 let m=surface('M14',0xe2c699,1,1,.61);m.vertexColors=true
 mesh(g,m).castShadow=false
}
function natural(id,i,x,y,z,s,shade,brightness=1){instances.push([id,i,x,y,z,s,rand()*tau,new T.Color(shade).multiplyScalar(brightness)])}
async function loadPlants(){
 const ld=new GLTFLoader().setMeshoptDecoder(MeshoptDecoder),lib={}
 await Promise.all(Object.keys(WJ_KEYS.glb).filter(id=>id.startsWith("M")||id==="reed_clump").map(async id=>{
 let bytes=await obtainPiece(id),scene=wjClassGLTF((await ld.parseAsync(bytes.buffer,'')).scene),L=lib[id]=[]
 scene.updateMatrixWorld(true)
 scene.traverse(o=>{if(!o.isMesh)return
 let g=o.geometry.clone(),p=g.attributes.position,a=new Float32Array(3*p.count)
 for(let i=0;i<p.count;i++)a.set([p.getX(i),p.getY(i),p.getZ(i)],3*i)
 g.setAttribute('position',new T.BufferAttribute(a,3));g.applyMatrix4(o.matrixWorld);if(!g.attributes.normal)g.computeVertexNormals()
 g.computeBoundingBox();let c=g.boundingBox.getCenter(vec()),m=o.material
 g.translate(-c.x,id==='M23'||id==='reed_clump'?-g.boundingBox.min.y:0,-c.z)
 if(m.alphaTest){m.alphaToCoverage=true;m.alphaTest=.32}
 if(m.map)m.map.anisotropy=8
 L.push([g,m])})
 }))
 const cells=new Map()
 layer(scans,()=>{for(let [id,j,x,y,z,s,a,c] of instances){
  let [g,m]=lib[id][j%lib[id].length]
  if(CLASSROOM && typeof basin==='function'){
   const key=Math.floor(x/16)+'/'+Math.floor(z/16)
   if(!cells.has(key))cells.set(key,group('植被分区 '+key,scans))
   room=cells.get(key)
  }
  put(g,m,x,y,z,s,s,s,0,a,0,c)
 }})
 flush();request(true)
}
geos.flame=new T.ConeGeometry(.54,1,7,3);{let p=geos.flame.attributes.position;for(let i=0;i<p.count;i++){let u=p.getY(i)+.5;p.setX(i,p.getX(i)+.15*sin(6*u)+.21*u*u)}}
const glow=art(128,128,(c,w,h)=>{let g=c.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,'#ffc56d');g.addColorStop(.17,'#ff913364');g.addColorStop(1,'#e75f0000');c.fillStyle=g;c.fillRect(0,0,w,h)},true)
const smokeTex=art(128,128,(c,w,h)=>{let g=c.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,'#c9c1acaf');g.addColorStop(.5,'#b4ad9d7a');g.addColorStop(1,'#c5beae00');c.fillStyle=g;c.fillRect(0,0,w,h)},true)
function blaze(x,y,z,r,live=true,stones=true){
 ao(x,y,z,1.79*r,1.738*r)
 post(charcoal,x,y+.013,z,r*.81,.036)
 if(stones)for(let k=0;k<14;k++){let a=k*tau/14
 put('rock',stoneface,x+r*.49*cos(a),y+r*.061,z+r*.49*sin(a),.166*r,.154*r,.238*r,.43,-a,rand(),between(.52,1.8))}
 for(let j=0;j<19;j++)put('rock',j%4?charcoal:coal,x+r*between(-.188,.188),y+.053*r,z+r*between(-.17,.17),.119*r,.077*r,.109*r,rand(),rand())
 for(let i=0;i<6;i++){let a=i*2.4;rod(smoked,x+.36*cos(a)*r,y+.058*r,z+.36*sin(a)*r,x-.126*cos(a)*r,y+.19*r,z-.126*sin(a)*r,.078*r)}
 if(live){
 let b=group('炊火',room);b.position.set(x,y+.107*r,z);b.applyMatrix4(frame);let anchor=frame;frame=new T.Matrix4()
 layer(b,()=>{for(let i=0;i<11;i++){let a=i*2.4,h=between(.147,.409)*r
 put('flame',i%4?flameMat:firelight,.123*cos(a)*r,h*.41,.116*sin(a)*r,.094*r,h,.1*r,.32*cos(a),0,.34*sin(a))}})
 const gl=new T.Sprite(new T.SpriteMaterial({map:glow.map,opacity:.651,blending:T.AdditiveBlending,depthWrite:false}));gl.position.y=.157*r;gl.scale.setScalar(.931*r);b.add(gl);flames.push(b);frame=anchor
 }
}
function vapor(x,y,z,height,n=17){
 ;[x,y,z]=vec(x,y,z).applyMatrix4(frame).toArray()
 for(let j=0;j<n;j++){let s=new T.Sprite(new T.SpriteMaterial({map:smokeTex.map,opacity:.081,depthWrite:false}));room.add(s);haze.push({s,j,x,y,z,height,n})}
}
function habitatMotion(t){
 for(let [i,g] of flames.entries()){g.scale.y=.94+.131*sin(8*t+i)+.077*cos(15.7*t+i);g.rotation.y=.5*sin(i+2.52*t)}
 for(let {s,j,x,y,z,height,n} of haze){
 let a=(j/n+t*.162)%1,r=.271+.727*a
 s.position.set(x+sin(8*a+t)*r*.179,y+height*a,z+r*.094*cos(9*a+2*t))
 s.material.opacity=.084*(1-a**3);s.scale.setScalar(r)
 }}
function normalScene(){outside.visible=true;root.visible=true;study.visible=false;cutAt(0,false);restoreHouse()}
function cleanStudy(){normalScene();outside.visible=false;lift=0}
function labelSet(data){return data.map(([a,x,y,z])=>[a,x,y,z])}
function fitStudy(a,k=42){let b=a.slice();if(narrow())b[6]+=k;return b}
function trail(points){let p=[],s=5
 for(let [x,z,yaw,pitch,i,d,level=0] of points){p.push([s,x,z,yaw,pitch,i,level]);s+=d}
 return p}
function radial(a,r,y){return [r*sin(a),y,r*cos(a)]}
function border(x,z,d){return max(abs(x),abs(z))<d&&clearPath(x,z)}

