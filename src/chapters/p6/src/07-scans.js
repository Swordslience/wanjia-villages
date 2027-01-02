const scans=group(world,'Quixel Megascans · 阶前'),scanInfo={}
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
   geo.translate(-a.x,id==='M04'||id==='M06'?0:-geo.boundingBox.min.y,-a.z)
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
 for(let i=0;i<280;i++){
 let x=rr(-28,28),z=rr(-8,30)
 if(abs(x)<10.8&&z<24.5||plots.some(p=>abs(p.x-x)<p.w/2+.5&&z>=p.z-5&&z<p.z+p.depth))continue
 place('M04',pick([1,3,4,4,4,4]),x,z,rr(.35,.79),rr(-pi,pi),.065,0xffe2b9)
 }
 flush();renderer.shadowMap.needsUpdate=true
}

