// A section of the inhabited bay, using the same spring, depth, ring and furniture.
const sample=group(studyRoot,'中窑'),liningShell=group(sample,'拱券'),mantle=group(sample,'覆土'),deck=group(sample,'上院'),front=group(sample,'门窗与屋檐'),seat=group(sample,'窑床')
// Explicit end faces close each material separately on the transverse slice.
const cutSkin=group(liningShell,'拱券横断面'),soilSkin=group(mantle,'覆土横断面')
const zCut=-2.809
const atSection=(u,v,soil)=>{
 const a=pi*(u-.5),r=soil?R+.312:R+.312*v
 let y=base+S+r*cos(a)
 return [sin(a)*r,soil?mix(y,topY-.19,v):y,zCut]
}
for(let soil of [true,false]){
 let g=gridGeo(88,10,(u,v)=>atSection(u,v,soil),3.51,soil?1.7:.23)
 mesh(soil?soilSkin:cutSkin,g,soil?earth:brick)
}
for(let s of [-1,1]){
 box(soilSkin,earth,s*2.196,3.816,zCut,.208,3.022,.005,tan)
 box(cutSkin,brick,s*(R+.26),base+S/2,zCut,.52,S,.005,0xe7c29f)
}
const floorSkin=group(seat,'院坪横断面'),paveSkin=group(deck,'上院石板')
box(floorSkin,earth,0,-.103,zCut,4.6,.69,.004,tan)
box(floorSkin,pave,0,.248,zCut,4.601,.224,.004,0xceb598)
box(paveSkin,pave,0,topY-.108,zCut,4.603,.214,.004,0xe2c19c)
const plaster=pbr('M21',1.54,.394)
plaster.side=T.DoubleSide
for(let s of [-1,1]){
 let temp=group(sample,'剖切模块')
 vaultLayers(temp,0,base,0,-deep,s<0?-pi/2:0,s<0?0:pi/2,topY-.19,brick)
 liningShell.add(temp.children[0]);mantle.add(temp.children[0]);sample.remove(temp)
 box(mantle,earth,s*2.196,3.816,-deep/2,.208,3.022,deep,tan)
 box(liningShell,brick,s*(R+.26),base+S/2,-deep/2,.52,S,deep,0xe7c29f)
 box(seat,earth,s*1.15,-.052,-2.13,2.3,.817,10.94,0xe1b97e)
 box(deck,pave,s*1.15,topY-.108,-deep/2,2.299,.216,deep,0xe2c19c)
}
lining(liningShell,0,base,-.135,-deep+.03)
box(liningShell,chalk,0,2.421,-deep,4.59,4.113,.122,0xfff0ca)
box(mantle,earth,0,2.465,-8.088,4.6,5.785,1.017,tan)
box(seat,pave,0,.248,-2.67,4.611,.226,9.82,0xceb598)
box(seat,slate,0,.229,2.353,4.6,.246,.277,0xdfbc9a)
box(seat,pave,0,-.082,4.87,4.6,.149,5.213,tan)
box(seat,earth,0,-.348,5.38,4.6,.417,5.246,tan)
shutters(front,0,base,-.31,1,true,true)
voussoirs(front,0,base,.027)
roof(front,0,5.23,-.137,4.919,2.482,.865,false,true)
for(let s of [-1,1]){
 pole(front,s*2.087,2.288,1.801,.265,3.851,0xcc9871)
 pole(front,s*2.087,.546,1.801,.426,.379,0xe2bf9a,oct,archMat)
}
wood(front,0,4.16,1.81,4.773,.317,.326,walnut)
for(let s of [-1,1])box(deck,brick,s*1.219,5.847,-7.362,2.138,.64,.34,0xe2be93)
function drain(g,x,y,scale){
 for(let i of [-1,1])box(g,archMat,x+i*.157,y+.042,scale,.06,.147,1.12,tan,[.116,0,0])
 box(g,slate,x,y,scale,.312,.067,1.153,0x9c876b,[.116,0,0])
}
drain(deck,-1.53,5.439,.211)
drain(porch,-5.57,5.43,.19)
for(let s of [-1,1])box(seat,archMat,-1.53+s*.19,.059,5.141,.111,.115,5.383,tan,[.017,0,0])
box(seat,rock,-1.53,.011,5.069,.331,.055,5.23,0x735e41)
const diagrams=group(studyRoot,'窑型对照'),models=[group(diagrams,'靠崖窑'),group(diagrams,'下沉式'),group(diagrams,'独立券窑')]
function typeRow(g,x,z,n,rotation=0){
 const t=placeGroup(g,'窑口',x,0,z,rotation)
 for(let j=0;j<n;j++){
 let u=(j-(n-1)/2)*bay
 structuralBay(t,u,0,0,1,false,true);shutters(t,u,0,-.351,1,false,false)
 }}
