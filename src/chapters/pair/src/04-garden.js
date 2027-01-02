const leafmat=mat(0xffffff,{side:T.DoubleSide,roughness:.89,vertexColors:true,map:twigAtlas(),alphaToCoverage:true,alphaTest:.39})
const stoneGarden=mat(0xffffff,{roughness:.96,vertexColors:true})
const autumn=[0xa66116,0xb47722,0xd39822,0xe6ac28,0xffcb32,0xebbb2d,0xffdc54]
const green=[0x344521,0x445123,0x68762f,0x83933c,0x919744,0x75813c]
const amber=[0x802918,0xb03d15,0xce5620,0xe37b22,0xcb4717,0x9f3012]
const leaves=[],colors=[]
function leaf(x,y,z,r,c,vertical=0){
 let t=rand()*tau,q=cos(t)*r*.87,p=sin(t)*r*.87,slant=between(-1.26,1.39),b=sin(slant)*r+vertical*r,ux=-sin(t)*cos(slant)*r,uz=cos(t)*cos(slant)*r
 const col=new T.Color(c).multiplyScalar(between(.68,1.13))
 leaves.push(x-q-ux,y-b,z-p-uz,x+q-ux,y-b,z+p-uz,x+q+ux,y+b,z+p+uz,x-q+ux,y+b,z-p+uz)
 for(let k of [.91,.9,1.14,1.19])colors.push(col.r*k,col.g*k,col.b*k)
}
function leafCluster(x,y,z,r,palette,n,a=.118){
 for(let i=0;i<n;i++){
 const t=tau*rand(),k=rand()**.438*r,v=between(-1,1)*.58*r
 leaf(x+k*sin(t),y+v*(1-k*.45/r),z+k*cos(t),between(.59,1.54)*a,pick(palette))}
}
function endLeaves(){
 const g=new T.BufferGeometry(),idx=[]
 for(let i=0;i<leaves.length/3;i+=4)idx.push(i,i+1,i+2,i+2,i+3,i)
 g.setAttribute('position',new T.Float32BufferAttribute(leaves,3));g.setAttribute('color',new T.Float32BufferAttribute(colors,3));g.setIndex(idx);addFoliageUV(g,leaves.length/3);g.computeVertexNormals();mesh(g,leafmat)
 leaves.length=0;colors.length=0
}
function tree(x,y,z,h,palette=green,r=.39,far=false){
 let f=h/6.6,trunk=[]
 let base=vec(x,y,z),p=base.clone(),a=rand()*tau,tilt=between(.04,.17)
 trunk.push(base)
 for(let k=0;k<7&&!far;k++){
 let a=k*1.618,r0=1.07+.21*sin(4*k)
 barkTube([vec(x,y+.54*f,z),vec(x+cos(a)*r*.48,y+.095,z+sin(a)*r*.48),vec(x+cos(a)*r*r0,y-.045,z+sin(a)*r*r0)],r*.44,.049,7,11)}
 for(let j=0;j<6;j++){
 let q=p.clone().add(vec(cos(a+j*.75)*h*tilt*.39,h*.109,sin(a+j*.75)*h*tilt*.39))
 const val=between(.65,1)
 if(far){rod(M.bark,...p.toArray(),...q.toArray(),r*(1.145-j*.12),'cone',val);ball(M.bark,...q.toArray(),r*(.858-j*.122))}
 else trunk.push(q)
 if(j>=2){
 let nb=j===5?4:2
 for(let b=0;b<nb;b++){
 let az=b*tau/nb+1.949*j+a,ang=between(.48,.89),len=h*(j===5?.214:.238)
 function split(v,ang,t,L,w,lv){
 let target=v.clone().add(vec(cos(t)*cos(ang)*L,sin(ang)*L,sin(t)*cos(ang)*L))
 const tint=between(.72,1.16)
 if(far)rod(M.bark,...v.toArray(),...target.toArray(),w,'cone',tint)
 else rootBark(v,target,w,lv)
 if(lv){
  let num=lv===1?3:2
  for(let i=0;i<num;i++)split(target,Math.min(1.52,ang+between(-.67,.61)),t+(i-(num-1)*.5)*between(.83,1.81),L*between(.47,.774),w*.578,lv-1)
 }else leafCluster(target.x,target.y,target.z,(far?.886:.557)*f,palette,far?45:77,far?.339:.158*f**.44)
 }
 split(q,ang,az,len,r*.49,far?1:2)
 }}
 p=q
 }
 if(!far){barkTube(trunk,1.17*r,.43*r,45,26,true);ao(x,y,z,2.71,2.595);block(x,z,r*1.72,r*1.72)}
}
function gardenRock(x,z,h,y=.124){
 crag(x,z,h,y)
}
function border(x,z,w,d){
 box(M.wall,x,.069,z,w,.131,d);box(M.rock,x,.145,z,w-.213,.054,d-.213)
 for(let s of [-1,1]){
 box(M.stone,x+s*(w/2-.078),.113,z,.156,.206,d)
 box(M.stone,x,.113,z+s*(d/2-.078),w,.206,.156)}
 for(let i=0;i<20;i++){let X=x+between(-.43,.43)*w,Z=z+between(-.411,.411)*d
 leafCluster(X,.252,Z,.272,green,25,.088)}
 for(let k=0;k<7;k++){let X=x+between(-.411,.411)*w,Z=z+between(-.419,.419)*d
 put('rock',M.rock,X,.204,Z,between(.23,.48),between(.14,.395),between(.23,.6),0,rand()*PI)}
 block(x,z,w-.26,d-.26)
}
function pot(x,y,z,r,withLeaves=true){
 profile([[.006,0],[.287,0],[.295,.042],[.405,.47],[.42,.49],[.425,.562],[.363,.569],[.346,.45],[0,.436]].map(q=>q.map(t=>t*r)),M.terra,x,y,z,16)
 if(withLeaves){
 for(let j=0;j<31;j++){let t=rand()*tau,L=r*between(.22,.531)
 let px=x+cos(t)*L,pz=z+sin(t)*L,py=y+r*between(.654,1.026)
 rod(M.teal,x,y+r*.431,z,px,py,pz,.018*r)
 leafCluster(px,py,pz,r*.092,green,7,r*.13)
 if(j%3===0){for(let i=0;i<6;i++)rand();chrysanthemum(px,py,pz,r,j)}
 }}
 ao(x,y,z,1.36*r,1.28*r)
}
function jar(x,y,z,r){
 profile([[0,0],[.29,0],[.31,.09],[.441,.197],[.521,.472],[.524,.712],[.48,.836],[.47,.88],[.512,.911],[.529,.956],[.489,.969],[.443,.916],[.432,.806],[.389,.53],[0,.51]].map(q=>q.map(a=>a*r)),ceramicGlaze,x,y,z,72)
 put('disc',stillWater,x,y+.85*r,z,.927*r,.927*r,.01,-PI/2)
 for(let k of [-1,1]){put('tor',M.ceramic,x+.47*r*k,y+.728*r,z,.21*r,.156*r,.19*r,0,PI/2);ball(M.bronze,x+.489*r*k,y+.799*r,z,.068,.067,.092)}
 for(let i=0;i<9;i++){
 let t=tau*rand(),R=r*rand()*.316
 put('disc',M.jade,x+R*cos(t),y+.866*r+i*.001,z+R*sin(t),.216*r,.179*r,.1,-PI*.5,0,t)}
 ao(x,y,z,1.664*r,1.664*r);block(x,z,.72*r,.72*r)
}
