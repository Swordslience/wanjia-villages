const radpose=(a,x,y,z,X,H,Z,f)=>[...at(a,x,y,z),...at(a,X,H,Z),f]
const pages=[
 ['全景','一楼百家','四圈屋檐由高到低，最里面留给了谁？',[17.4,64.3,91.6,0,6.63,0,44]],
 ['外墙','墙上几重窗','从墙脚往上数。看到两排窗，能说这座楼只有两层吗？',[-5.21,1.87,64.5,0,6.78,29,51]],
 ['南门','从一扇门望到底','沿着石板路穿过门厅，看看视线能到多远。',[.172,1.61,44.85,0,3.54,36,68]],
 ['东井','巷口的一汪水','水井靠着二环。沿外圈走来的住户在哪里相遇？',radpose(TA*9/40,-.51,1.863,24.48,.059,.434,21.31,65)],
 ['祖堂','四圈围合的中心','从堂前转身，还能认出刚才穿过的几重门吗？',[.604,1.594,4.326,-.16,1.94,-2.3,64]],
 ['灶房','一层生火','外墙没有窗。看一看，光从哪里照进灶房？',radpose(A,.116,1.59,31.684,-.29,.843,33.923,76)],
 ['木梯','沿公梯上楼','上到平台后向左横移，转身沿旁边的过道回到走廊。',radpose(9*D,-.594,1.6,29.95,-.583,2.85,32.813,71)],
 ['禾仓','二层藏粮','把粮食抬到灶房上面，要经过哪些共用空间？',radpose(A,.017,5.24,31.685,-.044,4.388,33.55,75)],
 ['卧房','高处开窗','靠近三楼的小窗，留意窗洞的深度与内廊的来光。',radpose(A,.201,8.231,31.738,-.168,7.754,33.979,75)],
 ['廊上','凭栏望四环','沿四层走马廊绕行，寻找下一座公梯。',[.263,11.224,29.745,3.8,5.227,3.14,68]]
]
const poses=pages.map(p=>p[3]),entries=poses.map((p,i)=>[i<3?poses[2]:p,i===7?1:i===8?2:i===9?3:0])
const endTime=55
let tourStep=-1,tourAt=0,touring=false
const tour=[
 [0,0,[-29,78,108,0,5,0,45],poses[0]],
 [6,1,poses[1],[-.46,1.688,48,0,4.37,34,61]],
 [12,2,[-.46,1.688,48,0,4.37,34,61],[.093,1.595,38,0,1.9,28,68],[.08,1.597,28,0,1.58,21,71],[.04,1.6,18,0,1.7,11,69],[0,1.6,9,0,1.68,-1,67]],
 [25,4,[0,1.6,9,0,1.68,-1,67],poses[4]],
 [29,3,[...radpose(9*TA/40,0,1.622,27.79,0,1,22,66)],poses[3]],
 [33,5,[...radpose(A,0,1.6,30.19,-.11,1.21,33.135,70)],poses[5]],
 [37,6,poses[6],radpose(9*D,-.589,1.592,31.11,-.591,4.371,34.13,72),radpose(9*D,-.589,3.43,32.625,-.52,4.965,34.91,72),radpose(9*D,-.594,5.215,34.47,.374,5.12,33.71,73),radpose(9*D,.56,5.223,34.44,.644,4.851,30.397,71)],
 [42,7,poses[7],radpose(A,.074,5.22,32.146,.792,4.561,33.51,73)],
 [45,8,poses[8],radpose(A,.184,8.22,32.242,.069,8.762,35.022,74)],
 [49,9,[.021,11.221,30.492,-3.01,6.27,13.16,69],poses[9]]
]
function follow(t){
 let n=tour.findLastIndex(p=>p[0]<=t),[start,i,...p]=tour[n],end=tour[n+1]?.[0]||endTime
 if(tourStep!==n){tourStep=n;caption(i)}
 let k=(t-start)/(end-start),frac=sm(0,1,k)*(p.length-1),j=min(p.length-2,floor(frac)),a=p[j].map((v,i)=>mix(v,p[j+1][i],frac-j))
 cam.position.set(...a);ctl.target.set(...a.slice(3));cam.fov=a[6]+(cam.aspect<1?10:0);cam.updateProjectionMatrix();cam.lookAt(ctl.target)
 $('count').textContent='随行导览　'+Math.round(t)+' / 55 秒'
 $('veil').style.opacity=1-sm(.03,.45,Math.min(...[6,29,33,37,42,45,49].map(v=>abs(t-v))))
}
function stopTour(){
 if(!touring)return
 touring=false;ctl.enabled=true;$('guide').textContent='随行导览';$('veil').style.opacity=0
 caption(current);body.classList.remove('touring')
}
function tourStart(){
 if(touring){stopTour();return}
 go(0);ctl.enabled=false;tourStep=-1;tourAt=0;touring=true;$('guide').textContent='停止导览';body.classList.add('touring');follow(0)
}

