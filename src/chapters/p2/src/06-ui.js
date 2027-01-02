function button(parent,title,fn){
 const b=document.createElement('button');b.textContent=title;b.onclick=fn;$(parent).append(b);return b
}
const buttons=['全院','胡同','宅门','影壁','垂花门','正院','明间','后院'].map((t,i)=>button('tours',t,()=>go(i)))
function jumpTo(name,x,id){
 let s=Math.sign(x),focus={
 '西厢房':[-.764,2.011,7.433,-6.294,1.988,4.115],
 '东厢房':[.08,2.09,1.011,6.521,2.14,4.052],
 '倒座房':[-.643,1.85,13.659,-3.881,1.858,17.28],
 '耳房':[6.04*s,1.875,-1.11,7.54*s,2.066,-5.24],
 '抄手游廊':[-1.461,1.632,8.512,-4.533,1.834,11.481]
 }[name]
 if(!focus){go(id);return}
 go(id,true);orbitTo(focus,true);$('topic').textContent=name
 $('story').textContent=({'倒座房':'倒座房在外院南侧，房门朝北，与正房相对。','耳房':'正房两侧各有较矮小的房屋，向外绕行可到后院。','抄手游廊':'从垂花门两侧折向厢房，沿廊走到正房。'})[name]||'两厢相对，正房居北。请比较厢房和正房的台基高度。'
}
const noteEls=marks.map(([name,x,y,z,id])=>({b:button('pins',name,()=>jumpTo(name,x,id)),p:vec(x,y,z)}))
function updatePins(){
 if(!labelsOn||isolated||walk)return
 const done=[]
 for(let {p,b} of noteEls){
 const v=p.clone().project(cam),x=(v.x+1)*innerWidth/2,y=(1-v.y)*innerHeight/2-18
 b.hidden=v.z>1||v.z<0||x<40||x>innerWidth-40||y<95||y>innerHeight-127||done.some(([u,v])=>Math.abs(x-u)<86&&Math.abs(v-y)<38)
 if(!b.hidden){b.style.left=x+'px';b.style.top=y+'px';done.push([x,y])}}
}
function updateUI(){
 const [title,desc]=views[current];$('topic').textContent=title;$('story').textContent=desc
 $('index').textContent='0'+(current+1)+'  /  08      ·      '+['格局','街巷','入宅','转折','内外','起居','陈设','院深'][current]
 buttons.forEach((b,i)=>b.classList.toggle('active',current===i))
 $('tours').scrollLeft=buttons[current].offsetLeft-$('tours').clientWidth/2
 $('map').innerHTML='<svg viewBox="0 0 260 440"><text x="130" y="16" text-anchor="middle">↑ 北</text><g stroke="#948a70" fill="none"><rect x="11" y="26" width="238" height="380"/><path d="M12 325h236 M130 324V155 M38 150h184" stroke-dasharray="4 4"/></g>'+
 atlas.map(([s,x,z,w,d,k])=>{let u=130+x*9.74,v=209+z*9.52;return '<g data-jump="'+k+'"><rect x="'+(u-w*4.79)+'" y="'+(v-d*4.45)+'" width="'+w*9.58+'" height="'+Math.max(4,d*8.91)+'" rx="2" fill="'+(current===k?'#a35736':'#415753')+'"/><text x="'+u+'" y="'+(v+(k===3?12:4))+'" text-anchor="middle" transform="rotate('+(s.includes('厢房')?90:0)+' '+u+' '+v+')">'+s+'</text></g>'}).join('')+'<path d="M206 420V398M206 375V364H130V338M130 309V217M127 221l3-6 3 6" fill="none" stroke="#ffd997" stroke-width="2.2" stroke-dasharray="5 4" pointer-events="none"/><g text-anchor="middle" pointer-events="none"><text x="130" y="100">后院</text><text x="130" y="202">正院</text><text x="83" y="355">外院</text><text x="130" y="428">胡同</text></g></svg>'
 document.querySelectorAll('[data-jump]').forEach((g,i)=>g.onclick=()=>jumpTo(atlas[i][0],atlas[i][1],+g.dataset.jump))
}
function hidePanels(){$('help').hidden=true;$('mapPanel').hidden=true}
function panelOn(id){pauseWalk();let hidden=$(id).hidden;hidePanels();$(id).hidden=!hidden}
const axial=[
 ['倒座房',18.641,3.292,2.931,.293,1.13,1],['垂花门',12,3.12,3.281,.422,1.135,4],['正房',-6.3,5.5,3.64,.54,1.52,6],['后罩房',-16.264,4.29,3.068,.324,1.13,7]]
