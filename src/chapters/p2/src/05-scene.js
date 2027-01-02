town();garden()
learn=true;layer(study,()=>house(11.52,5.5,3,3.64,.54,1.52,'main'));learn=false
const floorLab=mat(0xa89c84)
const ground=mesh(new T.CircleGeometry(64,100),floorLab,0,-.015,0,study);ground.rotation.x=-PI/2
const grid=new T.GridHelper(84,84,0xa4947e,0xb6a68d)
grid.material.transparent=true;grid.material.opacity=.45;grid.position.y=-.008;study.add(grid)
flush()
const home=[-.45,2.07,9.506,-.021,2.517,-5.34]
const views=[
 ['三进宅院','坐北朝南的院落，怎样把街巷和家人的起居分开？',[13.7,36.1,29.4,0,.81,2.12],54],
 ['胡同深处','倒座房沿街而立。沿灰墙向东，找一找宅门。',[-.748,1.81,24.99,7.725,1.738,20.262],63],
 ['东南宅门','正房居中，大门偏东。门内的影壁挡住了谁的视线？',[6.334,1.653,25.687,7.749,2.324,19.288],66],
 ['影壁与外院','绕过影壁向西，南侧是倒座房，北侧是通往内院的垂花门。',[7.858,1.735,17.849,7.63,1.623,14.505],63],
 ['垂花门','看檐下两根不落地的短柱，向下的柱头形似垂花。',[1.234,1.672,16.121,0,2.415,11.999],72],
 ['正院秋光','正房面南，东西厢房相对。沿抄手游廊，雨天也能往来。',home,61],
 ['正房明间','三间正房共用一副木构架。中间一间称为明间，可作待客之所。',[.16,2.101,-4.264,0,2.002,-8.156],69],
 ['后院与后罩房','从正房侧面绕入后院，观察后罩房与正房的朝向。',[7.945,1.821,-10.369,1.71,1.65,-15.835],66]
]

