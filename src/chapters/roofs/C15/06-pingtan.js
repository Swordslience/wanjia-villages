const shadowSpan=15.63,fogValue=.0102,hills=[0x314f38,0x445942,0x496069]
const masonry=mason(true),flag=surface('bj_flagstone',0xe7e9e4,1.285,1.74,.964),tile=normalM(surface('bj_grey_tile',0xffffff,.186,.24,1.195))
const ridgeRed=surface('daub_wall',0xc65633,1.49,.454,1.176),sandstone=surface('fc_rock',0xffffff,1.39,.871,.75)
tile.color.setRGB(1.11,.94,.9);sandstone.color.setRGB(1.323,1.921,2.544)
const pitched=group('低屋面'),rounds=group('盖瓦',pitched),troughs=group('底瓦',pitched),ballast=group('碎石压瓦',pitched),crest=group('封脊',pitched),gables=group('马鞍形封火山墙',walls)
const slopeAngle=Math.atan(.432),pitchZ=z=>3.838-.432*abs(z),stride=.224,rows=16,reach=3.186
const tileColors=[0xc9c9c9,0xffddbd,0xe6e7ec,0xffffff,0xe8b296,0xe3e4ef,0xeeebcf],rockColors=[0xdadbd7,0xcac2b8,0xfff0d1,0x8e8e8f,0xbbb6b1,0xa58876,0xbebfba]
const sample=group('压瓦石节点',study),cutBase=group('瓦下托架',sample),cutU=group('凹底瓦',sample),cutCap=group('凸盖瓦',sample),cutRock=group('跨脊碎石',sample)
function panChannel(cap){
 let p=[],tex=[],indices=[],K=12
 for(let i=0;i<=K;i++){
 let u=i/K,v=(u-.5)*2,h=cap?.62*sqrt(max(0,1-v*v)):.223*v*v
 for(let j=0;j<4;j++){
 let l=j===0||j===3?-.5:.5,a=l+.5
 p.push(.5*v*(.94+.06*a),h+(j<2?0:-.085)+.055*a,l)
 tex.push(u,j<2?a:1-a)}
 if(i<K)for(let j=0;j<4;j++){
 let m=4*i+j,n=4*i+(j+1)%4
 indices.push(m,n,m+4,n,n+4,m+4)}
 }
 for(let m of [0,K*4])indices.push(m,m+1,m+2,m+2,m+3,m)
 let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('uv',new T.Float32BufferAttribute(tex,2));g.setIndex(indices);g.computeVertexNormals()
 return g
}
const panBottom=panChannel(false),panTop=panChannel(true)
const chipsRock=Array.from({length:12},()=>{
 const g=new T.DodecahedronGeometry(.5,1),p=g.attributes.position,b=between(2,8)
 for(let i=0;i<p.count;i++){
 let x=p.getX(i),y=p.getY(i),z=p.getZ(i),s=.93+.096*sin(11*x+b)*cos(14*z+b)+.162*sin(7*z+b)
 p.setXYZ(i,x*s,max(-.341,y*s*.982),z*s)}
 g.computeVertexNormals();return g})
