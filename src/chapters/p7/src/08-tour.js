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
 if(q===0)a=[-.115,1.794,3.581,0,2.302,-1.412,98]
  else a[6]=min(110,a[6]+(q===8?12:21))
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
// Collision envelopes for the single-storey route. x=0 is kept clear between the two doorways.
function free(x,z){
 const a=abs(x)
 if(z>12.94){
 if(z>=15.024||a>=11.93)return false
 if(z<13.451&&abs(a-2.17)<.571)return false
 if(z<13.226&&a>6.17)return false
 return true
 }
 if(z>10.943)return a<.658
 if(z>7.474){
 if(x< -2.186||x>5.418)return false
 if(hyp(x-3.179,z-9.423)<.979)return false
 for(let j=0;j<4;j++){let f=.238+pi*j*.5;if(hyp(x-3.179-1.168*sin(f),z-9.423-1.168*cos(f))<.495)return false}
 return true
 }
 if(z>4.793)return a<1.047
 if(z>2.253)return a<2.391
 if(z> -2.29){
 if(a>3.536||hyp(a-2.768,abs(z)-1.915)<.562)return false
 if(hyp(x+3.364,z-1.272)<.619||hyp(x-3.401,z+1.318)<.615)return false
 return true
 }
 if(a>2.484||z< -5.717)return false
 if(z< -4.293&&a<.861||abs(a-1.444)<.651&&z< -4.493||a>1.588&&abs(z+3.683)<.556)return false
 return true
}
function walkHeight(x,z){
 if(z>11.516)return .063*sm(13.05,12.57,z)+.108*exp(-20*(z-12.301)**2)
 if(z>6.21)return .058+.234*sm(7.554,6.752,z)+.097*exp(-31*(z-6.569)**2)
 return mix(.141,.292,sm(-.111,.102,max(abs(x)-2.357,abs(z)-1.505)))
}
const wrap=t=>Math.atan2(sin(t),cos(t))
function speed(x,z){return (keys.has('shift')?1.621:1)*(z>12.4?1.56:z< -2?.978:1.275)}
function face(){cam.rotation.set(phi,theta,0,'YXZ');ctl.target.copy(cam.position).add(cam.getWorldDirection(V()))}
function setWalk(v,reset=true){
 stopTour();hidePanels();pauseWalk();if(lab)studyOff()
 walk=v;ctl.enabled=!v;body.classList.toggle('walking',v);$('walk').textContent=v?'结束漫游':'步行漫游'
 if(v){
 let [x,z,d,a]=[[0,3.714,0,.073],[7.518,14.285,pi/2,.097],[0,14.891,0,.301],[0,10.789,0,.133],[0,9.041,0,.496],[0,.388,0,1.411],[.453,.195,0,.674],[0,-2.554,0,.016],[-1.84,.832,-1.063,-.371],[.255,-4.091,pi,.195]][current]
 theta=d;phi=a;let y=walkHeight(x,z)+1.6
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
const stops=[
 [5,9.04,14.674,1.357,.146,1],[10.6,1.395,14.675,.729,.455,2],[12.38,0,14.675,.051,.605,2],[14.674,0,14.641,0,.01,2],[18.01,0,11.217,-.034,.083,3],[20.754,.177,9.81,-1.38,-.187,3],[23.745,.096,9.386,.044,.125,3],[26.51,0,6.389,0,.059,0],[29.876,-.385,3.199,-.115,.146,0],[33.524,-.743,.765,-.726,-.44,8],[36.971,-.035,.159,.09,1.413,5],[39.32,.167,.03,.017,1.483,5],[42.299,.488,-.22,.21,.749,6],[45.711,.161,-1.24,.069,.017,7],[48.218,0,-3.551,0,-.054,7],[50.394,0,-3.875,.826,-.269,7],[54.318,0,-3.875,pi,.173,9],[57,0,-3.875,pi,.173,9]]
function follow(t){
 $('veil').style.opacity=String(1-sm(.01,.393,abs(t-5)))
 if(t<5){let a=poses[4].slice();a[0]-=t*.843;a[1]+=.667*t;a[2]+=t*.844;if(narrow())a[6]=87;pose(a);return}
 let i=stops.findIndex(a=>a[0]>=t);if(i<1)i=t<=5?1:stops.length-1
 let b=stops[i],a=stops[i-1],k=clamp((t-a[0])/(b[0]-a[0])),f=sm(0,1,k)
 let x=mix(a[1],b[1],k),z=mix(a[2],b[2],k)
 theta=mix(a[3],b[3],f);phi=mix(a[4],b[4],f)
 cam.position.set(x,1.6+walkHeight(x,z),z)
 cam.fov=narrow()?93:73;cam.updateProjectionMatrix();face()
 let n=k>.5?b[5]:a[5];if(n!==current)caption(n)
}
