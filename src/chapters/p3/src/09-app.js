const pages=[
 ['沿河','水上看吊脚楼','顺着石阶往上看，哪一排柱子托住了木廊？',[17,2.35,28,-2,4.87,4,45]],
 ['正望','一楼两面','从河面数一数，再到背坡看，进门到了哪一层？',[-2.11,3.16,26.53,.68,5.67,4.4,44]],
 ['鸟瞰','山路与河街','找出横向的正屋，再看哪一翼转向了河面。',[-11.8,23.6,27,.7,5.45,2.58,47]],
 ['背坡','石板路入户','沿着山腰的石板路，只需几步就能踏进堂屋。',[.018,6.337,-6.58,.08,6.496,1.7,67]],
 ['堂屋','堂屋里的光','穿过前门，看看同一层地板伸向了哪里。',[.11,6.78,-2.789,-.102,6.45,1,72]],
 ['转廊','转过屋角','从这里走向廊端。留意脚下有没有台阶。',[1.096,6.8,2.036,1.067,6.32,8.3,66]],
 ['廊端','凭栏看水','地板一直平着，为什么离地面越来越远？',[1.14,6.814,7.699,.224,3.808,10.126,70]],
 ['柱脚','从柱础到楼板','从石础向上看，找出托住楼板的柱和横梁。',[-2.628,1.674,10.49,2.955,2.718,6.52,62]],
 ['窗棂','木作近看','细看窗棂的花心、廊边的方格和檐下的悬柱。',[4.431,6.592,8.323,3.065,6.742,7.388,76]]
]
const poses=pages.map(p=>p[3]),controls=$('views'),buttons=[],body=document.body
let current=0,marks=false,paused=matchMedia('(prefers-reduced-motion: reduce)').matches,last=0,awake=true,lastPose=null
function pose(src){
 let a=src.slice(),wide=cam.aspect
 if(!lab&&wide<1.24&&poses.indexOf(src)<3&&poses.includes(src)){let q=poses.indexOf(src)
  a=wide<.8?[[1.87,3.35,26.9,1,5.193,6,61],[-2.02,4.35,27,.33,5.81,6,64],[-8.1,24,26,0,5.7,2,69]][q]:a}
 ctl.enabled=!walk;ctl.enableDamping=false;ctl.update();ctl.enableDamping=true
 cam.position.set(...a);ctl.target.set(...a.slice(3));cam.fov=a[6];cam.clearViewOffset()
 if(lab&&(innerWidth<720||innerWidth<innerHeight*1.05))cam.setViewOffset(innerWidth,innerHeight,0,innerHeight*.112,innerWidth,innerHeight)
 cam.updateProjectionMatrix();cam.lookAt(ctl.target);if(!walk&&!touring)ctl.update();refPending=true;awake=true
}
function resize(){cam.aspect=innerWidth/innerHeight;renderer.setPixelRatio(min(CLASSROOM?1:2,devicePixelRatio));renderer.setSize(innerWidth,innerHeight);cam.updateProjectionMatrix()
 bounce.setSize(Math.min(1536,Math.max(640,innerWidth)),Math.min(1024,Math.max(448,innerHeight)))
 if(lab)pose(labPose());else if(!walk&&lastPose!=null&&abs(lastPose-cam.aspect)>.45)pose(poses[current])
 lastPose=cam.aspect;refPending=awake=true
}
addEventListener('resize',resize);resize()
function hidePanels(){for(let n of ['lesson','help'])$(n).hidden=true;body.classList.remove('panel')}
function panel(n){stopTour();let start=$(n).hidden;hidePanels();if(start){body.classList.add('panel');$(n).hidden=false}}
function go(i){
 stopTour();hidePanels();if(walk)setWalk(false);if(lab)studyOff()
 current=i;pose(poses[i]);let [l,t,h]=pages[i];$('title').textContent=t;$('hint').textContent=h;$('count').textContent='0'+(i+1)+'　/　09'
 buttons.forEach((b,j)=>b.setAttribute('aria-pressed',j===i));let b=buttons[i];controls.scrollLeft=b.offsetLeft-controls.offsetLeft-controls.clientWidth*.5+b.offsetWidth*.5
}
for(let [i,p] of pages.entries()){let b=document.createElement('button');b.textContent=p[0];b.onclick=()=>go(i);b.id='view'+i;b.title=(i+1)+' · '+p[1];controls.append(b);buttons.push(b)}
const pinInfo=[['正屋',-3.31,10.85,.016],['转角楼翼',3.54,11.49,7.36],['架空层',3.29,2.498,8.58],['河埠石阶',-3.864,1.652,7.48],['挑廊',1.36,5.56,8.71],['背坡入口',.056,6.99,-4.35],['悬柱',2.335,7.5,8.628],['石础',.59,.81,8.59],['方格栏杆',.602,5.9,6.169]]
let pins=pinInfo.map(([t,...v],i)=>{let node=document.createElement('span');node.className='pin';node.textContent=t;$('pins').append(node);return {node,p:V(...v),i}})
function labelFrame(){
 $('pins').hidden=!marks||lab||walk
 if($('pins').hidden)return
 let used=[]
 for(let {p,node,i} of pins){let q=p.clone().project(cam),x=(.5+q.x/2)*innerWidth,y=(.5-q.y/2)*innerHeight-20
 let show=q.z<1&&q.z>0&&x>48&&x<innerWidth-48&&y>111&&y<innerHeight-101&&
 (i!==5||cam.position.z<-3||cam.position.y>15)&&(i===5||cam.position.z>.45||cam.position.y>15)&&(i<6||cam.position.distanceTo(p)<10)&&!used.some(([a,b])=>abs(x-a)<115&&abs(y-b)<69)
 node.hidden=!show;if(show){used.push([x,y]);node.style.left=x+'px';node.style.top=y+'px'}
 }
}
const between=(x,a,b)=>x>=a&&x<=b
function free(x,z){
 if(between(z,-6.764,-4.746)&&abs(x)<5)return abs(x)<4.69||abs(z+5.859)<.566
 if(z< -4.043)return abs(x)<.97&&z>=-6.681
 if(z< -3.481)return abs(x)<.683||abs(x)>1.164&&abs(x)<4.717
 if(z<.716)return x>-.485&&x<.582
 if(z<1.442){if(z<1.019&&x>1.382&&x<5.106)return false
 return x> -4.272&&x<5.511&&!(x>1.377&&x<5.08&&z>1.378)}
 if(between(x,-4.444,-3.283)&&z<10.58)return true
 if(z>9.996&&z<10.58&&x>=-4.46&&x<=-.482)return true
 if(z>8.275||x<.865||x>5.585)return false
 if(z>7.632)return true
 if(x>5.158)return true
 if(z>5.174&&z<7.06&&x>1.115)return false
 return x<1.438
}
function walkHeight(x,z){
 if(z<-4.344)return mix(4.647,F,sm(-5.2,-4.344,z))
 if(z>1.401&&x<0)return clamp(.173+(9.64-z)*.607,.119,F)
 return F
}
function face(){cam.rotation.order='YXZ';cam.rotation.set(phi,theta,0,'YXZ');refPending=awake=true}
function setWalk(on){
 stopTour()
 pauseWalk();hidePanels()
 if(on){
  if(lab)studyOff()
  cam.clearViewOffset()
  let i=current<3?3:current
  let a=poses[i].slice();if(i===3)a[2]=-6.536
  if(i===8)a=[3.87,6.8,8.057,3.28,6.61,7.36,68]
  if(i===7)a=[-3.87,1.72,10.324,-3.85,4.81,3.11,68]
  walk=true;ctl.enabled=false;cam.position.set(a[0],walkHeight(a[0],a[2])+1.6,a[2]);let d=V(...a.slice(3)).sub(cam.position).normalize();theta=Math.atan2(-d.x,-d.z);phi=Math.asin(d.y);cam.fov=68;cam.updateProjectionMatrix();face()
 }else{
  walk=false;ctl.enabled=true;ctl.target.copy(cam.position).addScaledVector(cam.getWorldDirection(V()),2.24);ctl.update()
 }
 body.classList.toggle('walking',walk);$('walk').textContent=walk?'退出漫游':'步行漫游'
}
$('guide').onclick=tourStart
canvas.addEventListener('wheel',stopTour,{passive:true,capture:true})
canvas.addEventListener('pointerdown',stopTour,{capture:true})
canvas.addEventListener('pointerdown',e=>{hidePanels();if(!walk||drag)return;drag={x:e.clientX,y:e.clientY,id:e.pointerId};canvas.setPointerCapture(e.pointerId)})
canvas.addEventListener('pointermove',e=>{if(!walk||e.pointerId!==drag?.id)return;theta-=(e.clientX-drag.x)*.0047;phi=clamp(phi-(e.clientY-drag.y)*.00455,-1.44,1.422);drag.x=e.clientX;drag.y=e.clientY;face()})
for(let type of ['pointerup','pointercancel','lostpointercapture'])canvas.addEventListener(type,e=>{if(e.pointerId===drag?.id)drag=null})
canvas.ondblclick=e=>{if(walk||lab)return;let ray=new T.Raycaster();ray.setFromCamera(new T.Vector2(2*e.clientX/innerWidth-1,1-2*e.clientY/innerHeight),cam)
 let it=ray.intersectObjects([house,village,hills],true)[0];if(it){ctl.target.copy(it.point);ctl.update()}}
