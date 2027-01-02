const poses=[
 [-10.36,10.9,36.51,.57,5.04,1.84,52],
 [0,-3.35,22.23,0,1.49,9.38,54],
 [0,1.51,13.594,0,1.981,6.214,62],
 [-1.812,1.755,8.56,.335,2.37,.45,68],
 [-.663,1.542,6.32,-2.764,.969,5.24,56],
 [.716,2.251,2.584,-.21,2.57,-.31,66],
 [0,1.976,-1.155,.079,1.67,-5.2,83],
 [0,1.935,-5.25,0,1.91,.06,71],
 [-8.385,1.521,8.029,-8.344,5.351,-1.91,66],
 [-4.31,7.16,-.98,1.33,7.87,-4.8,76]
]
const pages=[
 ['山村','一坡窑院，层层叠起','从山沟望向高处。沿着灰瓦檐，找出一家人的院子。'],
 ['坡巷','顺着石阶上山','条石收边，块石铺路。进入步行漫游，直走穿过前方的院门。'],
 ['门楼','跨进一方院坪','看门楼两侧的墙脚。门外是坡，墙内怎样留出平地？'],
 ['窑院','三孔窑前一座院','屋檐由明柱撑起。正窑朝向院子，右手的厢房另有一副坡屋顶。'],
 ['石碾','树荫下的石碾','看碾盘和石磙的接触处。留在窑外的院坪，也用来加工粮食。'],
 ['窑脸','一孔窑，一面门窗','拱券沿窑口收合。看看上方的木格窗，站到窑里再找一找它。'],
 ['炕灶','沿着拱顶往里走','进门右侧是锅灶和炕，左边有木柜和饭桌。越往深处，天光从哪里来？'],
 ['回望','从窑深处看天光','转过身，看看屋里的光线最先落在什么地方。试着切换掌灯。'],
 ['侧巷','从院墙外再上一层','沿石阶向前，到平台右转。脚下渐渐升到刚才的窑顶。'],
 ['上院','脚下是谁家的窑顶？','脚下就是刚才的窑室。打开「窑院剖解」，看看中间隔着哪几层。']
]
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
 if(q===0)a=[-9.34,13.74,43.46,0,5.498,1.41,clamp(2*Math.atan(.488/wide)*180/pi,64,104)]
 else if(q===3)a=[-.415,1.83,8.61,-.22,2.422,.136,clamp(2*Math.atan(.592/wide)*180/pi,71,111)]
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
function panel(n){stopTour();let start=$(n).hidden;hidePanels();if(start){body.classList.add('panel');$(n).hidden=false}}
function go(i){
 stopTour();hidePanels();if(walk)setWalk(false,false);if(lab)studyOff()
 pose(poses[i]);caption(i)
}
function caption(i){
 current=i;let [l,t,h]=pages[i];$('title').textContent=t;$('hint').textContent=h;$('count').textContent=String(i+1).padStart(2,'0')+'　/　10'
 buttons.forEach((b,j)=>b.setAttribute('aria-pressed',j===i));let b=buttons[i];controls.scrollLeft=b.offsetLeft-controls.offsetLeft-controls.clientWidth*.5+b.offsetWidth*.5
}
for(let [i,p] of pages.entries()){let b=document.createElement('button');b.textContent=p[0];b.onclick=()=>go(i);b.id='view'+i;b.title=((i+1)%10)+' · '+p[1];controls.append(b);buttons.push(b)}
// The court above is stacked over the central cave. Track which surface is occupied.
let high=false
function free(x,z){
 const a=abs(x)
 if(high){
 if(x<-7.29&&x>-9.068&&z>-5.39&&z<8.492)return true
 if(x>=-7.36&&x<-6.472)return z<-2.771&&z>-5.134
 if(x<-6.483||x>6.383||z>-.729||z<-8.53)return false
 if(hyp(x-4.98,z+4.35)<.526||x>4.007&&z>-2.62||hyp(x+3.76,z+3.074)<.96||hyp(x+2.411,z+3.231)<.757)return false
 return true
 }
 if(z>10.62)return z<23.86&&(z>20.59?a<7.89:a<1.306)
 if(z>8.834)return a<.701
 if(z>7.13&&z<8.337&&x<-6.542&&x>-9.075)return true
 if(z<.354){
 if(z>-1.194)return a<.34
 return z>-6.57&&a<.284
 }
 if(x<-6.57||x>6.536||z>3.15&&x>4.155)return false
 if(z>2.228&&z<3.188&&a>1.477)return false
 if(z<2.22&&abs(a-2.298)<.486&&abs(z-1.794)<.493)return false
 if(z<2.22&&a>5.214||hyp(x-3.553,z-.976)<.526)return false
 if(hyp(x-mx,z-mz)<1.269||hyp(x+4.65,z-5.81)<.567)return false
 if(hyp(x-3.394,z-5.274)<.771||hyp(x-2.564,z-5.825)<.586)return false
 return true
}
function walkHeight(x,z){
 if(x<-7.453&&z<8.71)high=z<7.23
 if(high)return x<-7.3?upperHeight(z):topY
 if(z>=10.64)return lowerHeight(z)
 if(z<2.34)return base+.054*exp(-12*(z+.419)**2)
 if(z<3.12)return base*sm(3.12,2.34,z)
 return max(gateBase,yardRise(x,z))
}
function speed(x,z){return (keys.has('shift')?1.59:1)*(high?1.65:z<.41?.972:z>10.28?1.87:1.619)}
const wrap=t=>Math.atan2(sin(t),cos(t))
function face(){
 cam.rotation.set(phi,theta,0,'YXZ')
 ctl.target.copy(cam.position).add(cam.getWorldDirection(V()))
}
function setWalk(v,reset=true){
 stopTour();hidePanels();pauseWalk()
 if(lab)studyOff()
 walk=v;ctl.enabled=!v;body.classList.toggle('walking',v);$('walk').textContent=v?'结束漫游':'步行漫游'
 if(v){
 let [x,z,d,a]=[[0,22.34,0,.34],[0,22.34,0,.34],[0,13.594,0,.114],[0,8.111,0,.086],[-.642,6.42,1.08,-.25],[0,2.015,0,.106],[0,-1.242,0,-.117],[0,-5.265,pi,0],[-8.385,8.114,0,.353],[-4.31,-.98,-.975,.071]][current]
 high=current===9;theta=d;phi=a
 let y=walkHeight(x,z)+1.6
 pose([x,y,z,x,y,z-1,narrow()?91:73]);face()
 }else{high=false;if(reset)pose(poses[current])}
 awake=true
}
function stopTour(){
 if(!touring)return
 touring=false;$('veil').style.opacity=0;body.classList.remove('touring');$('guide').textContent='随行导览';ctl.enabled=true;ctl.update();awake=true;high=false
}
function tourStart(){
 if(touring){stopTour();return}
 go(0);touring=true;ctl.enabled=false;tourAt=0;body.classList.add('touring');$('guide').textContent='停止导览'
}
const stops=[
 [5,0,22.19,0,.37,1],[11.61,0,12.86,0,.226,2],[14.84,0,9.663,0,.029,2],[17.3,0,7.826,0,.068,3],
 [20,0,6.49,.971,-.225,4],[22.42,0,5.241,.339,.091,3],[25.64,0,2.247,0,.166,5],[28.67,0,-.689,0,0,6],
 [31,0,-2.441,-.792,-.297,6],[34.71,0,-5.131,0,-.039,6],[38.17,0,-5.494,pi,.04,7],[41,0,-5.494,pi,.081,7],
 [41.1,-8.38,8.113,0,.379,8],[47.83,-8.38,-2.09,0,.272,8],[49.29,-8.38,-4.41,-.362,.012,8],
 [51,-8.38,-4.41,-pi/2,.03,9],[54,-4.56,-4.41,-1.87,.03,9],[58,-1.12,-4.41,-2.946,-.404,9],[61,-1.12,-4.41,-3.181,-.383,9]]
function follow(t){
 $('veil').style.opacity=String(max(1-sm(.02,.42,abs(t-5)),1-sm(.067,.479,abs(t-41.05))))
 if(t<5){
 let a=poses[0].slice();a[0]+=t*1.043;a[1]+=.36*t;a[2]-=.83*t
 if(narrow())a[6]=93
 pose(a);return
 }
 let i=stops.findIndex(a=>a[0]>=t);if(i<1)i=t<=5?1:stops.length-1
 let b=stops[i],a=stops[i-1],k=clamp((t-a[0])/(b[0]-a[0])),f=sm(0,1,k)
 if(i===12){a=b;k=f=1}
 let x=mix(a[1],b[1],k),z=mix(a[2],b[2],k)
 high=t>41.0&&z<7.231
 cam.position.set(x,1.6+walkHeight(x,z),z);theta=mix(a[3],b[3],f);phi=mix(a[4],b[4],f);cam.fov=narrow()?88:71;cam.updateProjectionMatrix();face()
 let n=k>.5?b[5]:a[5];if(n!==current)caption(n)
}

