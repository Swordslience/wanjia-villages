// A vertical billet in its drift. The saw-cut upper wedge separates without scaling either piece.
const sample=group(demo,'取雪与斜切'),offcut=group(sample,'切除的楔角'),blade=group(demo,'切线'),door=group(house,'门洞雪塞')
function wedge(upper){
 return volume((u,v,w)=>{
 const top=.5-.75*Math.tan(pi/6)*(1-u)
 let y=upper?mix(top,.5,v):top*v
 return [u*.75-.375,y-.5,w*TK-TK/2,C(0xffffff,(.82+.18*w)*(upper?.86:1))]
 },23,10,5)
}
mesh(sample,wedge(false),snow);mesh(offcut,wedge(true),snow)
box(demo,powder,-.755,-.31,-.2,.74,.62,1.4);box(demo,powder,.755,-.31,-.2,.74,.62,1.4)
box(demo,powder,0,-.31,-.535,.77,.62,.905);box(demo,powder,0,-.57,-.01,.77,.12,1.02)
box(blade,metal,0,0,0,.007,.491,.184);wood(blade,0,.268,0,.054,.105,.216,0xf7ce95,0,true)
box(door,powder,0,-.27,2.08,.664,.455,.151,0xf0f4ff,null,true)
flush()
let virgin=true,mode=0,progress=39,playing=false,selected=0,pulled=true,dims=true,overhead=false,cover=true,savedCover,savedHour
let lab=false,walk=false,touring=false,drag=null,theta=0,phi=0,keys=new Set()
const narrow=()=>innerWidth<=740||innerWidth/innerHeight<=1.05
const sheet=[new T.Plane(V(-1,0,0),.0005)],tabNames=['builder','cutTool','pieceTool']
const stages=[[0,'取雪'],[3,'修坡'],[19,'起圈'],[48,'盘筑'],[74,'留口'],[75,'封顶'],[76,'开门'],[84,'加廊']]
const stand=V(0,.97,0)
function labPose(){
 let wide=innerWidth/innerHeight,mini=narrow(),f=mini?clamp(38/wide,48,106):wide<1.52?51:42
 if(mode===1){
 let d=mini?10.25:9.1
 return overhead?[.018,d-.55,.67,0,0,.67,mini?clamp(35/wide,49,91):clamp(70/wide,49,72)]:[d,1.24,1.07,0,.61,1.07,mini?clamp(41/wide,55,111):clamp(77/wide,38,75)]
 }
 if(mode===2){
 let p=wall[selected],a=p.where.clone().addScaledVector(p.dir,.22)
 let dir=V().copy(p.dir).multiplyScalar(2.6)
 dir.add(V(dir.z*.8-.84,1.1,-dir.x*.8+.8)).normalize()
 if(selected===71)dir.set(.78,.53,.31).normalize()
 let b=a.clone().addScaledVector(dir,mini?3.33:2.76)
 return [...b.toArray(),...a.toArray(),f]
 }
 if(progress<=3)return [1.18,1.12,2.45,0,.058,0,mini?clamp(46/wide,58,109):min(73,f+13)]
 if(progress>=73&&progress<75.1)return [2.62,5.86,2.62,0,1.73,0,mini?clamp(45/wide,66,107):f+10]
 if(progress>=75.1)return [3.15,1.38,7.18,0,.58,1.06,mini?clamp(42/wide,57,112):f+4]
 return [4.4,4.45,5.0,0,.72,.37,f]
}
function setCover(v){
 cover=v;shelter.value=+v;awning.visible=v;windbreak.visible=v&&!lab
 $('coverSwitch').textContent=v?'移去示意拱廊':'加上示意拱廊'
 for(let id of ['canopy','canopyLab'])$(id).textContent=v?'移去附加拱廊':'加上示意拱廊'
 renderer.shadowMap.needsUpdate=true;awake=true
}
$('coverSwitch').onclick=$('canopy').onclick=$('canopyLab').onclick=()=>setCover(!cover)
const trimLine=new T.LineBasicMaterial({color:0xffba55,transparent:true,opacity:.94,depthTest:true})
const tracked=new Map()
let activeMarker=null
function outline(i){
 if(activeMarker)activeMarker.visible=false
 if(i<0)return
 if(!tracked.has(i)){
 const a=wall[i].g,b=group(a,'边线')
 for(let o of a.children.filter(it=>it.isMesh))b.add(new T.LineSegments(new T.EdgesGeometry(o.geometry,32),trimLine))
 tracked.set(i,b)
 }
 activeMarker=tracked.get(i);activeMarker.visible=true
}
function restoreSet(section,quantity,arches){
 for(let [arr,q] of [[wall,quantity],[tunnel,arches]])for(let [i,{g,dir}] of arr.entries()){
 g.visible=q>i
 if(!g.visible)continue
 let amt=1-sm(0,1,q-i)
 g.position.copy(dir).multiplyScalar(amt*(arr===wall?.49:.25))
 g.position.y+=amt*(arr===wall?.36:.22)
 for(let o of g.children)if(o.isMesh)o.visible=!section||!o.userData.half
 }
}
function playSet(v){playing=v;$('play').textContent=v?'暂停':progress>=84?'再看一次':virgin?'从头播放':'播放建造'}
function workshop(reset=true){
 const cutting=mode===1,one=mode===2,show=lab&&mode===0,billet=show&&progress<=3,q=show?clamp(progress-3,0,72):72
 const closed=!show||progress>=76
 const planView=cutting&&overhead
 renderer.clippingPlanes=planView?[
 new T.Plane(V(-1,0,0),2.59),new T.Plane(V(1,0,0),2.59),new T.Plane(V(0,0,1),2.5),new T.Plane(V(0,0,-1),3.84)]:cutting?sheet:[]
 sky.visible=!(cutting||billet);scene.background=sky.visible?null:C(0x182c43)
 world.visible=!lab;ground.visible=(!cutting||planView)&&!billet;cutBase.visible=cutting&&!planView;demo.visible=billet
 house.visible=!billet;room.visible=closed&&!one;apron.visible=closed&&!cutting&&!one
 shade.value=room.visible?1:0;explain.value=lab&&!billet&&!closed||one?.95:0
 awning.visible=show?progress>76:cover&&!one&&!planView
 $('canopyLab').hidden=planView
 shelter.value=+awning.visible;windbreak.visible=awning.visible&&!cutting&&(!show||progress===84)
 door.visible=show&&progress>3&&progress<76
 door.position.set(sm(75.44,76,progress)*.56,0,-sm(75,75.62,progress)*.78)
 sample.position.y=.71*sm(.74,1.94,progress)
 offcut.position.set(-.12*sm(2,3,progress),.167*sm(2,3,progress),.07*sm(2,3,progress))
 blade.visible=progress<=.84;blade.position.set(-.38,.226-.484*sm(0,.74,progress),0)
 outline(-1)
 restoreSet(cutting&&!planView,planView?17:q,show?(progress-76)*3.5:28)
 if(one){
 if(pulled)wall[selected].g.position.copy(wall[selected].dir).multiplyScalar(.59)
 outline(selected)
 }else if(show&&q>0&&progress<=75)outline(Math.ceil(q)-1)
 $('labPanel').hidden=!lab;$('floorTags').hidden=!cutting||!dims
 for(let i=0;i<3;i++){ $(tabNames[i]).hidden=mode!==i;$('methods').children[i].setAttribute('aria-pressed',i===mode)}
 let title,context,note
 if(cutting){
 title='卧台高出门坑 50 厘米'
 context='门洞净高约 46 厘米。沿着雪沟进去，先到下凹的门坑，再登上留在原处的雪台。冷空气容易积在低处。'
 if(planView){title='只留底圈，俯看门坑和卧台';context='门洞宽约 67 厘米，进去以后，门坑扩宽到 1.45 米。看看取雪的位置和卧台的边缘怎样衔接。'}
 note='外侧短拱廊是可拆的教学示意。平视切去近侧一半，俯视去掉上部雪块和拱廊。'
 for(let [id,v] of [['dims',dims],['over',overhead],['cross',!overhead]])$(id).setAttribute('aria-pressed',v)
 }else if(one){
 $('number').value=selected+1;$('blockRead').textContent=(selected+1)+' / 72'
 title=selected===71?'第 72 块 · 封住顶口':selected===ventIndex?'第 '+(selected+1)+' 块 · 顶侧通气孔':selected===0?'第 1 块 · 斜坡起点':'第 '+(selected+1)+' 块 · 向内倾斜'
 context=selected===71?'仔细看封顶块下窄上宽的侧面。把它合回去，观察四周的雪块怎样托住它。':selected===ventIndex?'顶侧留有直径约 8 厘米的通气孔。在取出的雪块上转动视角，找到孔道的两端。':selected===0?'起圈时把雪块上缘修成斜坡，实验记录的起坡角约为 30°。沿着斜坡，下一块逐渐升高。':'每一块都按相邻雪块修整。把它放回去，找找下缘跨过了哪几条接缝。'
 note='块号依照本模型的砌筑次序编排。拖动旋转，滚轮或双指缩放。'
 $('fit').textContent=pulled?'合回':'取出'
 }else{
 let j=stages.findLastIndex(a=>a[0]<=progress+.00001)
 const here=progress>.83&&progress<2?'提起雪坯':progress>=2&&progress<=3?'修出斜面':progress>3&&progress<19?'垒出底圈':progress>=19&&progress<74?'沿坡向上盘筑':progress>76?'附加演示 · 短拱廊':stages[j][1]
 title=here+(q>0?'　'+floor(q)+' / 72 块':'')
 context=progress<2?'从风积雪中切出雪坯。实验所用雪坯最初约长 75、高 50 厘米，块厚平均 14.7 厘米。':progress<=3?'移走斜切的上角，留下起坡。这里放大了切面，方便比较切削前后的形状。':progress<19?'雪沟留在脚下，跨沟放长块。底圈的一段上缘斜向升高，留给下一圈搭接。':progress<74?'沿着斜坡向上砌。雪块一边上升，一边向屋内倾，越往上，围出的圈越小。':progress<75?'只剩顶口。转到上方，观察最后一块将落在哪里。':progress<76?'顶口合拢了，侧上方仍有通气孔。下一步取下沟口的雪塞。':progress===76?'取出门口的雪塞，用松雪填缝、培护墙脚。图中原型的门外是一条敞开的雪沟。':'另用 28 块雪块示意一种短拱廊。进入纵剖，移开它就能看到实测图中的敞沟。'
 note='切削与开口的动作有所简化。进度条可逐块往返，橙色边线跟随当前雪块。'
 $('progressBar').value=progress;$('pct').textContent=Math.round(progress/84*100)+'%'
 Array.from($('steps').children).forEach((b,i)=>b.setAttribute('aria-pressed',i===j))
 }
 $('pair').textContent=title;$('explain').textContent=context;$('labNote').textContent=note
 if(reset&&lab)pose(labPose())
 renderer.shadowMap.needsUpdate=true;awake=true
}
function progressTo(v){
 let groupAt=t=>t<=3?0:t<73?1:t<75.1?2:3
 virgin=false;let before=groupAt(progress);progress=clamp(v,0,84)
 workshop(before!==groupAt(progress));playSet(playing&&progress<84)
}
function studyOn(start=0){
 stopTour();hidePanels()
 if(walk)setWalk(false)
 if(!lab){savedCover=cover;savedHour=hourId;sunlight(0);lab=true;body.classList.add('lab')}
 if(start===1&&mode!==1)overhead=false;mode=start;playSet(false);workshop()
}
function studyOff(){
 lab=false;body.classList.remove('lab');mode=0;playSet(false);setCover(savedCover);sunlight(savedHour);workshop(false)
}
for(let [i,b] of Array.from($('methods').children).entries())b.onclick=()=>studyOn(i)
for(let [n,t] of stages){
 let b=document.createElement('button');b.textContent=t;b.id='stage'+n;b.onclick=()=>{playSet(false);progressTo(n);pose(labPose())};$('steps').append(b)
}
$('play').onclick=()=>{if(progress>=84||virgin)progressTo(0);playSet(!playing)}
$('progressBar').oninput=e=>{playSet(false);progressTo(+e.target.value)}
$('prev').onclick=()=>{playSet(false);progressTo(Math.ceil(progress)-1)}
$('next').onclick=()=>{playSet(false);progressTo(floor(progress)+1)}
$('restart').onclick=()=>{playSet(false);progressTo(0);pose(labPose())}
$('number').oninput=e=>{selected=+e.target.value-1;pulled=true;workshop()}
for(let [id,index] of [['slope',0],['vent',ventIndex],['key',71]])$(id).onclick=()=>{selected=index;pulled=true;workshop()}
$('fit').onclick=()=>{pulled=!pulled;workshop(false)}
$('dims').onclick=()=>{dims=!dims;workshop(false)}
$('cross').onclick=()=>{overhead=false;workshop()}
$('over').onclick=()=>{overhead=true;workshop()}

