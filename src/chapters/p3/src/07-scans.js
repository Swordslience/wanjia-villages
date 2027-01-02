const scans=group(world,'Quixel Megascans · 近岸'),scanInfo={}
async function loadScans(){
 const ld=new GLTFLoader().setMeshoptDecoder(MeshoptDecoder)
 const models=await Promise.all(Object.entries(WJ_KEYS.glb).map(async ([id,key])=>{
  const raw=window.WJ_FILES[key];if(!raw)throw Error('未找到 '+id)
  const b=Uint8Array.fromBase64?Uint8Array.fromBase64(raw):Uint8Array.from(atob(raw),s=>s.charCodeAt(0))
  const gl=await ld.parseAsync(b.buffer,'');wjClassGLTF(gl.scene);gl.scene.updateMatrixWorld(true);let variants=[]
  gl.scene.traverse(o=>{if(!o.isMesh)return
   let geo=o.geometry
   // Edit in metre space. The packed normalised positions can only hold [-1,1].
   const pos=geo.attributes.position,xyz=new Float32Array(pos.count*3)
   for(let j=0;j<pos.count;j++){xyz[3*j]=pos.getX(j);xyz[3*j+1]=pos.getY(j);xyz[3*j+2]=pos.getZ(j)}
   geo.setAttribute('position',new T.BufferAttribute(xyz,3))
   geo.applyMatrix4(o.matrixWorld)
   if(!geo.attributes.normal)geo.computeVertexNormals()
   geo.computeBoundingBox();let a=geo.boundingBox.getCenter(V()),m=o.material
   geo.translate(-a.x,id==='M01'||id==='M06'?0:-geo.boundingBox.min.y,-a.z)
   geo.computeBoundingSphere()
   for(let tx of new Set([m.map,m.normalMap,m.roughnessMap,m.aoMap]))if(tx)tx.anisotropy=min(renderer.capabilities.getMaxAnisotropy(),8)
   if(m.alphaTest){m.alphaToCoverage=true;m.flatShading=false;m.alphaTest=.32}
   variants.push({geo,m,t:geo.index.count/3})
  });delete window.WJ_FILES[key];return [id,variants]
 }))
 const lib=Object.fromEntries(models)
 function place(id,v,x,z,scale,rotation,burial=.07,tint=0xffffff){
  let {geo,m,t}=lib[id][v],h=land(x,z)
  let st=scanInfo[id]??={count:0,triangles:0};st.count++;st.triangles+=t
  add(scans,geo,m,x,h-burial*scale,z,scale,scale,scale,tint,rotation)
 }
 for(let [x,z,s,a] of [[-1.43,8.91,.893,-.29],[-6.375,8.393,.83,.21],[6.745,8.274,.74,-.55],[2.18,farBank(2.18)+.261,1.76,2.81]]){
 place('M22',0,x,z,s,a,.267,0xd8d6c6)}
 for(let [x,z,s] of [[-.052,9.387,.96],[2.37,9.015,.81],[4.679,9.427,1.223],[-2.47,6.962,1.4],[-5.573,9.1,1.09],[-5.46,5.05,.86],[-3.48,-4.649,1.02],[4.39,-4.661,.99]]){
 place('M23',0,x,z,s,rr(-pi,pi),.111,cr(0xcccdb9))}
 for(let j=0;j<19;j++){let x=j<12?rr(-2.11,6.388):rr(-4.536,4.692),z=j<12?rr(9.164,9.695):rr(-4.971,-4.653)
 if(abs(x)<1.428&&j>=12)x+=2.5
 place('M24',j%7,x,z,rr(1.12,2.6),rr(-pi,pi),.008,cr(0xddd3c4))}
 for(let [x,z,r,n] of [[-2.017,7.49,.67,5],[-5.61,6.397,.68,4],[.037,5.62,.8,4],[2.17,8.454,.61,3],[4.378,7.876,.77,4],[6.661,6.93,.73,4],[-3.46,-4.64,.63,5],[3.308,-4.64,.64,5],[-6.48,-5.233,1.21,6],[6.36,-5.29,.93,5]]){
 for(let i=0;i<n;i++){
 let X=x+rr(-.49,.49),Z=z+rr(-.296,.324)
 place('M06',i%3,X,Z,rr(.65,1.35)*r,rr(-pi,pi),.041,cr(0xe6efb8,1.08,1.72))
 }}
 for(let j=0;j<51;j++){
 let x=j<15?rr(-5.884,5.78):rr(-6.85,6.26),z=j<15?rr(-4.98,-4.66):j<35?rr(8.84,9.55):rr(3.2,8.41)
 if(z<0&&abs(x)<1.54||z>0&&abs(x+3.9)<1.08)continue
 place('M01',j%11===0?0:1+(j%2),x,z,rr(.845,1.629),rr(-pi,pi),.023,cr(0xcdca96,1.06,1.62))
 }
 flush();renderer.shadowMap.needsUpdate=true;refPending=true
}

