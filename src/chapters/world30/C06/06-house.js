const shadowSpan=17.341,hills=[0xbe9269,0x967d6d,0x9b9190],fogValue=.0129
const mass=group('连续凝灰岩'),annex=group('院侧砌石居室'),voids=group('岩穴负形',study),studyRock=group('侧剖岩体',study),solidRock=group('围岩剖面',study)
const sandRock=white(surface('fc_rock',0xffe2c2,1.41,1.51,.661),3.6),calcite=white(surface('daub_wall',0xffeddc,1.552,1.781,.717),1.72)
const niches=[[-1.229,1.475,-3.097],[0,1.475,-3.097],[1.229,1.475,-3.097]]
// Negative inside. Wall rock, recesses and passages share one surface net, including the reveals.
function rounded(x,y,z,w,h,d,r){
 let a=abs(x)-w+r,b=abs(y)-h+r,c=abs(z)-d+r
 return min(max(a,b,c),0)+sqrt(max(a,0)**2+max(b,0)**2+max(c,0)**2)-r
}
function archCell(x,y,z,w,h,d,r){
 return max(.084-y,rounded(x,y-.443,z,w,h-.443,d,r))
}
function negativeShape(x,y,z){
 if(y>3.83||z< -3.981||x< -6.229||x>5.751)return .601
 let A=archCell(x,y,z+.218,2.139,3.679-.118*x*x,2.812,.524)
 if(x< -1.5)A=min(A,archCell(x+4.44,y,z+.436,1.617,2.967-.168*(x+4.44)**2,2.386,.427))
 if(x>1.42)A=min(A,archCell(x-4.053,y,z+.518,1.427,2.942-.16*(x-4.053)**2,2.321,.416))
 if(abs(z)<1.016)A=min(A,archCell(x,y,z,3.475,2.351,.767,.235))
 if(z>1.99){
 A=min(A,archCell(x,y,z-3.292,.766,2.259,1.331,.191))
 for(let a of [-4.55,-1.447,1.461,4.083])A=min(A,rounded(x-a,y-1.693,z-2.775,.316,.464,1.442,.064))}
 if(z< -2.496)for(let [X,Y,Z] of niches)A=min(A,rounded(x-X,y-Y,z-Z,.437,.571,.384,.175))
 return A
}
function rockSurface(x,y,z){
 let a=abs(x),height=6.167+2.017*exp(-.291*(x+4.042)**2)+1.44*exp(-.293*(x-1.156)**2)-.069*(z+.657)**2+.292*cos(1.307*x-.669*z)+.183*sin(z*2.346)
 let D=max(y-height,-.629-y,a-(7.84-.246*y+.233*sin(z*1.77)), -z-(5.42-y*.135),z-(3.631-.133*y+.149*sin(x*1.233)+.051*sin(x*2.972+y)))
 let t=max(0,y-3.455)
 return D+.009*sin(6.42*y+x*.557+1.34*sin(z*1.32))*cos(x*1.465+z*1.386)+.0031*sin(18*y+x*3.71)+.045*sin(x*1.16+z*1.77+.57*y)*cos(y*1.64+.762*x)+t*.051*(sin(x*3.405+z*1.18)+cos(z*3.18-y*.32))+.239*sm(5.442,7.721,a)
}
function carve(negative=false){
 let nx=negative?146:193,ny=negative?49:115,nz=negative?93:119,dx=.09,ox=negative?-6.577:-8.655,oy=negative?-.221:-.973,oz=negative?-3.827:-6.061
 let D=nx*ny,N=D*nz,f=new Float32Array(N),ids=new Int32Array(N),p=[],index=[],uv=[],colors=[]
 for(let k=0,n=0;k<nz;k++)for(let j=0;j<ny;j++)for(let i=0;i<nx;i++,n++){
 let x=ox+i*dx,y=oy+j*dx,z=oz+k*dx,A=negativeShape(x,y,z)
 if(negative){f[n]=max(A,z-3.729);continue}
 if(y<.022)A=.2
 let rough=y>.246&&y<3.87&&A<.19?.022*sin(8.17*x+4*z)*sin(y*8.76+z)+.014*cos(16*z+8.44*y+7*x):0
 f[n]=max(rockSurface(x,y,z),-A+rough)
 }
 // One vertex per crossed cell at the mean of all sign-changing edge intersections.
 let offs=[0,1,nx,nx+1,D,D+1,D+nx,D+nx+1],edges=[]
 for(let s of [1,2,4])for(let i=0;i<8;i++)if(!(i&s))edges.push([i,i+s,s])
 for(let k=0;k<nz-1;k++)for(let j=0;j<ny-1;j++)for(let i=0;i<nx-1;i++){
 let n=i+j*nx+k*D,v=f[n],inside=v<0,diff=false
 for(let b=1;b<8;b++)if((f[n+offs[b]]<0)!==inside){diff=true;break}
 if(!diff)continue
 let X=0,Y=0,Z=0,m=0
 for(let [a,b,s] of edges){
 let l=f[n+offs[a]],r=f[n+offs[b]]
 if((l<0)===(r<0))continue
 let t=l/(l-r);X+=(a&1)+(s===1?t:0);Y+=((a>>1)&1)+(s===2?t:0);Z+=((a>>2)&1)+(s===4?t:0);m++}
 let x=ox+(i+X/m)*dx,y=oy+(j+Y/m)*dx,z=oz+(k+Z/m)*dx,q=p.length/3
 ids[n]=q;p.push(x,y,z)
 let a=.951+.028*sin(1.887*x+4.913*z+8.819*y)+.017*sin(19*y+3.401*z+2.013*x)+.042*sin(1.473*x+.67*z+.89*y)
 let b=sm(2.441,6.854,y)*(.803+.057*sin(y*3.171+x*.633+.416*sin(z))+.021*cos(17*y+x))
 colors.push(a*(1.11-.224*b),a*(.979-.344*b),a*(.836-.347*b))
 uv.push(x*.621+.332*z,y*.497-z*.282)
 function quad(axis,u,w){if((f[n+axis]<0)===inside)return
 let a=ids[n-u],b=ids[n-u-w],c=ids[n-w]
 if(inside)index.push(q,a,b,q,b,c);else index.push(q,c,b,q,b,a)}
 if(j&&k)quad(1,nx,D)
 if(k&&i)quad(nx,D,1)
 if(i&&j)quad(D,1,nx)
 }
 let G=new T.BufferGeometry()
 for(let [k,A,n] of [['position',p,3],['uv',uv,2],['color',colors,3]])G.setAttribute(k,new T.Float32BufferAttribute(A,n))
 G.setIndex(index);G.computeVertexNormals()
 return G
}
function tuff(){
 let G=carve(),m=white(surface('daub_wall',0xf6f3ef,1,1,.762),1.367)
 m.vertexColors=true;m.side=T.DoubleSide
 // Blend three world-space projections so the cliff, soffit and carved floor retain equal texel scale.
 m.onBeforeCompile=s=>{
 s.vertexShader='varying vec3 rockP,rockN;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nrockP=position;rockN=normal;')
 s.fragmentShader='varying vec3 rockP,rockN;\n'+s.fragmentShader.replace('#include <map_fragment>',`
 vec3 w=pow(abs(rockN),vec3(3.));w/=max(.0001,dot(w,vec3(1.)));
 vec3 p=rockP*.477+vec3(.069,.105,.073)*sin(rockP.zxy*1.51+rockP.yzx*.83);
 vec3 pat=texture2D(map,p.yz).rgb*w.x+texture2D(map,p.xz).rgb*w.y+texture2D(map,p.xy).rgb*w.z;
 vec3 broad=texture2D(map,p.xy*.37+p.z*.13).rgb;
 diffuseColor.rgb*=mix(pat,broad,.29)*(.949+.193*texture2D(map,rockP.xy*.082+rockP.z*.051).r);`)
 }
 m.customProgramCacheKey=()=> 'tuff'
 mesh(G,m,0,0,0,mass)
 let skin=mesh(G,m,0,0,0,studyRock)
 let mold=mesh(carve(true),mat(0x2e8288,{roughness:.546,side:T.DoubleSide}),0,0,0,voids)
 layer(solidRock,()=>{
 for(let y of [0,1,2])box(calcite,0,y*.352-.826,0,15.937-y*.22,.362,10.317-y*.295)
 })
}
function carvedRoom(){
 layer(fittings,()=>{
 for(let [x,y,z] of niches){
 let X=x
 vessel(X,.935,z-.007,.53,x===0?1:0,x<0?glaze:clay,true)}
 for(let x of [-1.46,1.455,-4.55,4.083])for(let i=-1;i<=1;i++)rod(thinIron,x+.151*i,1.197,2.875,x+.151*i,2.196,2.875,.022)
 doorway(0,3.603,.096,1.461,2.046)
 carpetFace(0,.093,.451,1.633,2.996)
 bench(-.129,.098,-2.549,2.983,.547,.381,smoked)
 vessel(-.784,.485,-2.529,.213,3,creamPot)
 lampAt(.981,.48,-2.593,4)
 for(let s of sides)bin(s*1.662,.095,-1.619,.651,.613,true)
 for(let z of [-1.901,-.922,.104,1.047]){
 earthenPot(4.941,.094,z,.826+rand()*.255,sunClay)
 }
 rack(3.986,.1,-2.267,1.954,1.437,.451)
 for(let j=0;j<3;j++)shelfPots(3.989,.271+j*.609,-2.235,1.669,5)
 bin(3.493,.1,1.184,.516,.673,true)
 // Recessed oven mouth within a low clay platform.
 box(adobe,-4.574,.274,-1.666,2.397,.391,1.521)
 post(charcoal,-4.676,.481,-1.452,.841,.03)
 ring(sunClay,-4.676,.504,-1.452,.986,1.128)
 blaze(-4.666,.482,-1.458,.688,true,false);fence(-4.574,-1.666,2.397,1.524)
 logHeap(-5.583,.106,.603,.981)
 vessel(-3.757,.494,-1.682,.41,2,burnt)
 earthenPot(-4.057,.106,1.214,.576,clay)
 localLight(-4.721,1.009,-1.47,4.865,3.859,2.348)
 lampGlass(.57,2.568,-.938,3.411,thinIron)
 reflectLight(.155,2.011,.964,6.26,6.255)
 reflectLight(-.466,2.253,-2,4.151,4.27)
 reflectLight(-4.344,1.714,.482,4.129,4.994)
 reflectLight(4.223,1.883,.081,4.321,4.583)
 })
}
function builtRoom(){
 const stoneWall=mason(true)
 layer(annex,()=>{
 paths(4.708,5.941,4.336,4.532,10,.117)
 for(let s of sides){
 let Z=5.952+s*2.161
 stoneWall(2.494,6.929,Z,0,3.227,.362,s>0?[[3.343,4.121,.929,2.319],[5.379,6.157,.929,2.319]]:[],12)
 place(4.706+s*2.034,0,5.952,s*pi*.5,()=>{
 stoneWall(-2.013,2.013,0,0,3.227,.361,s<0?[[-.762,.762,0,2.312]]:[],12)
 if(s<0)doorway(0,.193,.129,1.426,2.118)
 })
 }
 for(let x of [3.731,5.776]){
 band(wood,x,1.623,8.237,.758,1.372,.157)
 for(let i=-2;i<=2;i++)rod(thinIron,x+i*.125,.942,8.248,x+i*.125,2.307,8.248,.027)
 for(let s of sides)box(wood,x+.194*s,1.627,8.114,.058,1.446,.082)
 box(dayStone,x,.926,8.237,1.077,.121,.558)}
 carpetFace(4.693,.118,5.968,2.777,2.137,cobalt)
 for(let s of sides){
 let z=5.989+s*1.439;bench(4.653,.115,z,3.269,.592,.261)
 for(let j=0;j<4;j++)soft(j%2?vermilion:malachite,3.514+j*.742,.439,z,.706,.123,.517)}
 lampGlass(4.723,2.469,5.921,3.218);reflectLight(4.641,1.962,6.155,6.11,5.811)
 })
 layer(topping,()=>{
 for(let j=0;j<11;j++)rod(log,2.29,3.179,3.985+j*.398,7.149,3.179,3.985+j*.398,.17)
 box(board,4.702,3.279,5.955,4.679,.132,4.754)
 box(adobe,4.702,3.511,5.955,4.716,.35,4.811)
 for(let s of sides){
 box(sandRock,4.697,3.762,5.954+s*2.273,4.659,.218,.222)
 box(sandRock,4.697+s*2.214,3.758,5.954,.206,.221,4.43)}
 })
}
function spire(x,z,h,r){
 let skew=between(-.947,.927),widen=between(.141,.331),mush=rand()>.442;let slice=grid(38,38,(u,v)=>{
 let a=u*tau,R=r*(1.16-v*(1.16-widen)+.054*sin(v*6.424+a*5)+.039*cos(19*a+v*6))
 return [x+R*sin(a)+v*skew,h*v-.346,z+R*cos(a),u*r*2,v*h*.31,.919+.103*cos(41*v)+.079*cos(83*v+a)]})
 let m=calcite.clone();m.side=T.DoubleSide;m.vertexColors=true
 m.color.multiplyScalar(between(.714,1.039));mesh(slice,m)
 let q=2*widen*(mush?2.421:1.396)
 put('rock',mush?sandRock:calcite,x+skew,h-.357,z,r*q,r*(mush?.567:.421),r*q,.097,rand(),.183,mush?.547:.879)
}
function build(){
 focusPoint.set(0,2.866,1.338)
 tuff();carvedRoom();builtRoom()
 layer(outside,()=>{
 levelField('M14',174,17,0xf9d7a6);folds(12.261,hills,25)
 for(let i=0;i<34;i++){let a=between(-2.016,2.044),d=between(19,41);spire(sin(a)*d,-cos(a)*d,between(4.126,13.666),between(1.715,4.424))}
 paths(0,5.736,3.968,4.582,9,.016);yardTrack(-.069,12,2.884,8.137,0xf7eac6)
 // Preserve the seed sequence for the paths and plants. Silicate rubble weathers darker near the foot of the hill.
 const talus=surface('daub_wall',0xc9ac8f,1.321,1.19,.49)
 const rubble=new T.DodecahedronGeometry(.5,2),v=rubble.attributes.position
 for(let i=0;i<v.count;i++){
  let x=v.getX(i),y=v.getY(i),z=v.getZ(i),r=1+.12*sin(x*9+z*6)*cos(y*9-z*4)+.068*sin(y*7-x*5)
  v.setXYZ(i,x*r+.127*y,y*r,z*r)
 }
 rubble.computeVertexNormals()
 for(let j=0;j<73;j++){
  let a=j*2.391,r=between(14.8,26.883),w=between(2.1,6.99),h=between(.8,4.89),d=between(1.3,4.671)
  let q=.26+.46*(.5+.5*sin(a*3.13+.72))**2,sc=q*(.77+.18*cos(a))
  put(rubble,talus,r*sin(a),h*sc*.214,r*cos(a),w*q,h*sc,d*q,.18*sin(a*5),rand()*tau,.149,between(.64,1.08))
 }
 for(let i=0;i<21;i++){
 let z=between(3.516,11.476),x=between(-7.786,-3.486)
 grassBed(x,z,.726,9);if(i%2===0)understory(x,z,.816,7,0xaba452)}
 for(let x of [-9.231,-6.066,8.98]){tree(x,5.411,4.699,false);fence(x,5.41,.373,.473)}
 for(let x of [-2.872,2.912,3.823,5.689,6.313,7.755]){understory(x,8.804,.613,8,0x96a554);wildflowers(x,0,8.746,.41,6,[0xc09357,0xa39ab3])}
 for(let j=0;j<35;j++){let x=between(-11.31,10.726),z=between(9.632,15.768)
 if(abs(x)>2.581)dryRock(x,z,.521,.161,.245)}
 logHeap(-3.985,.026,4.012,.89)
 potFlowers(-1.291,.025,4.229,.549)
 earthenPot(1.524,.026,4.152,.738,sunClay)
 potFlowers(2.179,0,7.347,.549)
 })
}