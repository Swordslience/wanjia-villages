const narrow=()=>innerWidth<=740||innerWidth<innerHeight*1.05
function labPose(){
 const fam=mode===2,v=narrow(),z=spread
 if(mode===3)return [0,112,.15,0,0,0,v?Math.max(84,Math.atan(.398/cam.aspect)*360/pi):46]
 if(fam)return [-19.1-5*z,9.33+z*2.9,42+z*1.25,1.08,7.21+z*2.257,32.88+unearth*1.66,v?86+z*13+cut*(cut===1?7:0):51+z*10+(cut===1?7:0)]
 let p=mode===1?[4,31+z*3,84,0,5.4+z*2.1,-7.4,42]:[30,68,82,0,4.6+z*2.2,0,47]
 if(v){p[1]*=1.11;p[2]*=1.23;p[6]=Math.max(72,2*Math.atan(.38/cam.aspect)*180/pi)}
 return p
}
const levelsText=['一层 · 灶房','二层 · 禾仓','三层 · 卧房','四层 · 卧房']
const tags=levelsText.map(s=>{let e=document.createElement('span');e.textContent=s;e.className='leveltag';$('floorTags').append(e);return e})
function tagFrame(){
 let active=lab&&mode===2
 $('floorTags').hidden=!active
 if(!active)return
 tags.forEach((e,f)=>{
 let q=V(-1.01,Y[f]+1.04+f*spread*1.284,29.259).project(cam),x=(.5+q.x*.5)*innerWidth,y=(.5-q.y*.5)*innerHeight
 e.hidden=!(q.z<1&&q.z>0&&x>68&&x<innerWidth-16&&y>52&&y<innerHeight*(narrow()?.54:.96))
 e.style.left=x+'px';e.style.top=y+'px'
 })
}
function labUpdate(reframe=true){
 let diagram=mode===3,type=['quarter','half','family','plan'][mode]
 body.classList.toggle('diagram',diagram);$('planKey').hidden=!diagram
 if(activeSection?.part!==type){
  dropSection();activeSection=construct(studyRoot,type)
 }
 let {layers,villageInside,cover,ground}=activeSection
 for(let i=0;i<=4;i++){
  let {body:g,earth}=layers[i]
  g.position.y=earth.position.y=i*spread*1.284
  earth.position.z=mode===2?unearth*4.08:0
  g.visible=diagram?i===0:i!==4||cut!==2;earth.visible=!diagram||i===0
  if(i===4&&cut===1)g.position.y+=3.58
 }
 cover.visible=!diagram&&cut!==2
 cover.position.y=spread*2.9+(cut===1?4.31:0)
 villageInside.visible=true
 if(mode!==2){villageInside.position.y=cover.position.y=unearth*6.28;cover.position.y+=spread*2.9+(cut===1?4.31:0)}
 else villageInside.position.y=0
 $('hypothesis').textContent=[
 '沿着缺口由外往里找。四层外楼、两层二环、一层三环，最里面的天井通向祖堂。',
 '正对切面，找出两侧的走马廊。试试揭去屋顶，看各圈之间留出了几条露天环巷。',
 '抽出一列住屋和旁边的共用楼梯。移开背墙，再从侧面看墙厚和窗洞怎样随楼层变化。','上北下南，沿中轴找出三重门。点图上的字标，可到现场看井、楼梯、出入口和祖堂。'][mode]
 $('pair').textContent=mode===2?'夯土外墙厚度　·　首层至四层':'外环尺度　·　通廊与直径'
 $('nearText').textContent=mode===2?'墙底':'通廊';$('nearValue').textContent=mode===2?'1.50 m':'1.65 m'
 $('farText').textContent=mode===2?'墙顶':'外径';$('farValue').textContent=mode===2?'0.90 m':'73 m'
 $('actionName').textContent=mode===2?'移开夯墙':'抬升内圈'
 for(let [k,t] of [['soil',unearth],['lift',spread]]){
 $(k).value=t*100;$(k+'Read').textContent=t?Math.round(100*t)+'%':k==='soil'?'原位':'合拢'
 }
 for(let [k,j] of [['landButtons',mode],['cuts',cut]])Array.from($(k).children).forEach((b,i)=>b.setAttribute('aria-pressed',i===j))
 if(reframe)pose(labPose());else if(mode===2){cam.fov=labPose()[6];cam.updateProjectionMatrix()}
 renderer.shadowMap.needsUpdate=true;awake=true
}
function studyOn(){
 stopTour();if(walk)setWalk(false);hidePanels();lab=true
 let h=phase;sunlight(0);phase=h
 world.visible=house.visible=false;studyRoot.visible=true;scene.background=C(0x1d3031)
 body.classList.add('lab');$('labPanel').hidden=false
 mode=0;cut=unearth=spread=0;ctl.maxDistance=199;ctl.minDistance=2;ctl.maxPolarAngle=pi*.685
 sun.position.set(-48,82,77);sun.intensity=2.59;hemi.intensity=1.773;hemi.groundColor.set(0xffdaba)
 scene.fog.density=.00036;labUpdate()
}
function studyOff(){
 lab=false;studyRoot.visible=false;world.visible=house.visible=true;scene.background=null
 ctl.maxDistance=240;ctl.minDistance=.42;ctl.maxPolarAngle=pi*.83
 body.classList.remove('lab','diagram');$('labPanel').hidden=true;dropSection();sunlight(phase)
}


const diagramMarkers=[
 ['门',0,36.6,2],['门',36.31,0,2],['门',-36.31,0,2],
 ['堂',0,-1.96,4],['井',...wellCenters[0],3],['井',...wellCenters[1],3],
 ...spec.stairs.map(i=>['梯',...polar(D*i,32.29),6])
].map(([t,x,z,i],idx)=>{
 let e=document.createElement('button');e.className='mapspot';e.textContent=t;e.hidden=true
 e.title=['南门','东门','西门','祖堂','东井','西井','东南梯','东北梯','西北梯','西南梯'][idx]
 e.setAttribute('aria-label',e.title);$('overlay').append(e)
 e.onclick=()=>{
  go(i)
  if([1,2,5,7,8,9].includes(idx)){
   let a=ang(x,z),p=i===2?radpose(a,0,1.6,43.45,0,2.14,35,63):i===3?radpose(a,-.431,1.63,24.85,.1,.618,21.79,65):radpose(a,-.589,1.6,29.95,-.581,2.65,32.913,69)
   pose(p);$('title').textContent=e.title;$('hint').textContent=i===2?'沿横巷入楼，看看它与环巷在何处相交。':i===3?'另一口井在二环的另一侧。两处水井正好对称吗？':pages[i][2];$('count').textContent='底层走查'
   walkOverride=[p,0]
  }
 }
 return {e,p:V(x,1.1,z)}
})
function planTags(){
 for(let {e,p} of diagramMarkers){
  e.hidden=!lab||mode!==3
  if(e.hidden)continue
  let q=p.clone().project(cam),x=(.5+q.x*.5)*innerWidth,y=(.5-q.y*.5)*innerHeight
  e.hidden=q.z>1||x<16||x>innerWidth-16||y<43||y>innerHeight*(narrow()?.52:.944)
  e.style.left=x+'px';e.style.top=y+'px'
 }
}