function tileRun(side,close){
 let J=close?6:0,N=close?11:rows,W=close?3:20
 for(let cap of [false,true])layer(close?(cap?cutCap:cutU):(cap?rounds:troughs),()=>{
 for(let j=J;j<N;j++){
 let z=(j+.5)*reach/rows
 for(let i=-W;i<=(cap?W:W-1);i++){
 let x=(i+(cap?0:.5))*stride
 let m=cap?panTop:panBottom
 let shade=new T.Color(pick(tileColors)).multiplyScalar(between(.789,1.296))
 put(m,tile,x,pitchZ(z)+(cap?.067:0),side*z,cap?.092:.239,cap?.111:.225,.277,slopeAngle*side,0,0,shade)
 }}
 })
 layer(close?cutRock:ballast,()=>{
 for(let j=max(J,1);j<N;j++){
 for(let i=-W+(j%2?1:0);i<W;i+=2){
 if(!close&&rand()<.255||close&&(j%2||abs(i)>1))continue
 let z=(j+.5)*reach/rows+between(-.019,.019),x=(i+rand()*.477+.251)*stride
 let y=pitchZ(z),h=between(.105,.198),w=between(.254,.425),d=between(.163,.238)
 // Keep the original count. A run of narrower pieces leaves the adjacent channel legible.
 const fore=side>0&&!close&&abs(i)<7
 if(fore){w*=.894;h*=.949;x+=(i<0?-.021:.021)}
 // Set the lowest contact to the upper envelope of adjacent tiles, in roof coordinates.
 let rock=pick(chipsRock),rot=new T.Euler(side*(slopeAngle+between(-.079,.073)),between(-.324,.324),between(-.108,.113),'YXZ'),P=rock.attributes.position,V=vec(),height=-1
 for(let q=0;q<P.count;q++){
 V.fromBufferAttribute(P,q).multiply(vec(w,h,d)).applyEuler(rot)
 let X=(x+V.x)/stride,U=abs(X-Math.round(X)),D=U*stride/.046
 let skin=max(.006+.053*(1-2*U)**2,D<=1?.07+.073*sqrt(1-D*D):0)
 height=max(height,skin-side*.432*V.z-V.y)
 }
 put(rock,dayStone,x,y+height-.004,z*side,w,h,d,rot.x,rot.y,rot.z,new T.Color(pick(rockColors)).multiplyScalar(between(.814,1.29)*(fore?.874:1)))
 }}
 })
}
function stoneRoof(){
 for(let s of sides)tileRun(s,false)
 tileRun(1,true)
 layer(cutBase,()=>{
 for(let i=-2;i<=2;i++)box(wood,i*.289,pitchZ(1.71)-.147,1.71,.103,.113,1.39,slopeAngle)
 for(let j=0;j<5;j++){let z=(6.5+j)*reach/rows;box(ashWood,0,pitchZ(z)-.071,z,1.49,.059,.21,slopeAngle)}
 })
 layer(crest,()=>{
 box(ashWood,0,3.861,0,9.217,.235,.296)
 box(ridgeRed,0,3.962,0,9.262,.198,.344)
 for(let i=-22;i<=22;i++)put('rod',tile,i*.204,4.038,0,.272,.229,.357,0,0,pi*.5,between(.87,1.38))
 })
 layer(rafters,()=>{
 for(let s of sides){
 for(let i=-13;i<=13;i++)box(heartWood,i*.341,pitchZ(1.572)-.158,s*1.572,.117,.136,3.431,slopeAngle*s)
 for(let j=0;j<rows;j++){let z=(j+.5)*reach/rows;box(ashWood,0,pitchZ(z)-.073,s*z,9.156,.077,.222,slopeAngle*s,0,0,between(.89,1.133))}
 for(let z of [.712,1.514,2.266,2.901])rod(wood,-4.772,pitchZ(z)-.298,s*z,4.772,pitchZ(z)-.298,s*z,.146)
 box(heartWood,0,2.315,s*3.083,9.22,.197,.093)
 }
 rod(wood,-4.735,3.546,0,4.735,3.546,0,.18)
 for(let x of [-3.882,-1.663,1.663,3.882]){
 rod(log,x,2.27,-2.968,x,2.27,2.968,.19)
 for(let j=-1;j<=1;j++)rod(wood,x,2.26,1.514*j,x,pitchZ(1.514*j)-.293,1.514*j,.127)
 for(let s of sides)rod(ashWood,x,2.289,2.683*s,x,3.479,0,.134)
 }
 })
}
function wingWall(){
 let top=z=>pitchZ(z)+.409+.481*sm(2.42,3.11,abs(z))+.074*cos(2*z)
 for(let s of sides)place(4.677*s,0,0,pi/2,()=>{
 masonry(-3.108,3.108,0,.026,2.37,.506,[[-.337,.337,1.165,1.889]],8)
 for(let end of sides)for(let j=0;j<8;j++)soft(dayStone,3.091*end,.175+j*.292,0,.104,.284,.479,between(.84,1.26))
 windowFrame(0,0,1.165,.724,.673,.462,true)
 layer(gables,()=>{
 for(let j=0;j<7;j++){
 let y=2.37+.245*j,d=min(3.089,(4.14-y)/.432)
 masonry(-d,d,0,y,y+.245,.494,[],1)}
 for(let j=0;j<64;j++){
 let x=(j-31.5)*.0982,a=top(x-.0491),b=top(x+.0491),y=.5*(a+b),rz=Math.atan((b-a)/.0982),w=.101/cos(rz)
 let lo=min(4.077,pitchZ(x)+.073)
 box(sandstone,x,(y+lo)/2,0,.099,y-lo,.467)
 for(let [material,u,h,d] of [[ridgeRed,-.102,.13,.505],[limestone,-.004,.057,.53],[ridgeRed,.085,.141,.594],[tile,.18,.071,.618]])box(material,x,y+u,0,w+.011,h,d,0,0,rz,between(.873,1.154))
 }
 for(let k of sides){
 for(let j=0;j<5;j++)box(ridgeRed,k*(3.024+j*.026),top(3.117)+.151+.046*j,0,.174-.023*j,.054,.56-j*.084,0,0,.322*k)
 }
 })
 })
}
function housePlan(){
 layer(stageFloor,()=>{
 box(sandstone,0,.028,0,9.911,.179,6.316)
 for(let j=-5;j<=5;j++)for(let i=-6;i<=6;i++)put('soft',flag,i*.698,.092,j*.496,.699,.078,.493,0,0,0,between(.692,.91))
 soft(dayStone,0,.004,3.269,2.419,.185,.478)
 })
 layer(walls,()=>{
 let win=[[-3.337,-2.517,1.106,1.935],[2.517,3.337,1.106,1.935]]
 masonry(-4.455,4.455,2.864,.043,2.428,.468,[win[0],[-.807,.807,.043,2.013],win[1]],8)
 masonry(-4.455,4.455,-2.864,.043,2.428,.468,[[-.356,.356,1.167,1.752]],8)
 for(let s of sides){
 windowFrame(s*2.927,2.864,1.106,.829,.82,.48,true)
 soft(dayStone,.839*s,1.079,2.902,.216,2.036,.489,1.45)
 for(let j=0;j<4;j++)box(ashWood,1.755*s,1.248,-2.34+j*.225,.092,2.24,.219)
 box(wood,1.755*s,1.252,-1.585,.133,2.246,.106)
 }
 windowFrame(0,-2.864,1.167,.585,.712,.476,true)
 soft(dayStone,0,2.134,2.947,2.17,.226,.571,1.393)
 doorway(0,2.836,.125,1.452,1.881)
 wingWall()
 })
 layer(fittings,()=>{
 bench(0,.131,-2.06,2.771,.713,.826,heartWood)
 for(let s of sides){
 vessel(.969*s,.962,-2.01,.367,1,glaze);vessel(.53*s,.962,-2.131,.259,3,limestone)
 box(wood,1.299*s,.449,-2.04,.083,.623,.605)}
 lampAt(0,.964,-1.896,5.64)
 bench(-3.305,.131,-1.431,1.822,2.181,.497)
 carpet(-3.3,.633,-1.439,1.818,1.974,[lapis,ochre,wash])
 for(let i=0;i<4;i++)soft(i%2?lapis:glaze,-3.241,.709+.097*i,-2.151,1.68,.111,.513)
 for(let x of [-4.119,-2.496])for(let z of [-2.374,-.44]){box(wood,x,.78,z,.077,1.34,.071);put('ball',board,x,1.488,z,.099,.096,.099)}
 for(let y of [.869,1.276]){box(wood,-3.29,y,-2.373,1.77,.082,.081);box(wood,-4.12,y,-1.396,.066,.074,2.051)}
 cupboard(-3.965,1.49,1.68,1.577,pi*.5)
 bin(-2.53,.133,1.884,.61,.554)
 stove(3.47,-1.885,0)
 earthenPot(2.196,.136,-2.103,.763,burnt);interiorTable(2.711,1.172)
 lantern(1.313,1.849,3.235,2.395)
 })
 localLight(.248,2.092,.438,5.41,6.74,4.528)
 for(let s of sides)localLight(s*3.08,2.038,-.338,5.63,5.33,4.452)
}
function headland(){
 tide(false);coastYard(flag,false)
 for(let i=-8;i<=8;i++)soft(flag,i*.619,.012,3.787,.612,.119,.539,between(.74,1.07))
 for(let s of sides){
 place(s*5.57,0,5.81,pi/2,()=>{
 masonry(-2.4,2.4,0,-.062,.785,.445,[],3);fence(0,0,4.8,.491)
 for(let j=-3;j<=3;j++)soft(dayStone,j*.697,.805,0,.691,.092,.507)
 })
 for(let j=0;j<14;j++)grassBed(s*between(5.8,6.757),between(-4.93,9.39),between(.46,1),18)
 }
 fishProps(-3.446,4.886,2.608,-.176)
 earthenPot(4.217,.011,4.962,.927,glaze);earthenPot(3.429,.011,4.93,.676,burnt)
 for(let i=0;i<3;i++)for(let j=0;j<4-i;j++)put('rod',log,3.893,.116+i*.173,6.619+.111*i+.211*j,.216,1.943,.194,.09,.023,pi/2,between(.71,1.011))
 fence(3.91,6.976,2,.926)
}
function build(){stoneRoof();housePlan();layer(outside,headland)}