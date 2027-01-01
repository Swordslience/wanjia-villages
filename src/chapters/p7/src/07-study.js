let priorHour=0,dripping=true,fall=0,underCover=false,meridian=.43,wetCut=false
const sliceX=new T.Plane(V(1,0,0),.01),sliceY=new T.Plane(V(0,-1,0),3.045)
const shield=group(house,'遮光实验'),cuts=group(house,'剖面封边'),capRoof=group(roof,'瓦面截边')
box(shield,dark,0,7.102,0,5.138,.143,3.736,0x242321);shield.visible=false
const boundary=std(0xc58954,{roughness:.815,side:T.DoubleSide})
for(let [z,y,d0,d1,r] of [[-4.87,8.398,3.442,3.822,1],[4.074,8.063,2.687,2.879,-1]]){
 for(let d of [d0,-d1])span(capRoof,boundary,[0,y-.082,z],[0,6.609,z+d*r],.014,0xcca178,cube,.209)
}
for(let [z,d] of [[-5.17,6.426],[4.261,4.64]])box(cuts,boundary,0,3.876,z,.022,.229,d)
for(let z of [-8.374,6.55])box(cuts,boundary,0,z<0?3.371:5.164,z,.019,z<0?6.937:3.443,.321)
box(cuts,slate,0,-.029,-.782,.029,.312,15.066,0x9c8f7e)
for(let s of [-1,1])box(cuts,slate,0,.16,s*4.169,.039,.221,5.158,0x9c8f7e)
const planEdges=group(house,'墙体平剖')
for(let s of [-1,1]){
 box(planEdges,slate,s*5.732,3.033,-.894,.364,.019,15.546,ash)
 box(planEdges,slate,s*3.569,3.033,6.553,4.208,.019,.347,ash)
 box(planEdges,timber,s*2.876,3.035,-5.07,.175,.017,6.369,teak)
 box(planEdges,timber,s*3.918,3.035,0,.097,.017,3.884,teak)
}
box(planEdges,slate,0,3.033,-8.374,11.73,.019,.348,ash)
box(planEdges,slate,0,3.033,6.553,3.087,.019,.338,ash)
flush()
planEdges.visible=cuts.visible=capRoof.visible=false
const tracks=[],flowColor=new T.MeshBasicMaterial({color:0x34dcff,transparent:true,opacity:.832,depthWrite:false}),dropMat=new T.MeshBasicMaterial({color:0xf3ffff}),lineCore=new T.SphereGeometry(1,10,7)
for(let s of [-1,1]){
 for(let q of [0,1]){
 const list=q===0?[[.86,8.467,s<0?-4.471:3.89],[.86,6.84,1.404*s],[.86,.185,s*1.469],[.86,.15,1.509*s],[2.316,.158,1.509*s],[2.316,.149,.081*s]]:[[s*5.526,7.854,.51],[s*2.332,6.811,.51],[s*2.337,.149,.51],...(s>0?[[2.338,.14,.051]]:[[-2.337,.141,-1.48],[2.338,.141,-1.48],[2.338,.14,-.061]])]
 const path=new T.CurvePath()
 for(let j=1;j<list.length;j++)path.add(new T.LineCurve3(V(...list[j-1]),V(...list[j])))
 mesh(rain,new T.TubeGeometry(path,160,.028,6),flowColor,false)
 const beads=[]
 for(let i=0;i<13;i++){let m=mesh(rain,lineCore,dropMat,false);m.scale.setScalar(i?.044:.104);beads.push(m)}
 tracks.push({path,beads})
 }}
rain.visible=false
function ripple(dt){
 if(dripping)fall=(fall+dt*.139)%1
 for(let t of tracks)t.beads.forEach((b,j)=>b.position.copy(t.path.getPointAt(j?(j/12+fall*.769)%1:fall)))
 $('progressBar').value=fall*1000;$('pct').textContent=Math.round(fall*100)+'%'
}
const points=[
 ['木雕横枋',.123,3.338,-1.49,[0,6]],['天井石沿',1.914,.358,-1.658,[0,8]],['太师椅',1.589,1.382,-4.856,[0,7]],['门罩',0,3.782,12.855,[1]],['砖雕',.26,3.693,12.864,[2]],['挑檐',1.342,4.253,13.16,[2]],['石榴树',-3.722,2.156,9.352,[3]],['门厅',.441,2.459,6.447,[3,9]],['马头墙',5.761,9.042,3.264,[4]],['天井',0,6.916,0,[4,5]],['小青瓦',3.166,7.608,-3.186,[4]],['檐口',1.184,6.654,-1.447,[5]],['条案',-1.37,1.211,-6.219,[7]],['八仙桌',.014,1.113,-4.689,[7]],['排水口',2.33,.163,0,[8]],['格扇',3.758,2.03,-.111,[9]],['柱础',-2.782,.588,-1.93,[8]]]
const labTags=[
 [['马头墙',5.68,9.136,3.428],['天井',0,6.79,0,1],['瓦坡',2,7.519,-3.427,1]],
 [['厅堂',1.31,1.432,-5.196],['天井',.046,.178,0],['厢房格扇',3.871,2.716,.036],['门厅',.05,.754,4.581],['屋脊',0,8.753,-4.81,1]],
 [['明间',0,.429,-3.131],['天井',0,.157,0],['门厅',0,.292,4.872],['侧廊',3.212,.302,-.27]],
 [['瓦坡',.94,7.68,-3.21],['檐口',.902,6.721,1.379],['边沟',.94,.177,-1.425],['排口',2.34,.163,0]],
 [['廊下',-2.297,.381,1.761],['天井',.391,.167,-.818],['厅堂',1.205,1.318,-4.593]]]
