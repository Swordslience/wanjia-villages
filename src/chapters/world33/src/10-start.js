function render(){if(walk){let {x,z}=cam.position;$('floorBadge').textContent=where(x,z)+'　'+elevation(walkHeight(x,z))}if(!walk&&!touring)ctl.update();animateEnvironment(time.value);drawRoom();labelFrame()}
function tick(t){
 let dt=clamp((t-last)/1000,.001,.1);last=t
 if(!document.hidden){
 if(!paused)time.value+=dt
 stepUpdate(dt);if(walk)walkFrame(dt)
 if(touring){tourAt+=dt;if(tourAt>=stops.at(-1)[0]){stopTour();go(9)}else follow(tourAt)}
 if(!paused||dirty||awake||walk||touring||renderer.shadowMap.needsUpdate){awake=false;render()}
 }
 requestAnimationFrame(tick)
}
ctl.addEventListener('change',()=>{awake=true})
window.yard={walkFrame,keys,eye,where,routeTests,navTest,free,walkHeight,follow,starts,stops,go,poses,cam,renderer,scene,ctl,pose,render,sunlight:hour,studyOn,get state(){return {current,lab,walk,mode,val,alternate,touring,tourAt,theta,phi,stick:joystick,paused,marks}}}
function fail(e){console.error(e.stack||String(e));$('progress').textContent='载入失败，请检查本地文件。 '+e.message}
manager.onError=url=>fail(Error('贴图 '+url.slice(0,20)))
manager.onLoad=()=>{manager.onLoad=undefined;initScene();wire();hour(0);go(0);finishAssets().then(()=>{request(true);render();body.dataset.ready='1';body.classList.add('ready');requestAnimationFrame(tick)}).catch(fail)}