let current=5,flight=null,walk=false,mode='house',isolated=false,cut=false,labelsOn=false,drag=null,theta=0,pitch=0,keys=new Set(),lastFrame=0,runId=0,panorama=false
const marks=[['倒座房',-3.2,4.59,18.51,1],['宅门',7.8,4.89,18.752,2],['影壁',7.8,3.56,14.47,3],['垂花门',0,5.176,12,4],['西厢房',-8.453,5.68,4.36,5],['东厢房',8.453,5.69,4.25,5],['正房',0,6.736,-6.343,6],['后罩房',0,5.52,-16.22,7],['耳房',7.43,4.683,-6.269,7],['抄手游廊',-3.806,3.78,11.497,4]]
const atlas=[['正房',0,-6.3,11.5,5.5,6],['后罩房',0,-16.26,21.9,4.29,7],['倒座房',-2.83,18.64,16.45,3.3,1],['宅门',7.78,18.55,4.2,3.58,2],['影壁',7.78,14.45,4.3,.57,3],['垂花门',0,12,4.1,3.19,4],['西厢房',-8.43,4.35,4.13,10.07,5],['东厢房',8.43,4.35,4.13,10.07,5],['耳房',-7.483,-6.443,3.21,4.39,7],['耳房',7.483,-6.443,3.21,4.39,7]]
function shadowBounds(){
 const k=mode==='study'?16:31
 sc.left=-k;sc.right=k;sc.top=k;sc.bottom=-k;sc.updateProjectionMatrix();request(true)
}
function resize(){
 const w=innerWidth,h=innerHeight
 cam.aspect=w/h;renderer.setPixelRatio(Math.min(CLASSROOM?1:2,devicePixelRatio));renderer.setSize(w,h);setFov();request()
}
function setFov(){
 const v=mode==='study'?45:views[current][3];cam.fov=walk?72:Math.min(98,v+(cam.aspect<1?Math.min(25,(1/cam.aspect-1)*28):0));cam.updateProjectionMatrix()
}
function orbitTo(dest,instant=false,high=0){
 const eye=vec(...dest.slice(0,3)),at=vec(...dest.slice(3))
 if(cam.aspect<.97&&(current===0||isolated))eye.sub(at).multiplyScalar(isolated?1.44:1.29).add(at)
 if(instant){flight=null;controls.enabled=!walk;cam.position.copy(eye);controls.target.copy(at);cam.lookAt(at);controls.update();request(true);return}
 flight={from:cam.position.clone(),ft:controls.target.clone(),eye,at,start:performance.now(),span:high?1370:810,high}
 controls.enabled=false;request()
}
function go(i,instant=false){
 if(walk)setWalk(false)
 if(isolated){isolated=false;mode='house';study.visible=false;root.visible=true;shadowBounds()}
 document.body.classList.remove('lab');hidePanels()
 const old=current;current=i;setFov()
 const d=views[i][2]
 const gap=cam.position.distanceTo(vec(...d.slice(0,3)))
 // A reveal from above for crossing roofs; use a cut to enter the enclosed hall.
 orbitTo(d,instant||i===6||old===6||(i===3&&old!==3)||old===3,gap>7&&old!==0&&i!==0?6.98:0)
 updateUI()
}
function walkHeight(x,z){
 const a=Math.abs(x),p=(x,z,X,Z,w,d)=>Math.abs(x-X)<w/2&&Math.abs(z-Z)<d/2
 if(p(x,z,0,-6.3,12.1,7.32))return .574
 if(a<1.61&&z>=-2.64&&z<-1.38)return .56*clamp((-1.38-z)/1.26)
 if(p(x,z,0,12,4.02,3.12))return .428
 if(a<1.438&&Math.abs(z-12)<2.62)return .424*(2.62-Math.abs(z-12))/1.06
 if(p(x,z,7.78,18.552,4.24,3.62))return .326
 if(Math.abs(x-7.78)<1.44&&Math.abs(z-18.552)<2.464)return .329*(2.464-Math.abs(z-18.552))/.654
 if(p(a,z,8.433,4.35,5.932,10.59))return .437
 if(p(a,z,5.68,4.4,1.32,15.76)||p(a,z,3.97,11.5,3.94,1.44))return .326
 if(p(x,z,0,-16.264,22.46,6.09)||p(a,z,7.48,-6.44,3.74,6.23))return .347
 if(p(x,z,-2.83,18.64,16.96,5.122))return .317
 return a<1.22&&z>-.98&&z<=11?.079:.028
}
function free(x,z){
 if(z>26.13||z< -18.21||Math.abs(x)>26||z<20.5&&Math.abs(x)>11.713)return false
 if(z>20.1&&z<20.716&&(x<6.986||x>8.571))return false
 return !solids.some(([X,Z,w,d])=>Math.abs(x-X)<w+.157&&Math.abs(z-Z)<d+.157)
}
function face(){cam.rotation.order='YXZ';cam.rotation.set(pitch,theta,0,'YXZ');controls.target.copy(cam.position).addScaledVector(cam.getWorldDirection(vec()),3.2);request()}
function setWalk(on){
 if(on&&isolated)go(5,true)
 flight=null;panorama=false;walk=on;pauseWalk();controls.enabled=!on
 if(on){
 const start=[[0,8.08,0],[.6,24.451,-1.119],[7.78,24.451,0],[7.78,15.706,.59],[0,15.54,0],[0,9.118,0],[.24,-5.75,0],[8.44,-11.27,.891]][current]
 cam.position.set(start[0],1.60+walkHeight(start[0],start[1]),start[1]);theta=start[2];pitch=.035;face()
 }else{controls.update();request()}
 setFov();document.body.classList.toggle('walking',on);$('walk').classList.toggle('active',on);$('walk').textContent=on?'退出漫游':'步行漫游';hidePanels()
}
const labText=['石砌台基抬高室内地面，柱础将木柱与地面隔开。','先立柱，再架梁。逐级缩短的梁由短柱抬起，托住高低不同的檩。','檩木沿房屋面阔方向放置，横跨相邻梁架，承接椽子。','椽顺坡而下，跨在檩上，望板铺在椽上承托屋面。','瓦垄顺坡排水，出檐遮护立面。沿瓦、椽、檩、梁、柱、础看荷载传递。','这座示意宅由木架承担屋顶的主要竖向荷载。隐藏墙体，再看哪些构件依旧连续。']
const lift=[0,.36,1.41,2.83,4.335,.265]
let amount=.736,showWalls=false
function applyLab(){
 assemblies.forEach((g,i)=>{g.position.y=lift[i]*amount;g.visible=i===5?showWalls:part<0||i<=part||part===5})
 $('labHead').textContent=part<0?'抬梁木构':parts[part];$('labIntro').textContent=part<0?'滑动拆分正房，依次查看柱础、梁架、檩、椽和瓦面。':labText[part]
 $('walls').classList.toggle('active',showWalls);$('walls').textContent=showWalls?'隐藏墙体':'显示墙体'
 for(const b of document.querySelectorAll('[data-part]'))b.classList.toggle('active',+b.dataset.part===part)
 request(true)
}
function dismantle(){
 if(isolated){go(5,true);return}
 if(walk)setWalk(false);hidePanels();isolated=true;mode='study';flight=null;study.visible=true;root.visible=false;controls.enabled=true;part=-1;showWalls=false;amount=.736
 $('lift').value=74;document.body.classList.add('lab');setFov();shadowBounds();applyLab();updateUI()
 orbitTo([15.89,10.03,15.125,3.03,4.735,-2.1],true)
}
const modelLoader=new GLTFLoader().setMeshoptDecoder(MeshoptDecoder)
let busy=false
function statusPieces(){
 $('status').textContent=pieces.slice(1).map(p=>p.name+' · '+({idle:'待近看',loading:'加载中',ready:'已就绪',fallback:'临时构件'})[p.state]).join('　')
}
function updatePieces(){
 if(isolated||flight||busy)return
 const p=cam.position
 for(const f of pieces.slice(1)){
 const k=f.id
 if(f.state!=='idle')continue
 const near=k===1?p.z>17.5&&p.distanceTo(vec(7.78,1,20.27))<10:k===2?p.z>13.4&&p.z<27&&Math.abs(p.x-7.78)<5&&p.y<6:Math.abs(p.x)<6.4&&p.z<-.24&&p.z>-10&&p.y<5
 if(!near)continue
 busy=true;f.state='loading';$('load').textContent='正在载入 · '+f.name;statusPieces()
 obtainPiece(k).then(bytes=>decodeSculpt(k,bytes)).catch(e=>{console.error('asset',k,e);failPiece(k,'模型未能读取')})
 break
 }}
