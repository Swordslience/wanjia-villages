let activeSection=null
function construct(root,part='full'){
 const oldSeed=seed;seed=930045
 let sample=part==='family',slices=part==='quarter'?9:part==='half'?18:0
 let layers=Array.from({length:5},(_,i)=>({body:group(root,['灶房','禾仓','卧房','卧房','瓦顶'][i]),earth:group(root,'夯土 '+i)}))
 let villageInside=group(root,'二环 · 三环 · 祖堂'),cover=group(root,'内圈瓦作'),ground=group(root,'环巷')
 const keep=a=>!slices||abs(wrap(a))>slices*D+.0001
 if(sample){
  outside(layers,8,0,true);outside(layers,9,D,true)
 }else{
 for(let i=0;i<spec.bays;i++){
 let a=i*D
 if(!keep(a))continue
 outside(layers,i,a)
 if(spec.gates.includes(i))entry(layers[0].body,i)
 sector(ground,pave,a-D/2,a+D/2,.001,29.35,-.178,-.012,cr(0xb6a890,.81,1.06),4)
 for(let R of [7.62,17.37,18.46,26.77,28.58]){
  rbox(ground,rock,a,0,-.011,R,2*R*Math.tan(D/2),.036,.17,0x776b53)
 }
 }
 for(let k=0;k<2;k++){
  let N=spec.inner[k][0],d=TA/N
  for(let i=0;i<N;i++)if(keep(i*d))innerRing(villageInside,cover,k,i,i*d,d)
 }
 hall(villageInside,cover)
 }
 join();seed=oldSeed
 return {layers,villageInside,cover,ground,part}
}
function dropSection(){
 studyRoot.traverse(o=>{if(o.isInstancedMesh)o.dispose();if(o.userData.once)o.geometry.dispose()})
 studyRoot.clear();activeSection=null
}

