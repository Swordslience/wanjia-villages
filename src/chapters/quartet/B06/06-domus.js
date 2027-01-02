const focusPoint=vec(12,1,-10),shadowSpan=23,hills=[0x948965,0x827e6f,0x738687],fogValue=.0053
const sculptField=sculptStreet,loadHouse=()=>loadVicus('villa')
let rain,trailA,trailB
function build(){
 cityEdge(12,-9)
 localLight(12,2.3,-2.15,12,7,3.3);localLight(12,2.7,-8.86,14,8,4.4);localLight(8.1,2.53,-15.4,11,9,1.96);localLight(15.79,2.41,-19.5,16,8,2.71)
 for(let x of [8.05,15.95]){
 let z=-8.954
 bench(x,.027,z,.632,.46,.78);lampAt(x,.812,z,6.8)}
 rain=[1,-1].map(s=>teachingLine([[12+4.794*s,5.753,-5.21],[12+1.93*s,4.953,-5.21],[12+1.631*s,4.852,-5.21],[12+1.419*s,.158,-5.21]],'天井集雨 · 方向示意',.086))
 trailA=teachingLine(flatPath([[12,2.31],[12,-2.65],[9.237,-2.81],[8.89,-4.58],[8.89,-7.328],[12,-8.552],[12,-11.67],[7.448,-11.752],[4.069,-12.11],[4.069,-18.035]],()=>.34),'从门到柱廊',.147)
 trailB=teachingLine(flatPath([[12,-11.74],[20.176,-11.74],[20.176,-22.948],[4.023,-22.948],[4.023,-11.74],[12,-11.74]],()=>.36),'绕廊观察',.146)
}
const eye=()=>1.596,isStreet=(x,z)=>z>.1,walkHeight=(x,z)=>streetY(z)+.014
function free(x,z){
 if(x<1.85||x>22.1||z>9.09||z< -23.09||!passable(x,z)||!clearPath(x,z))return false
 if(abs(x-12)<2.06&&abs(z+5.115)<1.795)return false
 if(abs(x-12)<6.372&&abs(z+16.95)<3.901)return false
 return true
}
const where=(x,z)=>z>.18?'街道':z> -2?'门厅':z> -9.65?'中庭':z> -11?'正屋开口':'列柱庭院'
function restoreHouse(){restoreVicus();for(let l of [...rain,trailA,trailB])l.g.visible=false}
function updateLab(){cleanStudy()
 if(mode===0){parts.roofB.position.y=val*8.6;parts.roofB.visible=val<.98;note(parts.roofB.visible?fraction():'移开');if(alternate)section('x',12.38,-1)}
 if(mode===1){if(!alternate)section('z',-4.81,-1);rain.forEach(l=>l.move(val));note(val<.39?'屋面':val<.457?'檐口':val<.98?'下落':'入池')}
 if(mode===2){parts.roofB.visible=false;section('y',2.97,-1);distanceOn(alternate?trailB:trailA)}}
function tags(){return mode===1?[['天井',12,5.01,-5.466],['集水池',11.843,.24,-5.368],['向内找坡',15.501,5.545,-5.835]]:[['宅门',12,1.6,-.12],['中庭',12,1.74,-5.15],['正屋开口',12,2.6,-10.42],['列柱庭院',12,1.453,-16.93],['回廊',4,1.7,-18.6]]}
const initial=[.63,.753,.429],useOrtho=()=>false
function labPose(){return fitStudy((mode===0?alternate?[35,13, -4,10.35,4.07,-11.9,58]:[29.1,30.7,13.97,12,3.77,-11,51]:mode===1?alternate?[12.32,1.47,-2.11,12,4.94,-5.21,78]:[12,5.728,7.07,12,2.47,-5.621,50]:[12,39, -5,12,0,-10.699,48]),34)}
