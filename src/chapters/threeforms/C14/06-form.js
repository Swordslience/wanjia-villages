const shadowSpan=23.6,hills=[0x43633e,0x5e7067,0x8d9681],fogValue=.0099
const Y=Array.from({length:6},(_,i)=>.13+3.262*i),blocks=Y.map((v,i)=>group('第 '+(i+1)+' 层')),faces=blocks.map((p,i)=>group('朝巷立面 '+i,p))
const cement=surface('daub_wall',0xffffff,2.55,2.24,1.02),ashlar=surface('fc_rock',0xffedd1,1.428,1.036,.672)
const carving=surface('daub_wall',0xffffff,1.1,1.314,.324),keyBlock=surface('bj_flagstone',0xc7b997,1.434,1.16,.661),brick=surface('bj_city_brick',0xd7c7b7,2.468,1.471,.874)
const redIron=surface('timber',0x8b4a39,.89,.522,.61),sour=surface('shared_dark_wood',0xaa683f,.712,1.552,.62),slate=surface('bj_grey_tile',0xffffff,1.086,.91,.81)
const mossTile=surface('bj_grey_tile',0xffffff,.736,.65,1,.52),tintBlue=mat(0x3c6f7b),glazed=mat(0x347875,{roughness:.336})
mossTile.color.setRGB(.44,1.547,1.031);ashlar.color.setRGB(1.458,1.877,2.359);cement.color.setRGB(.523,.79,1.182);carving.color.setRGB(.963,1.364,1.799)
aged(cement,.691);aged(carving,.713)
const morning=surface('daub_wall',0xfff8cd,1.693,2.118,.321)
let flight,pathUp,screenStudy,wingLayers=[]
const boundary=group('楼顶围栏',blocks[5]),roofCabin=group('六角凉亭',blocks[5]),pediment=group('正面山花',blocks[5])
const towerNames=['首层厅房','二层起居','三层居室','四层居室','五层柱廊','屋顶平台']
function railRun(x,y,z,w,turn=0,n=13){
 place(x,y,z,turn,()=>{
 box(cement,0,.089,0,w,.177,.202);box(carving,0,.893,0,w+.074,.108,.231)
 box(keyBlock,0,.811,0,w,.066,.174)
 for(let i=0;i<=n;i++){
 let X=w*(i/n-.5)
 if(i===0||i===n)box(cement,X,.48,0,.196,.856,.219)
 else{put('cone',carving,X,.573,0,.068,.436,.069,pi)
 put('cone',carving,X,.453,0,.128,.284,.127)
 post(carving,X,.296,0,.109,.216);post(cement,X,.761,0,.127,.067)
 put('ball',carving,X,.373,0,.148,.209,.147)}
 }
 })
}
function ionic(x,y,z,h,r=.312){
 post(carving,x,y+h*.5,z,r,h-.211)
 for(let [v,d,b] of [[.071,1.789,.138],[.188,1.411,.11],[.294,1.25,.064],[h-.386,1.126,.062],[h-.295,1.438,.084],[h-.169,1.63,.128],[h-.061,1.836,.076]])post(v>.162?carving:cement,x,y+v,z,r*d,b)
 for(let j=0;j<12;j++){let a=j*pi/6;rod(carving,x+r*.489*cos(a),y+.303,z+r*.489*sin(a),x+r*.489*cos(a),y+h-.372,z+r*.489*sin(a),.022)}
 for(let s of sides){
 put('cyl',cement,x+s*r*.687,y+h-.223,z,.237,r*1.302,.236,pi*.5)
 for(let k of sides)put('tor',carving,x+s*r*.687,y+h-.224,z+k*r*.677,.197,.197,.317)}
 box(carving,x,y+h-.049,z,r*2.33,.101,r*1.458)
}
function lattice(x,y,z,w,h,showDoor=false){
 place(x,y,z,0,()=>{
 for(let s of sides){
 box(ashlar,s*(w*.5+.033),0,0,.093,h+.189,.445)
 for(let i of [-1,1])box(wood,i*(w/2-.042),0,.05*s,.07,h,.057)
 box(carving,0,s*(h*.5+.042),0,w+.314,.106,.532)
 }
 box(keyBlock,0,h*.5+.162,.071,w+.419,.14,.508)
 box(ironSill,0,-h*.5+.025,.118,w,.064,.091)
 for(let k=-2;k<=2;k++)rod(thinIron,k*w*.154,-h*.5,.083,k*w*.154,h*.5,.083,.033)
 for(let v of [-.328,.328])box(ironSill,0,h*v,.071,w,.033,.061)
 box(windowGlass,0,0,-.128,w,h,.009);box(wood,0,0,-.114,.052,h,.047)
 box(wood,0,.087,-.114,w,.044,.057)
 for(let s of sides)place(s*(w/2+.058),0,.253,-s*(showDoor?2.348:2.963),()=>{
 let u=-s*w/4
 box(redIron,u,0,0,w*.507,h+.023,.048)
 for(let d of sides){box(ironSill,u+d*w*.199,0,-.033,.041,h-.041,.043)
 for(let j of [-1,1])ball(brass,u+d*w*.181,j*h*.358,-.076,.039)}
 for(let f of [-1,0,1])box(thinIron,u,h*.389*f,-.033,w*.489,.041,.042)
 })
 })
}
const ironSill=mat(0x3d4038),windowGlass=mat(0x7599a5,{roughness:.27,transparent:true,opacity:.146,depthWrite:false})
function baseFaces(i){
 let y=Y[i],h=3.262
 for(let face of [0,1,2,3]){
 let front=face===0,turn=face*pi/2
 place(0,0,0,turn,()=>{
 layer(front?faces[i]:blocks[i],()=>{
 let z=face%2?5.131:5.061,W=face%2?5.247:5.327
 let holes=[]
 for(let k of [-1,0,1]){
 if(!front&&!k&&face===2)continue
 let gate=front&&!i&&!k
 holes.push([k*3.242,gate?1.716:1.016,gate?y-.053:y+.965,gate?2.496:1.562])
 if(!gate)lattice(k*3.242,y+1.746,z,1.016,1.562,(i+k+face)%3===0)
 }
 facade(cement,-W,W,y-.052,y+h-.104,z,.387,holes)
 for(let [v,m,t,d] of [[.016,ashlar,.189,.466],[.172,cement,.092,.508],[3.048,carving,.087,.512],[3.141,cement,.112,.594]])box(m,0,y+v,z,W*2+.186,t,d)
 for(let s of sides)for(let j=0;j<7;j++)box(j%2?cement:keyBlock,s*(W-.254),y+.383+j*.399,z+.18,j%2?.738:.581,.381,.146,0,0,0,between(.823,1.108))
 if(!i&&front){
 doorway(0,z,y,1.661,2.333)
 for(let k of sides){
 box(ashlar,k*.998,y+1.206,z,.236,2.534,.634)
 for(let j=0;j<4;j++)box(ironSill,k*.794,y+.241+.599*j,z+.256,.119,.071,.291)
 }
 for(let [q,d,b] of [[2.571,.728,.18],[2.701,.831,.077],[2.79,.877,.093]])box(carving,0,y+q,z,2.533,b,d)
 }
 })
 })
 }
}
function baseChambers(i){
 let y=Y[i]
 layer(blocks[i],()=>{
 for(let s of sides){
 place(s*1.973,0,0,s*pi/2,()=>{
 facade(i%2?morning:limestone,-4.883,4.891,y,y+3.115,0,.154,[[-s*.683,1.549,y,2.241]])
 for(let x of [-1,1])box(wood,-s*.683+.799*x,y+1.129,0,.091,2.31,.236)
 box(wood,-s*.683,y+2.289,0,1.749,.145,.236)
 for(let x of [-s*.683-.77,-s*.683+.77])box(ochre,x,y+2.32,0,.152,.198,.253)
 for(let u of [0,.12,.89])for(let sign of sides){
 let L=sign<0?-4.869:-s*.683+.85,R=sign<0?-s*.683-.85:4.872
 box(u>.85?tintBlue:wood,(L+R)/2,y+u+.069,0,R-L,u>.85?.098:.151,.184)}
 })
 }
 for(let s of sides)for(let x of [3.224,-3.224])box(sour,x,y+2.983,s*2.307,3.281,.134,.154)
 })
}
function cornerTurret(s,t){
 let x=5.04*s,z=4.969*t,y=Y[4]
 for(let [h,d,b] of [[-.793,.731,.226],[-.588,1.127,.226],[-.384,1.521,.215],[-.192,1.836,.245],[.02,1.962,.129],[.912,1.845,.085],[2.746,1.878,.081],[2.931,1.921,.174],[3.046,2.054,.101],[3.224,2.153,.187],[3.417,1.819,.229],[3.66,1.868,.248],[3.817,1.989,.098]]){
 post(h<0||b>.154?cement:carving,x,y+h,z,d,b)}
 for(let j=0;j<32;j++){
 let a=tau*j/32
 for(let [h,b,m] of j%4===0?[[.811,1.441,cement],[2.424,.934,cement]]:[[1.473,2.853,cement]])box(m,x+.826*sin(a),y+h,z+.826*cos(a),.178,b,.139,0,a)
 if(j%4===0)box(thinIron,x+.738*sin(a),y+1.731,z+.738*cos(a),.205,.492,.065,0,a)
 }
 post(cement,x,y+3.295,z,1.852,.185)
}
function upperHall(){
 let y=Y[4]
 layer(blocks[4],()=>{
 for(let s of sides)for(let t of sides)cornerTurret(s,t)
 for(let side=0;side<4;side++)place(0,y,0,side*pi/2,()=>{
 railRun(0,0,5.136,8.572,0,25)
 for(let x of side===0?[-4.211,-3.008,-1.804,-.601,.601,1.804,3.008,4.211]:[-3.233,-1.623,0,1.623,3.233])ionic(x,0,4.876,3.041)
 box(cement,0,2.963,5.023,10.583,.256,.813)
 for(let i=-18;i<=18;i++)box(carving,i*.257,2.841,5.348,.136,.15,.229)
 for(let a of [3.056,3.24])box(carving,0,a,5.126,10.846,.096,.819)
 })
 for(let s of sides){
 let x=2.882*s
 box(sour,x,y+1.099,-2.87,1.968,2.168,.194)
 box(redIron,x,y+1.393,-2.618,1.329,1.283,.411)
 box(brass,x,y+1.365,-2.401,.151,.539,.074)
 for(let k of sides)box(brass,x+.664*k,y+1.482,-2.431,.056,1.363,.085)
 for(let j=0;j<3;j++)box(sour,x,y+2.065+j*.095,-2.674,1.551+j*.165,.115,.711)
 bench(x,y,-2.086,1.856,.679,.886,sour)
 for(let t of sides){vessel(x+.613*t,y+.887,-2.029,.243,1,brass);post(vermilion,x+.419*t,y+1.089,-2.06,.073,.404)}
 }
 })
}
function pagoda(){
 const h=Y[5],zc=1.564,r=1.929
 layer(roofCabin,()=>{
 for(let j=0;j<6;j++){
 let t=(j+.5)*pi/3,x=r*sin(t),z=zc+r*cos(t)
 ionic(x,h,z,2.747,.241)
 place(0,h,zc,j*pi/3,()=>{
 let z=1.67
 crownVoid(carving,0,2.13,z,.938,.526,2.806,.218)
 for(let k of [2.776,2.913])box(k>2.8?glazed:cement,0,k,z,2.18,.137,.462)
 for(let i=-4;i<=4;i++)box(redIron,i*.228,2.848,1.961,.091,.081,.619)
 })
 let F=(u,v)=>{
 let a=j*pi/3,t=1-v,dx=(u-.5)*2.684*t,d=2.324*t
 let y=h+2.925+1.721*v**1.914+.421*abs(2*u-1)**4*t*t+.139*t**4
 return [sin(a)*d+cos(a)*dx,y,zc+cos(a)*d-sin(a)*dx,u*3.31,v*3.344,.852+.11*cos(u*98)]}
 sheet(mossTile,28,21,F,1)
 for(let k=0;k<18;k++)for(let m=0;m<13;m++){
 let u=k/17,l=m/13,A=F(u,l),B=F(u,l+1/13)
 rod(k%17===0?carving:glazed,...A.slice(0,3),...B.slice(0,3),k%17===0?.131:.056,'rod',between(.695,1.152))}
 }
 post(brass,0,h+4.858,zc,.087,.79);for(let i=0;i<3;i++)ball(i===1?brass:glazed,0,h+4.63+i*.213,zc,.345-i*.08,.321,.345-i*.08)
 })
 layer(boundary,()=>{
 for(let j=0;j<4;j++)place(0,h,0,j*pi/2,()=>{
 railRun(0,0,5.023,8.359,0,24)
 for(let k of [-3.194,0,3.194])box(cement,k,.513,5.033,.321,1.127,.396)
 })
 })
 layer(pediment,()=>{
 let sign=art(1024,242,(c,w,h)=>{c.fillStyle='#464636';c.fillRect(0,0,w,h);c.strokeStyle='#d4b36a';c.lineWidth=11;c.strokeRect(13,13,w-26,h-26);c.fillStyle='#e6d199';c.textBaseline='middle';c.textAlign='center';c.font='bold 184px KaiTi, SimSun,serif';c.fillText('樓  石  銘',512,128)})
 for(let s of sides)place(0,h,s*5.067,s<0?pi:0,()=>{
 let crest=x=>.51+1.826*exp(-x*x*.559)+.299*exp(-((abs(x)-2.844)**2)*5)
 let shape=new T.Shape();shape.moveTo(-3.522,0)
 let pts=[]
 for(let i=0;i<84;i++){let x=7.044*i/83-3.522;shape.lineTo(x,crest(x));pts.push([x,crest(x),.343])}
 shape.lineTo(3.522,0);shape.closePath();mesh(new T.ExtrudeGeometry(shape,{depth:.489,bevelSize:.019,bevelThickness:.018,bevelSegments:2}),cement,0,0,-.158)
 simpleCord(pts,.084,carving);simpleCord(pts.map(([x,y,z])=>[x,y-.179,z]),.029,carving)
 for(let k of sides){
 let line=[];for(let i=0;i<65;i++){let a=i*.137,d=.376-.00493*i;line.push([k*(1.655+d*cos(a)),.541+d*sin(a),.379])}
 simpleCord(line,.059,carving);post(carving,k*2.842,1.071,0,.217,.583);ball(carving,k*2.842,1.437,0,.302)}
 medal(carving,0,1.528,.346,.427);medal(cement,0,1.528,.354,.328);put('tor',brass,0,1.528,.367,.502,.504,.581)
 box(carving,0,.523,.404,2.907,.917,.217)
 panel(sign,0,.515,.528,2.755,.783)
 })
 })
}