function sectionChart(){
 const X=z=>429-z*16.9,Y=h=>199-16.9*h
 let out='<svg viewBox="0 0 826 296"><path d="M14 199H812" stroke="#c4aa7b" stroke-width="2"/><path d="M14 204H812" stroke="#aa886855" stroke-width="6"/>'
 for(let [label,z,d,h,b,r,k] of axial){
 let x=X(z),depth=16.9*d*.5,over=k===4?31.84:depth+18.08,floor=Y(b),eave=Y(h+b+.017),rise=(r+(k===4?0:.596))*16.9
 out+='<g data-to="'+k+'"><text x="'+x+'" y="43">'+label+'</text><path d="M'+x+' 54V'+(eave-rise-8)+'" stroke="#c39f6b" stroke-dasharray="3 3"/><rect x="'+(x-depth-11)+'" y="'+floor+'" height="'+(199-floor)+'" width="'+(2*depth+22)+'" fill="#b0a692"/>'
 for(let s of [-1,1]){
 let q=x+s*(depth-3);out+='<path d="M'+q+' '+floor+'V'+(eave-3)+'" stroke="#b96348" stroke-width="5"/>'
 out+='<path d="M'+x+' '+(eave-rise)+' Q'+(x+s*over*.5)+' '+(eave-rise*.33)+' '+(x+s*over)+' '+eave+'" fill="none" stroke="#e0d3b9" stroke-width="6"/>'
 }
 out+='<path d="M'+(x-depth+1)+' '+(eave-2)+'h'+(2*depth-2)+' m-'+(2*depth-2)+' 0" stroke="#a9573c" stroke-width="4"/><path d="M'+x+' '+(eave-2)+'V'+(eave-rise)+'" stroke="#a9573c" stroke-width="3"/></g>'
 }
 for(let [s,x,y] of [['南',29,259],['北',797,259],['外院',170,234],['正院',380,234],['后院',621,234]])out+='<text x="'+x+'" y="'+y+'">'+s+'</text>'
 $('sectionView').innerHTML=out+'<path d="M74 253h672l-10-5m10 5-10 5" stroke="#c5ae83" fill="none"/></svg><p>沿院落中轴自南向北看。正房的台基和屋脊较高，面前的院子也最宽。东南角的宅门与影壁偏在轴线之外。</p>'
 $('sectionView').querySelectorAll('[data-to]').forEach(b=>b.onclick=()=>go(+b.dataset.to))
}
sectionChart()
$('switchPlan').onclick=()=>{
 const on=$('sectionView').hidden
 $('sectionView').hidden=!on;$('map').hidden=on
 $('mapPanel').classList.toggle('section',on);$('planTitle').textContent=on?'中轴纵剖':'宅院平面'
 $('switchPlan').textContent=on?'看平面':'看纵剖';$('mapTip').textContent=on?'左南右北 · 按场景尺度简绘':'上北下南 · 点选建筑前往'
}
$('mapBtn').onclick=()=>panelOn('mapPanel')
$('labels').onclick=()=>{labelsOn=!labelsOn;$('labels').classList.toggle('active',labelsOn);$('pins').hidden=!labelsOn;request()}
$('pins').hidden=true
$('clock').onclick=()=>{setSun((hour+1)%3);$('clock').textContent=['午后','夕照','掌灯'][hour]}
$('wide').onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{}resize()}
$('about').onclick=()=>{panelOn('help');statusPieces()}
$('walk').onclick=()=>setWalk(!walk)
$('openLab').onclick=dismantle;$('return').onclick=dismantle
$('clean').onclick=$('restore').onclick=()=>{pauseWalk();document.body.classList.toggle('clean')}
document.querySelectorAll('.dismiss').forEach(b=>b.onclick=hidePanels)
;['整座正房',...parts].forEach((t,i)=>{const b=button('partList',t,()=>{part=i-1;showWalls=part===5;applyLab()});b.dataset.part=i-1})
$('lift').oninput=()=>{amount=+$('lift').value/100;applyLab()}
$('walls').onclick=()=>{showWalls=!showWalls;if(part===5&&!showWalls)part=-1;applyLab()}
const stopFlight=()=>{if(flight){flight=null;controls.enabled=!walk;controls.update()}}
const canvas=renderer.domElement
canvas.addEventListener('pointerdown',e=>{
 hidePanels();stopFlight();if(walk&&!drag){drag=[e.clientX,e.clientY,e.pointerId];canvas.setPointerCapture(e.pointerId)}
})
canvas.addEventListener('pointermove',e=>{if(!walk||!drag||e.pointerId!==drag[2])return;theta-=(e.clientX-drag[0])*.0045;pitch=clamp(pitch-(e.clientY-drag[1])*.004,-1.14,1.28);drag=[e.clientX,e.clientY,e.pointerId];face()})
for(let ev of ['pointerup','pointercancel','lostpointercapture'])canvas.addEventListener(ev,e=>{if(drag&&drag[2]===e.pointerId)drag=null})
canvas.ondblclick=()=>{if(!walk&&!isolated)go(current,true)}
canvas.addEventListener('wheel',stopFlight,{passive:true})
window.addEventListener('keydown',e=>{
 let k=e.key.toLowerCase();if(e.ctrlKey||e.metaKey||e.altKey)return
 if(walk||k===' ')e.preventDefault()
 keys.add(k);if(e.repeat)return
 if(k==='escape'){
 if(document.body.classList.contains('clean'))document.body.classList.remove('clean')
 else if(!$('mapPanel').hidden||!$('help').hidden)hidePanels()
 else if(walk)setWalk(false);else if(isolated)dismantle()
 }else if(k==='h')$('clean').click()
 else if(k==='m'&&!isolated)$('mapBtn').click()
 else if(k==='l'&&!isolated)$('labels').click()
 else if(k===' '){if(!isolated)go(current,true);else orbitTo([15.89,10.03,15.125,3.03,4.735,-2.1],true)}
 else if(k==='f')$('walk').click()
 else if(/^[1-8]$/.test(k))go(+k-1)
})
window.addEventListener('keyup',e=>keys.delete(e.key.toLowerCase()))
function renderNow(){
 if(shadowDirty){renderer.shadowMap.needsUpdate=true;shadowDirty=false}
 sky.position.copy(cam.position);film();updatePins()
}
function loop(now){
 const dt=(now-lastFrame)/1000;lastFrame=now
 if(flight){let q=flight,t=clamp((now-q.start)/q.span);t=t*t*(3-2*t)
 cam.position.copy(q.from).lerp(q.eye,t);cam.position.y+=q.high*sin(PI*t);controls.target.copy(q.ft).lerp(q.at,t);cam.lookAt(controls.target)
 if(t>=1){controls.enabled=true;flight=null;controls.update()}
 request()
 }else if(walk)walkFrame(dt);else if(controls.enabled)controls.update()
 if(cam.position.y<.24){cam.position.y=.24;request()}
 updatePieces()
 if(dirty>0){dirty--;renderNow()}
 requestAnimationFrame(loop)
}
window.addEventListener('resize',resize)
setSun(0);shadowBounds();resize();go(5,true)
window.yard={go,stick,views,cam,controls,free,walkHeight,request,renderer,root,study,pieces,get current(){return current},get walk(){return walk},get mode(){return mode},setSun,dismantle,renderNow,pose:v=>orbitTo(v,true)}
Promise.all(Object.values(textures).map(t=>new Promise(resolve=>{if(t.image)resolve();else {let end=Date.now()+6000;let timer=setInterval(()=>{if(t.image||Date.now()>end){clearInterval(timer);resolve()}},38)}}))).then(()=>{
 renderNow();$('boot').classList.add('ok');document.body.dataset.loaded='1';requestAnimationFrame(loop)
})