$('walk').onclick=()=>setWalk(!walk);$('labels').onclick=()=>{$('labels').setAttribute('aria-pressed',marks=!marks);labelFrame()}
$('study').onclick=()=>panel('lesson');$('helpBtn').onclick=()=>panel('help')
document.querySelectorAll('#help .close,#lesson .close').forEach(b=>b.onclick=hidePanels)
$('lab').onclick=$('tryLab').onclick=studyOn;$('exitLab').onclick=$('back').onclick=()=>go(current)
for(let [i,b] of Array.from($('landButtons').children).entries())b.onclick=()=>{mode=i;base(i);labUpdate()}
for(let [i,b] of Array.from($('cuts').children).entries())b.onclick=()=>{cut=i;labUpdate()}
$('soil').oninput=e=>{unearth=+e.target.value/100;labUpdate(false)}
$('lift').oninput=e=>{let q=+e.target.value/100;ctl.target.y+=(q-spread)*2.1;cam.position.y+=(q-spread)*2.1;spread=q;cam.fov=labPose()[6];cam.updateProjectionMatrix();labUpdate(false)}
$('resetLab').onclick=()=>{cut=1;spread=unearth=0;mode=1;base(1);labUpdate()}
function hour(i){sunlight(i);for(let j=0;j<3;j++)$('sun'+j).setAttribute('aria-pressed',i===j)}
for(let k=0;k<3;k++)$('sun'+k).onclick=()=>hour(k)
$('full').onclick=async()=>{try{if(!document.fullscreenElement)await document.documentElement.requestFullscreen();else await document.exitFullscreen()}catch{$('full').hidden=true}}
$('restore').onclick=$('clean').onclick=()=>{body.classList.toggle('clean');if(walk)pauseWalk()}
function motionLabel(){$('motion').textContent=paused?'恢复船与风':'暂停船与风'}
$('motion').onclick=()=>{paused=!paused;motionLabel()};motionLabel()
window.addEventListener('keydown',e=>{
 let k=e.key.toLowerCase()
 if(e.ctrlKey||e.altKey||e.metaKey)return
 if(e.target.tagName==='INPUT'&&k!=='escape')return
 if(k==='escape'){if(touring){stopTour();return}if(body.classList.contains('clean'))$('restore').click();else if(body.classList.contains('panel'))hidePanels();else if(lab)go(current);else if(walk)setWalk(false);return}
 if(e.repeat&&['f','h','l',' '].includes(k))return
 if(k==='h')$('clean').click();if(k==='f')setWalk(!walk);if(k==='l'&&!walk&&!lab)$('labels').click()
 if(k===' '){e.preventDefault();lab?pose(labPose()):go(current)}
 if(/^[1-9]$/.test(k))go(+k-1)
 if(walk&&['w','a','s','d','arrowleft','arrowright','arrowup','arrowdown','shift'].includes(k)){e.preventDefault();keys.add(k)}
})
window.addEventListener('keyup',e=>keys.delete(e.key.toLowerCase()))
for(let [tit,q,a,i] of [
 ['环境与气候','两面各要爬几级台阶？','靠山的路接近生活层，临河一面则要爬一长段石阶。坡度和水汽都会影响选址，地板离地也给空气流动留出了空间。',3],
 ['建筑材料','柱子为什么落在石头上？','木柱把上面的重量传到石础。石础把柱端与潮湿泥土隔开。当地资料还提到杉木、柏木和用泥土烧制的青瓦。',7],
 ['结构形制','楼板是斜的吗？','沿廊走到尽头没有下楼。沿坡纵剖能看到下方的木柱逐渐变长，楼板仍在同一高度。',5],
 ['文化与礼俗','方格和金瓜能告诉我们什么？','永顺转角楼有以方格装饰木栏、以瓜形装饰悬柱的做法。纹样可寄托祈福心愿。要判断房间由谁使用，还要看当地习俗和住户记录。',8],
 ['迁移题','换到厚黄土坡地，还用长木柱吗？','先说当地能取得什么材料，再比较顺坡架空、整平台地与靠崖开挖。还需知道土层稳定性、暴雨排水、木料成本和当地建造经验。没有家庭资料，不能只凭地形分配房间。',2]
]){
 let item=document.createElement('details'),title=document.createElement('summary'),para=document.createElement('p'),b=document.createElement('button')
 title.textContent=tit+'　'+q;para.textContent=a;b.textContent='看现场　↗';b.onclick=()=>go(i);item.append(title,para,b);$('cards').append(item)
}
function render(){if(!walk&&!touring)ctl.update();if(!lab){animateValley(time.value);reflect(time.value)}renderer.render(scene,cam);labelFrame()}
ctl.addEventListener('change',()=>{refPending=awake=true})
function tick(t){
 let dt=min(.1,(t-last)/1000)||.016;last=t
 if(!document.hidden){if(!paused)time.value+=dt;if(walk)walkFrame(dt);if(touring){tourAt+=dt;if(tourAt>=43){stopTour();go(6)}else follow(tourAt)}if(!paused||touring||awake||walk||renderer.shadowMap.needsUpdate){awake=false;render()}}
 requestAnimationFrame(tick)
}
document.addEventListener('visibilitychange',()=>{last=performance.now();awake=true})
hour(0);go(0)
window.p3={follow,pose,poses,cam,renderer,sunlight:hour,render,scene,ctl,go,land,supports,free,walkHeight,skiff,scans,scanInfo,neighbours,get state(){return {touring,tourAt,current,lab,phase,mode,spread,walk,cut,unearth,marks,paused,theta,phi,stick,time:time.value}}}
manager.onError=()=>{$('progress').textContent='材质未能载入，请检查资源池。'}
manager.onLoad=async()=>{try{await loadScans()}catch(e){console.error(e);$("progress").textContent="近岸资源加载失败。请检查文件完整性。";return}render();body.dataset.ready=1;body.classList.add('ready');requestAnimationFrame(tick)}

