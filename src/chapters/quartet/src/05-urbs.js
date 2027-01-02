// The converted vicus data retains the original interleaved 16-byte vertices, indices, panel UVs and occlusion.
const parts={},masks=[]
function romanMaterial(){
 const m=mat(0xffffff,{side:T.DoubleSide})
 let tex={panel:map('pompeii_panel'),wares:map('wares_panel')}
 for(let i of [1,5,6,7,9,12,13])tex['t'+i]=map('roma_t'+i)
 m.customProgramCacheKey=()=> 'vicus.wanjia'
 m.onBeforeCompile=s=>{
 for(let k in tex)s.uniforms[k]={value:tex[k]}
 const vary='varying vec3 world,shape;varying vec4 tint;varying float cavity;varying vec2 st;\n'
 s.vertexShader='attribute vec4 pigment;attribute float shade;'+vary+s.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
 world=vec3(position.x,-position.z,position.y);shape=vec3(normal.x,-normal.z,normal.y);
 tint=pigment;st=uv;cavity=1.-shade;`)
 s.fragmentShader=vary+'uniform sampler2D t1,t5,t6,t7,t9,t12,t13,panel,wares;\n'+romanNoise+s.fragmentShader.replace('#include <color_fragment>',`
 vec3 plasterN;float patina;float steel;
 {
 ${romanFinish.replace('texture2D(t9,p.xy*10.).g','texture2D(t12,p.xy*10.).r')}
 float level=p.z>4.46&&p.x<0.?mod(p.z-4.456,3.38):p.z;
 float seam=1.-smoothstep(0.,.31,level);
 float ambient=mix(.235,1.04,1.-cavity);
 if(kind==13)ambient=.52+.57*(1.-cavity);
 if(kind==10)ambient=1.03;
 float indoors=p.x<0.?smoothstep(.1,2.5,p.y)*step(p.z,14.3):0.;
 ambient*=1.-.19*seam*(1.-a.z)-.17*indoors;
 diffuseColor.rgb=color*ambient;
 plasterN=vec3(n.x,n.z,-n.y);patina=rough;steel=metal;
 }
 `).replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\n roughnessFactor=patina;').replace('#include <metalnessmap_fragment>','#include <metalnessmap_fragment>\n metalnessFactor=steel;').replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\n normal=normalize(mat3(viewMatrix)*plasterN);')
 }
 return m
}
async function loadVicus(id){
 let material=romanMaterial()
 await MeshoptDecoder.ready
 for(let name of ['street',id]){
 let [meta,take]=await packed(name)
 for(let {k,n,ni,min:lo,max:hi,v,f} of meta){
 let b=new Uint8Array(n*16),q=new Uint16Array(b.buffer),i=n<65536?new Uint16Array(ni):new Uint32Array(ni)
 MeshoptDecoder.decodeVertexBuffer(b,n,16,take(v));MeshoptDecoder.decodeIndexBuffer(new Uint8Array(i.buffer),ni,i.BYTES_PER_ELEMENT,take(f))
 const p=new Float32Array(n*3),c=new Uint8Array(n*4),uv=new Float32Array(n*2),a=new Uint8Array(n)
 for(let j=0;j<n;j++){
 let v=d=>lo[d]+q[j*8+d]*(hi[d]-lo[d])/65535
 let x=v(0),z=-v(1)
 if(k==='ground'){x=id==='villa'?max(x,.82):min(x,.51);if(id==='insula')z=max(z,-11.73)}
 p.set([x,v(2),z],j*3);c.set([b[16*j+8],b[16*j+9],b[16*j+10],b[16*j+6]],4*j)
 a[j]=b[j*16+7];uv.set([q[8*j+6]/4095,q[8*j+7]/4095],j*2)
 }
 let g=geometry(p,i,c,a,uv)
 if(k==='ground'){
 const I=[];for(let j=0;j<i.length;j+=3){let t=[i[j],i[j+1],i[j+2]]
 if(!t.every(u=>abs(p[u*3]-(id==='villa'?.82:.51))<.001)&&!t.every(u=>id==='insula'&&abs(p[u*3+2]+11.73)<.001))I.push(...t)}
 g.setIndex(I)
 }
 const g0=parts[k]=group('罗马最高画质 · '+k,k==='ground'?outside:root)
 let o=mesh(g,material,0,0,0,g0);o.name='vicus / '+k
 if(['court','garden','portrait','walls','shops','facade','decor'].includes(k))survey(p,i,id==='villa'?[0]:[0,4.49,7.87,11.24])
 }
 }
}
// Horizontal sections on imported triangles form the collision masks. Clearances exclude the player's shoulders.
const cell=.05,stride=1030
function cellIndex(x,z){return Math.round((z+26)/cell)*stride+Math.round((x+25)/cell)}
function survey(p,i,levels){
 for(let [lev,y] of levels.entries()){
 let grid=masks[lev]??=new Uint8Array(stride*820)
 for(let h of [y+.75,y+1.42]){
 for(let j=0;j<i.length;j+=3){
 let a=i[j]*3,b=i[j+1]*3,c=i[j+2]*3
 if(min(p[a+1],p[b+1],p[c+1])>h||max(p[a+1],p[b+1],p[c+1])<=h)continue
 let points=[]
 for(let [u,v] of [[a,b],[b,c],[c,a]])if((p[u+1]>h)!==(p[v+1]>h)){
 let t=(h-p[u+1])/(p[v+1]-p[u+1]);points.push([mix(p[u],p[v],t),mix(p[u+2],p[v+2],t)])}
 if(points.length!==2)continue
 let [[x,z],[X,Z]]=points,m=Math.ceil(hyp(X-x,Z-z)/.04)||1
 for(let s=0;s<=m;s++)grid[cellIndex(mix(x,X,s/m),mix(z,Z,s/m))]=1
 }}}
}
function passable(x,z,level=0){
 const a=masks[level];if(!a)return true
 let pos=cellIndex(x,z)
 for(let j=-3;j<=3;j++)for(let k=-3;k<=3;k++)if(j*j+k*k<13&&a[pos+j*stride+k])return false
 return true
}
function streetY(z){return -.207*sm(2.71,3.11,z)}
function cityEdge(x,z){
 landscape(x,z,21,40)
 layer(outside,()=>{
 for(let s of sides)for(let j=0;j<4;j++)tree(x+s*(13+rand()*3),z+5-j*4,between(4.6,7.9),false)
 })
}
function sculptStreet(g){
 const p=g.attributes.position
 for(let j=0;j<p.count;j++)p.setY(j,p.getY(j)-.293)
}
function restoreVicus(){for(let g of Object.values(parts)){g.visible=true;g.position.y=0}}
