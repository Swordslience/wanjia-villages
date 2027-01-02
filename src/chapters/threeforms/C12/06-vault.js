const shadowSpan=16.2,fogValue=.011,hills=[0xbe6340,0xba845d,0xc19870]
const clayBrick=surface('daub_wall',0xf3cf9a,.89,.484,1.39),loess=surface('M14',0xfff3c8,1.77,1.56,1.36),salt=surface('daub_wall',0xfff1d2,1.94,1.52,.79),terrane=surface('M14',0xe69c66,2,1.69,1.42)
white(loess,1.322);white(salt,1.291);aged(salt,.84);aged(clayBrick,.82)
const archShell=group('三座筒拱'),spandrels=group('拱肩找平'),roomsFront=group('拱前墙'),shadeG=group('葡萄架'),dry=group('镂空晾房'),keystones=group('砌拱示意',study),demoRows=[]
const vaultX=[-3.86,0,3.86],R=1.61,SY=1.973
function bricks(l,r,y,z,h,n,d,m=clayBrick){
 let t=h/n
 span(loess,l+.041,r-.041,y+.019,y+h-.015,z,d*.941)
 for(let j=0;j<n;j++){let x=l
 while(x<r-.004){let w=between(.389,.674)
 if(x+w>r-.219)w=r-x
 put('soft',m,x+w/2,y+t*(j+.5),z+between(-.006,.006),w-.006,t*.988,d,0,between(-.009,.009),between(-.012,.012),between(.792,1.133));x+=w}}
}
function vaultUnit(n,ri,ro,d){
 let w=pi/n*.5
 let shape=new T.Shape()
 for(let [i,[a,b]] of [[-ri*sin(w),ri*cos(w)],[ri*sin(w),ri*cos(w)],[ro*sin(w),ro*cos(w)],[-ro*sin(w),ro*cos(w)]].entries())if(i)shape.lineTo(a,b);else shape.moveTo(a,b)
 shape.closePath()
 let g=new T.ExtrudeGeometry(shape,{depth:d-.021,bevelThickness:.008,bevelSize:.006,bevelSegments:1})
 g.translate(0,0,-(d-.021)/2)
 return g
}
function vaults(){
 let n=25,unit=vaultUnit(n,R,1.904,.331),skin=vaultUnit(n,R-.017,R+.055,.33)
 for(let x of vaultX){
 layer(archShell,()=>{
 for(let i=0;i<n;i++){
 let a=(i+.5)*pi/n-pi/2
 for(let j=0;j<20;j++){
 let z=(j-9.5)*.33
 put(unit,clayBrick,x,SY,z,1,1,1,0,0,a,between(.796,1.142))
 put(skin,loess,x,SY,z,1,1,1,0,0,a,between(1.068,1.349))}
 }})
 layer(spandrels,()=>{
 crownVoid(loess,x,SY,0,1.91,1.895,3.905,6.525)
 })
 }
 layer(topping,()=>{
 soft(loess,0,3.947,0,12.147,.201,6.836)
 for(let s of sides){
 bricks(-6.041,6.041,4.01,s*3.231,.313,2,.309)
 place(s*5.861,0,0,pi/2,()=>bricks(-3.096,3.096,4.023,0,.312,2,.271))
 for(let x of [-3.904,3.904])rod(grainWood,x,4.084,s*2.987,x,3.998,s*3.798,.148)}
 })
 for(let i=0;i<n;i++){
 let g=group('第 '+(i+1)+' 块',keystones);demoRows.push(g)
 layer(g,()=>{let k=i%2===0?i/2:n-(i+1)/2;for(let j=0;j<3;j++)put(unit,clayBrick,0,SY,j*.329-.326,1,1,1,0,0,(k+.5)*pi/n-pi/2,between(.782,1.119))})
 }
 layer(keystones,()=>{for(let s of sides)bricks(1.604*s-.162+.162*s,1.604*s+.162+.162*s,.072,0,1.901,9,.961)})
}
function endsVault(){
 layer(roomsFront,()=>{
 for(let x of vaultX){
 place(x,0,3.037,0,()=>{
 let open=!x,r=open?.916:.862,y=open?1.877:1.928,b=open?.082:.796
 span(salt,-1.929,-r,.083,3.84,0,.491);span(salt,r,1.929,.083,3.84,0,.491);span(salt,-r,r,.08,b,0,.491)
 crownVoid(salt,0,y,0,r,.766,3.84,.491)
 for(let rad of [.069,.196]){simpleCord(arcPath(0,y,.267,r+rad,.766+rad),.053,loess)
 for(let s of sides)rod(loess,(r+rad)*s,b,.264,(r+rad)*s,y,.264,.101)}
 for(let i=0;i<17;i++){let t=(i+.5)*pi/17;put('soft',clayBrick,(r+.134)*cos(t),y+.894*sin(t),.296,.137,.139,.097,0,0,t,between(.946,1.21))}
 if(open){
 doorway(0,0,.114,1.746,1.865)
 for(let i=-4;i<=4;i++)rod(wood,i*.174,2.027,.033,0,2.569,.033,.037)
 }else{
 box(wood,0,.809,0,1.954,.114,.574)
 for(let i=-6;i<=6;i++){let x=i*.129,h=1.078+.748*sqrt(1-(x/r)**2)
 box(board,x,.86+h/2,.048,.046,h,.069)}
 for(let j=0;j<6;j++){let dy=.269*j
 box(heartWood,0,1.085+dy,.069,r*2*sqrt(1-(max(0,dy-.82)/.79)**2),.046,.084)}
 for(let k=0;k<5;k++)for(let i=-3;i<3;i++)box(wood,(i+.5)*.255,1.219+k*.267,.11,.19,.035,.042,0,0,(k+i)%2?.76:-.76)
 }
 })
 }
 })
 layer(walls,()=>{
 for(let x of [-5.791,-1.931,1.931,5.791]){
 place(x,0,0,pi/2,()=>{
 let edge=abs(x)>4
 if(edge){bricks(-3.31,3.31,.037,0,3.836,18,.643);box(loess,0,2.964,.191*Math.sign(x),6.646,1.951,.311)}
 else{
 for(let s of sides)span(loess,s<0?-3.116:.841,s<0?-.841:3.116,.04,2.041,0,.642)
 crownVoid(loess,0,1.806,0,.841,.797,2.715,.633)
 }
 })
 }
 bricks(-6.096,6.096,.033,-3.064,3.876,17,.515)
 for(let x of vaultX){
 for(let j of [-1,0,1]){
 let X=x+j*.879
 box(salt,X,1.534,-2.724,.769,1.104,.161)
 crownVoid(clayBrick,X,1.64,-2.531,.337,.324,2.16,.271)
 for(let s of sides)box(clayBrick,X+s*.377,1.465,-2.549,.093,1.401,.353)
 box(loess,X,1.006,-2.538,.809,.128,.449)
 vessel(X,1.079,-2.491,between(.254,.467),1,pick([glaze,burnt,blue]))}}
 })
 layer(stageFloor,()=>{box(terrane,0,.029,0,12.155,.184,6.65);soft(loess,0,.014,3.488,2.481,.181,.547)})
}
function fruit(x,y,z,s=1){
 for(let j=0;j<6;j++)for(let i=0;i<7-j;i++){
 let t=i*tau/(7-j)+j*.86,r=(6-j)*.013*s
 put('leaf',j%3?grape:berry,x+r*cos(t),y-s*j*.048,z+r*sin(t),.073*s,.103*s,.075*s,0,t,between(-.11,.11),between(.72,1.29))}
}
const grape=mat(0x829233,{roughness:.48}),berry=mat(0xb1ad4f,{roughness:.43})
function oasis(){
 layer(shadeG,()=>{
 columnCourt(-3.096,5.737,4.394,3.638,2.838)
 const green=mat(0x679133,{side:T.DoubleSide}),g=new T.Shape()
 for(let i=0;i<62;i++){let a=tau*i/62,l=(.356+.095*cos(5*a)+.018*(i%2))*(1-.221*cos(a));g.lineTo(l*sin(a),l*cos(a))}g.closePath()
 let leaf=new T.ShapeGeometry(g)
 for(let j=0;j<12;j++){
 let z=4.12+j*.302
 for(let i=0;i<18;i++){
 let x=-5.263+i*.248,h=3.009+.058*sin(2*x+j)
 rod(grainWood,x,h,z,x+.264,h+.026,z+.011,.031)
 for(let k=0;k<4;k++)put(leaf,green,x+between(-.19,.12),h+between(-.08,.139),z+between(-.167,.14),.417,.49,.36,between(.842,1.67),rand()*tau,rand()*.8,new T.Color(pick([0xffed92,0xb8d197,0x9cbc59,0xc4eb6e])).multiplyScalar(between(.53,1.17)))
 if(rand()<.251){let l=between(.166,.421);rod(wood,x,h,z,x+.018,h-l,z,.014);fruit(x+.018,h-l,z)}
 }}
 for(let x of [-5.32,-.914])for(let z of [3.95,7.51])simpleCord([[x,.01,z],[x+.156,.51,z+.133],[x+.026,1.87,z+.11],[x+.03,2.69,z-.11],[-3.1,2.98,z]],.061,bark)
 bench(-3.599,.008,5.948,2.522,1.988,.537,ashWood)
 carpetFace(-3.6,.548,5.945,2.505,1.927);vessel(-3.283,.588,5.776,.148,3,glaze)
 for(let x of [-4.311,-3.467])soft(indigo,x,.681,6.616,.774,.203,.389)
 })
 layer(dry,()=>{place(7.809,0,5.479,0,()=>{
 box(loess,0,.111,0,2.78,.32,3.416)
 for(let s of sides)for(let t of sides)box(clayBrick,s*1.291,1.456,t*1.544,.344,2.662,.342)
 for(let s of sides)for(let k=0;k<2;k++)place(k?0:1.317*s,.24,k?1.539*s:0,k?0:pi/2,()=>{
 let w=k?2.352:2.87
 for(let j=0;j<7;j++){
 let n=k?7:9
 for(let i=0;i<n;i++)soft(clayBrick,(i-(n-1)*.5+(j%2-.5)*.485)*w/n,j*.343+.188,0,w/n*.48,.247,.248,between(.77,1.31))
 for(let i=0;i<5;i++)soft(clayBrick,(i-2)*w/5,j*.343+.039,0,w/5,.098,.269,between(.794,1.26))
 }
 })
 for(let j=0;j<9;j++)rod(board,-1.548,2.694,-1.584+j*.392,1.548,2.694,-1.584+j*.392,.174)
 box(loess,0,2.825,0,3.104,.197,3.511);fence(0,0,2.972,3.688)
 })})
 layer(outside,()=>{
 levelField('M14',165,13,0xffe2bc);hillside(9.6,hills,28)
 for(let i=0;i<29;i++){
 let z=between(-12,10),x=pick(sides)*between(10.523,15.61);tree(x,z,between(3.461,6.421),false)
 if(i%2===0)grassBed(x,z,1.97,24)}
 for(let j=0;j<14;j++)tree(between(-14,14),between(-14,-9.2),between(3.202,6.112),false)
 for(let s of sides){
 place(s*5.969,0,6.749,pi/2,()=>{bricks(-3.45,3.45,-.076,0,1.401,7,.326);fence(0,0,6.966,.34)})
 place(s*3.644,0,10.106,0,()=>{bricks(-2.315,2.315,-.075,0,1.271,6,.356);fence(0,0,4.658,.392)})}
 for(let i=0;i<43;i++){let x=between(-5.341,5.281)
 natural('M01',1+i%2,x,-.041,between(9.319,9.935),.89,0xafb84a,1.51)}
 chips(.116,.006,5.294,5.62,2.72,26);grassBed(4.816,8.899,.78,53);grassBed(-5.495,4.346,.462,23)
 earthenPot(4.511,.015,4.074,1.016);earthenPot(3.569,.017,4.192,.68,clay)
 })
}
function build(){
 vaults();endsVault();oasis()
 layer(fittings,()=>{
 for(let x of [-3.86,0,3.86]){
 let z=-1.732
 soft(salt,x,.276,z,3.016,.32,1.224);fence(x,z,3.016,1.224)
 carpetFace(x,.437,z,2.946,1.197)
 for(let j=-1;j<=1;j++)soft(j?indigo:rust,x+.936*j,.608,-2.081,.821,.248,.383)
 reflectLight(x,1.838,1.375,4.238,5.732);lampAt(x+.992,.483,-1.495)
 }
 lampGlass(1.072,2.161,2.166,3.07);carpetFace(0,.129,.778,2.342,2.265)
 bench(-3.871,.124,1.779,2.588,1.521,.376);carpetFace(-3.871,.504,1.78,2.55,1.504)
 stove(4.359,1.916,pi)
 earthenPot(2.768,.124,1.752,.655,sunClay)
 })
}