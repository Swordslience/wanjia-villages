// One continuous approach to the river stairs. A deliberate viewpoint cut changes to the uphill entrance.
const routes=[
 [0,0,[17,2.35,28,-2,4.87,4,45],[9,2.48,24,1,5.23,5,46],[-3.61,2.44,16.691,2.372,4.52,6.251,53],[-3.85,1.83,10.45,2.105,2.72,7.2,62]],
 [10,7,[-3.85,1.83,10.45,2.105,2.72,7.2,62],[-3.85,1.83,10.45,2.109,3.32,7.19,62],[-3.85,1.83,10.45,-3.846,4.58,4.51,65]],
 [14,1,[-3.85,1.83,10.45,-3.846,4.58,4.51,65],[-3.85,2.091,9.24,-3.85,4.81,3.89,65],[-3.85,4.14,5.81,-3.85,6.84,.83,65],[-3.85,6.231,2.353,-3.85,6.848,-1.003,65],[-3.85,6.79,1.219,-.063,6.72,.11,65]],
 [22,3,[.03,6.25,-6.536,.031,6.544,.63,67],[.038,6.44,-4.822,.013,6.706,1.52,67],[.026,6.79,-4.204,.016,6.64,1.546,67],[.013,6.8,-2.796,-.28,6.53,1.19,67]],
 [27,4,[.013,6.8,-2.796,-.28,6.53,1.19,67],[.037,6.8,-.063,.45,6.64,2.92,67],[.084,6.8,1.123,1.197,6.62,3.43,67],[1.11,6.8,1.133,1.114,6.599,5.16,67]],
 [32,5,[1.11,6.8,1.133,1.114,6.599,5.16,67],[1.11,6.8,3.56,.862,6.68,7.91,67],[1.108,6.8,6.88,1.096,6.24,9.873,67],[1.119,6.8,7.988,.31,4.23,10.64,67]],
 [40,6,[1.119,6.8,7.988,.31,4.23,10.64,67],[1.14,6.814,7.699,.224,3.808,10.126,70]]
]
let touring=false,tourAt=0,tourStep=-1
function follow(t){
 let n=routes.findLastIndex(a=>a[0]<=t),[start,i,...p]=routes[n],dur=(routes[n+1]?.[0]||43)-start
 if(n!==tourStep){
  tourStep=n;let [,title,hint]=pages[i];$('title').textContent=title;$('hint').textContent=hint;current=i;buttons.forEach((b,j)=>b.setAttribute('aria-pressed',i===j))
 }
 let fraction=sm(0,1,(t-start)/dur)*(p.length-1),j=min(p.length-2,floor(fraction))
 let a=p[j].map((v,k)=>mix(v,p[j+1][k],fraction-j))
 if(n===2)a[1]=walkHeight(a[0],a[2])+1.6
 cam.position.set(...a);ctl.target.set(...a.slice(3));cam.fov=a[6]+(cam.aspect<1?9:0);cam.updateProjectionMatrix();cam.lookAt(ctl.target)
 $('count').textContent='随行导览　'+Math.round(t)+' / 43 秒'
 $('veil').style.opacity=1-sm(0,.47,abs(t-22));refPending=true
}
function stopTour(){
 if(!touring)return
 touring=false;ctl.enabled=true;$('guide').textContent='随行导览';$('veil').style.opacity=0
 $('count').textContent='0'+(current+1)+'　/　09';body.classList.remove('touring')
}
function tourStart(){
 if(touring){stopTour();return}
 go(0);ctl.enabled=false;tourStep=-1;tourAt=0;touring=true;$('guide').textContent='停止导览';body.classList.add('touring');follow(0)
}

