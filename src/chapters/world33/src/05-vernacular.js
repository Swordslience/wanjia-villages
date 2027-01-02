const coastTime={value:0},focusPoint=vec(0,1.72,.4),dayStone=surface('fc_rock',0xffffff,.89,.71,1.05)
const ropeFiber=surface('timber',0xffe1ae,.42,1.04,.41)
const ashWood=surface('timber',0xad9174,.56,1.42,.72),heartWood=surface('shared_dark_wood',0xe6ba89,.72,1.35,.64)
const harness=mat(0xba8449),grassLight=mat(0xab9d5f),grassShade=mat(0x767845)
function resetParts(...groups){for(let g of groups){g.position.set(0,0,0);g.rotation.set(0,0,0);g.visible=true}}
function roofMotion(t){}
function routePts(starts){return starts.map(([x,z])=>[x,z])}
function normalM(m){m.side=T.DoubleSide;return m}
function barkPost(x,z,y,h,d,m=ashWood){stake(m,x,y,z,h,d,x+between(-.018,.018),z+between(-.018,.018),between(.89,1.26));ao(x,y,z,d*3.7,d*3.7)}
function thicken(m,c){let q=m.clone();q.color.set(c);return q}
function simpleCord(points,r,m=twine){let g=new T.TubeGeometry(new T.CatmullRomCurve3(points.map(p=>vec(...p))),max(14,points.length*2),r,7,false);return mesh(g,m)}
// Tapered ribbons in one buffer preserve actual broken silhouettes in the shadows.
function stalkBatch(base=0xffffff){
 let pts=[],colors=[],indices=[],n=0
 function add(a,b,c,u,v,w,t){
 let col=new T.Color(t).multiplyScalar(between(.57,1.19))
 for(let [p,f,l] of [[a,1,.72],[b,.86,.999],[c,.21,1.054]]){
 for(let s of [-1,1]){
 pts.push(p[0]+u*w*f*s,p[1]+(s===1?.0015:0),p[2]+v*w*f*s)
 colors.push(col.r*l,col.g*l,col.b*l)
 }}
 indices.push(n,n+1,n+2,n+1,n+3,n+2,n+2,n+3,n+4,n+3,n+5,n+4);n+=6
 }
 return {add,finish(){
 let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pts,3));g.setAttribute('color',new T.Float32BufferAttribute(colors,3));g.setIndex(indices);g.computeVertexNormals()
 let o=mesh(g,mat(base,{side:T.DoubleSide,vertexColors:true,roughness:.95}))
 return o}}
}
function earthenPot(x,y,z,h,m=burnt,top=true){
 const g=[[0,0],[.23,0],[.25,.04],[.341,.312],[.372,.649],[.325,.796],[.213,.881],[.212,.952],[.239,.964],[.237,1],[.193,1],[.181,.889],[.282,.787],[.33,.644],[.223,.146],[0,.11]]
 profile(g.map(([r,Y])=>[r*h,Y*h]),m,x,y,z,48)
 if(top){post(board,x,y+h+.02,z,h*.493,.04);post(wood,x,y+h+.059,z,h*.092,.06)}
 if(y<.4){ao(x,y,z,1.31*h,1.27*h);fence(x,z,.695*h,.695*h)}
}
function rack(x,y,z,w,h,d,n=3){
 for(let i of sides)for(let j of sides)box(wood,x+(w/2-.049)*i,y+h*.5,z+(d/2-.039)*j,.076,h,.073)
 for(let i=0;i<n;i++){let Y=y+.133+i*(h-.213)/(n-1);box(board,x,Y,z,w,.064,d);box(wood,x,Y+.045,z-d*.473,w,.086,.037)}
 fence(x,z,w,d);ao(x,y,z,w*1.31,d*1.7)
}
function logHeap(x,y,z,width=.94){
 for(let i=0;i<4;i++)for(let j=0;j<7-i;j++){let X=x+(.5*i+j-3)*.117,Y=y+.054+i*.097
 put('rod',i%2?bark:log,X,Y,z,.108,width*between(.83,1.11),.106,pi/2,between(-.056,.056),rand()*.61,between(.79,1.3))}
 ao(x,y,z,1.46,1.46);fence(x,z,.854,width)
}
function grassBed(x,z,r,n,y=-.025){
 for(let j=0;j<n;j++){
 let t=rand()*tau,D=r*sqrt(rand()),X=x+cos(t)*D,Z=z+sin(t)*D
 for(let i=0;i<11;i++){let a=rand()*tau,h=between(.133,.438)
 put(blade,foliage,X+.074*sin(a),y,Z+.074*cos(a),between(.024,.062),h,h,between(-.99,-.19),a,between(-.21,.21),new T.Color(pick([0x777331,0x677235,0x475c32,0x89943c,0xb6a05c])))}
 }}
function doorway(x,z,y,w,h,flip=false){
 place(x,y,z,flip?pi:0,()=>{
 for(let s of sides){
 box(wood,s*(w/2+.044),h/2,0,.116,h,.153)
 place(s*w/2,0,0,-s*1.433,()=>{
 let X=-s*w*.244
 for(let j=0;j<5;j++)box(heartWood,-s*(j+.5)*w*.097,h*.488,.003,w*.095,h*.961,.052,0,0,0,between(.8,1.31))
 for(let f of [.14,.52,.873]){
 box(log,X,h*f,.046,w*.455,.086,.045)
 for(let a of [-.16,.16])ball(bronze,X+w*a,h*f,.071,.025,.025,.016)}
 put('tor',bronze,-s*w*.397,h*.466,.076,.125,.145,.184)
 })
 }
 box(log,0,h+.06,0,w+.346,.149,.21);box(board,0,.046,0,w+.19,.096,.19)
 })
}
function net(x,y,z,w,h,rot=0){
 place(x,y,z,rot,()=>{
 const netM=mat(0x76694a),at=(u,v)=>[w*(u-.5),h*(1-v)-.25*sin(pi*u)+.051*cos(12*u+v*2.3),.1*sin(11*u+v*3.76)+.31*v*v]
 for(let i=0;i<=26;i++){
 let u=i/26
 for(let j=0;j<12;j++)rod(i===0||i===26?twine:netM,...at(u,j/12),...at(u,(j+1)/12),i===0||i===26?.021:.008,'rod')
 if(i%3===0){let p=at(u,0);put('cone',i%2?board:rust,...p,.092,.14,.099,.3,.2,1.48)}
 }
 for(let j=0;j<=12;j++)for(let i=0;i<26;i++)rod(!j?twine:netM,...at(i/26,j/12),...at((i+1)/26,j/12),j?.008:.027)
 })
}
