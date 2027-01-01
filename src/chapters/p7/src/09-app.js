const labMarkers=Array.from({length:9},()=>marker([''],true)),allPins=points.map(p=>marker(p,false))
function labelFrame(){
 $('pins').hidden=!marks||lab||walk||touring||body.classList.contains('panel')
 if(lab?!dims:$('pins').hidden)return
 let used=[],b=$('labPanel').getBoundingClientRect(),items=lab?labTags[mode===2?4:mode===1?3:cut]:points
 let nodes=lab?labMarkers:allPins
 nodes.forEach((node,j)=>{
 let info=items[j];if(!info){node.hidden=true;return}
 let [name,X,Y,Z,n]=info
 if(lab){node.textContent=name;if(mode===0&&n)Y+=spread*3.1}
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
 let it=ray.intersectObjects([house,garden,street],true)[0];if(it){ctl.target.copy(it.point);ctl.update()}}
$('reverse').onclick=()=>{if(!walk)return;pauseWalk();theta=wrap(theta+pi);phi=0;face()}
$('walk').onclick=()=>setWalk(!walk);$('labels').onclick=()=>{$('labels').setAttribute('aria-pressed',marks=!marks);labelFrame()}
$('study').onclick=()=>showPanel('lesson');$('helpBtn').onclick=()=>showPanel('help')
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
function motionLabel(){$('motion').textContent=paused?'恢复风与水滴':'暂停风与水滴'}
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
for(let [tit,q,a,i] of [
 ['村巷','巷子狭窄，宅门怎样让人一眼认出？','顺墙往前看。先发现伸出的檐口，走近后才看清门上的砖雕。和院内的木雕比一比，哪一处会经常遇到雨？',1],
 ['墙头','两侧的山墙有什么不同？','马头墙随屋坡高低分阶，墙头还覆着瓦。试着从一边横看两道屋脊，再绕到天井上方。',4],
 ['雕饰','门外与厅前，哪里有亭阁？','门罩的青砖上刻出树石、拱桥和亭屋。厅前木雕则有镂空和细密的纹理。换个角度看两处的投影。',6],
 ['雨水','雨水会流到桌子下面吗？','从四边檐口往下找。天井里的石面低于廊下，雨水落下后顺着边沟流向排口。去「四水归堂」暂停水滴，找出落点。',8],
 ['采光','北京正院和南屏天井，哪一处更容易看到天空？','把自己放在两地的明间门口，比较屋檐之间露出的天空。再试试遮住天井，观察厅里和廊下的亮度变化。',9]
]){let item=document.createElement('details'),title=document.createElement('summary'),para=document.createElement('p'),b=document.createElement('button')
 title.textContent=tit+'　'+q;para.textContent=a;b.textContent='看现场　↗';b.onclick=()=>go(i);item.append(title,para,b);$('cards').append(item)}