function failPiece(k,msg){pieces[k].state='fallback';busy=false;statusPieces();$('load').textContent=msg+'，保留手工构件';request()}
function decodeSculpt(k,bytes){
 const f=pieces[k]
 modelLoader.parse(bytes.buffer,'',gltf=>{
 const scene0=wjClassGLTF(gltf.scene);let bounds=new T.Box3().setFromObject(scene0),size=bounds.getSize(vec()),center=bounds.getCenter(vec())
 for(let {transform,W,H,D} of f.poses){
 const parent=new T.Group(),rot=k===2?0:-PI/2
 const scaled=scene0.clone(true)
 scaled.position.sub(center);scaled.position.y=-bounds.min.y
 scaled.traverse(g=>{if(g.isMesh){g.castShadow=true;g.receiveShadow=true;g.material.side=T.FrontSide;g.material.metalness=0;g.material.roughness=.84
 if(k===1)g.material.color.setHex(0xddd9d0);if(k===2)g.material=M.whiteStone}})
 parent.add(scaled);parent.rotation.y=rot;parent.scale.set((rot?D:W)/size.x,H/size.y,(rot?W:D)/size.z)
 parent.applyMatrix4(transform);f.master.add(parent)
 }
 f.state='ready';f.proxy.visible=false;f.master.visible=true;busy=false;statusPieces();$('load').textContent='';request(true)
 },()=>failPiece(k,'载入中断'))

}

