let feet=0
function navTest(x,z,h=0){feet=h;return [free(x,z),walkHeight(x,z)]}
async function packed(id){
 const s=new Blob([await obtainPiece(id)]).stream().pipeThrough(new DecompressionStream('gzip')),b=new Uint8Array(await new Response(s).arrayBuffer())
 let p=4
 const get=n=>{let q=b.subarray(p,p+n);p+=n;if(q.length!==n)throw Error(id+' 长度错误');return q}
 return [JSON.parse(new TextDecoder().decode(get(new DataView(b.buffer).getUint32(0,true)))),get]
}
async function finishAssets(){await Promise.all([loadPlants(),loadHouse()]);flush();request(true)}
function geometry(pos,idx,col,occ,uv){
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.BufferAttribute(pos,3));g.setAttribute('pigment',new T.BufferAttribute(col,4,true));g.setAttribute('shade',new T.BufferAttribute(occ,1,true));g.setAttribute('uv',new T.BufferAttribute(uv||new Float32Array(pos.length/3*2),2));g.setIndex(new T.BufferAttribute(idx,1));g.computeVertexNormals()
 return g
}
function section(axis,value,sign=1){
 const n=vec();n[axis]=sign;renderer.clippingPlanes=[new T.Plane(n,-value*sign)]
}
function landscape(x,z,r,n=22){
 layer(outside,()=>{
 field('M14',210,39,2.94,0xf9dead)
 for(let i=0;i<n;i++){let a=i*2.4,d=r+between(0,15);if(r>20&&z+sin(a)*d>6.1)continue;tree(x+cos(a)*d,z+sin(a)*d,between(5,10),false)}
 })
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
function setMaterial(obj,m){obj.material=m;obj.castShadow=obj.receiveShadow=true;m.side=T.DoubleSide}
function hideGroups(...a){for(let g of a)g.visible=false}
// Render and nav share the local Z-up survey, rotated to Three's Y-up world.
function worldPose(a){return [a[0],a[2],-a[1],a[3],a[5],-a[4],a[6]]}
function statusAt([x,z,d,p,h=0]){return [x,z,d,p,h]}
function titleBillboard(g,t,x,y,z){g.name=t;g.position.set(x,y,z)}
