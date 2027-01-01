const wickGlow=mesh(world,new T.SphereGeometry(.029,10,7),wax,false)
wickGlow.position.set(-1.146,1.591,-4.739)
const smoke=group(world,'窑顶炊烟')
const plume=paint(128,(c,s)=>{
 const t=c.createRadialGradient(64,64,0,64,64,64);t.addColorStop(0,'#fffcf4e3');t.addColorStop(.58,'#f2eee552');t.addColorStop(1,'#eeebdf00');c.fillStyle=t;c.fillRect(0,0,s,s)
})
const chimneyPuffs=[]
for(let v of [[6.248,5.52,-2.142],[-12.45,7.891,-6.056],[19.3,14.42,-17.169],[-2.39,16.49,-19.754]]){
 let [x,y,z]=v
 box(world,brick,x,y+.755,z,.499,1.536,.476,tan);box(world,slate,x,y+1.54,z,.599,.119,.588,0x958979)
 for(let j=0;j<18;j++){
 let q=new T.Sprite(new T.SpriteMaterial({map:plume,transparent:true,depthWrite:false,opacity:.063}))
 smoke.add(q);chimneyPuffs.push({q,v,i:j})
 }}
flush()
function animate(t){
 for(let {q,v:[x,y,z],i} of chimneyPuffs){
 let p=(t*.087+i/18)%1,f=1-p
 q.position.set(x+.221*sin(p*7+t*.3)+p*p*3.24,y+1.62+p*5.4,z+p*p*1.84)
 q.scale.setScalar(.388+2.17*p);q.material.opacity=.137*f*(phase===2?.6:1)
 }
 hearth.intensity=[1.94,4.4,6.8][phase]*(1+.039*sin(7.62*t)+.016*sin(24*t))
 wickGlow.scale.y=1.862+.235*sin(t*14.88)
}
const points=[
 ['下层窑院',0,3.23,2,[0,1]],['窑顶院坪',-1.6,5.85,-3.82,[0]],['门楼',0,3.43,10.82,[0,1,2]],['石阶',0,-2.878,16.36,[0,1]],['明柱',-2.309,2.68,1.923,[3,4,5]],['砖石拱券',0,4.117,.142,[3,5]],['木格窗',.779,2.871,-.299,[5,7]],['石碾',mx,1.396,mz,[3,4]],['锅灶',1.192,1.722,-1.667,[6,7]],['炕桌',1.103,1.681,-3.341,[6,7]],['木柜',.145,1.389,-7.15,[6]],['院门',0,2.225,9.276,[7]],['上院入口',-8.333,6.04,-3.57,[8]],['石砌边墙',-9.226,2.845,2.967,[8]],['窑顶院坪',.093,5.57,-3.321,[9]],['上层正窑',.673,8.718,-8.94,[9]],['瓦房',4.42,3.21,6.03,[3]],['晒果',3.195,.38,5.593,[4]]
]
const labTags=[
 [['靠崖窑',0,4.08,-5],['窑前院坪',0,.09,5.7],['上层院坪',1.55,5.53,-4,2]],
 [['拱券',.03,4.214,-1.46],['覆土',.034,4.99,-5.596,1],['炕',.571,1.247,-3.099],['窑口',.062,2.1,-.156],['院坪',1,.15,4.58],['上层院坪',.73,5.56,-2.87,2]],
 [['砖石拱券',1.42,3.413,-2.825],['覆土',-.32,4.876,-2.84,1],['炕桌',1.133,1.547,-3.23],['上层院坪',1.54,5.53,-4.6,2]],
 [['上院',-1.531,5.67,-6.24],['出水槽',-1.52,5.456,.716],['瓦檐',-1.534,4.426,2.456],['下院石沟',-1.536,.169,5.65]],
 [['黄土坡',-.81,7.56,-6.356],['横向进窑',.441,1.58,.859],['院坪',1.052,.135,6.082]],
 [['地面',-5.485,5.166,-3.821],['下沉院心',0,0,0],['窑口',1.631,2.978,-4.49]],
 [['独立后墙',4.61,2.39,-1.212],['屋面',-.41,6.175,0],['窑口',-1.62,2.238,3.795]]
]
function marker(item,tag){
 let node=document.createElement('span');node.textContent=item[0];node.className=tag?'leveltag':'pin'
 $(tag?'floorTags':'pins').append(node);return node
}
const labMarkers=Array.from({length:7},()=>marker([''],true)),allPins=points.map(p=>marker(p,false))
function labelFrame(){
 $('pins').hidden=!marks||lab||walk||touring||body.classList.contains('panel')
 if(lab?!dims:$('pins').hidden)return
 let used=[],b=$('labPanel').getBoundingClientRect(),items=lab?labTags[mode===2?4+modelKind:mode===1?3:cut]:points
 let nodes=lab?labMarkers:allPins
 nodes.forEach((node,j)=>{
 let info=items[j];if(!info){node.hidden=true;return}
 let [name,X,Y,Z,n]=info
 if(lab){node.textContent=name;if(mode===0&&n)Y+=spread*(n===1?1.56:2.99)}
 let p=V(X,Y,Z).project(cam),x=(p.x+1)*innerWidth/2,y=(1-p.y)*innerHeight/2-(lab?13:20),r=name.length*(narrow()?6:8)+9
 let show=(lab||n.includes(current))&&p.z>0&&p.z<1&&x>r&&x<innerWidth-r&&y>(lab?64:111)&&y<innerHeight-(lab?19:113)&&(!lab||x<b.left-r||y<b.top-19)&&!used.some(([u,v,w])=>abs(u-x)<w+r&&abs(v-y)<42)
 node.hidden=!show;if(show){used.push([x,y,r]);node.style.left=x+'px';node.style.top=y+'px'}
 })
}
$('guide').onclick=tourStart
canvas.addEventListener('wheel',stopTour,{passive:true,capture:true})
canvas.addEventListener('pointerdown',stopTour,{capture:true})
canvas.addEventListener('pointerdown',e=>{hidePanels();if(!walk||drag)return;drag={x:e.clientX,y:e.clientY,id:e.pointerId};canvas.setPointerCapture(e.pointerId)})
canvas.addEventListener('pointermove',e=>{if(!walk||e.pointerId!==drag?.id)return;theta-=(e.clientX-drag.x)*.0047;phi=clamp(phi-(e.clientY-drag.y)*.00455,-1.44,1.422);drag.x=e.clientX;drag.y=e.clientY;face()})
for(let type of ['pointerup','pointercancel','lostpointercapture'])canvas.addEventListener(type,e=>{if(e.pointerId===drag?.id)drag=null})
canvas.ondblclick=e=>{if(walk||lab)return;let ray=new T.Raycaster();ray.setFromCamera(new T.Vector2(2*e.clientX/innerWidth-1,1-2*e.clientY/innerHeight),cam)
 let it=ray.intersectObjects([house,village,hills],true)[0];if(it){ctl.target.copy(it.point);ctl.update()}}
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
function motionLabel(){$('motion').textContent=paused?'恢复风与炊烟':'暂停风与炊烟'}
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
$('lab').onclick=()=>studyOn(0);$('tryLab').onclick=()=>studyOn(0);$('back').onclick=()=>go(current)
for(let [tit,q,a,i] of [
 ['地形','为什么上院要绕路走？','下层窑室伸进山坡，上院落在它的上方。从院外沿侧巷上行，观察脚下的石阶怎样把一段陡坡化成可以停脚的高台。',8],
 ['材料','拱券、窗格和屋檐用料相同吗？','沿窑口找砖石券、承接檐下木梁的明柱和细木窗格。砖石与木作分工，给窑口留出采光和出入的位置。',5],
 ['空间','怎样判断院坪下面还有一户？','从上院转身看较低的门楼，再剖开中窑核对。上院部分地坪压在下层窑顶的覆土之上。',9],
 ['日常','粮食加工放在什么地方？','看看院中的石碾和檐下悬挂的收成。石碾周围需要留出操作空间，院里的日照也便于晾晒。',4],
 ['迁移题','湘西吊脚楼怎样应对坡地？','两处都要找平。李家山切坡、砌券、叠院，湘西吊脚楼以长短不同的木柱支承楼面。分别画出居住面以下的空间。',0]
]){let item=document.createElement('details'),title=document.createElement('summary'),para=document.createElement('p'),b=document.createElement('button')
 title.textContent=tit+'　'+q;para.textContent=a;b.textContent='看现场　↗';b.onclick=()=>go(i);item.append(title,para,b);$('cards').append(item)}
