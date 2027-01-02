const narrow=()=>innerWidth<=740||innerWidth/innerHeight<1.05
let touring=false
const controls=$('views'),buttons=[],body=document.body
let current=0,marks=false,paused=matchMedia('(prefers-reduced-motion: reduce)').matches,last=0,awake=true,lastPose=null,tourAt=0
function offsetForPanel(){
 cam.setViewOffset(innerWidth,innerHeight,narrow()?0:min(innerWidth*.223,$('labPanel').offsetWidth*.54),narrow()?min(innerHeight*.185,$('labPanel').offsetHeight*.455):0,innerWidth,innerHeight)
}
function pose(src){
 let a=src.slice(),wide=innerWidth/innerHeight
 if(!lab&&wide<1.18&&poses.includes(src)){
 let q=poses.indexOf(src)
 a[6]=min(119,a[6]+([0,4].includes(q)?47:25))
 }
 ctl.enabled=!walk&&!touring;ctl.enableDamping=false;ctl.update();ctl.enableDamping=true
 cam.aspect=wide;cam.position.set(...a);ctl.target.set(...a.slice(3));cam.fov=a[6];cam.clearViewOffset()
 if(lab&&!body.classList.contains('clean'))offsetForPanel()
 cam.updateProjectionMatrix();cam.lookAt(ctl.target);if(!walk&&!touring)ctl.update();awake=true
}
function resize(){
 cam.aspect=innerWidth/innerHeight;renderer.setPixelRatio(min(CLASSROOM?1:2,devicePixelRatio));renderer.setSize(innerWidth,innerHeight);cam.updateProjectionMatrix()
 if(lab)pose(labPose());else if(!walk&&!touring&&lastPose!=null&&abs(lastPose-cam.aspect)>.22)pose(poses[current])
 lastPose=cam.aspect;awake=true
}
addEventListener('resize',resize);resize()
function hidePanels(){for(let n of ['lesson','help'])$(n).hidden=true;body.classList.remove('panel')}
function showPanel(n){stopTour();let start=$(n).hidden;hidePanels();if(start){body.classList.add('panel');$(n).hidden=false}}
function go(i){
 stopTour();hidePanels();if(walk)setWalk(false,false);if(lab)studyOff()
 pose(poses[i]);caption(i)
}
function caption(i){
 current=i;let [l,t,h]=pages[i];$('title').textContent=t;$('hint').textContent=h;$('count').textContent=String(i+1).padStart(2,'0')+'　/　10'
 buttons.forEach((b,j)=>b.setAttribute('aria-pressed',j===i));let b=buttons[i];controls.scrollLeft=b.offsetLeft-controls.offsetLeft-controls.clientWidth*.5+b.offsetWidth*.5
}
for(let [i,p] of pages.entries()){let b=document.createElement('button');b.textContent=p[0];b.onclick=()=>go(i);b.id='view'+i;b.title=((i+1)%10)+' · '+p[1];controls.append(b);buttons.push(b)}
const wrap=t=>Math.atan2(sin(t),cos(t))
function face(){cam.rotation.set(phi,theta,0,'YXZ');ctl.target.copy(cam.position).add(cam.getWorldDirection(V()))}
function setWalk(v,reset=true){
 stopTour();hidePanels();pauseWalk();if(lab)studyOff()
 walk=v;ctl.enabled=!v;body.classList.toggle('walking',v);$('walk').textContent=v?'结束漫游':'步行漫游'
 if(v){
 let [x,z,d,a,level=0]=starts[current];feet=level
 theta=d;phi=a;let y=walkHeight(x,z)+eye(x,z)
 pose([x,y,z,x,y,z-1,narrow()?88:73]);face()
 }else if(reset)pose(poses[current])
 awake=true
}
function stopTour(){
 if(!touring)return
 touring=false;$('veil').style.opacity=0;body.classList.remove('touring');$('guide').textContent='随行导览';ctl.enabled=true;ctl.update();awake=true
}
function tourStart(){
 if(touring){stopTour();return}
 go(4);touring=true;ctl.enabled=false;tourAt=0;body.classList.add('touring');$('guide').textContent='停止导览'
}
function follow(t){
 $('veil').style.opacity=String(1-sm(.01,.393,abs(t-5)))
 if(t<5){let a=poses[4].slice();a[0]-=t*.843;a[1]+=.667*t;a[2]+=t*.844;if(narrow())a[6]=87;pose(a);return}
 let i=stops.findIndex(a=>a[0]>=t);if(i<1)i=t<=5?1:stops.length-1
 let b=stops[i],a=stops[i-1],k=clamp((t-a[0])/(b[0]-a[0])),f=sm(0,1,k)
 let x=mix(a[1],b[1],k),z=mix(a[2],b[2],k)
 theta=a[3]+wrap(b[3]-a[3])*f;phi=mix(a[4],b[4],f)
 feet=mix(a[6]||0,b[6]||0,k);cam.position.set(x,eye(x,z)+walkHeight(x,z),z)
 cam.fov=narrow()?93:73;cam.updateProjectionMatrix();face()
 let n=k>.5?b[5]:a[5];if(n!==current)caption(n)
}
