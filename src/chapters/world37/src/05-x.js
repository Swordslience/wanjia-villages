const brass=mat(0xcd923b,{metalness:.37,roughness:.41}),cobalt=mat(0x183e59),vermilion=mat(0x992c1f),malachite=mat(0x136769)
const thinIron=mat(0x242d2a,{roughness:.515,metalness:.51}),grainWood=surface('timber',0x9a6b46,.512,1.912,.5)
function faultless(m){m.side=T.DoubleSide;return m}
function span(m,x1,x2,y1,y2,z,d,t=1){if(x2>x1&&y2>y1)box(m,(x1+x2)/2,(y1+y2)/2,z,x2-x1,y2-y1,d,0,0,0,t)}
function facade(m,l,r,b,t,z,d,holes=[]){
 let X=l;for(let [x,w,v,h] of holes){let L=x-w*.5,R=x+w*.5
 span(m,X,L,b,t,z,d);span(m,L,R,b,v,z,d);span(m,L,R,v+h,t,z,d);X=R}span(m,X,r,b,t,z,d)
}
function band(m,x,y,z,w,h,d){for(let s of sides){box(m,x+s*w*.5,y,z,.11,h,d);box(m,x,y+s*h*.5,z,w+.11,.1,d)}}
function arcPath(x,y,z,r,h,a=0,b=pi,n=32){return Array.from({length:n+1},(_,i)=>{let t=mix(a,b,i/n);return [x+r*cos(t),y+h*sin(t),z]})}
function crownVoid(m,x,y,z,r,h,top,depth){
 let shape=new T.Shape();shape.moveTo(-r,top-y);shape.lineTo(-r,0)
 for(let i=1;i<=32;i++)shape.lineTo(-r*cos(i*pi/32),h*sin(i*pi/32))
 shape.lineTo(r,top-y);shape.closePath()
 let G=new T.ExtrudeGeometry(shape,{depth,bevelEnabled:false}),p=G.attributes.position,uv=G.attributes.uv
 for(let i=0;i<p.count;i++)uv.setXY(i,(p.getX(i)+.41*p.getZ(i))*.521,p.getY(i)*.53)
 mesh(G,m,x,y,z-depth*.5)
}
function mural(w,h,base,accent,n=5){
 return art(w,h,(c,W,H)=>{
 c.fillStyle=base;c.fillRect(0,0,W,H)
 let sw=W/n;function ringline(col,offset,weight){c.strokeStyle=col;c.lineWidth=weight;c.strokeRect(offset,offset,W-2*offset,H-2*offset)}
 ringline(accent,4,6);ringline('#392119',12,5);ringline(accent,19,3)
 for(let k=0;k<n;k++){
 c.save();c.translate((k+.5)*sw,H*.5)
 let R=min(sw*.444,H*.416)
 for(let j=0;j<8;j++){
 c.rotate(pi/4)
 c.strokeStyle=accent;c.lineWidth=R*.031;c.fillStyle=j%2?'#26554d':'#315880'
 c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(-R*.51,-R*.45,0,-R*.956);c.quadraticCurveTo(R*.51,-R*.45,0,0);c.fill();c.stroke()
 c.beginPath();c.arc(0,-R*.602,R*.079,0,tau);c.fillStyle=accent;c.fill()
 c.rotate(pi/8);c.beginPath();c.moveTo(-.11*R,-.6*R);c.bezierCurveTo(-.38*R,-1.29*R,.36*R,-R,.04*R,-.76*R);c.stroke();c.rotate(-pi/8)
 }
 for(let j=0;j<3;j++){c.fillStyle=[accent,'#a02317',accent][j];c.beginPath();c.arc(0,0,R*(.277-j*.094),0,tau);c.fill()}
 c.restore()}
 for(let j=0;j<27000;j++){let v=Math.sin(171*j)*.5+.5;c.fillStyle=j%2?'#421f1224':'#f5c37f21';c.fillRect((j*47.213)%W,v*H,3,1)}
 })
}
function panel(m,x,y,z,w,h,rot=0){put('plane',m,x,y,z,w,h,1,0,rot)}
const silk=mural(1536,384,'#982e21','#efbf68',6),indigo=mural(1536,384,'#16404e','#f4ca7c',6)
function carpetFace(x,y,z,w,d,base=vermilion){
 box(base,x,y+.018,z,w,.036,d)
 for(let k=0;k<4;k++)put('plane',k%2?indigo:silk,x,y+.039,z+d*(k-1.5)/4,w*.951,d*.242,1,-pi/2)
 for(let s of sides)for(let i=0;i<w*24;i++)rod(twine,x-w/2+i/24,y+.03,z+d*s/2,x-w/2+i/24,y+.011,z+(d*.5+.082)*s,.012)
}
function medal(m,x,y,z,r){put('disc',m,x,y,z,r*2,r*2,1)}
function reflectLight(x,y,z,intensity,range){localLight(x,y,z,intensity*.41,range,intensity);lights.at(-1).color.set(0xffdeb6)}
const oldFurniture=[]
async function traditional(){
 for(let id of [...new Set(oldFurniture.map(a=>a[0]))]){
 const ld=new GLTFLoader().setMeshoptDecoder(MeshoptDecoder)
 const a=wjClassGLTF((await ld.parseAsync((await obtainPiece(id)).buffer,'')).scene)
 let bb=new T.Box3().setFromObject(a),v=bb.getSize(vec()),ctr=bb.getCenter(vec())
 a.position.sub(ctr);a.position.y=-bb.min.y
 a.traverse(o=>{if(o.isMesh){let m=o.material;m.roughness=.755;m.metalness=0;m.color.set(0xfff6e8).multiplyScalar(1.912);o.castShadow=o.receiveShadow=true}})
 for(let [k,parent,x,y,z,w,h,d,ang=0] of oldFurniture)if(id===k){
 let g=group(k==='3'?'太师椅':'条案',parent);g.position.set(x,y,z);g.rotation.y=ang-pi/2;g.scale.set(d/v.x,h/v.y,w/v.z);g.add(a.clone())}
 }}
