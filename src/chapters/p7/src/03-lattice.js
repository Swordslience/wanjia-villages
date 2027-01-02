// A pierced fret has space between every rail. All members are built in local bay coordinates.
function lattice(g,x,y,z,w,h,num,upper=false,closed=true){
 const W=w/num
 wood(g,x,y+.048,z,w,.106,.171,teak)
 wood(g,x,y+h-.051,z,w,.118,.198,teak)
 if(closed)box(g,ricePaper,x,y+h*.592,z-.075,w-.076,h*.754,.023,0xc9b193)
 for(let i=0;i<num;i++){
 let X=x+(i+.5-num*.5)*W,base=upper?.22:.28,H=h*(.94-base),Y=y+h*base
 for(let s of [-1,1])wood(g,X+s*(W*.5-.027),y+h/2,z,.052,h,.098,cr(teak))
 for(let t of [.055,base-.04,base,.945])wood(g,X,y+h*t,z,W-.043,.062,.101,cr(teak))
 wood(g,X,y+h*base*.528,z-.02,W-.114,h*(base-.112),.05,walnut)
 for(let s of [-1,1])wood(g,X+s*(W*.5-.085),y+h*(base*.52),z+.031,.033,h*(base-.103),.034,rare)
 let n=upper?3:4,d=(W-.134)*.5
 for(let k=0;k<n;k++){
 let a=Y+(k+.5)*H/n,r=min(.159,.74*d,H/(n*2.49))
 let q=(u,v)=>[X+u,a+v,z+.009]
 for(let s of [-1,1]){
 for(let p of [-1,1]){
 plank(g,q(0,s*r),q(p*r,0),.024,teak,.035)
 plank(g,q(s*r,0),q(s*d,p*(H/n)*.436),.022,teak,.024)
 }
 wood(g,X+s*d,a,z,.032,H/n,.046,teak)
 }
 wood(g,X,a-H/n*.5,z,.024+2*d,.028,.051,rare)
 if(k===0||k===n-1)wood(g,X,a,z,.076,.076,.049,rare,[0,0,pi/4])
 }
 if(!upper)box(g,metal,X+W*.34,y+1.145,z+.079,.047,.18,.026,bronze)
 }}
