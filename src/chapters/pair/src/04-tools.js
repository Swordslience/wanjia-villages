const {min,max,abs,exp,floor,sqrt,hypot:hyp}=Math,pi=PI,V=vec,canvas=renderer.domElement
function sm(a,b,x){const t=clamp((x-a)/(b-a));return t*t*(3-2*t)}
const keys=new Set(),outside=group('所在环境'),stoneface=surface('fc_rock',0xc2b6a7,1.81,1.73,1.05),earth=surface('M14',0xa59377,2.75,2.75,.87)
let walk=false,drag=null,theta=0,phi=0,lab=false,mode=0,lift=0,val=0,alternate=false,dims=true
const time={value:0},modelLoader=new GLTFLoader().setMeshoptDecoder(MeshoptDecoder)
async function glb(id){let bytes=await obtainPiece(id);return wjClassGLTF((await modelLoader.parseAsync(bytes.buffer,'')).scene)}
function marker(item,tag){let n=document.createElement('span');n.textContent=item[0];n.className=tag?'leveltag':'pin';$(tag?'floorTags':'pins').append(n);return n}
function strata(h,dx,dy,n=145,d=150){
 const g=new T.PlaneGeometry(d,d,n,n);g.rotateX(-PI/2)
 const p=g.attributes.position,uv=g.attributes.uv,a=[]
 for(let i=0;i<p.count;i++){
 let x=p.getX(i),z=p.getZ(i),y=h(x,z)
 p.setY(i,y);uv.setXY(i,x/dx,z/dy)
 let k=clamp(.48+.23*cos(.29*x+.25*z)+.2*sin(x*.76-z*.185)+.11*sin(x*2.32)*cos(z*1.36))
 let c=new T.Color(0x49402d).lerp(new T.Color(0xa6a663),k);a.push(c.r,c.g,c.b)
 }
 g.setAttribute('color',new T.Float32BufferAttribute(a,3));g.computeVertexNormals()
 let m=earth.clone();m.vertexColors=true;m.color.setHex(0xe8dfcc);let o=mesh(g,m);o.castShadow=false
}
function ridges(high){
 for(let i=0;i<4;i++){
 let g=new T.CylinderGeometry(66+i*26,66+i*26,1,460,7,true),p=g.attributes.position,a=[]
 for(let j=0;j<p.count;j++){
 let x=p.getX(j),z=p.getZ(j),t=Math.atan2(x,z),k=p.getY(j)+.5
 let H=high*(.88+.34*sin(t*4+i)+.134*cos(8*t+3*i)+.099*sin(15*t+i)+.046*cos(36*t+2*i)+rand()*.04-.4*cos(t))*(.7+i*.36)
 p.setY(j,mix(-16,H,k));p.setX(j,x*(.56+.44*k));p.setZ(j,z*(.56+.44*k))
 let c=new T.Color(0x988362).lerp(new T.Color(0x536569),k*.7+i*.09).multiplyScalar(between(.82,1.09)+i*.278);a.push(c.r,c.g,c.b)
 }
 g.setAttribute('color',new T.Float32BufferAttribute(a,3));g.computeVertexNormals()
 let o=mesh(g,mat(0xffffff,{side:T.DoubleSide,vertexColors:true}));o.castShadow=false
 }
}
function initScene(){renderer.info.autoReset=false;build();flush();if(limbs.length)layer(outside,flushTrunks);if(leaves.length)layer(outside,endLeaves);sc.left=sc.bottom=-22;sc.right=sc.top=22;sc.updateProjectionMatrix();scene.fog.density=.013;ctl.maxPolarAngle=1.67;ctl.maxDistance=49}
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
 lab=false;body.classList.remove('lab');$('labPanel').hidden=true;$('floorTags').hidden=true;outside.visible=true
 root.visible=true;study.visible=false;cam.clearViewOffset();lift=0;cutAt(0,false);normalScene();setSun(storedSun);ctl.maxPolarAngle=1.67;ctl.maxDistance=49;request(true)
}
let storedSun=0
function studyOn(n){
 stopTour();hidePanels();if(walk)setWalk(false,false)
 if(!lab)storedSun=sunTime
 lab=true;mode=n;val=initial[n];alternate=false;body.classList.add('lab');$('labPanel').hidden=false;$('floorTags').hidden=false
 ctl.maxPolarAngle=1.74;ctl.maxDistance=65;setSun(0);captionLab();updateLab();pose(labPose());request(true)
}
function wire(){
 for(let [i,item] of experiments.entries()){let b=document.createElement('button');b.textContent=item[0];b.id='tab'+i;b.onclick=()=>studyOn(i);$('methods').append(b)}
 $('slide').oninput=()=>{val=Number($('slide').value)/100;updateLab();request(true)}
 $('swap').onclick=()=>{alternate=!alternate;captionLab();updateLab();pose(labPose());request(true)}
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
 if(shadowDirty){renderer.shadowMap.needsUpdate=true;shadowDirty=false}scene.fog.density=lab?.003:fogValue;renderer.info.reset();film();dirty=0}

