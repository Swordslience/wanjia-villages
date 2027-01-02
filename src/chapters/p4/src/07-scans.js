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
 for(let i=0;i<64;i++){
 let x=pick([-1,1])*rr(3.3,20),z=rr(38.6,47)
 if(x<0&&abs(x+.84*(z-39))<2.5)continue
 if(i%6===0)place('M23',0,x,z,rr(.3,.56),rr(-pi,pi),.29,0xbcb995)
 else if(i%5===0)place('M06',i%3,x,z,rr(.33,.55),rr(-pi,pi),.03,0xb7bf86)
 else place('M01',i%3,x,z,rr(.83,1.44),rr(-pi,pi),.025,0xc8bc74)
 }
 flush();renderer.shadowMap.needsUpdate=true
}