for(let [i,m] of models.entries()){
 box(m,pave,0,-.278,.34,18,.55,16,0xddbe92)
 if(i===0){
 typeRow(m,0,.22,3)
 box(m,earth,0,2.546,-4.717,13.86,5.121,5.799,tan)
 for(let s of [-1,1])box(m,earth,s*7.939,2.634,-3.983,2.066,5.273,8.664,tan)
 box(m,earth,0,4.953,-.803,13.84,.678,2.29,0xdab384)
 box(m,earth,0,6.251,-6.56,18.017,2.454,2.204,tan)
 roof(m,0,4.942,.21,14.04,1.421,.687,false,false)
 }else if(i===1){
 for(let s of [-1,1]){
 typeRow(m,0,4.933*s,2,s<0?0:pi)
 typeRow(m,4.77*s,0,2,-s*pi/2)
 box(m,earth,0,2.496,s*7.26,18,4.984,1.324,tan)
 box(m,earth,7.725*s,2.496,0,2.584,4.984,13.619,tan)
 box(m,earth,0,4.83,s*6.48,18,.617,3.219,tan)
 box(m,earth,s*6.912,4.83,0,4.26,.617,9.762,tan)}
 }else{
 typeRow(m,0,3.66,2)
 box(m,brick,0,2.305,-.848,9.206,4.613,5.125,0xdfb991)
 roof(m,0,5.969,.269,9.982,3.875,1.238,true,true)
 box(m,brick,0,4.919,0,9.137,.81,3.712,0xba997f)
 }}
flush()
const staged=interior.clone(true)
sample.add(staged)
const waterLine=group(studyRoot,'雨水路径')
const track=new T.CatmullRomCurve3([[-1.53,5.646,-6.87],[-1.53,5.61,-3.892],[-1.53,5.607,-.571],[-1.53,5.44,.865],[-1.53,5.081,.962],[-1.53,4.667,2.05],[-1.53,4.458,2.447],[-1.53,.239,2.663],[-1.53,.136,3.325],[-1.53,.058,7.42]].map(p=>V(...p)),false,'catmullrom',.112)
const pathTube=mesh(waterLine,new T.TubeGeometry(track,150,.041,8),new T.MeshBasicMaterial({color:0x40dafe,transparent:true,opacity:.73,depthWrite:false}),false)
const dropGeometry=new T.SphereGeometry(1,12,9),blueCore=new T.MeshBasicMaterial({color:0xe6fdff}),beads=[]
for(let j=0;j<18;j++){
 let d=mesh(waterLine,dropGeometry,blueCore,false);d.scale.setScalar(j?.061:.149);beads.push(d)
}
let modelKind=0,fall=0,dripping=true,dims=true,priorHour=0
const planeX=new T.Plane(V(1,0,0),.002),planeZ=new T.Plane(V(0,0,-1),-2.804)
function labPose(){
 let f=narrow()?clamp(43/(innerWidth/innerHeight),52,111):clamp(74/(innerWidth/innerHeight),37,66)
 if(mode===2)return [[9,11,18,0,2,-1.43,f+15], [2,23.4,10.433,0,2.5,.18,f+12],[12,8,16,0,1.99,.16,f+7]][modelKind]
 if(mode===1)return [-12.9,9.06,12.9,0,2.331,-.81,f+4]
 let h=spread*1.53
 if(cut===2)return [-1,4.02+h,9.25,0,2.69+h,-4.126,f+3]
 if(cut===0)return [-9,6.81+h,13.882,0,2.66+h,-2,f+3]
 return [-19.66,5.74+h,4.132,0,2.593+h,-.145,f]
}
const facts=[
 ['靠崖窑 · 在坡面打开窑口','借坡地向里形成窑室，窑前可留出院坪。李家山这一组窑院沿坡层叠，院里能直接看到沟对面的山。'],
 ['地坑院 · 先从地面向下挖院','从上往下看，院心低于四周原有地面。窑口都朝向下沉的院子，采光和出入要借助这个开口。'],
 ['独立窑 · 在地面起券','在平地砌墙起拱，上面另做屋面。转到侧面，能绕着窑体看一圈，后壁也露在外面。']]