function labPose(){
 const a=innerWidth/innerHeight,VF=clamp(2*Math.atan((narrow()?.538:.84)/a)*180/pi,38,118)
 if(mode===2)return narrow()?[.012,2.32,4.37,0,1.74,-3.214,94]:[-1.157,2.191,3.576,.285,1.616,-2.081,76]
 if(mode===1)return wetCut?[-16.964,8.191,1.632,.228,4.254,-.159,VF+3]:[1.78,22.86,4.122,0,5.931,-.064,VF+3]
 if(cut===2)return [0,22.53,-.029,0,0,-.821,VF+4]
 if(cut===0)return [17.473,15.527+spread,16.154,.12,5.142+spread,-.681,VF+2]
 return [-20.671,8.794+spread,3.45,.05,4.227+spread,-.731,VF+1]
}
function updateLab(orient=true){
 let open=lab&&mode===0,river=lab&&mode===1,day=lab&&mode===2,sliced=(open&&cut===1)||(river&&wetCut)
 world.visible=!lab||day
 scene.background=world.visible?null:C(0x28393a)
 renderer.clippingPlanes=sliced?[sliceX]:open&&cut===2?[sliceY]:[]
 rain.visible=river;planEdges.visible=open&&cut===2;shield.visible=day&&underCover;cuts.visible=capRoof.visible=sliced
 opening.value=shield.visible?.419:1;wet.opacity=river?.341:.119;wet.visible=!shield.visible
 roof.position.y=open&&cut!==2?spread*3.1:0
 if(day){direct(.22+.56*meridian);bounceSun.intensity=underCover?1.813:27.2}
 $('labPanel').hidden=!lab;$('floorTags').hidden=!lab||!dims
 $('dims').textContent=dims?'隐藏标注':'显示标注'
 $('liftLabel').hidden=cut===2;$('spread').value=spread*100;$('amount').textContent=Math.round(spread*100)+'%'
 $('rain').textContent=dripping?'暂停水滴':'继续水滴';$('viewWater').textContent=wetCut?'看完整屋顶':'剖开看落点'
 $('sunpath').value=meridian*100;$('azimuth').textContent=meridian<.42?'偏左':meridian>.58?'偏右':'近中'
 for(let [id,index] of [['methods',mode],['slice',cut]])Array.from($(id).children).forEach((b,i)=>b.setAttribute('aria-pressed',index===i))
 for(let i=0;i<3;i++)$(['builder','flowTool','lightTool'][i]).hidden=mode!==i
 $('openSky').setAttribute('aria-pressed',!underCover);$('shutSky').setAttribute('aria-pressed',underCover)
 let [head,msg]=river?['从瓦坡追到石沟',wetCut?'顺着剖面看檐口下的水滴。水先落入天井，再汇到边沟，从右侧排出。':'先找四面屋坡朝向中央的水线。点「剖开看落点」，观察檐口到地面的高差。']:day?['同一个位置，两种进光条件','拖动日光方向，观察地面上的亮斑怎样移动。遮住天井后，再看看门厅深处还剩下哪些光。']:cut===1?['纵剖 · 沿宅院中线看','从门厅穿过天井，再到明间。提起屋顶，看围着天井的两层梁柱怎样承托瓦坡。']:cut===2?['平面 · 绕着井沿走','最下方是门厅，中间的天井比两边低。沿着石沿能走到摆放桌椅的明间。']:['整宅 · 白墙高出灰瓦','沿着瓦面向上找屋脊，再找两侧的马头墙。提起屋顶，看清中间的开口。']
 $('pair').textContent=head;$('explain').textContent=msg
 $('labNote').textContent=river?'蓝线与水滴表示流向，排口位置为教学推演。':day?'遮板用于对照。日光方向为演示设定，不对应实际时刻或照度。':'沿用漫游中的同一座宅院。按住画面旋转，滚轮或双指缩放。'
 if(lab&&orient)pose(labPose())
 renderer.shadowMap.needsUpdate=true;awake=true
}
function studyOn(n=0){
 stopTour();hidePanels();if(walk)setWalk(false,false)
 if(!lab){priorHour=phase;lab=true;body.classList.add('lab')}
 sunlight(0);mode=n;cut=1;underCover=false;wetCut=false;fall=0;dripping=true;meridian=.43;spread=0;dims=true;updateLab()
}
function studyOff(){lab=false;body.classList.remove('lab');sunlight(priorHour);updateLab(false)}
Array.from($('methods').children).forEach((b,i)=>b.onclick=()=>studyOn(i))
Array.from($('slice').children).forEach((b,i)=>b.onclick=()=>{cut=i;spread=0;updateLab()})
$('spread').oninput=e=>{spread=+e.target.value/100;updateLab(false)}
$('rain').onclick=()=>{dripping=!dripping;updateLab(false)}
$('source').onclick=()=>{fall=0;dripping=true;updateLab(false)}
$('progressBar').oninput=e=>{dripping=false;fall=e.target.value/1000;ripple(0);updateLab(false)}
$('viewWater').onclick=()=>{wetCut=!wetCut;updateLab()}
$('openSky').onclick=()=>{underCover=false;updateLab(false)}
$('shutSky').onclick=()=>{underCover=true;updateLab(false)}
$('sunpath').oninput=e=>{meridian=e.target.value/100;updateLab(false)}
$('dims').onclick=()=>{dims=!dims;updateLab(false)}
$('resetLab').onclick=()=>pose(labPose())
