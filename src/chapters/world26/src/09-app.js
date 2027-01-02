const labMarkers=Array.from({length:9},()=>marker([''],true)),allPins=points.map(p=>marker(p,false))
function labelFrame(){
 $('pins').hidden=!marks||lab||walk||touring||body.classList.contains('panel')
 if(lab?!dims:$('pins').hidden)return
 let used=[],b=$('labPanel').getBoundingClientRect(),items=lab?tags():points
 let nodes=lab?labMarkers:allPins
 nodes.forEach((node,j)=>{
 let info=items[j];if(!info){node.hidden=true;return}
 let [name,X,Y,Z,n]=info
 if(lab){node.textContent=name;if(n)Y+=lift*n}
 let p=V(X,Y,Z).project(cam),x=(p.x+1)*innerWidth/2,y=(1-p.y)*innerHeight/2-(lab?13:20),r=name.length*(narrow()?6:8)+9
 let show=(lab||n.includes(current))&&p.z>(orthogonal?-1:0)&&p.z<1&&x>r&&x<innerWidth-r&&y>(lab?64:111)&&y<innerHeight-(lab?19:113)&&(!lab||x<b.left-r||y<b.top-19)&&!used.some(([u,v,w])=>abs(u-x)<w+r&&abs(v-y)<42)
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
 let it=ray.intersectObjects([root],true)[0];if(it){ctl.target.copy(it.point);ctl.update()}}
$('reverse').onclick=()=>{if(!walk)return;pauseWalk();theta=wrap(theta+pi);phi=0;face()}
$('walk').onclick=()=>setWalk(!walk);$('labels').onclick=()=>{$('labels').setAttribute('aria-pressed',marks=!marks);labelFrame()}
$('study').onclick=()=>showPanel('lesson');$('helpBtn').onclick=()=>showPanel('help')
document.querySelectorAll('#help .close,#lesson .close').forEach(b=>b.onclick=hidePanels)
function hour(i){setSun(i);for(let j=0;j<3;j++)$('sun'+j).setAttribute('aria-pressed',i===j)}
for(let k=0;k<3;k++)$('sun'+k).onclick=()=>hour(k)
$('full').onclick=async()=>{try{if(!document.fullscreenElement)await document.documentElement.requestFullscreen();else await document.exitFullscreen()}catch{$('full').hidden=true}}
$('restore').onclick=$('clean').onclick=()=>{body.classList.toggle('clean');if(walk)pauseWalk()
 if(lab){
  cam.clearViewOffset()
  if(!body.classList.contains('clean'))offsetForPanel()
  cam.updateProjectionMatrix();awake=true
 }}
function motionLabel(){$('motion').textContent=paused?'恢复环境动画':'暂停环境动画'}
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
$('lab').onclick=()=>studyOn(0);$('tryLab').onclick=()=>studyOn(2);$('back').onclick=()=>go(current)
for(let [tit,q,a,i] of questions){let item=document.createElement('details'),title=document.createElement('summary'),para=document.createElement('p'),b=document.createElement('button')
 title.textContent=tit+'　'+q;para.textContent=a;b.textContent='看现场　↗';b.onclick=()=>go(i);item.append(title,para,b);$('cards').append(item)}
