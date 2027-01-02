const controls=$('views'),buttons=[],body=document.body
let current=0,marks=false,paused=matchMedia('(prefers-reduced-motion: reduce)').matches,last=0,awake=true,lastPose=null,refPending=false
function pose(src){
 let a=src.slice(),wide=innerWidth/innerHeight
 if(!lab&&wide<1.18&&poses.includes(src)){
 let q=poses.indexOf(src)
 if(q===0){let m=clamp(.63/wide,1,1.38);a=[12*m,65*m,80*m,0,-1,0,clamp(2*Math.atan(.347/wide)*180/pi,55,93)]}
 else if(q===1)a=[-.97,2.25,74,0,5.69,36,78]
 else a[6]+=14
 }
 ctl.enabled=!walk;ctl.enableDamping=false;ctl.update();ctl.enableDamping=true
 cam.aspect=wide;cam.position.set(...a);ctl.target.set(...a.slice(3));cam.fov=a[6];cam.clearViewOffset()
 if(lab)cam.setViewOffset(innerWidth,innerHeight,narrow()?0:innerWidth*.154,narrow()?innerHeight*.196:0,innerWidth,innerHeight)
 cam.updateProjectionMatrix();cam.lookAt(ctl.target);if(!walk&&!touring)ctl.update();awake=true
}
function resize(){
 cam.aspect=innerWidth/innerHeight;renderer.setPixelRatio(min(CLASSROOM?1:2,devicePixelRatio));renderer.setSize(innerWidth,innerHeight);cam.updateProjectionMatrix()
 if(lab)pose(labPose());else if(!walk&&!touring&&lastPose!=null&&abs(lastPose-cam.aspect)>.25)pose(poses[current])
 lastPose=cam.aspect;awake=true
}
addEventListener('resize',resize);resize()
function hidePanels(){for(let n of ['lesson','help'])$(n).hidden=true;body.classList.remove('panel')}
function panel(n){stopTour();let start=$(n).hidden;hidePanels();if(start){body.classList.add('panel');$(n).hidden=false}}
function go(i){
 stopTour();hidePanels();if(walk)setWalk(false);if(lab)studyOff()
 walkOverride=null;pose(poses[i]);caption(i)
}
function caption(i){
 current=i;let [l,t,h]=pages[i];$('title').textContent=t;$('hint').textContent=h;$('count').textContent=String(i+1).padStart(2,'0')+'　/　10'
 buttons.forEach((b,j)=>b.setAttribute('aria-pressed',j===i));let b=buttons[i];controls.scrollLeft=b.offsetLeft-controls.offsetLeft-controls.clientWidth*.5+b.offsetWidth*.5
}
for(let [i,p] of pages.entries()){let b=document.createElement('button');b.textContent=p[0];b.onclick=()=>go(i);b.id='view'+i;b.title=((i+1)%10)+' · '+p[1];controls.append(b);buttons.push(b)}
const pinInfo=[['南门',0,7.11,36.83],['四层外环',-27,13.24,17.5],['二环',22,5.91,-1],['三环',-11.32,4.39,6.31],['祖堂',0,4.89,-2.1],['东井',wellCenters[0][0],.65,wellCenters[0][1]],['西井',wellCenters[1][0],.64,wellCenters[1][1]],['走马廊',-13,9.82,-26],['石门框',1.21,2.62,36.84],['一层灶房',...at(A,-.64,1,33.52)],['二层禾仓',...at(A,-.86,4.689,33.51)],['三层卧房',...at(A,-.47,7.58,33.71)],['共用楼梯',...at(9*D,-.6,2.021,32.8)],['石砌墙脚',-6,.52,36.12],['夯土墙',8.14,4.3,35.62],['高窗',6.27,10.887,36.063],['供桌',0,1.113,-3.022],['环廊',-4.09,2.37,3.92],['内天井',0,.18,2.48],['窗洞',...at(A,0,7.974,35.78)]]
let pins=pinInfo.map(([t,...v],i)=>{let node=document.createElement('span');node.className='pin';node.textContent=t;$('pins').append(node);return {node,p:V(...v),i}})
function labelFrame(){
 $('pins').hidden=!marks||lab||walk||touring
 if($('pins').hidden)return
 let used=[]
 for(let {p,node,i} of pins){let q=p.clone().project(cam),x=(.5+q.x/2)*innerWidth,y=(.5-q.y/2)*innerHeight-20
 let show=q.z<1&&q.z>0&&x>48&&x<innerWidth-48&&y>111&&y<innerHeight-101&&
  (cam.position.y>20?[0,1,2,3,4]:[[0,1],[0,13,14,15],[0,8,14],[5],[16,17,18],[9],[12],[10],[11,19],[7,4,2,3]][current]).includes(i)&&!used.some(([a,b])=>abs(x-a)<104&&abs(y-b)<51)
 node.hidden=!show;if(show){used.push([x,y]);node.style.left=x+'px';node.style.top=y+'px'}
 }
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
$('lab').onclick=studyOn;$('tryLab').onclick=()=>{studyOn();mode=2;unearth=.63;labUpdate()}
$('exitLab').onclick=$('back').onclick=()=>go(current)
for(let [i,b] of Array.from($('landButtons').children).entries())b.onclick=()=>{mode=i;unearth=spread=cut=0;labUpdate()}
for(let [i,b] of Array.from($('cuts').children).entries())b.onclick=()=>{cut=i;labUpdate(false)}
$('soil').oninput=e=>{unearth=+e.target.value/100;labUpdate(false)}
$('lift').oninput=e=>{let q=+e.target.value/100;let shift=(q-spread)*2.34;cam.position.y+=shift;ctl.target.y+=shift;spread=q;if(mode===2){cam.fov=labPose()[6];cam.updateProjectionMatrix()}labUpdate(false)}
$('resetLab').onclick=()=>{spread=unearth=cut=0;labUpdate()}
function hour(i){sunlight(i);for(let j=0;j<3;j++)$('sun'+j).setAttribute('aria-pressed',i===j)}
for(let k=0;k<3;k++)$('sun'+k).onclick=()=>hour(k)
$('full').onclick=async()=>{try{if(!document.fullscreenElement)await document.documentElement.requestFullscreen();else await document.exitFullscreen()}catch{$('full').hidden=true}}
$('restore').onclick=$('clean').onclick=()=>{body.classList.toggle('clean');if(walk)pauseWalk()}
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
for(let [tit,q,a,i] of [
 ['环境与气候','雨水先落到哪里？','外檐从厚墙上方伸出去，墙脚垫石。沿环巷走一段，找找铺石和露天的间隙。这些做法帮助减轻雨水对土墙的冲刷。',1],
 ['建筑材料','同一栋楼，何处用土，何处用木？','从外面看连续的夯土墙，进院看木柱和挑梁。剖开一户，比较首层与四层外墙的厚度。',6],
 ['结构形制','从门外能数准楼层吗？','低两层外墙不开窗。外环底层作灶房，二层藏粮，三四层居住。沿着面向内院的廊道可以走到公共楼梯。',9],
 ['文化与礼俗','谁会走到楼的中心？','灶房和卧房供住户使用，井、巷道与公梯由多户共用，祖堂承载宗族活动。哪一处可以看出公共生活与日常起居的区别？',4],
 ['迁移题','换成北京四合院，怎么找一家人？','试着画出从大门到卧房的路线。四合院里有进院和院墙，承启楼里有环巷和上下楼梯。要判断实际住户，还得查家谱、房契或居住记录。',0]
]){
 let item=document.createElement('details'),title=document.createElement('summary'),para=document.createElement('p'),b=document.createElement('button')
 title.textContent=tit+'　'+q;para.textContent=a;b.textContent='看现场　↗';b.onclick=()=>go(i);item.append(title,para,b);$('cards').append(item)
}
function render(){
 if(!walk&&!touring)ctl.update()
 if(!lab)animate(time.value);planTags()
 if(walk)$('floorBadge').textContent=ascending<0?['一层 · 院巷','二层 · 禾仓','三层 · 卧房','四层 · 卧房'][level]:'公梯　'+(ascending+1)+' ⇄ '+(ascending+2)+' 层'
 renderer.render(scene,cam);labelFrame();tagFrame()
}
ctl.addEventListener('change',()=>{refPending=awake=true})
function tick(t){
 let dt=min(.1,(t-last)/1000)||.016;last=t
 if(!document.hidden){if(!paused)time.value+=dt;if(walk)walkFrame(dt);if(touring){tourAt+=dt;if(tourAt>=endTime){stopTour();go(9)}else follow(tourAt)}if((!lab&&!paused)||touring||awake||walk||renderer.shadowMap.needsUpdate){awake=false;render()}}
 requestAnimationFrame(tick)
}
document.addEventListener('visibilitychange',()=>{last=performance.now();awake=true})
hour(0);go(0)
window.p4={follow,pose,poses,entries,cam,renderer,sunlight:hour,render,scene,ctl,go,land,spec,trace,free,walkHeight,scans,scanInfo,homes,wellCenters,get state(){return {touring,tourAt,current,lab,phase,mode,spread,walk,cut,unearth,marks,paused,theta,phi,stick:joystick,time:time.value,level,ascending}}}
manager.onError=()=>{$('progress').textContent='材质未能载入，请检查资源池。'}
manager.onLoad=async()=>{try{await loadScans()}catch(e){console.error(e);$("progress").textContent="村落资源加载失败。请检查文件完整性。";return}render();body.dataset.ready=1;body.classList.add('ready');requestAnimationFrame(tick)}

