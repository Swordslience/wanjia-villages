let walkOverride=null
// Connected circulation, in cylindrical coordinates. The stair and the return landing occupy separate lanes.
let level=0,ascending=-1
const nearest=(a,N)=>((Math.round(a*N/TA)%N)+N)%N
function trace(x,z,f=level,flight=ascending){
 const r=dist(x,z),a=ang(x,z),i=nearest(a,72),offset=wrap(a-i*D),u=r*sin(offset),v=r*cos(offset)
 if(flight!==-1){
  if(!spec.stairs.includes(i)||u< -1.014||u>-.198)return null
  if(v<=31.12)return {y:Y[flight],level:flight,flight:-1}
  if(v>=34.12)return {y:Y[flight+1],level:flight+1,flight:-1}
  return {y:mix(Y[flight],Y[flight+1],(v-31.12)/3),level:flight,flight}
 }
 const ok=(h=Y[f])=>({y:h,level:f,flight:-1})
 if(f===0&&r>36.75){
  if(r>55)return null
  if(abs(x)<2.05&&z>0&&z<38.488)return ok(-clamp((z-37.1)*.25,0,.31))
  return ok(-.31)
 }
 if(f===0&&spec.gates.includes(i)&&abs(u)<(i===0?.834:.681)&&v>29.779)return ok()
 if(r>30.719){
  if(spec.stairs.includes(i)){
   if(abs(u)>1.083||v>34.81+f*.157)return null
   if(u>.205||v>34.323||v<30.961)return ok()
   if(u>-.2||u< -1.022)return null
   if(v<=31.12)return f===3?null:ok()
   if(v>=34.12)return ok()
   if(v<31.4&&f<3)return {y:Y[f],level:f,flight:f}
   if(v>33.89&&f>0)return {y:Y[f],level:f-1,flight:f-1}
   return null
  }
  if([8,26,44,62].includes(i)){
   if(v<31.343)return abs(u)<.384?ok():null
   if(f===0)return u>-.146&&u<.468&&v<34.568?ok():null
   if(f===1)return abs(u)<.309&&v<34.733?ok():null
   return u>-.317&&u<.51&&v<32.438||u>.138&&u<.503&&v<34.698?ok():null
  }
  return null
 }
 if(r>29.601&&r<=30.72){
  if(!spec.stairs.includes(i)&&r>30.22&&f===0&&i%4===1&&abs(u+.95)<.393)return null
  return ok()
 }
 if(f>0)return null
 if(r>26.24)return ok()
 if(r<6.47){
   if(abs(z)<.19)return ok(abs(x)<3.75?.19:0)
   if(z< -2.429||abs(x)>2.772&&z<.217||r>4.836&&z>0&&abs(x)>1.46)return null
   return ok(z<.244?.19:0)
 }
 if(r>18.976){
  if(z>0&&abs(x)<1.003||abs(z)<1.006)return ok()
  const j=nearest(a,40),d=abs(wrap(a-j*TA/40))*r
  if((j===9||j===34)&&d<1.133&&wellCenters.every(([p,q])=>dist(x-p,z-q)>1.018)&&r>19.25)return ok()
  return null
 }
 if(r>16.905)return ok()
 if(r>8.16)return z>0&&abs(x)<.724||abs(z)<.534?ok():null
 if(r>7.438)return ok()
 return (z>0&&abs(x)<.676||abs(z)<.596)?ok():null
}
function free(x,z,commit=false){
 let p=trace(x,z)
 if(!p)return false
 if(commit){level=p.level;ascending=p.flight}
 return true
}
function walkHeight(x,z){return trace(x,z)?.y??Y[level]}
function face(){cam.rotation.set(phi,theta,0,'YXZ');awake=true}
function setWalk(on){
 stopTour();pauseWalk();hidePanels()
 if(on){
  if(lab)studyOff()
  let [a,f]=walkOverride||entries[current];level=f;ascending=-1
  walk=true;ctl.enabled=false;cam.clearViewOffset();cam.position.set(a[0],walkHeight(a[0],a[2])+1.6,a[2])
  let d=V(...a.slice(3)).sub(cam.position).normalize()
  theta=Math.atan2(-d.x,-d.z);phi=Math.asin(d.y);cam.fov=69;cam.updateProjectionMatrix();face()
 }else{walk=false;ctl.enabled=true;ctl.target.copy(cam.position).addScaledVector(cam.getWorldDirection(V()),2.24);ctl.update()}
 body.classList.toggle('walking',walk);$('walk').textContent=walk?'退出漫游':'步行漫游'
}