const scrolling=group(frame,'花牙与雀替')
function scrollAt(g,p,tone,m,k,side=1){
 const path=[]
 for(let j=0;j<=20;j++){
 let a=j*.273,r=.061+.0177*j
 path.push(p(k*side*(.394+r*cos(a)),k*(.318+r*sin(a)),0))
 }
 for(let j=1;j<path.length;j++)lin(g,m,path[j-1],path[j],k*(.063+.0013*j),tone)
}
function bracket(g,x,y,z,s,k){
 const pt=(a,b,d=0)=>[x+s*k*a,y-k*b,z+d]
 for(let a of [.045,.117])span(g,timber,pt(.063,.68+a),pt(.696+a,.044),.064*k,rare,cube,.146*k)
 for(let i=0;i<3;i++){
 let r=.831-.152*i,h=.069+.101*i
 wood(g,...pt(r/2,h),r*k,k*.093,.216,teak)
 wood(g,...pt(h,r/2),k*.093,r*k,.201,walnut)
 }
 scrollAt(g,pt,rare,timber,k*.92)
 for(let j=0;j<7;j++){
 let a=TA*j/7
 add(g,bud,timber,...pt(.338+.089*cos(a),.346+.089*sin(a),.087),.123*k,.072*k,.063*k,cr(teak),[0,0,-s*a])
 }
 add(g,ball,metal,...pt(.338,.346,.097),.084*k,.084*k,.084*k,bronze)
}
for(let s of [-1,1]){
 const f=placeGroup(frame,'厢房隔扇',s*3.931,0,0,-s*pi/2)
 for(let h of [.291,3.997]){
 wood(f,0,h+1.29,-.162,4.174,2.59,.104,0x71584a)
 lattice(f,0,h,.02,3.904,h>1?2.1:3.01,6,h>1,true)
 }
 const wall=placeGroup(frame,'内隔板',s*2.886,0,-5.064,-s*pi/2)
 for(let j=0;j<28;j++)wood(wall,-3.095+.229*j,1.982,-.04,.227,3.377,.106,cr(0xaa8061))
 for(let j=0;j<6;j++)wood(wall,-3.033+j*1.23,2,.041,.123,3.528,.151,walnut)
 for(let v of [.383,1.061,2.963,3.476])wood(wall,0,v,.098,6.34,.136,.107,teak)
 lattice(wall,.43,.388,.171,3.659,2.578,6,false,false)
 for(let z of [-1.915,1.915]){
 let b=placeGroup(frame,'檐廊',0,0,z,z>0?pi:0)
 lattice(b,s*4.172,.304,.005,2.534,3.122,4,false)
 lattice(b,s*4.172,3.992,.008,2.487,2.023,4,true)
 bracket(b,s*2.663,6.1,.102,-s,.81)
 bracket(b,s*2.881,3.441,.101,s,.643)
 if(s>0){
 lattice(b,0,4.024,-.363,5.302,2.008,8,true)
 for(let v of [4.08,4.238,4.731])wood(b,0,v,.024,5.422,.101,.159,teak)
 for(let i=-11;i<=11;i++)wood(b,.225*i,4.381,.027,.067,.715,.087,rare)
 }
 if(z>0)bracket(b,s*2.681,3.442,.071,-s,.876)
 }
 if(s>0)for(let h of [3.412,4.011,6.097])wood(frame,0,h,1.911,5.58,.152,.253,teak)
 wood(frame,s*1.532,1.851,6.572,.18,3.314,.37,teak)
 for(let i=0;i<7;i++)wood(frame,s*1.434,1.849,6.36-(i+.5)*.19,.106,3.133,.186,cr(teak))
 for(let y of [.638,1.236,2.742])wood(frame,s*1.374,y,5.707,.137,.147,1.33,walnut)
 for(let z of [-1.906,1.92])lantern(frame,s*2.224,2.762,z+(z<0?.493:-.39),.921)
 lantern(frame,s*1.823,2.496,6.972,.894)
 let Q=placeGroup(frame,'门厅',s*4.196,0,4.354,0)
 lattice(Q,0,.296,0,2.816,3.09,4,false,true)
 for(let z of [-4.659,4.32]){let b=placeGroup(frame,'上房',0,0,z,z>0?pi:0);lattice(b,s*2.768,4,-.104,5.55,2.626,7,true)}
}
wood(frame,0,3.371,6.611,3.46,.219,.424,teak)
wood(frame,0,.332,6.574,2.89,.126,.305,rare)
for(let j=0;j<3;j++)molding(frame,0,.229-.079*j,6.854+j*.278,3.462+.114*j,.116,.312,ash,slate)
for(let s of [-1,1])molding(frame,s*1.63,.344,6.901,.462,.569,.523,graphite,rock)
pitch(frame,0,3.971,6.66,4.17,.79,.419)
wood(frame,0,3.527,6.908,3.981,.168,.224,rare)
stamp(frame,'耕讀傳家',0,3.363,6.974,1.31,.306,'#292421','#d6ba7e')
for(let j=0;j<31;j++)wood(room,(j-15)*.186,1.957,-7.128,.183,3.377,.124,cr(teak))
for(let y of [.358,1.047,3.13,3.511])wood(room,0,y,-7.043,5.597,.146,.182,walnut)
for(let x of [-2.45,-1.531,-.69,.69,1.531,2.45])wood(room,x,1.93,-7.016,.086,3.412,.118,rare)
for(let j=0;j<14;j++)wood(room,0,3.72,-2.133-j*.377,5.73,.115,.369,cr(walnut))
for(let z of [-2.268,-3.72,-5.51,-6.791])wood(room,0,3.51,z,5.7,.256,.211,teak)
for(let s of [-1,1]){
 stamp(room,s<0?'詩書繼世長':'忠厚傳家久',s*1.763,2.238,-6.913,.223,1.918,'#2c2019','#e2c99b')
}
stamp(room,'詩禮人家',0,3.076,-6.88,1.675,.462,'#251b17','#e0bc7b')
const landscape=paint(1024,(c,n)=>{
 c.scale(1.56,1);c.fillStyle='#d7cba9';c.fillRect(0,0,660,1024)
 c.fillStyle='#c37c55';c.beginPath();c.arc(219,189,45,0,TA);c.fill()
 for(let j=0;j<7;j++){
 let y=243+j*97
 for(let d=0;d<175;d++){
 c.beginPath()
 for(let x=0;x<668;x+=3){
 let H=fb(j*6.41+x*.005,1.2*j+3)
 c.lineTo(x,y+H*(110-d*.261)+d*.87+rr(-5,5))}
 c.strokeStyle='rgba(33,56,54,'+(.004+.002*j+.029*(1-d/175))+')';c.lineWidth=3;c.stroke()
 }}
 for(let j=0;j<135;j++){
 let a=rr(0,650),b=861+.18*a+noise(a*.012,3)*50,h=rr(35,193)
 c.strokeStyle='#323d32';c.lineWidth=1.7;c.beginPath();c.moveTo(a,b);c.lineTo(a,b-h);c.stroke()
 for(let i=0;i<11;i++){let r=i/11;c.fillStyle='#263b32bb';c.beginPath();c.ellipse(a+rr(-8,8),b-h+.65*h*r,3+r*15,rr(1,7),-.37,0,TA);c.fill()}
 }
 c.fillStyle='#843722';c.fillRect(529,176,36,43)
})
add(room,plane,std(0xffffff,{map:landscape}),0,2.028,-6.904,1.101,1.597,1)
for(let y of [1.21,2.839])lin(room,timber,[-.622,y,-6.889],[.622,y,-6.889],.052,rare)
const pieces={}
async function furnishings(){
 const loader=new GLTFLoader().setMeshoptDecoder(MeshoptDecoder)
 for(let [id,key] of Object.entries(WJ_KEYS.glb)){
 let bytes=Uint8Array.from(atob(window.WJ_FILES[key]),s=>s.charCodeAt(0))
 const obj=wjClassGLTF((await loader.parseAsync(bytes.buffer,'')).scene)
 let b=new T.Box3().setFromObject(obj),v=b.getSize(V()),ctr=b.getCenter(V())
 obj.position.sub(ctr);obj.position.y=-b.min.y
 obj.traverse(o=>{if(o.isMesh){let m=o.material;m.roughness=.837;m.metalness=0;if(id==='5'){m.metalnessMap=null;m.roughnessMap=null;m.normalScale.set(.529,.529);m.roughness=.737};m.color.set(id==='5'?0xe4b587:0xfff6e8).multiplyScalar(id==='5'?.779:1.82);o.castShadow=o.receiveShadow=true;shadeRoom(m)}})
 function put(x,y,z,W,H,D,ang=0){
 let g=placeGroup(room,'雕件 '+id,x,y,z,ang-pi/2)
 g.scale.set(D/v.x,H/v.y,W/v.z);g.add(obj.clone())
 }
 if(id==='5')put(0,2.44,-1.698,5.753,1.552,.29)
 if(id==='4')put(0,.292,-6.345,3.435,.935,.607)
 if(id==='3')for(let s of [-1,1])put(1.444*s,.292,-5.151,.728,1.132,.639,-s*.091)
 pieces[id]=true;delete window.WJ_FILES[key]
 }
}
