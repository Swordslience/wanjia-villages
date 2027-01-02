const poses=[
 [3.92,1.33,9.04,.852,.81,.95,40],
 [5.98,7.28,6.65,.35,.07,1.41,45],
 [5.66,1.43,5.15,3.51,.31,1.9,38],
 [.06,.28,5.61,0,.69,1.04,64],
 [0,-.251,3.395,0,-.128,1.13,81],
 [.031,.526,1.303,-.145,.59,-.21,82],
 [.06,.449,.987,-.813,.353,.145,42],
 [.481,.738,.953,.175,.121,-.81,59],
 [0,.43,-1.166,0,.126,1.24,89],
 [.38,.481,-.015,-.36,1.787,.133,82]
]
const pages=[
 ['雪原','雪原上的冬居','跟着脚印走向入口。猜猜屋内的地面在哪里？'],
 ['俯瞰','一条雪沟，一座圆屋','雪块取自积雪深厚的地方。取雪留下的沟，正好通向屋内。'],
 ['木橇','雪地上的行装','看看木橇的两条滑板。横木与滑板的交接处，能找到几道绑绳？'],
 ['入口','沿雪面，俯身入门','最窄的门洞只有约 67 厘米宽。点「步行漫游」，向前走进雪沟。'],
 ['雪沟','从墙脚下穿过去','前方是门坑。看一看，雪墙的第一块从什么高度开始？'],
 ['门坑','低处进，高处坐','门坑上方的雪台铺着皮褥，左侧石灯的火光映上了雪壁。'],
 ['石灯','一弯灯火','沿石灯边缘排开的灯芯照亮屋内，灯上的吊锅也能受热。'],
 ['卧台','把厚雪留在身下','取雪时保留下来的高台，铺上兽皮便能坐卧。'],
 ['回望','从卧台回望门洞','比较门洞上缘和卧台，想一想冷空气容易滞留在哪里。'],
 ['穹顶','封顶后，还有一个小孔','找找透进天光的小孔，再到雪屋工坊里，取出这一块看一看。']
]
const controls=$('views'),buttons=[],body=document.body
let current=0,marks=false,paused=matchMedia('(prefers-reduced-motion: reduce)').matches,last=0,awake=true,lastPose=null,tourAt=0
function offsetForPanel(){
 cam.setViewOffset(innerWidth,innerHeight,narrow()?0:min(innerWidth*.223,$('labPanel').offsetWidth*.54),narrow()?min(innerHeight*.185,$('labPanel').offsetHeight*.455):0,innerWidth,innerHeight)
}
function pose(src){
 let a=src.slice(),wide=innerWidth/innerHeight
 if(!lab&&wide<1.18&&poses.includes(src)){
 let q=poses.indexOf(src)
 if(q===0)a=[4.5,2.3,10.6,1.08,1.,1.07,clamp(2*Math.atan(.414/wide)*180/pi,49,101)]
 else if(q===1)a=[6.5,9.5,8.3,.3,.34,1.64,clamp(2*Math.atan(.412/wide)*180/pi,55,101)]
 else if(q===2)a=[6.78,1.53,4.38,3.31,.32,1.95,clamp(2*Math.atan(.35/wide)*180/pi,51,96)]
 else if(q===5)a=[.35,.52,1.29,-.36,.6,.16,101]
 else a[6]+=q===6?28:14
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
function panel(n){stopTour();let start=$(n).hidden;hidePanels();if(start){body.classList.add('panel');$(n).hidden=false}}
function go(i){
 stopTour();hidePanels();if(walk)setWalk(false,false);if(lab)studyOff()
 pose(poses[i]);caption(i)
}
function caption(i){
 current=i;$('coverSwitch').hidden=![0,1,3,4].includes(i);let [l,t,h]=pages[i];$('title').textContent=t;$('hint').textContent=h;$('count').textContent=String(i+1).padStart(2,'0')+'　/　10'
 buttons.forEach((b,j)=>b.setAttribute('aria-pressed',j===i));let b=buttons[i];controls.scrollLeft=b.offsetLeft-controls.offsetLeft-controls.clientWidth*.5+b.offsetWidth*.5
}
for(let [i,p] of pages.entries()){let b=document.createElement('button');b.textContent=p[0];b.onclick=()=>go(i);b.id='view'+i;b.title=((i+1)%10)+' · '+p[1];controls.append(b);buttons.push(b)}
function free(x,z){
 const a=abs(x),d=hyp(x,z)
 if(d>12)return false
 if(z>=1.52&&z<4.39&&a<(z<2.36?.259:.34))return true
 if(d<1.81){
 if(z>=1.46)return a<.36
 if(z>.4)return a<.633
 return d<1.27&&x>-.56&&x<.88
 }
 if(z>2.35&&z<6.88&&a<.332)return true
 if(d<2.43||z>.4&&z<6.83&&a<(z<4?.76:.53))return false
 if(abs((x-3.31)*.486-(z-1.84)*.874)<.62&&abs((x-3.31)*.874+(z-1.84)*.486)<1.58)return false
 return true
}
function walkHeight(x,z){
 if(z>1.88&&abs(x)<.486)return bottom(z)+.267+.88*sm(3.98,5.41,z)+.4*sm(5.33,7.56,z)
 if(hyp(x,z)<2.3)return -.233+.863*sm(1.83,1.23,z)+.348*sm(.74,.126,z)
 return land(x,z)+1.547
}
function speed(x,z){return (keys.has('shift')?1.59:1)*((abs(x)<.6&&z>1.5&&z<4.65)?.563:hyp(x,z)<2?.51:1.392)}
const wrap=t=>Math.atan2(sin(t),cos(t))
function face(){
 cam.rotation.order='YXZ';cam.rotation.set(phi,theta,0,'YXZ')
 ctl.target.copy(cam.position).add(cam.getWorldDirection(V()))
}
function setWalk(v,reset=true){
 stopTour();hidePanels();pauseWalk()
 if(lab)studyOff()
 walk=v;ctl.enabled=!v;body.classList.toggle('walking',v);$('walk').textContent=v?'结束漫游':'步行漫游'
 if(v){
 let z=current<=3?6.97:current===4?3.33:current<=6?1.18:current===7?.13:-.67
 let x=current===6?.13:0
 theta=current===8?pi:current===6?.74:0;phi=current===9?.93:current<=3?-.154:current===6?-.208:0
 pose([x,walkHeight(x,z),z,x,0,z-1,narrow()?87:74]);face()
 }else if(reset)pose(poses[current])
 awake=true
}
const stops=[
 [0,3], [7,6.93],[12,4.39],[16,3.29],[21,1.85],[24,1.205],[29,1.16],[32,.4],[37,-.81],[43,-.81],[49,-.81]
]
function stopTour(){
 if(!touring)return
 touring=false;body.classList.remove('touring');$('guide').textContent='随行导览';ctl.enabled=true;ctl.update();awake=true
}
function tourStart(){
 if(touring){stopTour();return}
 go(0);touring=true;ctl.enabled=false;tourAt=0;body.classList.add('touring');$('guide').textContent='停止导览'
}
function follow(t){
 if(t<6.99){
 let a=sm(0,6.99,t)
 let v=V(3.92,1.33,9.04).lerp(V(0,walkHeight(0,6.93),6.93),a)
 v.z+=sin(a*pi)*.48
 let aim=V(.852,.81,.95).lerp(V(0,.37,3.14),a)
 if(narrow()){v.z+=2*(1-a);v.y+=.86*(1-a)}
 pose([...v.toArray(),...aim.toArray(),mix(narrow()?82:39,narrow()?87:74,a)])
 return
 }
 let ix=stops.findIndex(([k])=>k>=t);if(ix<1)ix=stops.length-1
 let [k,z0]=stops[ix-1],[b,z1]=stops[ix],u=clamp((t-k)/(b-k)),z=mix(z0,z1,u)
 let y=walkHeight(0,z)
 let look=sm(23.3,26.7,t)-sm(27.45,31,t)
 theta=.78*look-pi*sm(36.86,42.1,t)
 phi=-.176*(1-sm(8,14,t))+.065*sm(18,21,t)-.303*look-.281*sm(29,33,t)+.16*sm(36,40,t)+1.106*sm(43.6,48.65,t)
 cam.position.set(0,y,z);face()
 let id=t<13?3:t<21.7?4:t<25?5:t<29.64?6:t<38?7:t<44.6?8:9
 if(current!==id)caption(id)
}

