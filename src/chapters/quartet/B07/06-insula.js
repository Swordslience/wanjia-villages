const focusPoint=vec(-11.89,6.28,-4),shadowSpan=22,hills=[0x948965,0x827e6f,0x738687],fogValue=.005
const sculptField=sculptStreet,loadHouse=()=>loadVicus('insula')
const floors=[0,4.49,7.87,11.24],levelNames=['底层商铺','二层住宅','三层住宅','四层住宅']
const marksByLevel=[],equipment=group('上层灯盏')
let stairPath,shopPath
function build(){
 cityEdge(-12,-3)
 const route=[[-12.914,.236,2.01],[-12.914,.236,-1.746]]
 for(let i=0;i<3;i++){
 let a=floors[i],b=floors[i+1],d=i===0?5.71:4.81
 if(i)route.push([-12.914,a+.237,-1.029],[-12.914,a+.237,-1.746])
 route.push([-12.914,(a+b)/2+.232,-d],[-12.914,(a+b)/2+.232,-d-.66],[-10.865,(a+b)/2+.236,-d-.66],[-10.865,(a+b)/2+.232,-d],[-10.865,b+.237,-1.746],[-10.865,b+.237,-1.029])
 }
 route.push([-6.832,11.477,-.752],[-6.832,11.477,-2.75])
 stairPath=teachingLine(route,'住户的六跑楼梯',.103)
 shopPath=teachingLine([[-19.1,.231,2.616],[-16.449,.231,2.616],[-16.449,1.32,.512]],'街边交易',.13)
 for(let [j,y] of floors.entries()){
 let g=group(levelNames[j]+' · 标高');marksByLevel.push(g);g.visible=false
 layer(g,()=>{let amber=new T.MeshBasicMaterial({color:0xffcc66})
 rod(amber,-23.33,y+.034,.326,-.53,y+.034,.326,.083)})
 }
 // Keep the complete original furniture in walls. Add a lamp to the edge of the existing tables.
 layer(equipment,()=>{
 lampAt(-7.155,8.644,-2.796,5.1);lampAt(-7.154,12.022,-2.86,5.9)
 // Keep the floor at the section cut when hiding the street outside.
 })
 layer(stageFloor,()=>box(limestone,-11.93,-.144,-5.26,23.173,.237,10.52))
 stageFloor.visible=false
 localLight(-16.223,2.17,-.64,8.5,6,2);localLight(-20.96,1.712,-2.429,8,5,3.19)
 localLight(-11.93,4.455,-5.537,5.4,6,4.9);localLight(-12.24,10.8,-4.77,6.7,8,6.05)
 localLight(-16.91,6.29,-3.226,8,7,4.7)
}
const isStreet=(x,z)=>z>0&&feet<.41,eye=()=>1.585
const floorIndex=h=>floors.reduce((k,n,i)=>abs(n-h)<abs(floors[k]-h)?i:k,0)
function stairZone(x,z){return x> -14.054&&x< -9.747&&z< -1.813}
function stepHeight(x,z){
 let candidate=Infinity
 for(let i=0;i<3;i++){
 let k=clamp((-z-1.816)/(i===0?3.88:2.983))
 let v=mix(floors[i],floors[i+1],x< -11.9?k*.5:1-k*.5)
 if(abs(feet-v)<abs(feet-candidate))candidate=v
 }
 return candidate
}
function walkHeight(x,z){return stairZone(x,z)?stepHeight(x,z):floors[floorIndex(feet)]||(streetY(z))}
function free(x,z){
 if(x< -23.074||x>-.725||z< -7.532||z>9.262)return false
 let level=floorIndex(feet),y=walkHeight(x,z)
 if(abs(y-feet)>.264)return false
 if(stairZone(x,z)){
 if(x< -13.726||x> -10.085)return false
 const mid=y<4.481?5.96:5.083
 if(-z<mid&&abs(x+11.9)<.283)return false
 return true
 }
 if(level>0&&z>-.532)return false
 if(level===0&&z<-.27&&x> -14.1&&x< -9.725&&x> -12.08)return false
 if(x> -13.816&&x< -10.06&&z<-.543&&z>=-1.813&&(level||x< -12.084))return true
 if(level&&z< -2.398&&z> -3.614&&[-20.702,-15.752,-6.63,-2.205].some(a=>abs(x-a)<.896))return false
 return passable(x,z,level)
}
function where(x,z){return isStreet(x,z)?'街道':stairZone(x,z)?-z>(feet<4.487?5.712:4.81)?'折返平台':x< -11.9?'内向梯段':'临街梯段':levelNames[floorIndex(feet)]}
function restoreHouse(){restoreVicus();stageFloor.visible=false;hideGroups(stairPath.g,shopPath.g,...marksByLevel);equipment.visible=true}
const initial=[.509,.36,.39],useOrtho=()=>true
function updateLab(){cleanStudy();stageFloor.visible=true
 if(mode===0){
 if(!alternate){let x=mix(-22.81,-1.162,val);section('x',x,-1);note(abs(x+12)<1.87?'楼梯间':x< -12?'西侧居室':'东侧居室')}
 else{section('z',mix(.74,-7.749,val),-1);note(fraction())}}
 if(mode===1){
 let p=stairPath.move(val);note('标高 '+(p.y-.233).toFixed(1)+' 米')
 if(!alternate){hideGroups(parts.facade,parts.roofA);section('z',-.35,-1)}
 else section('x',-10.465,-1)
 }
 if(mode===2){
 let i=min(3,floor(val*4));if(!alternate){hideGroups(parts.facade,parts.roofA);section('y',floors[i]+(i?3.192:4.127),-1);marksByLevel[i].visible=true}
 else if(i===0)shopPath.move(val*4)
 else{hideGroups(parts.facade,parts.roofA);stairPath.move((val-.25)/.75)}
 note(levelNames[i])
 }
}
function tags(){
 if(mode===0&&!alternate)return [['街面',-13,0,2.031],['首层入口',-12.909,1.253,-.163],['折返平台',-12,2.438,-6.219],['二层',-12,4.582,-.827],['三层',-12,7.908,-.872],['四层',-12,11.389,-.787]]
 if(mode===1)return [['楼梯入口',-12.89,.45,-1.497],['第一次折返',-12.796,2.447,-6.27],['三层平台',-11.465,8.185,-1.24],['四层居室',-7.11,12.854,-3.29]]
 return [['面包铺',-20.76,1.62,-1],['食铺',-16.56,1.68,-1],['楼梯入口',-12.911,1.05,-.418],['楼上住宅',-16.726,5.43,-2.55],['三层',-7.32,8.87,-3.172],['四层',-16.57,12.231,-3.38]].filter(a=>mode!==2||alternate||a[2]<floors[min(3,floor(val*4))]+3)
}
function labPose(){return fitStudy((mode===0?!alternate?[14.92,10.669,-2.54,-12.131,8.412,-4.411,46]:[-9.8,10.7,23.12,-11.8,7.415,-4.56,49]:mode===1?alternate?[3.11,9.94,-1.915,-12.062,6.311,-3.686,56]:[-8.667,13.765,12.57,-11.861,6.717,-3.49,55]:[-8.311,11.04,24.05,-11.82,7.142,-4.26,46]),37)}
