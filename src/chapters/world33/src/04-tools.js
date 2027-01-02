const {min,max,abs,exp,floor,sqrt,hypot:hyp}=Math,pi=PI,V=vec,canvas=renderer.domElement
function sm(a,b,x){const t=clamp((x-a)/(b-a));return t*t*(3-2*t)}
const keys=new Set(),outside=group('所在环境'),stoneface=surface('fc_rock',0xc2b6a7,1.81,1.73,1.05),earth=surface('M14',0xdac193,2.75,2.75,.87)
let walk=false,drag=null,theta=0,phi=0,lab=false,mode=0,lift=0,val=0,alternate=false,dims=true
const time={value:0}
function marker(item,tag){let n=document.createElement('span');n.textContent=item[0];n.className=tag?'leveltag':'pin';$(tag?'floorTags':'pins').append(n);return n}
function initScene(){renderer.info.autoReset=false;build();flush();sc.left=sc.bottom=-shadowSpan;sc.right=sc.top=shadowSpan;sc.updateProjectionMatrix();scene.fog.density=.013;ctl.maxPolarAngle=3.041;ctl.maxDistance=96}
function cutAt(x,enabled){
 renderer.clippingPlanes=enabled?[new T.Plane(vec(-1,0,0),x)]:[]
}
function elevation(y){return (y>.004?'+':'')+y.toFixed(2)+' 米'}
function note(n){$('amount').textContent=n}
function captionLab(){let [name,title,desc,what,toggle]=experiments[mode]
 $('pair').textContent=title;$('explain').textContent=desc;$('variable').textContent=what
 $('swap').textContent=toggle[+alternate];$('slide').value=val*100
 Array.from($('methods').children).forEach((o,i)=>o.setAttribute('aria-pressed',i===mode))
}
function studyOff(){
 stopStep();lab=false;body.classList.remove('lab');$('labPanel').hidden=true;$('floorTags').hidden=true;outside.visible=true
 root.visible=true;study.visible=false;cam.clearViewOffset();lift=0;cutAt(0,false);normalScene();feet=0;setSun(storedSun);ctl.maxPolarAngle=3.041;ctl.maxDistance=96;request(true)
}
let storedSun=0
function studyOn(n){
 stopTour();hidePanels();if(walk)setWalk(false,false)
 if(!lab)storedSun=sunTime
 lab=true;mode=n;val=initial[n];alternate=false;body.classList.add('lab');$('labPanel').hidden=false;$('floorTags').hidden=false
 ctl.maxPolarAngle=3.041;ctl.maxDistance=145;setSun(0);enableStep();captionLab();updateLab();pose(labPose());request(true)
}
function wire(){
 for(let [i,item] of experiments.entries()){let b=document.createElement('button');b.textContent=item[0];b.id='tab'+i;b.onclick=()=>studyOn(i);$('methods').append(b)}
 $('slide').oninput=()=>{stopStep();stepTime=1;val=Number($('slide').value)/100;updateLab();request(true)}
 $('swap').onclick=()=>{stopStep();alternate=!alternate;captionLab();updateLab();pose(labPose());request(true)}
 $('resetLab').onclick=()=>studyOn(mode)
}
let orthogonal=false
function drawRoom(){
 orthogonal=lab&&mode===2&&useOrtho()
 if(orthogonal){
 let r=cam.position.distanceTo(ctl.target)*Math.tan(cam.fov*pi/360),w=r*cam.aspect
 let sx=cam.view?.enabled?cam.view.offsetX*2*w/innerWidth:0,sy=cam.view?.enabled?-cam.view.offsetY*2*r/innerHeight:0
 cam.projectionMatrix.makeOrthographic(-w+sx,w+sx,r+sy,-r+sy,cam.near,cam.far)
 cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert()
 }else cam.updateProjectionMatrix()
 if(shadowDirty){renderer.shadowMap.needsUpdate=true;shadowDirty=false}scene.fog.density=lab?.003:fogValue;renderer.info.reset();if(typeof reflectionPass==="function")reflectionPass();film();dirty=0}

