// The pad owns exactly one pointer. The view can own another finger simultaneously.
const joystick={id:null,x:0,z:0,turn:false},pad=$('pad'),thumb=$('thumb'),rimGlow=$('rimGlow')
function zeroPad(e){
 if(e&&e.pointerId!==undefined&&e.pointerId!==joystick.id)return
 const p=joystick.id;joystick.id=null;joystick.x=joystick.z=0
 if(p!==null&&pad.hasPointerCapture(p))pad.releasePointerCapture(p)
 pad.classList.remove('down');thumb.style.transform='translate(0px,0px)';rimGlow.style.opacity=0
}
function handlePad(e){
 if(!walk||e.pointerId!==joystick.id)return
 e.preventDefault()
 const b=pad.getBoundingClientRect(),R=b.width*.347
 let x=(e.clientX-b.x-b.width*.5)/R,z=(e.clientY-b.y-b.height*.5)/R
 const a=Math.hypot(x,z),r=Math.min(1,a)
 if(a>0){x/=a;z/=a}
 const gain=Math.pow(clamp((r-.106)/.894),1.18)
 // Leave room for a steady straight line on a large touch display.
 if(Math.abs(x)<.117)x=0
 if(Math.abs(z)<.117)z=0
 joystick.x=x*gain;joystick.z=z*gain
 thumb.style.transform='translate('+(R*x*r)+'px,'+(R*z*r)+'px)'
 rimGlow.style.transform='rotate('+Math.atan2(x,-z)+'rad)';rimGlow.style.opacity=String(gain)
}
pad.addEventListener('pointerdown',e=>{
 if(!walk||joystick.id!==null||e.button!==0)return
 hidePanels();e.preventDefault();joystick.id=e.pointerId;pad.setPointerCapture(e.pointerId)
 pad.classList.add('down');handlePad(e)
})
pad.addEventListener('contextmenu',e=>e.preventDefault())
pad.addEventListener('pointermove',handlePad,{passive:false})
for(const t of ['pointerup','pointercancel','lostpointercapture'])pad.addEventListener(t,zeroPad)
$('turnType').onclick=()=>{
 zeroPad();joystick.turn=!joystick.turn
 $('turnType').setAttribute('aria-pressed',String(joystick.turn))
 $('turnType').textContent=joystick.turn?'↶ 左右转向 ↷':'↔ 左右横移'
 $('walkGuide').textContent=joystick.turn?'向前斜推，边走边转向　·　轻推慢走，松手停步':'左手推杆行走　·　右手拖动画面转头'
}
function pauseWalk(){keys.clear();zeroPad();drag=null}
window.addEventListener('blur',pauseWalk);window.addEventListener('pagehide',pauseWalk)
document.addEventListener('visibilitychange',()=>{if(document.hidden)pauseWalk()})
window.addEventListener('resize',pauseWalk)
function walkFrame(dt){
 const step=Math.min(.116,Math.max(0,dt)),p=cam.position
 const xKey=+(keys.has('d')||keys.has('arrowright'))-+(keys.has('a')||keys.has('arrowleft'))
 const zKey=+(keys.has('s')||keys.has('arrowdown'))-+(keys.has('w')||keys.has('arrowup'))
 if(joystick.turn&&joystick.x)theta-=joystick.x*step*1.635
 const x=xKey+(joystick.turn?0:joystick.x),z=zKey+joystick.z
 if(!x&&!z){if(joystick.turn&&joystick.x)face();return}
 const t=step*(speed(p.x,p.z))/Math.max(1,Math.hypot(x,z))
 // Substeps keep thin posts solid on computers with long frames.
 const n=Math.max(1,Math.ceil(t*Math.hypot(x,z)/.078))
 let dx=t*(cos(theta)*x+sin(theta)*z)/n,dz=t*(cos(theta)*z-sin(theta)*x)/n
 for(let i=0;i<n;i++){if(free(p.x+dx,p.z,true)){p.x+=dx;feet=walkHeight(p.x,p.z)}if(free(p.x,p.z+dz,true)){p.z+=dz;feet=walkHeight(p.x,p.z)}}
 p.y=mix(p.y,eye(p.x,p.z)+walkHeight(p.x,p.z),1-Math.exp(-17*step));face()
}



