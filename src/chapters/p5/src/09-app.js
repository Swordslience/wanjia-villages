let pinInfo=[
 ['压实雪块',.21,1.93,.83,[0,1]],['木橇',3.32,.66,1.83,[0,1,2]],['绑绳',3.89,.29,1.78,[2]],['雪沟',0,-.14,4.65,[0,1,3]],['门洞',0,-.132,2.15,[3,4,8]],['拱廊示意',0,.601,3.4,[0,1,3]],['吊锅',-.95,.68,.073,[5,6,7,8]],['石灯',-.825,.246,.217,[5,6,7,8]],['皮褥',.62,.127,-.49,[5,7,8]],['门坑',0,-.39,1.07,[4,5,8]],['通气孔',...ventAt.toArray(),[9]],['封顶块',0,2.232,0,[9,1]]]
function labMark([t,x,y,z,views],section){
 let node=document.createElement('span');node.className=section?'leveltag':'pin';node.textContent=t;$(section?'floorTags':'pins').append(node);return {node,p:V(x,y,z),views,t}
}
const pins=pinInfo.map(a=>labMark(a,false)),tags=[['高差 50 cm',0,-.25,.45],['门洞高 46 cm',0,-.125,2.14],['内高 2.25 m',0,2.27,0],['卧台',.0,.196,-1.23],['雪沟',0,-.37,3.9],['门坑宽 1.45 m',-.63,-.37,1.1],['最大内径 4.10 m',-1.82,.06,0],['门洞宽 67 cm',.03,.018,2.08],['雪块平均厚 14.7 cm',0,1.48,-1.10]].map(a=>labMark(a,true))
function labelFrame(){
 $('pins').hidden=!marks||lab||walk||touring||body.classList.contains('panel')
 if(lab?(mode!==1||!dims):$('pins').hidden)return
 let used=[],bounds=$('labPanel').getBoundingClientRect()
 for(let [i,{p,node,views,t}] of (lab?tags:pins).entries()){
 let q=p.clone().project(cam),x=(.5+q.x/2)*innerWidth,y=(.5-q.y/2)*innerHeight-(lab?11:20),half=t.length*(narrow()?5.7:7.4)+8
 if(lab){
 node.textContent=narrow()?['高差 50 cm','高 46 cm','高 2.25 m','卧台','雪沟','宽 1.45 m','内径 4.10 m','宽 67 cm','平均厚 14.7 cm'][i]:t
 half=node.textContent.replace(/[^\x00-\xff]/g,'xx').length*(narrow()?3.05:4.08)+8
 }
 let show=(lab?(overhead?[3,4,5,6,7]:[0,1,2,3,4,8]).includes(i):views.includes(current)&&(i!==5||cover))&&q.z<1&&q.z>0&&x>half&&x<innerWidth-half&&y>(lab?53:99)&&y<innerHeight-(lab?24:109)&&(!lab||x<bounds.left-half||y<bounds.top-19)&&!used.some(([a,b,w])=>abs(x-a)<w+half&&abs(y-b)<(narrow()?28:40))
 node.hidden=!show;if(show){used.push([x,y,half]);node.style.left=x+'px';node.style.top=y+'px'}
 }
}

$('guide').onclick=tourStart
canvas.addEventListener('wheel',stopTour,{passive:true,capture:true})
canvas.addEventListener('pointerdown',stopTour,{capture:true})
canvas.addEventListener('pointerdown',e=>{hidePanels();if(!walk||drag)return;drag={x:e.clientX,y:e.clientY,id:e.pointerId};canvas.setPointerCapture(e.pointerId)})
canvas.addEventListener('pointermove',e=>{if(!walk||e.pointerId!==drag?.id)return;theta-=(e.clientX-drag.x)*.0047;phi=clamp(phi-(e.clientY-drag.y)*.00455,-1.44,1.422);drag.x=e.clientX;drag.y=e.clientY;face()})
for(let type of ['pointerup','pointercancel','lostpointercapture'])canvas.addEventListener(type,e=>{if(e.pointerId===drag?.id)drag=null})
canvas.ondblclick=e=>{if(walk||lab)return;let ray=new T.Raycaster();ray.setFromCamera(new T.Vector2(2*e.clientX/innerWidth-1,1-2*e.clientY/innerHeight),cam)
 let it=ray.intersectObjects([house,ground,sled],true)[0];if(it){ctl.target.copy(it.point);ctl.update()}}
$('reverse').onclick=()=>{if(!walk)return;pauseWalk();theta=wrap(theta+pi);phi=0;face()}
$('walk').onclick=()=>setWalk(!walk);$('labels').onclick=()=>{$('labels').setAttribute('aria-pressed',marks=!marks);labelFrame()}
$('study').onclick=()=>panel('lesson');$('helpBtn').onclick=()=>panel('help')
document.querySelectorAll('#help .close,#lesson .close').forEach(b=>b.onclick=hidePanels)
function hour(i){sunlight(i);for(let j=0;j<3;j++)$('sun'+j).setAttribute('aria-pressed',i===j)}
for(let k=0;k<3;k++)$('sun'+k).onclick=()=>hour(k)
$('full').onclick=async()=>{try{if(!document.fullscreenElement)await document.documentElement.requestFullscreen();else await document.exitFullscreen()}catch{$('full').hidden=true}}
$('restore').onclick=$('clean').onclick=()=>{body.classList.toggle('clean');if(walk)pauseWalk()
 if(lab){
  cam.clearViewOffset()
  if(!body.classList.contains('clean'))offsetForPanel()
  cam.updateProjectionMatrix();awake=true
 }}
