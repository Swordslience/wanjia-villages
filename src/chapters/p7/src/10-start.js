function render(){if(walk){let {x,z}=cam.position;$('floorBadge').textContent=z>12.53?'村巷　·　找门罩':z>6.721?'前院　·　石榴树下':z>2?'门厅　·　通往天井':z< -1.94?'厅堂　·　回身看光':abs(x)>2.446?'侧廊':'天井　·　抬头看檐'}if(!walk&&!touring)ctl.update();drawRoom();labelFrame()}
function tick(t){
 let dt=clamp((t-last)/1000,.001,.1);last=t
 if(!document.hidden){
 if(!paused)time.value+=dt
 if(lab&&mode===1)ripple(dt)
 if(walk)walkFrame(dt)
 if(touring){tourAt+=dt;if(tourAt>=57){stopTour();go(9)}else follow(tourAt)}
 if(!paused||lab&&mode===1||awake||walk||touring||renderer.shadowMap.needsUpdate){awake=false;render()}
 }
 requestAnimationFrame(tick)
}
ctl.addEventListener('change',()=>{awake=true})
hour(0);go(0)
window.p7={free,walkHeight,follow,tracks,go,poses,cam,renderer,scene,ctl,pose,render,sunlight:hour,get state(){return {current,lab,walk,mode,cut,spread,wetCut,fall,dripping,underCover,meridian,phase,touring,tourAt,theta,phi,stick:joystick,pieces,paused,marks}}}
manager.onError=url=>{console.error('Texture error',url.slice(0,45))}
manager.onLoad=async()=>{try{await furnishings();render();body.dataset.ready=1;body.classList.add('ready');requestAnimationFrame(tick)}catch(e){console.error(e.stack);$('progress').textContent=e.message}}
