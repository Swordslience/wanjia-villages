let feet=0
function navTest(x,z,h=0){feet=h;return [free(x,z),walkHeight(x,z)]}
async function finishAssets(){await Promise.all([loadPlants(),traditional(),typeof installScan==="function"?installScan():null]);flush();request(true)}
function section(axis,value,sign=1){
 const n=vec();n[axis]=sign;renderer.clippingPlanes=[new T.Plane(n,-value*sign)]
}
function lampAt(x,y,z,light=4){
 oil(x,y,z);localLight(x+.08,y+.24,z,light,4,.13)
}
function flatPath(p,ref){return p.map(([x,z])=>[x,ref(x,z),z])}
function teachingLine(pts,name,r=.056){
 let g=group(name),km=[],L=0
 const edge=new T.MeshBasicMaterial({color:0x57240b,side:T.BackSide}),face=new T.MeshBasicMaterial({color:0xffc746,toneMapped:false})
 layer(g,()=>{for(let i=1;i<pts.length;i++){
 let a=vec(...pts[i-1]),b=vec(...pts[i]),l=a.distanceTo(b)
 rod(edge,...a,...b,r*1.47);rod(face,...a,...b,r);ball(face,...a,r*1.19);km.push([a,b,L,l]);L+=l}})
 let o=new T.Mesh(new T.SphereGeometry(r*2.7,20,16),face);g.add(o);g.visible=false
 return {g,L,move(t){g.visible=true;let [a,b,k,l]=km.find(([a,b,k,l])=>k+l>=t*L)||km.at(-1);o.position.lerpVectors(a,b,clamp((t*L-k)/l));return o.position}}
}
function fraction(){return Math.round(val*100)+'%'}
function distanceOn(line){line.move(val);note((line.L*val).toFixed(1)+' 米')}
