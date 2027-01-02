// Every lesson uses the same seek control. Motion is explicit and independent of ambient animation.
let autoStep=false,stepTime=0
const repeatBtn=document.createElement('button')
repeatBtn.id='replay';repeatBtn.textContent='自动演示'
$('swap').after(repeatBtn)
function stopStep(){autoStep=false;repeatBtn.textContent='自动演示'}
function enableStep(){stopStep();repeatBtn.hidden=mode!==0;stepTime=0}
repeatBtn.onclick=()=>{if(autoStep){stopStep();return}
 if(val>=.999||!stepTime)val=0
 stepTime=val*duration;autoStep=true;repeatBtn.textContent='暂停演示';request()}
function stepUpdate(dt){
 if(!autoStep||!lab)return
 stepTime+=dt;val=clamp(stepTime/duration)
 $('slide').value=val*100
 updateLab();request(true)
 if(val>=1)stopStep()
}
function geoSheet(m,nu,nv,F,k=1){
 const g=grid(nu,nv,F,k);m=m.clone();m.vertexColors=true;m.side=T.DoubleSide
 return mesh(g,m)
}
function colorLine(c,thick,alpha=1){
 let q=new T.MeshBasicMaterial({color:c,transparent:alpha<1,opacity:alpha,depthWrite:alpha>=1,side:T.DoubleSide,toneMapped:false})
 q.userData.shadow=false;return q
}
function manualTube(m,pts,d,parent,segments=110){
 let c=new T.CatmullRomCurve3(pts.map(p=>vec(...p)))
 let o=new T.Mesh(new T.TubeGeometry(c,segments,d,8,false),m)
 parent.add(o);return [c,o]
}
function darkEdge(y,x,z,w,d){for(let a of sides){ao(x+a*w*.48,y,z,.6,d*1.52);ao(x,y,z+a*d*.48,w*1.53,.6)}}
function lessonEase(u){return .5-.5*cos(pi*clamp(u))}
function flyCurve(n,p){return Array.from({length:n+1},(_,i)=>p(i/n))}
function markerPole(x,y,z,h){post(heartWood,x,y+h*.5,z,.11,h);knot(x,y+h-.09,z,.164)}
