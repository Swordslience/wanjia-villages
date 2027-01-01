const chip=std(0x70523a,{map:tex('fc_rock_diff'),side:T.DoubleSide,roughness:1})
chip.color.multiplyScalar(2.79)
const mark=new T.LineBasicMaterial({color:0xf5c66c,transparent:true,depthTest:false,opacity:.94}),gauge=group(scene,'生活层与原坡线')
gauge.visible=false
const baseProfile=[[-4.36,-3.22,1.68,3.18,5.27,7.34,8.59],[.59,1.73,3.27,4.83,5.88]]
function datumLine(pts){
 let line=new T.Line(new T.BufferGeometry().setFromPoints(pts.map(a=>V(...a))),mark)
 line.renderOrder=100;line.userData.once=true;gauge.add(line)
}
function measure(x,z){return (F-land(x,z,mode)).toFixed(2)}
function excavate(){
 clearGroup(labLand);clearGroup(gauge)
 const x1=cut===1?3.55:6.82,z1=cut===2?7.62:9.43,x0=-6.77,z0=-6.26
 earth(labLand,x0,x1,z0,z1,113,124,mode)
 for(let [u,w,v,t] of [[x0,z0,x1,z0],[x1,z0,x1,z1],[x1,z1,x0,z1],[x0,z1,x0,z0]]){
  let geo=gridGeo(154,1,(a,b)=>{let x=mix(u,v,a),z=mix(w,t,a);return [x,mix(-.63,land(x,z,mode)+.006,b),z]},5,1.6)
  mesh(labLand,geo,chip,false).userData.once=true
 }
 let cap=mesh(labLand,new T.BoxGeometry(x1-x0,.09,z1-z0),chip,false);cap.position.set((x1+x0)*.5,-.67,(z1+z0)*.5);cap.userData.once=true
 if(cut){
  let along=cut===1,pts=baseProfile[along?0:1],point=(u,y)=>along?[3.35,y,u]:[u,y,7.47]
  let lo=pts[0],hi=pts[pts.length-1]
  datumLine([point(lo,F),point(hi,F)])
  for(let i of [lo,hi]){
   let h=along?land(3.27,i,mode):land(i,7.34,mode);datumLine([point(i,h),point(i,F)])
   for(let y of [h,F])datumLine([point(i-.22,y),point(i+.22,y)])
  }
 }
 gauge.visible=!!cut;labLand.position.y=-unearth*7.51;labLand.visible=unearth<.994
 let cp=cut===1?new T.Plane(V(-1,0,0),3.57):new T.Plane(V(0,0,-1),7.64)
 renderer.clippingPlanes=cut?[cp]:[]
 renderer.shadowMap.needsUpdate=true
}
const blocks=[[deck,.68],[life,.68],[walls,1.83],[posts,1.83],[porch,1.83],[frame,3.33],[roof,4.94]]
function lift(){
 for(let [g,k] of blocks)g.position.y=k*spread
 gauge.visible=lab&&!!cut&&spread===0
 labLand.position.y=-unearth*7.51;labLand.visible=lab&&unearth<.994
 renderer.shadowMap.needsUpdate=true
}
function labPose(){
 let vertical=innerWidth<720||innerWidth<innerHeight*1.05
 const add=vertical?0:3.45,dy=vertical?2.83:0
 let t=cut===1?[28.1,7.94,2-add,0,6.32+2*spread-dy,2-add,39]:cut===2?[3.11+add,8.2,30.45,2.18+add,6.3+2*spread-dy,1,39]:[19.44+add,16,26.13-add,add*.807,5.41+2*spread-dy,1.978-add*.516,39]
 if(!vertical){t[6]=41+8*spread;t[4]-=.29}
 if(vertical){t[6]=max(49,min(88,41/cam.aspect+spread*5));t[4]-=1.925}
 return t
}
function labUpdate(reset=true){
 let options=['平坦地面','倾斜山坡','潮湿河谷']
 for(let [i,b] of Array.from($('landButtons').children).entries())b.setAttribute('aria-pressed',i===mode)
 for(let [i,b] of Array.from($('cuts').children).entries())b.setAttribute('aria-pressed',i===cut)
 $('hypothesis').textContent=['地面平整，整排短支点就能托平楼板。上部仍保留原来的转角和廊道。','从背坡进门，再走到临河廊端。楼板没有下沉，脚下的地面却越来越低。','把同一栋楼放到较低的湿谷，两端都要用长柱。原来的背坡入口还接得上吗？'][mode]
 $('nearText').textContent=cut===2?'左侧':'背坡';$('farText').textContent=cut===2?'右侧':'临河'
 $('nearValue').textContent=(cut===2?measure(.59,7.34):measure(3.27,-4.36))+' m'
 $('farValue').textContent=(cut===2?measure(5.88,7.34):measure(3.27,8.59))+' m'
 $('pair').textContent=cut===2?'横向两端 · 楼面至地面':'沿坡两端 · 楼面至地面'
 $('soil').value=unearth*100;$('lift').value=spread*100
 $('soilRead').textContent=unearth===1?'已移开':unearth?'移动中':'原位'
 $('liftRead').textContent=spread===0?'合拢':spread===1?'展开':'分层'
 if(reset){excavate();pose(labPose())}
 lift()
}
function studyOn(){
 stopTour()
 if(walk)setWalk(false)
 let savePhase=phase;sunlight(0);phase=savePhase;nightPower.value=0;for(let f of flares)f.visible=false
 hidePanels();lab=true;world.visible=sky.visible=false;scene.background=C(0x202f31)
 document.body.classList.add('lab');$('labPanel').hidden=false
 mode=1;unearth=spread=0;cut=1;ctl.maxDistance=60;ctl.minDistance=3;ctl.maxPolarAngle=pi*.6
 sun.position.set(28,42,29);sun.intensity=3.02;hemi.intensity=1.98;hemi.color.set(0xf2faff);hemi.groundColor.set(0xffddbb)
 renderer.toneMappingExposure=1.15;scene.fog.density=.0015
 for(let m of [timber,rock,slate,tcap])m.side=T.DoubleSide
 labUpdate()
}
function studyOff(){
 if(!lab)return
 lab=false;cut=unearth=spread=0;if(mode!==1)base(1);mode=1;lift()
 renderer.clippingPlanes=[];world.visible=sky.visible=true;scene.background=null;labLand.visible=gauge.visible=false
 for(let m of [timber,rock,slate,tcap])m.side=T.FrontSide
 document.body.classList.remove('lab');$('labPanel').hidden=true
 ctl.maxDistance=65;ctl.minDistance=.42;ctl.maxPolarAngle=pi*.83
 for(let f of flares)f.visible=true;sunlight(phase)
}

