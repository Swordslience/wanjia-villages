const shadowSpan=15.1,hills=[0x858449,0x7d8050,0x99a390],fogValue=.012
const outerCone=group('叠覆的片石'),innerCone=group('逐层收进的内穹'),finials=group('石顶饰'),courses=[],demoSkin=group('半边外护石',study)
const stoneIn=white(surface('fc_rock',0xd9e4ff,1.22,1.16,.73),3.84),stoneOut=white(surface('fc_rock',0xa7c5f8,1.21,1.12,.823),2.13)
const milk=white(surface('daub_wall',0xdbeeff,2.42,2,.336),2.95),seaDoor=surface('timber',0x6abdc4,.569,1.371,.43)
aged(milk,.622)
const trulli=[[0,0,2.36,3.085,3.65,20],[-5.072,-.039,1.704,2.757,2.771,16],[5.072,-.039,1.704,2.757,2.948,17]]
// Each real stone has two radii and an individually tilted bearing face. Batch flat faces per shell.
function stones(m){
 const P=[],U=[],C=[],I=[]
 function face(a,b,c,d,t){
 let j=P.length/3,u=between(.11,.85),v=between(.11,.73),w=hyp(...a.map((x,i)=>x-b[i]))*.914,h=hyp(...a.map((x,i)=>x-d[i]))*.914
 for(let p of [a,b,c,d]){P.push(...p);C.push(t,t,t)}
 U.push(u,v,u+w,v,u+w,v+h,u,v+h);I.push(j,j+1,j+2,j,j+2,j+3)
 }
 function stone(r,R,y,h,a,b,tilt,k){
 let ends=[a,b],p=[]
 for(let s of [0,1])for(let A of ends){
 let D=(s?R:r)+between(-.014,.014),H=y+(1-s)*tilt+between(-.01,.007)
 p.push([D*sin(A),H,D*cos(A)],[D*sin(A),H+h+between(-.009,.013),D*cos(A)])
 }
 for(let [i,j,l,n,f] of [[0,1,3,2,.962],[4,6,7,5,.88],[0,4,5,1,.73],[2,3,7,6,.712],[1,5,7,3,1],[0,2,6,4,.71]])face(p[i],p[j],p[l],p[n],f*k)
 }
 return {stone,end(){let g=new T.BufferGeometry()
 for(let [a,v,n] of [['position',P,3],['uv',U,2],['color',C,3]])g.setAttribute(a,new T.Float32BufferAttribute(v,n))
 g.setIndex(I);g.computeVertexNormals();let material=m.clone();material.side=T.DoubleSide;material.vertexColors=true;mesh(g,material)}}
}
function coneHouse([x,z,r,Y,H,n],sample=false){
 let radius=f=>r*(1-.951*(.81*f+.19*f**1.48)),out=f=>r+.606-(r+.343)*f
 let inner=stones(stoneIn),outer=stones(stoneOut)
 let ringOf=(A,a,b,y,h,rake,thin,t)=>{
 let N=Math.max(7,Math.ceil(tau*b/(thin?.373:.471))),start=sample?pi*.5:rand()*tau,k=sample?pi:tau
 if(sample)N=Math.ceil(N/2)
 let l=start
 for(let i=0;i<N;i++){let u=start+(i+1+(i===N-1?0:between(-.247,.247)))*k/N
 A.stone(a,b+between(-.023,.023),y,h,l,u-.0029/b,rake,between(.692,1.303)*t);l=u}
 }
 for(let j=0;j<n;j++){
 let f=j/n,th=H/n
 ringOf(inner,radius(f),max(radius(f)+.127,out(f)-.202),Y+j*th,th-.004,.003,false,1)
 if(sample){let g=group('第 '+(j+1)+' 皮',study);courses.push(g);layer(g,()=>inner.end());inner=stones(stoneIn)}
 }
 for(let j=0;j<n*2+1;j++){let f=j/(n*2+1),D=out(f),h=(H+.18)/(n*2+1)
 ringOf(outer,max(.032,D-.262),D,Y+j*h-.072,h*1.005,.065,true,1)}
 layer(sample?demoSkin:outerCone,()=>outer.end())
 layer(sample?courses.at(-1):innerCone,()=>{
 if(!sample)inner.end()
 post(stoneIn,0,Y+H+.034,0,.697,.139)
 })
 if(!sample)layer(finials,()=>{
 let y=Y+H+.147
 profile([[0,0],[.366,0],[.356,.123],[.237,.167],[.14,.323],[.128,.453],[.219,.469],[.218,.544],[0,.556]],milk,0,y,0)
 if(x<0)put('cone',milk,0,y+.723,0,.295,.458,.295)
 else ball(milk,0,y+.723,0,x?.304:.413)
 })
}
function overArch(x,y,z,r,h,m,d=.137){
 for(let j=0;j<17;j++){
 let a=pi*(j+.5)/17,dx=cos(a),dy=sin(a)
 box(m,x+(r+.078)*dx,y+(h+.078)*dy,z,hyp((r+.08)*dy,(h+.08)*dx)*.18,.178,d,0,0,Math.atan2(-h*dx,r*dy),between(.839,1.18))}
}
function transition(r,Y){
 let a=r*.411
 for(let s of sides)for(let q of sides){
 let t=Math.atan2(s,q),d=r*1.031,b=r*.407
 place(d*sin(t),Y,d*cos(t),t,()=>{
 crownVoid(milk,0,-.641,.12,b,.512,0,.324)
 overArch(0,-.641,-.061,b,.519,stoneIn,.089)
 })
 }
 // From a square wall head to the foot of the corbel courses.
 sheet(milk,96,5,(u,v)=>{let a=u*tau,s=sin(a),c=cos(a),D=mix(r+.094,(r+.589)/max(abs(s),abs(c)),v)
 return [D*s,Y-.094+v*.079,D*c,D*s*.73,D*c*.73,.85+.13*v]})
 for(let s of sides)for(let k=0;k<2;k++)place(0,0,0,k*pi/2,()=>{
 for(let j=0;j<13;j++)box(stoneIn,(r+.637)*(j-6)/6.5,Y+.018,s*(r+.484),(r+.62)/6.5,.132,.373,0,0,0,between(.831,1.095))
 })
}
function windowIT(x,z){
 place(x,0,z,0,()=>{
 for(let s of sides){
 box(wood,.426*s,1.535,-.18,.082,1.06,.093)
 for(let j=0;j<4;j++)box(seaDoor,s*(.536+j*.101),1.54,.069,.099,1.067,.057,0,0,0,between(.82,1.3))
 for(let f of [1.171,1.889])box(thinIron,s*.698,f,.098,.426,.037,.019)
 }
 for(let y of [1.041,1.526,2.02])box(wood,0,y,-.18,.875,.057,.081)
 box(wood,0,1.54,-.183,.04,.974,.048)
 box(stoneIn,0,1.023,-.246,1.136,.104,.942)
 box(milk,0,2.111,0,1.141,.127,.213)
 potFlowers(.191,1.08,.062,.289)
 })
}
function cookStone(){
 box(milk,5.673,.347,-1.183,1.724,.726,.884);box(stoneIn,5.671,.738,-1.153,1.82,.113,.983)
 fence(5.679,-1.19,1.8,.986)
 for(let s of sides)box(milk,5.681+s*.764,1.348,-1.361,.179,1.158,.649)
 box(wood,5.676,1.849,-1.074,1.82,.175,.444)
 for(let i=0;i<9;i++)box(milk,5.666,1.964+i*.091,-1.292-i*.029,1.81-i*.102,.095,.886-.047*i)
 box(charcoal,5.635,1.273,-1.627,1.406,.956,.076)
 blaze(5.532,.807,-1.157,.697,true,false);vessel(6.076,.781,-1.073,.367,2,bronze)
 for(let x of [5.402,5.731,6.08]){rod(thinIron,x,1.819,-.908,x,1.538,-.908,.024);put('cyl',copper,x,1.438,-.91,.219,.065,.219,pi/2)}
}
function build(){
 focusPoint.set(0,2.695,.213)
 for(let [i,t] of trulli.entries()){
 let [x,z,r,Y]=t
 place(x,0,z,0,()=>{
 layer(walls,()=>{
 transition(r,Y)
 if(i===0){
 facade(milk,-3.026,3.026,0,Y,2.69,.66,[[0,1.58,0,2.408]])
 crownVoid(milk,0,1.938,2.69,.79,.469,2.408,.66)
 for(let s of sides)box(stoneIn,s*.656,2.827,3.08,1.451,.093,.216,0,0,-s*.352)
 ball(creamPot,0,2.814,3.051,.206,.206,.114)
 overArch(0,1.938,3.036,.79,.472,stoneIn)
 for(let s of sides){
 box(stoneIn,s*.875,1,3.031,.184,1.916,.13)
 place(0,0,0,s*pi/2,()=>{
 facade(milk,-2.361,2.361,0,Y,2.865,1.01,[[0,1.777,0,2.387]])
 crownVoid(milk,0,1.801,2.865,.889,.585,2.387,1.01)
 overArch(0,1.801,2.351,.889,.585,stoneIn,.083)
 })
 }
 box(milk,0,Y*.5,-2.688,6.043,Y,.656)
 for(let s of sides){place(s*.769,.123,2.978,-s*1.41,()=>{
 for(let j=0;j<6;j++)box(seaDoor,-s*(j+.5)*.12,.896,0,.118,1.778,.066,0,0,0,between(.86,1.24))
 for(let q of [.244,1.431])box(wood,-s*.366,q,.054,.711,.076,.066)
 put('tor',bronze,-s*.609,.81,.07,.153,.152,.23)})}
 }else{
 facade(milk,-2.306,2.306,0,Y,2.021,.637,[[0,.893,1.046,.991]])
 windowIT(0,2.347)
 box(milk,0,Y/2,-2.02,4.612,Y,.633)
 box(milk,Math.sign(x)*2.006,Y/2,0,.604,Y,3.425)
 }
 })
 layer(stageFloor,()=>paths(0,0,2*r+1.309,2*r+1.315,i?10:14,.114))
 coneHouse(t)
 })
 }
 coneHouse([0,0,2.36,0,3.65,20],true)
 layer(fittings,()=>{
 bench(0,.113,-1.996,2.82,.542,.739)
 shelfPots(0, .854,-1.944,2.21,6,.366)
 for(let j=0;j<2;j++){box(log,0,1.474+.471*j,-2.218,2.696,.06,.301);shelfPots(0,1.508+.471*j,-2.195,2.454,7)}
 tableSet(-1.292,.114,-1.029,1.387,.799)
 rusticChair(-1.949,.114,-.489,2.66);rusticChair(-.759,.114,-.452,-2.62)
 earthenPot(1.914,.115,-1.618,.74,creamPot);bench(1.879,.114,1.649,.656,1.192,.412)
 carpet(0,.118,.581,1.158,2.411,[seaDoor,warm,clay])
 smoothBed(-6.003,.113,-.304,1.278,2.095,seaDoor)
 bench(-4.502,.114,-1.163,.694,.594,.582);lampAt(-4.506,.696,-1.18)
 box(wood,-4.731,2.276,-1.561,2.969,.092,.108)
 for(let i=0;i<12;i++)box(i%4?warm:weave,-6.029+i*.094,1.698,-1.522,.12,1.082,.071,0,sin(i)*.42)
 cookStone();logHeap(4.164,.116,-1.229,.645)
 rack(6.432,.113,.594,.495,1.632,1.271);for(let j=0;j<3;j++)for(let k=0;k<3;k++)vessel(6.451,.278+.709*j,.186+.391*k,.339,k,pick([glaze,creamPot,clay]))
 lampGlass(0,2.558,-1.316,3.781);reflectLight(.08,4.832,.05,7,4.12);reflectLight(.056,2.423,.476,5.51,6.812);reflectLight(-4.954,1.901,.283,4,4.544);reflectLight(4.932,1.978,.141,4,4.711)
 })
 layer(outside,()=>{
 levelField('M14',162,15,0xa6ae73);hillside(5.2,hills)
 for(let i=0;i<25;i++){let a=i*2.3938,r=between(14.84,24.531),x=r*sin(a),z=r*cos(a);tree(x,z,between(3.39,6.283),false)}
 for(let s of sides){for(let i=0;i<37;i++){let z=11.67-.64*i;for(let k=0;k<4;k++)box(stoneIn,s*(11.34+.013*sin(i)),.033+k*.208,z,.596,.203,.634,0,0,0,between(.634,1.063))}
 for(let i=0;i<13;i++){let x=s*between(8.02,10.737),z=between(-4.632,8.394);grassBed(x,z,.967,14);wildflowers(x,.035,z,.638,4,[0x93425b,0xd7a343])}}
 paths(0,5.412,16.464,6.112,13,0);paths(0,11.07,3.187,5.262,12,-.017)
 paths(0,3.328,5.964,.601,1,.064,stoneIn)
 for(let s of sides){
 for(let j=0;j<3;j++)potFlowers((1.392+.662*j)*s,.069,3.35,[.552,.391,.737][j])
 potFlowers(s*6.761,.002,2.897,.638)
 for(let j=0;j<13;j++){let x=s*(2.111+j*.684),z=8.736
 for(let k=0;k<4;k++)soft(stoneface,x,k*.192+.052,z+between(-.053,.053),.704,.213,.583,between(.76,1.43))
 if(j%2)understory(x,z+.297,.727,9)
 }
 fence(s*6.21,8.739,8.885,.583)
 for(let k=0;k<10;k++){let x=between(8.74,16.451)*s,z=between(-15.5,4.2);tree(x,z,between(3.28,5.8),false);fence(x,z,.383,.394);understory(x,z,1.34,8)}
 }
 for(let j=0;j<14;j++){
 let x=between(-19,19),z=between(-16,-6),h=between(4.395,9.143)
 stake(bark,x,-.3,z,h,.163,x,z);fence(x,z,.234,.234)
 for(let i=0;i<22;i++){let f=i/22,R=(1-f**2)*1.31+.28
 put(plume,leaflets,x+cos(i)*.131,h*(.241+.74*f),z+sin(i)*.123,R,1.727,R*.936,rand()*.343,i,0,new T.Color(pick([0x324423,0x364a2b,0x56633e])))}
 }
 })
}