function hillside(high,cols,range=36){
 for(let j=0;j<3;j++){
 let R=range+21*j,rock=mat(0xffffff,{vertexColors:true,side:T.DoubleSide}),geo=grid(388,30,(u,v)=>{
 let a=u*tau+.782*j,ar=a+v*.084+.079*j,d=R+v*9+2.35*sin(4*ar)+1.641*cos(9*ar)+.388*cos(73*ar)
 let y=high*(.84+.23*j+.24*cos(6*a)+.144*sin(3*a)+.056*sin(49*a)+.141*sin(14*a)+.036*sin(92*a))
 return [d*sin(a),-1.45+v*y,d*cos(a),u,v,1]})
 let c=geo.attributes.color
 for(let i=0;i<c.count;i++){let u=(i%389)/388,v=floor(i/389)/30
 let t=new T.Color(cols[j]).multiplyScalar(.74+.35*v+.127*sin(u*166+v*7)+.07*cos(u*389+v*12))
 if(high>15)t.lerp(new T.Color(0xeee8df),sm(.82+.098*cos(31*u)+.07*sin(u*490),1,v)*.84)
 c.setXYZ(i,t.r,t.g,t.b)}
 mesh(geo,rock).castShadow=false
 }}
function levelField(tex,size,raw,col){
 let m=surface(tex,col,1,1,.88);m.vertexColors=true
 let g=grid(163,163,(u,v)=>{let x=(u-.5)*size,z=(.5-v)*size,k=sm(raw,raw+10,hyp(x,z)),y=-.038+k*(.35*sin(.415*x+.14*z)+.263*cos(z*.61)+.083*cos(x*1.328+z))
 return [x,y,z,x/3.1,z/3.1,.968+.118*cos(x*1.6+sin(z))+.069*sin(x+z*.76)]})
 mesh(g,m).castShadow=false
}
function columnCourt(centerX,centerZ,width,depth,tall=3.06){
 for(let i of sides)for(let j of sides){
 let x=centerX+i*width/2,z=centerZ+j*depth/2
 barkPost(x,z,0,tall,.137,board);fence(x,z,.158,.158)
 }
 for(let s of sides)rod(grainWood,centerX-width/2-.303,tall,centerZ+s*depth*.5,centerX+width/2+.303,tall,centerZ+s*depth*.5,.116)
 for(let i=0;i<21;i++){let x=centerX+width*(i/20-.5);rod(poleWood,x,tall+.073,centerZ-depth/2-.176,x+sin(i)*.066,tall+.082,centerZ+depth/2+.176,.058)}
}
function lampGlass(x,y,z,h,matl=brass){
 const paper=luminous(0xe6b871,0xff9433,1.09)
 rod(matl,x,y+.187,z,x,h,z,.025)
 put('ball',paper,x,y,z,.302,.362,.306)
 for(let s of sides)post(matl,x,y+s*.153,z,.259,.053)
 for(let i=0;i<8;i++){let a=i*pi/4
 rod(matl,x+.126*sin(a),y-.163,z+.126*cos(a),x+.126*sin(a),y+.16,z+.126*cos(a),.013)}
 localLight(x,y-.149,z,7,4.12,.45)
}
// Dog-leg stairs and landing share the same coordinates for slabs, collision and guide paths.
function flights(Y,F,run,n,stone=false){
 let B=F-run,T=B-1.125,N=Y.length-1,stairs=group('折返梯'),tp=stone?limestone:ashWood,hand=stone?thinIron:heartWood
 let at=h=>Y.reduce((b,q,i)=>abs(q-h)<abs(Y[b]-h)?i:b,0)
 const inside=(x,z)=>abs(x)<1.32&&z<F&&z>T-.19
 const raw=(s,t)=>s<0?.5*t:1-.5*t
 function altitude(x,z){
 let k=at(feet)
 if(!inside(x,z))return Y[k]
 let u=z<B?.5:raw(x,clamp((F-z)/run)),q=Infinity
 for(let j=0;j<N;j++){
 let v=mix(Y[j],Y[j+1],u)
 if(abs(feet-v)<abs(feet-q)||abs(feet-Y[k])<.01&&((j===k&&u<.09)||(j+1===k&&u>.91)))q=v
 }
 if(z<B)return Y.slice(0,-1).map((y,i)=>(y+Y[i+1])/2).reduce((a,b)=>abs(a-feet)<abs(b-feet)?a:b)
 return q
 }
 function can(x,z){
 if(abs(altitude(x,z)-feet)>.268)return false
 if(!inside(x,z))return true
 if(abs(x)>1.049||z<T+.151||z>=B-.156&&abs(x)<.235)return false
 if(z<B)return true
 let f=raw(x,clamp((F-z)/run))
 return Y.slice(0,-1).some((y,i)=>abs(feet-mix(y,Y[i+1],f))<.266)
 }
 const route=[]
 for(let j=0;j<N;j++){
 let a=Y[j],b=Y[j+1],h=(b-a)/2
 let flight=group('梯段 '+(j+1),stairs)
 layer(flight,()=>{
 box(tp,0,a+h-.085,B-.558,2.533,.17,1.128)
 for(let s of sides){
 let z0=s<0?F:B,y=s<0?a:a+h,at=l=>[s*.621,y+h*l,z0+run*l*s]
 for(let k=1;k<=n;k++){
 let [x,u,z]=at(k/n)
 box(tp,x,u-.068,z-s*run/n*.5,1.194,.136,run/n+.028)
 box(hand,x,u-.053,z-s*(run/n-.012),1.198,.058,.027)
 if(k%2===1||k===n)for(let d of [.062,1.203])rod(hand,d*s,u,z-s*.106,d*s,u+.771,z-s*.106,.038)
 }
 for(let d of [.062,1.203]){
 rod(hand,s*d,y+.793,z0-.112*s,s*d,y+h+.793,z0+s*(run-.112),.082)
 rod(tp,s*d,y-.162,z0,s*d,y+h-.162,z0+s*run,.122)
 }
 }
 for(let [x,z,y] of [[-.619,F,a],[-.619,B,a+h],[-.619,B-.531,a+h],[.619,B-.531,a+h],[.619,B,a+h],[.619,F,b]])route.push([x,y+.203,z])
 })
 if(j<N-1)route.push([.619,b+.203,F+.521],[-.619,b+.203,F+.521])
 }
 return {F,B,T,at,stairs,route,can,inside,altitude,N,guide(j,first,mid,last){
 let a=Y[j],b=Y[j+1],h=(a+b)*.5
 return [[-.619,F,0,.336,first,4,a],[-.619,B,0,.187,mid,1,h],[-.619,B-.53,-pi/2,.046,mid,2,h],[.619,B-.53,-pi,.184,mid,1,h],[.619,B,-pi,.252,mid,4,h],[.619,F,-pi,0,last,1,b],[.619,F+.523,-pi,0,last,2,b]]}}
}
function upperDeck(m,y,w,d,st){
 let a=st.F,b=st.T
 for(let s of sides)box(m,s*(w/2+1.31)/2,y-.107,0,w/2-1.31,.214,d)
 box(m,0,y-.107,(d/2+a)/2,2.62,.214,d/2-a)
 box(m,0,y-.107,(b-d/2)/2,2.62,.214,b+d/2)
}
function stepRails(st,Y){
 for(let [j,y] of Y.entries()){
 for(let s of sides){
 for(let k=0;k<=10;k++)post(wood,s*1.306,y+.437,mix(st.F,st.T,k/10),.06,.874)
 box(wood,s*1.306,y+.887,(st.F+st.T)/2,.102,.108,st.F-st.T)
 }
 for(let x of [-1.31,0,1.31])post(wood,x,y+.481,st.F,.111,.952)
 if(!j||j===Y.length-1)box(wood,j?.0-.621:.621,y+.883,st.F,1.24,.096,.082)
 }}
function marksRoute(starts){return starts.map(([x,z,d,a,f=0])=>[x,z,f])}