function updateLab(frame=true){
 const section=mode===0
 for(let face of [soilSkin,cutSkin,floorSkin,paveSkin])face.visible=section&&cut===2
 renderer.clippingPlanes=!lab||!section||cut===0?[]:cut===1?[planeX]:[planeZ]
 studyRoot.visible=lab;world.visible=house.visible=!lab
 reveal.value=lab?1:0
 scene.background=lab?C(0x263536):null
 sample.visible=mode!==2;diagrams.visible=mode===2
 waterLine.visible=mode===1;models.forEach((g,i)=>g.visible=i===modelKind)
 mantle.position.y=section?spread*1.56:0;deck.position.y=section?spread*2.99:0
 $('labPanel').hidden=!lab;$('floorTags').hidden=!lab||!dims
 $('dims').textContent=dims?'隐藏标注':'显示标注'
 for(let [id,index] of [['methods',mode],['typology',modelKind]])Array.from($(id).children).forEach((b,i)=>b.setAttribute('aria-pressed',index===i))
 for(let i=0;i<3;i++){
 $(['builder','flowTool','typeTool'][i]).hidden=mode!==i
 $(['whole','half','faceCut'][i]).setAttribute('aria-pressed',cut===i)
 }
 let msg=mode===2?facts[modelKind]:mode===1?['水往哪边走？','从上层院坪出发，水经出水槽落向瓦檐，再落入下院的石沟，顺坡排走。拖动滑块，可以把水滴停在转折处。']:cut===2?['从窑口往里看','拱券呈弧形，托住上方的覆土。把覆土和院坪分开，看看哪一层最厚、哪一层直接接触室内。']:cut===1?['下层窑顶，上层院坪','从侧面看，门窗集中在窑口，炕和灶藏在拱形窑室内。沿着拱顶往上看，覆土上还能铺出另一户的院子。']:['一孔窑的门面','沿灰瓦檐往下找，窑口的砖石拱券包着一面木格门窗。换到纵剖，看看它们后面有多深。']
 $('pair').textContent=msg[0];$('explain').textContent=msg[1]
 $('labNote').textContent=mode===2?'三幅小模型只比较窑体与地面的关系，地坑院省略入口坡道。':mode===1?'石沟见于村落记载。蓝线是水路示意，位置与坡度为教学推演。':'中窑按场景尺寸独立展示，分层间距为观察留空。拖动旋转，滚轮或双指缩放。'
 $('spread').value=spread*100;$('amount').textContent=Math.round(spread*100)+'%'
 $('rain').textContent=dripping?'暂停水流':'继续水流'
 if(frame&&lab)pose(labPose())
 renderer.shadowMap.needsUpdate=true;awake=true
}
function ripple(dt){
 if(!lab||mode!==1)return
 if(dripping)fall=(fall+dt*.118)%1
 $('pct').textContent=Math.round(100*fall)+'%';$('progressBar').value=fall*1000
 beads.forEach((d,j)=>{d.position.copy(track.getPointAt(j?(j/17+fall*.63)%1:fall))})
}
function studyOn(n=0){
 stopTour();hidePanels();if(walk)setWalk(false,false)
 if(!lab){priorHour=phase;lab=true;body.classList.add('lab');sunlight(0)}
 mode=n;spread=0;cut=1;dripping=true;fall=0;modelKind=0;dims=true;updateLab()
}
function studyOff(){lab=false;body.classList.remove('lab');sunlight(priorHour);updateLab(false)}
Array.from($('methods').children).forEach((b,i)=>b.onclick=()=>studyOn(i))
Array.from($('typology').children).forEach((b,i)=>b.onclick=()=>{modelKind=i;updateLab()})
for(let [i,id] of ['whole','half','faceCut'].entries())$(id).onclick=()=>{cut=i;updateLab()}
$('spread').oninput=e=>{let old=spread;spread=+e.target.value/100;let d=1.53*(spread-old);cam.position.y+=d;ctl.target.y+=d;updateLab(false)}
$('rain').onclick=()=>{dripping=!dripping;updateLab(false)}
$('source').onclick=()=>{fall=0;dripping=true;updateLab()}
$('progressBar').oninput=e=>{dripping=false;fall=e.target.value/1000;updateLab(false)}
$('dims').onclick=()=>{dims=!dims;updateLab(false)}
$('resetLab').onclick=()=>pose(labPose())