function render(){
 if(!walk&&!touring)ctl.update()
 if(!lab)animate(time.value)
 if(walk){let {x,z}=cam.position;$('floorBadge').textContent=high?(x<-7.2?'侧巷　·　通往上院':'上院　·　下层窑顶'):z>10.63?'坡巷　·　通往院门':z<0?'中窑　·　转身看窗':z<2.5?'檐廊':'下院　·　石坪'}
 renderer.render(scene,cam);labelFrame()
}
ctl.addEventListener('change',()=>{awake=true})
function tick(t){
 let dt=clamp((t-last)/1000,.001,.1);last=t
 if(!document.hidden){
  if(!paused)time.value+=dt
  if(walk)walkFrame(dt)
  if(touring){tourAt+=dt;if(tourAt>=61){stopTour();go(9)}else follow(tourAt)}
  if(lab&&mode===1)ripple(dt)
  if((!paused&&!lab)||lab&&mode===1||touring||awake||walk||renderer.shadowMap.needsUpdate){awake=false;render()}
 }
 requestAnimationFrame(tick)
}
document.addEventListener('visibilitychange',()=>{last=performance.now();awake=true})
hour(0);go(0)
window.p6={follow,pose,poses,cam,renderer,sunlight:hour,render,scene,ctl,go,land,free,walkHeight,studyOn,walkFrame,texs,scanInfo,plots,track,
 get state(){return {touring,tourAt,current,lab,mode,cut,spread,modelKind,fall,dripping,walk,high,marks,paused,theta,phi,stick:joystick,time:time.value}}}
manager.onError=()=>{$('progress').textContent='材质未能载入，请检查资源池。'}
manager.onLoad=async()=>{try{await loadScans()}catch(e){console.error(e);$('progress').textContent='枯穗草读取失败，请检查资源池。';return}
 render();body.dataset.ready=1;body.classList.add('ready');requestAnimationFrame(tick)}