function motionLabel(){$('motion').textContent=paused?'恢复风雪和灯焰':'暂停风雪和灯焰'}
$('motion').onclick=()=>{paused=!paused;motionLabel()};motionLabel()
window.addEventListener('keydown',e=>{
 let k=e.key.toLowerCase()
 if(e.ctrlKey||e.altKey||e.metaKey)return
 if(e.target.tagName==='INPUT'&&k!=='escape')return
 if(k==='escape'){if(touring){stopTour();return}if(body.classList.contains('clean'))$('restore').click();else if(body.classList.contains('panel'))hidePanels();else if(lab)go(current);else if(walk)setWalk(false);return}
 if(e.repeat&&['f','h','l',' '].includes(k))return
 if(k==='h')$('clean').click();if(k==='f')setWalk(!walk);if(k==='l'&&!walk&&!lab)$('labels').click()
 if(k===' '){e.preventDefault();lab?pose(labPose()):go(current)}
 if(/^[0-9]$/.test(k))go((+k+9)%10)
 if(walk&&['w','a','s','d','arrowleft','arrowright','arrowup','arrowdown','shift'].includes(k)){e.preventDefault();keys.add(k)}
})
window.addEventListener('keyup',e=>keys.delete(e.key.toLowerCase()))
$('lab').onclick=()=>studyOn(0);$('tryLab').onclick=()=>studyOn(1);$('back').onclick=()=>go(current)
for(let [tit,q,a,i] of [
 ['环境与气候','有雪的地方都能取材吗？','找一找风吹过的雪脊。研究者在雷索卢特考察了多处积雪，只有少数雪堆既够深，又能切出成块的硬雪。',1],
 ['建筑材料','为什么要给墙脚培雪？','压实雪块能保持形状，块与块之间还会留下缝隙。松雪可以填缝，也能沿屋脚堆出一圈护坡。',0],
 ['结构形制','雪块一层一层平放吗？','在工坊里找到第一块斜坡。沿坡垒起的墙不断向内收，最后只剩一处小口，放入修好的顶块就能合拢。',9],
 ['生活与文化','石灯只用来照明吗？','看灯上的吊锅。传统石灯 qulliq 也能供热和烹煮。这里呈现一种冬季生活场景，不能据此推断今天所有因纽特人的住房。',6],
 ['迁移题','和湘西吊脚楼相比，哪里抬高了？','吊脚楼用柱子把居住空间架起，适应坡岸地形。雪屋从地面向下挖出门坑，让留下的卧台相对更高。试着各画一条进屋的路线。',8]
]){
 let item=document.createElement('details'),title=document.createElement('summary'),para=document.createElement('p'),b=document.createElement('button')
 title.textContent=tit+'　'+q;para.textContent=a;b.textContent='看现场　↗';b.onclick=()=>go(i);item.append(title,para,b);$('cards').append(item)
}
function render(){
 if(!walk&&!touring)ctl.update()
 if(!lab&&!walk&&!touring){
 const p=cam.position,d=hyp(p.x,p.z)
 const floorY=abs(p.x)<well(p.z)&&p.z<7.34?bottom(p.z):land(p.x,p.z)
 if(p.y<floorY+.058){p.y=floorY+.058;cam.lookAt(ctl.target)}
 }
 flicker(time.value)
 if(walk){const {x,z}=cam.position
 $('floorBadge').textContent=hyp(x,z)<1.91?(z>.43?'门坑　·　向前上卧台':'卧台　·　回身望门'):abs(x)<.5&&z<6.87&&z>1.9?(z<4.8?'低入口　·　俯身':'雪沟　·　下行'):'雪原'
 }
 renderer.render(scene,cam);labelFrame()
}
ctl.addEventListener('change',()=>{awake=true})
function tick(t){
 let dt=min(.1,(t-last)/1000)||.016;last=t
 if(!document.hidden){
 if(!paused)time.value+=dt
 if(walk)walkFrame(dt)
 if(touring){tourAt+=dt;if(tourAt>=49){stopTour();go(9)}else follow(tourAt)}
 if(playing)progressTo(progress+dt*(progress<3?.62:progress<72?4.52:progress<76?.57:1.48))
 if((!paused&&(!lab||mode===1))||touring||awake||walk||renderer.shadowMap.needsUpdate){awake=false;render()}}
 requestAnimationFrame(tick)
}
document.addEventListener('visibilitychange',()=>{last=performance.now();awake=true})
setCover(true);workshop(false);hour(0);go(0)
window.p5={follow,pose,poses,cam,renderer,sunlight:hour,render,scene,ctl,go,land,free,walkHeight,wall,tunnel,ventAt,ventIndex,progressTo,studyOn,walkFrame,texs,
 get state(){return {touring,tourAt,current,lab,mode,progress,playing,cover,walk,marks,paused,theta,phi,stick:joystick,time:time.value,selected}}}
manager.onError=()=>{$('progress').textContent='材质未能载入，请检查资源池。'}
manager.onLoad=()=>{render();body.dataset.ready=1;body.classList.add('ready');requestAnimationFrame(tick)}

