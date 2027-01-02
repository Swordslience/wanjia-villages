const shadowSpan=13.5,fogValue=.015,duration=12
const clayFace=group('外抹泥层'),innerShell=group('内壁白灰'),capStone=group('顶端封口'),squareCap=group('方圆交接'),courses=[],wires=[],baseLevel=2.357,dh=.124,N=28
const rowInner=i=>1.947-.022*i-.00161*i*i,thick=i=>.44-.0081*i,mid=i=>rowInner(i)+thick(i)*.5
const butter=white(surface('daub_wall',0xffefdb,1.26,1.94,1.011),.912),roughClay=surface('daub_wall',0xf2ccb4,1.17,1.17,.96),paleEarth=white(surface('daub_wall',0xfff8e7,1.823,2.11,.59),1.113)
aged(butter,.93);aged(paleEarth,.55);[butter,paleEarth,silt,roughClay,adobe].forEach(faultless)
let tracer=new T.LineBasicMaterial({color:0xffdb84,toneMapped:false})
// Build a ring from individually tapered, rounded units. Each row has one draw batch.
function mudRing(i){
 let r=rowInner(i),R=r+thick(i),num=max(6,Math.round(tau*mid(i)/.314)),step=tau/num,y=baseLevel+dh*(i+.5)
 let obj=group('第 '+(i+1)+' 皮泥砖'),off=(i%2)*.49
 courses.push(obj)
 let g=new RoundedBoxGeometry(1,1,1,1,.073),p=g.attributes.position
 for(let j=0;j<p.count;j++){
 let a=p.getX(j)*step*.964,b=mid(i)+thick(i)*p.getZ(j)
 p.setXYZ(j,b*sin(a),p.getY(j)*(dh-.006),b*cos(a))
 }
 g.computeVertexNormals()
 layer(obj,()=>{
 for(let k=0;k<num;k++){
 let a=(k+off)*step
 put(g,roughClay,0,y+between(-.002,.002),0,1,1,1,0,a,0,between(.682,1.131))
 }
 let joint=profile([[r+.013,y-dh/2],[R-.016,y-dh/2],[R-.016,y+dh/2],[r+.013,y+dh/2],[r+.013,y-dh/2]],mortar,0,0,0,96)
 joint.receiveShadow=true
 })
 let lines=[]
 for(let k=0;k<num;k++)for(let b of [r,R]){
 let A=(k+off-.5)*step,B=A+step
 lines.push(...radial(A,b,y+.064),...radial(B,b,y+.064),...radial(A,b,y-.064),...radial(A,b,y+.064))
 if(b===r)lines.push(...radial(A,r,y+.064),...radial(A,R,y+.064))
 }
 let v=new T.BufferGeometry();v.setAttribute('position',new T.Float32BufferAttribute(lines,3))
 let w=new T.LineSegments(v,tracer);w.visible=false;obj.add(w);wires.push(w)
}
function transitionBlock(){
 layer(squareCap,()=>{
 for(let s of [-1,1]){
 geoSheet(s>0?butter:paleEarth,192,15,(u,v)=>{
 let a=u*tau,q=1/max(abs(sin(a)),abs(cos(a)))
 return [...radial(a,mix((s>0?2.45:1.958)*q,s>0?2.408:1.934,v**1.35),1.953+.41*v),u*9,v*.42,.855+v*.13]},s)
 }
 geoSheet(roughClay,128,1,(u,v)=>[...radial(u*tau,1.927+v*.486,baseLevel),u*9,v*.382],-1)
 for(let s of sides)for(let d of sides){
 rod(heartWood,1.954*s,1.965,.949*d,.949*s,1.965,1.954*d,.135)
 }
 })
}
function plasterSkin(m,sign){
 geoSheet(m,177,65,(u,v)=>{
 let a=tau*u,k=v*(N-.003),R=sign>0?rowInner(k)+thick(k)+.064+.107*v:rowInner(k)-.025
 let fade=sign<0?Math.min(1,Math.max(0,R/.77))**2:1
 R+=fade*(.017*cos(7*a+v*9)+.013*sin(13*a-v*12)+.006*sin(a*31+v*25))
 let t=.864+fade*(.044*sin(23*a+v*3)+.04*cos(14*a+sin(9*v)))+.075*sin(v*pi)
 let lift=baseLevel-.018+v*(dh*N+.03)
 // Round the last handspan continuously under the clay plug. No second disk or UV pole.
 if(sign<0&&v>.88){
  let t=(v-.88)/.12,r0=rowInner((N-.003)*.88)-.025
  R=r0*(1-t)+.00015
  lift=baseLevel-.018+.88*(dh*N+.03)+.243*t*(2-t)
 }
 let p=radial(a,max(sign<0?.00013:.014,R),lift)
 // Use radial arc length inside. The lime wash has no singularity at the pole.
 let span=(1-v)*3.986+.021
 if(sign<0)return [...p,.638*span*sin(a)+.32,.638*span*cos(a)+.551,t]
 return [...p,u*8,v*3.59,t]},sign)
}
function squareRoom(){
 layer(walls,()=>{
 facade(butter,-2.45,2.45,-.011,1.965,2.205,.49,[[0,1.386,0,1.866]])
 facade(butter,-2.45,2.45,-.01,1.967,-2.205,.49,[[0,.66,1.119,.612]])
 for(let s of sides){
 box(butter,s*2.204,.973,0,.49,1.974,3.925)
 box(paleEarth,s*1.943,1.021,0,.041,1.89,3.939)
 box(paleEarth,s*1.329,1.018,1.942,1.279,1.892,.04)
 soft(limestone,s*.783,.944,2.48,.24,1.972,.113)
 post(heartWood,s*.647,.947,2.223,.117,1.896)
 for(let i=0;i<11;i++)soft(silt,s*2.388,.088,i*.44-2.17,.17,between(.181,.288),.475)
 }
 facade(paleEarth,-1.95,1.95,.093,1.966,-1.941,.04,[[0,.66,1.119,.612]])
 box(wash,0,1.91,2.49,1.789,.179,.115)
 for(let i=-1;i<=1;i++)rod(heartWood,-.964,1.88,2.24+i*.197,.967,1.88,2.24+i*.197,.126)
 for(let x of [-.223,-.075,.075,.223])post(log,x,1.433,-2.259,.04,.662)
 box(wood,0,1.106,-2.179,.8,.053,.653)
 place(-.677,.106,2.057,1.536,()=>{
 for(let j=0;j<9;j++)box(log,.069+j*.134,.819,0,.131,1.651,.065,0,0,0,between(.6,1))
 for(let y of [.198,1.339])box(wood,.603,y,.066,1.204,.095,.069)
 put('tor',bronze,.987,.766,.097,.156,.161,.243)
 })
 fence(-.665,1.451,.078,1.264)
 })
 transitionBlock()
 for(let i=0;i<N;i++)mudRing(i)
 layer(clayFace,()=>plasterSkin(butter,1))
 layer(innerShell,()=>plasterSkin(paleEarth,-1))
 layer(capStone,()=>{post(roughClay,0,5.883,0,.882,.154);ball(butter,0,5.91,0,.986,.412,.986)
})
 layer(stageFloor,()=>{box(silt,0,.027,0,4.826,.172,4.909);darkEdge(.114,0,0,3.982,3.984);soft(silt,0,.01,2.613,1.761,.109,.376)})
 layer(fittings,()=>{
 carpet(0,.115,-.134,1.712,2.362,[rust,cobalt,ochre])
 for(let s of sides){
 place(s*1.464,0,-.19,s*pi/2,()=>{
 box(weave,0,.183,0,2.399,.119,.772)
 for(let j=-1;j<=1;j++){
 soft(j===1?buff:rust,.76*j,.362,s*.206,.708,.289,.301)
 for(let k of sides)box(creamPot,.76*j+k*.203,.507,s*.206,.038,.012,.266)}
 })
 }
 bench(.03,.115,-1.691,1.884,.398,.471)
 vessel(.775,.596,-1.737,.47,0,glaze,true);lampAt(.382,.596,-1.659,4.35)
 vessel(-.538,.596,-1.67,.328,2,burnt,true);vessel(-.137,.596,-1.691,.197,3,chalk)
 bin(-1.436,.114,-1.507,.589,.716,true)
 vessel(1.47,.114,1.369,.711,0,sunClay,true)
 reflectLight(.14,1.582,.59,8.37,6.393);reflectLight(.16,3.727,-.124,4.425,4.83)
 })
}
function satellite(x,z,sz,ang,m){
 place(x,0,z,ang,()=>{
 let b=sz*2.113,h=1.523*sz
 soft(m,0,h*.485,0,b*2,h*1.12,b*2)
 geoSheet(m,96,36,(u,t)=>{let a=tau*u,r=(1.016-.858*t**1.69+.009*sin(a*9+4*t))*b
 return [...radial(a,r,h+t*b*1.62),u*7,t*3,.991+.069*sin(156*u+t)]})
 ball(m,0,h+b*1.59,0,b*.355,.261,b*.355)
 for(let s of sides)box(limestone,.541*s,.719*sz,b+.025,.15,1.52*sz,.088)
 box(limestone,0,1.43*sz,b+.045,1.221,.13,.082)
 for(let k=-3;k<=3;k++)box(wood,k*.133,.691*sz,b+.053,.128,1.391*sz,.101,0,0,0,between(.562,.933))
 for(let j of [.241,1.076])box(heartWood,0,j*sz,b+.132,1.031,.097,.064)
 fence(0,0,b*2,b*2);ao(0,-.019,0,b*3.34,b*3.25)
 })
}
function build(){
 focusPoint.set(0,2.68,0);squareRoom()
 layer(outside,()=>{
 levelField('M14',150,18,0xffdfaf);folds(6.84,[0xbd9c77,0xc6a477,0xb2a187],28)
 satellite(-4.763,-.723,1.003,.041,adobe);satellite(.838,-5.087,.921,-.1,roughClay)
 yardTrack(-.097,6.958,2.944,10.27);patch(-3.072,4.712,3.731,2.429,.925,-.016)
 for(let x of [-7.388,7.527]){soft(adobe,x,.477,.318,.442,1.104,15.772);fence(x,.318,.47,15.8)}
 soft(adobe,0,.526,-7.561,15.386,1.141,.449);fence(0,-7.561,15.3,.46)
 for(let i=0;i<14;i++)understory(pick(sides)*between(4.66,7.124),between(2.885,8.331),.837,4,0xd1b36a)
 for(let [x,z] of [[5.781,-2.02],[-6.168,5.821],[8.723,8.747],[-10.245,-5.643],[-13.62,4.475],[10.403,-9.503]]){tree(x,z,between(3.342,5.285));fence(x,z,.481,.471)}
 basketGroup(-1.926,0,2.926);vessel(1.342,0,2.816,.831,0,sunClay,true)
 logHeap(3.065,0,1.46);grainStone(-3.706,0,3.427)
 for(let i=0;i<42;i++)dryRock(pick(sides)*between(5.29,7.012),between(1.855,8.32),.24,.154,.248)
 })
}
const isStreet=(x,z)=>max(abs(x),abs(z))>2.431,eye=(x,z)=>1.54-.067*sm(1.313,1.819,z)*(1-sm(2.571,3.187,z)),walkHeight=(x,z)=>.113*(1-sm(2.268,2.866,max(abs(x),abs(z))))
function free(x,z){
 if(abs(x)>7.21||z>11.736||z< -7.094||!clearPath(x,z))return false
 let d=max(abs(x),abs(z))
 return d>2.659||z>1.622&&abs(x)<.444||abs(x)<1.735&&abs(z)<1.746&&!(abs(x)>.913&&abs(z+.19)<1.37)
}
function where(x,z){return isStreet(x,z)?'泥院':z>1.773?'门洞':'穹下'}
