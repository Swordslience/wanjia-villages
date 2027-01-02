const focusPoint=V(0,.7,0),shadowSpan=12,fogValue=.009,hills=[0xa59b69,0x897e57,0x637f77]
const core=group('原作 · 坑壁与室内'),cap=group('前半壳'),backCap=group('后半茅顶'),frontMat=group('前半茅顶',cap),arcs=group('入户地坪'),measure=group('自然地面参照'),fire=group('火塘上方')
let line
function sculptField(g){
 // The pit and its narrow, descending entry are cut out of the surrounding loess.
 let v=g.attributes.position,a=g.index.array,I=[]
 for(let i=0;i<a.length;i+=3){
 let cut=false;for(let j=i;j<i+3;j++)if(max(abs(v.getX(a[j])),abs(v.getZ(a[j])))<5.6)cut=true
 if(!cut)I.push(a[i],a[i+1],a[i+2])}
 g.setIndex(I)
 let s=new T.Shape();s.moveTo(-7,-7);s.lineTo(-7,7);s.lineTo(7,7);s.lineTo(7,-7);s.closePath()
 let hole=new T.Path(),ang=Math.asin(.625/2.89),d=sqrt(2.89**2-.625**2)
 hole.moveTo(-.625,-4.332);hole.lineTo(.625,-4.332);hole.lineTo(.625,-d);hole.absarc(0,0,2.89,-pi/2+ang,pi*1.5-ang,false);hole.closePath()
 s.holes.push(hole)
 const terrain=new T.ShapeGeometry(s,60);terrain.rotateX(-pi/2)
 let uv=terrain.attributes.uv
 for(let j=0;j<uv.count;j++)uv.setXY(j,uv.getX(j)/3.12,uv.getY(j)/3.12)
 mesh(terrain,earth,0,0,0).castShadow=false
}
function build(){
 layer(outside,()=>{
 field('M14',115,11,2.41,0xf8e3ba);woods(14,61,false);box(earth,0,-.144,4.49,1.27,.287,.324)
 for(let i=0;i<176;i++){
 let a=rand()*tau,r=between(3.94,15),x=r*cos(a),z=r*sin(a)
 if(z>0&&abs(x)<1.12+.66*sin(z*.76))continue
 natural('M01',1+i%2,x,.008,z,between(1.31,2.76),pick([0xffdc80,0xe9ca79,0x9a9f46]),between(.72,1.58))}
 for(let i=0;i<379;i++){
 let a=rand()*tau,r=between(4.41,17.5),x=r*cos(a),z=r*sin(a);if(z>0&&abs(x)<1.35)continue
 for(let j=0;j<16;j++){let X=x+between(-.19,.19),Z=z+between(-.16,.16),h=between(.08,.37)
 put('leaf',j%3?sap:straw,X,h*.39,Z,.026,h,.014,rand()-.5,rand()*pi,rand()-.5,between(.65,1.22))}
 }
 for(let i=0;i<142;i++){let a=rand()*tau,r=between(3.57,7.98),x=r*cos(a),z=r*sin(a);if(z>0&&abs(x)<.96)continue
 put('rock',stoneface,x,.006,z,.04+rand()*.089,.05,.077,rand(),rand(),rand(),between(.57,1.45))}
 })
 layer(fire,()=>{blaze(0,-.756,.55,.811,true,false);vapor(0,-.54,.55,4.573,22)})
 localLight(.03,-.24,.48,12.6,5,3.45);localLight(.33,1.793,.13,2.7,4,2.59)
 layer(cap,()=>{for(let s of [-1,1]){
 rod(board,.673*s,.096,4.063,.679*s,1.413,4.058,.113)
 wrapJoint(.679*s,1.134,4.058,.144,7)
 for(let j=0;j<5;j++)rod(log,.68*s,.257+j*.11,4.03,.68*s,.276+j*.11,2.96,.092)
 }rod(board,-.79,1.272,4.067,.79,1.272,4.067,.113)})
 layer(core,()=>{
 for(let x of [-1.25,1.25])for(let z of [1.05,-1.15]){wrapJoint(x,2.481,z,.25,10);ao(x,-.782,z,.8,.6)}
 for(let j=0;j<39;j++){let a=rand()*tau,r=rand()*.285;put('rock',j%4?charcoal:coal,r*sin(a),-.638+rand()*.056,.55+r*cos(a),.14,.075,.092,rand(),rand(),rand())}
 for(let [x,z] of [[-.95,.25],[.72,-.28],[1.92,.25],[-1.85,-.15]])ao(x,-.78,z,.8,.56)
 for(let j=0;j<72;j++){let a=tau*j/72,r=2.503;if(abs(a-pi/2)<.31)continue;ao(cos(a)*r,-.779,sin(a)*r,.67,.68)}
 })
 // Fine loose ends follow each overlapping course of the existing cover.
 for(let [g,sign] of [[frontMat,1],[backCap,-1]])layer(g,()=>{
 for(let [i,rad,height] of [[0,3.67,1.02],[1,3.006,1.86],[2,1.906,2.99]])for(let j=0;j<874;j++){
 let a=rand()*pi,r=rad+between(-.085,.032),y=height+between(-.152,.02),l=between(.09,.271),k=between(.56,1.19)
 rod(j%4?straw:twine,r*cos(a),y,sign*r*sin(a),(r-l*.57)*cos(a),height+l,sign*(r-l*.57)*sin(a),between(.006,.014),'rod',k)
 }})
 layer(measure,()=>{let m=new T.MeshBasicMaterial({color:0xffc55a,transparent:true,opacity:.23,depthWrite:false,side:T.DoubleSide})
 box(m,0,0,0,5.58,.013,5.67);for(let x of [-.308,.308])rod(twine,x,0,-2.68,x,0,4.31,.024)
 for(let j=0;j<=8;j++)rod(chalk,-.35,-j*.1,1.93,-.174,-j*.1,1.93,.016)
 rod(twine,-.252,0,1.93,-.252,-.8,1.93,.027)})
 measure.visible=false
 line=teachingLine([[0,.064,4.611],[0,-.081,4.1],[0,-.275,3.65],[0,-.461,3.2],[0,-.655,2.75],[0,-.735,2.27],[0,-.735,1.61]],'从自然地面向下',.057)
}
async function loadHouse(){
 let ld=new GLTFLoader().setMeshoptDecoder(MeshoptDecoder)
 let mats={Daub:surface('daub_wall',0xffdbb4,1),Thatch:surface('thatch_roof',0xffe1af,1,1,1.3),Rope:twine,Strata:surface('loess_strata',0xffe4bd,1),Floor:surface('M14',0xffebc8,1),Timber:board,TimbDk:log,Mat:weave,Hide:surface('fc_bark',0xc39469,1),Stone:stoneface,Ash:charcoal,Ember:coal,Pot:surface('pottery_yangshao',0xffffff,1),Cord:surface('pottery_corded',0xf5d2bb,1)}
 for(let key of ['hero_cutaway_base','hero_cutaway_shell']){
 let a=await ld.parseAsync((await obtainPiece(key)).buffer,'');wjClassGLTF(a.scene);a.scene.updateMatrixWorld(true)
 for(let o of a.scene.children.slice()){
 let [k,n]=o.name.split('_'),g=k==='CutBase'?(n==='Thatch'?backCap:core):n==='Thatch'?frontMat:cap
 g.attach(o)
 // Shift original sleeping platform, mats and hide away from embedded post sockets.
 if(['Floor','Mat','Hide'].includes(n)){
 let p=o.geometry.attributes.position
 for(let i=0;i<p.count;i++)if(n!=='Floor'||i>=1104){
 let s=p.getX(i)<0?-1:1
 p.setX(i,s*.641+(p.getX(i)-s*1.45)*.79);p.setZ(i,-1.84+(p.getZ(i)+1.34)*.77)}
 }
 if(n==='Mat'){
 // The imported proxy contains a base slab. Separate the upper mat from the earthen sides by material group.
 const g=o.geometry,P=g.attributes.position,U=g.attributes.uv
 for(let j=0;j<P.count;j++){
  let x=P.getX(j),z=P.getZ(j),y=P.getY(j)
  U.setXY(j,(x+.13*z)*.126,z*.217)
  let top=x<0?-.568:-.76
  let curl=.0038*sin(23*x+z*6)+.0031*cos(43*z)
  P.setY(j,(y>top-.02?top-.014:top-.039)+curl)
 }
 P.needsUpdate=U.needsUpdate=true
 const reed=weave.clone();reed.color.set(0xe4b36b);reed.bumpScale=.005
 g.clearGroups()
 const I=g.index,idx=j=>I?I.getX(j):j,M=I?I.count:P.count
 let start=0,last=-1
 for(let j=0;j<M;j+=3){
  let y=Math.min(P.getY(idx(j)),P.getY(idx(j+1)),P.getY(idx(j+2))),key=y>(P.getX(idx(j))<0?-.613:-.793)?1:0
  if(key!==last){if(j>start)g.addGroup(start,j-start,last);last=key;start=j}
 }
 g.addGroup(start,M-start,last)
 o.material=[mats.Floor,reed];o.castShadow=o.receiveShadow=true
 }else setMaterial(o,mats[n]||o.material)
 }}
}
const isStreet=(x,z)=>hyp(x,z)>3.62
const eye=(x,z)=>1.575-.707*sm(2.02,2.96,z)*sm(5.4,4.36,z)*sm(1.69,.95,abs(x))
function walkHeight(x,z){if(z>2.31&&abs(x)<.61)return mix(-.792,0,clamp((z-2.39)/2.02));return hyp(x,z)<2.89?-.792:0}
function free(x,z){let r=hyp(x,z);return r<10.4&&(r>3.44&&(z<2.45||z>4.6||abs(x)>1.23)||z>1.55&&abs(x)<.357||r<2.356&&!(z< -1.268&&abs(x)>.179&&abs(x)<1.34)&&hyp(x,z-.55)>.828&&hyp(abs(x)-1.25,z-1.05)>.374&&hyp(abs(x)-1.25,z+1.15)>.378&&hyp(x-.72,z+.28)>.423&&hyp(x+.97,z-.25)>.39&&hyp(x+1.85,z+.15)>.433&&hyp(x-1.92,z-.25)>.438)}
function where(x,z){return abs(x)<.66&&z>2.45&&z<4.5?'门道':isStreet(x,z)?'屋外':'居住面'}
function restoreHouse(){for(let g of [cap,frontMat,backCap,fire,core]){g.visible=true;g.position.y=0}hideGroups(line.g,measure)}
function updateLab(){cleanStudy()
 if(mode===0){cap.position.y=val*3.96;cap.visible=val<.96;backCap.visible=!alternate;fire.visible=false;note(cap.visible?fraction():'移开')}
 if(mode===1){frontMat.visible=backCap.visible=!alternate;section('x',mix(-2.97,3.8,val),-1);note((mix(-2.97,3.8,val)).toFixed(2)+' 米')}
 if(mode===2){section('x',.064,-1);measure.visible=!alternate;let p=line.move(val);note('下沉 '+Math.round((.064-p.y)*100)+' 厘米')}
}
const useOrtho=()=>true,initial=[.99,.447,.78]
function labPose(){return fitStudy(mode===0?[3.47,5.19,8.441,0,1.11,.68,56]:mode===1?[8.31,2.92,2.56,0,1.091,.536,53]:[10,1.11,.54,0,1.11,.54,44],36)}
function tags(){return mode===0?[['四柱与横梁',1.25,2.73,1.05],['火塘',0,-.52,.58],['草席',-.61,-.56,-1.84]]:[['室外地面',-.17,0,4.42],['居住面',-.15,-.792,-1.55],['火塘',-.085,-.59,.55],['门道',-.08,-.367,3.37],['烟口',-.089,4.25,0]]}
