const ducts=group('风路示意'),pathsOfAir=[],modelsWind=[],clipParts=[],plain=new T.Plane(vec(0,0,-1),ez-.441)
renderer.localClippingEnabled=true
function makeFlow(){
 ducts.visible=false
 const coneGeo=new T.ConeGeometry(.148,.378,15),coreGeo=new T.SphereGeometry(.127,16,12)
 for(let s of [-1,1]){
 let g=group(s<0?'东来风':'西来风',ducts)
 modelsWind.push(g)
 // X-shaped dividers put the inlet and outlet in separate triangular ducts.
 const z=ez-.322
 for(let [i,pts] of [
 [0,[[s*4.411,9.383,z],[s*2.134,9.333,z],[s*1.086,9.119,z],[s*.845,8.69,z],[s*.844,7.36,z],[s*.836,3.71,z],[s*.791,2.203,-6.329],[s*.71,1.713,-5.562],[s*.62,1.432,-4.211],[s*.452,1.188,-2.256],[s*.396,1.165,.103],[s*.534,1.256,2.113],[s*.826,1.631,3.556]]],
 [1,[[-s*1.32,1.665,1.833],[-s*1.088,1.865,.096],[-s*.997,2.076,-2.09],[-s*.794,2.263,-4.628],[-s*.785,2.525,-5.998],[-s*.816,3.309,z],[-s*.852,6.628,z],[-s*.866,8.69,z],[-s*1.12,9.116,z],[-s*2.146,9.519,z],[-s*4.463,9.8,z]]]
 ]){
 let col=colorLine(i?0xeb561a:0x006ead),glint=colorLine(i?0xffb955:0x82ffff)
 let [curve]=manualTube(col,pts,.054,g,138)
 let arrows=[]
 for(let j=0;j<8;j++){
 let mesh=new T.Mesh(coneGeo,col);g.add(mesh);arrows.push(mesh)
 }
 let dot=new T.Mesh(coreGeo,glint);g.add(dot);pathsOfAir.push({g,curve,arrows,dot})
 }
 }
}
function showAir(progress,s){
 ducts.visible=true;modelsWind.forEach((g,i)=>g.visible=i===s)
 for(let {g,curve,arrows,dot} of pathsOfAir)if(g.visible){
 let place=(item,v)=>{item.position.copy(curve.getPointAt(v));item.quaternion.setFromUnitVectors(up,curve.getTangentAt(v))}
 for(let [i,item] of arrows.entries())place(item,((i+.331+progress*3)%8)/8)
 place(dot,progress)
 }
}
function cutTower(active){
 if(!clipParts.length)for(let [g,p] of [[cowl,plain],[septa,plain],[spire,plain],[plinth,plain],[iwalls,new T.Plane(vec(-1,0,0),1.37)]]){
 g.traverse(o=>{if(!o.isMesh)return;let m=o.material.clone()
 m.onBeforeCompile=o.material.onBeforeCompile;m.customProgramCacheKey=o.material.customProgramCacheKey
 m.clippingPlanes=[p];m.clipShadows=true;m.side=T.DoubleSide;clipParts.push([o,o.material,m])})
 }
 for(let [o,m,q] of clipParts)o.material=active?q:m
}
