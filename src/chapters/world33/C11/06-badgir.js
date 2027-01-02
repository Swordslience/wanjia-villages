const duration=10,shadowSpan=18.63,fogValue=.009
const wCourt=group('院落与花木'),nearRooms=group('院北与两厢'),wing=group('夏厅两翼'),roofVault=group('高拱顶'),iwalls=group('夏厅侧壁'),spire=group('风塔外壁'),cowl=group('四向进风窗'),cap=group('女儿墙与顶板'),septa=group('对角分风墙'),plinth=group('塔下风室'),bottom=group('夏厅与庭院地坪')
const ez= -6.24
const stucco=white(surface('daub_wall',0xffefd7,2.567,2.14,.394),1.483),sandstone=white(surface('daub_wall',0xffd69f,1.43,1.149,.571),1.055),honeyBrick=surface('daub_wall',0xf1b282,.951,.661,.824),ivory=white(surface('daub_wall',0xfff9ee,1.548,1.38,.274),2.24)
const inkBlue=mat(0x103659),peacock=mat(0x148983,{roughness:.285}),deep=mat(0x102425),plasterShadow=mat(0x91664a)
for(let m of [stucco,sandstone,ivory,honeyBrick,pavers]){m.side=T.DoubleSide;aged(m,.68)}
const inlaid=mural(1536,192,'#12466a','#f5d78f',9),rosewood=surface('shared_dark_wood',0xb4714c,.758,1.773,.386)
const eyes=[0x24789a,0x95332f,0xb48b38,0x25846d,0x496586].map((k,i)=>luminous(k,k,i%2?1.38:1.94,{roughness:.249}))
// The arch curve consists of two mirrored quadratic segments meeting at a pointed crown.
function lancet(t,w,h){
 let s=t>.5?1:-1,q=1-abs(2*t-1)
 return [s*w*(1-q*q),h*(1.48*q-.48*q*q)]
}
function upper(m,x,y,z,r,h,top,d){
 let s=new T.Shape();s.moveTo(-r,top-y);s.lineTo(-r,0)
 for(let i=1;i<=56;i++)s.lineTo(...lancet(i/56,r,h))
 s.lineTo(r,top-y);s.closePath()
 let g=new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:false}),p=g.attributes.position,u=g.attributes.uv
 for(let i=0;i<p.count;i++)u.setXY(i,p.getX(i)*.466+p.getZ(i)*.214,p.getY(i)*.491)
 mesh(g,m,x,y,z-d/2)
}
function keyArch(x,y,z,r,h,dense=false){
 let n=dense?52:24
 for(let [m,o,b] of [[ivory,.019,.063],[honeyBrick,.127,.166],[peacock,.234,.032],[ivory,.279,.053]]){
 let f=dense?1:.525
 for(let i=0;i<n;i++){
 let [a,b1]=lancet(i/n,r+o*f,h+o*f),[c,d]=lancet((i+1)/n,r+o*f,h+o*f)
 box(m,x+(a+c)/2,y+(b1+d)/2,z,hyp(a-c,b1-d)+(m===honeyBrick?-.007:.009),b*f,.089*f,0,0,Math.atan2(d-b1,c-a),between(.798,1.134))
 }
 for(let j of sides)box(m,x+j*(r+o*f),y*.5+.172,z,b*f,y-.341,.089*f)
 }}
function archedGlass(x,z,b,w,h,fanH){
 let n=8,H=h/5,W=w/n
 box(deep,x,b+h*.5,z,w,h,.118)
 for(let s of sides)box(rosewood,x+s*w*.502,b+h*.5,z+.101,.086,h+.12,.101)
 for(let i=0;i<n;i++)for(let j=0;j<5;j++){
 let xx=x+(i-3.5)*W,Y=b+(j+.5)*H
 box(eyes[(abs(i-3.5)*2+j)%5],xx,Y,z+.065,W-.018,H-.024,.017,0,0,0,.56)
 for(let s of sides)box(wood,xx,Y,z+.098,hyp(W,H),.017,.033,0,0,s*Math.atan2(H,W))
 box(rosewood,xx,Y-.5*H,z+.104,W,.041,.041)
 box(rosewood,xx-W*.5,Y,z+.114,i%2?.027:.052,H,.057)
 }
 let y=b+h
 box(heartWood,x,y,z+.115,w+.083,.072,.142)
 fanH*=.978
 for(let j=0;j<30;j++){
 let [a,b1]=lancet(j/30,w/2,fanH),[c,d]=lancet((j+1)/30,w/2,fanH)
 box(eyes[(j+1)%5],x+(a+c)/2,y+(b1+d)/4,z+.037,abs(a-c)+.008,(b1+d)/2,.116)
 if(j%2===0)rod(rosewood,x,y,z+.129,x+a,y+b1,z+.129,.032)
 }
 for(let q of [.55,.941])pathStick(samples(24,u=>{let [X,Y]=lancet(u,q*w/2,q*fanH);return [x+X,y+Y,z+.143]}),.036,log)
 for(let j=0;j<2;j++)box(brass,x,y+.15,z+.177,.191,.191,.033,0,0,j*.7854)
}
function cellFacade(x,z,w,ht,large=false){
 let r=w*.348,y=large?2.713:2.371,h=large?1.198:.856
 for(let s of sides)box(sandstone,x+s*(w*.5+r)*.5,ht*.5,z,(w*.5-r),ht,.465)
 upper(stucco,x,y,z,r,h,ht,.467)
 box(stucco,x,.29,z,r*2,.601,.46)
 archedGlass(x,z-.124,.592,r*1.994,y-.589,h)
 keyArch(x,y,z+.249,r,h)
 box(ivory,x,.55,z+.171,r*2+.19,.11,.39)
 box(honeyBrick,x,ht-.065,z,w,.131,.674)
 box(ivory,x,ht-.246,z+.085,w,.08,.414)
 for(let i=0;i<13;i++)box(honeyBrick,x+((i+.5)/13-.5)*w,ht-.168,z+.277,.125,.09,.122)
 if(large)panel(inlaid,x,ht-.466,z+.239,w*.864,.214)
}
function smallRoof(y,x,z,w,d){
 box(adobe,x,y-.122,z,w,.241,d)
 for(let s of sides){
 box(sandstone,x+s*(w-.176)/2,y+.143,z,.176,.32,d)
 box(sandstone,x,y+.143,z+s*(d-.176)/2,w,.32,.176)
 }
}
function vault(){
 layer(roofVault,()=>{
 upper(stucco,0,3.354,0,2.862,2.287,6.271,.616)
 keyArch(0,3.354,.332,2.862,2.287,true)
 for(let s of sides){
 box(sandstone,s*3.244,3.316,0,.761,5.921,.61)
 for(let m of [0,1,2])box(m===1?ivory:honeyBrick,s*3.426,3.177,.322+m*.012,m===1?.086:.213,5.571,.044,0,0,0,.7+.292*m)
 for(let j=0;j<6;j++)box(j%2?peacock:ivory,s*3.184,3.253+j*.048,.433,.655,.041,.148)
 for(let j=0;j<2;j++){
 let X=s*(2.21+j*.388),Y=5.206+j*.227
 for(let i=0;i<2;i++)box(i?inkBlue:peacock,X,Y,.332,.418,.418,.054,0,0,i*.786)
 put('disc',inlaid,X,Y,.365,.366,.366,1)
 }
 }
 box(honeyBrick,0,6.27,.023,7.388,.214,.795);box(ivory,0,6.134,.115,7.322,.069,.599)
 panel(inlaid,0,5.996,.323,7.041,.217)
 for(let k=-20;k<=20;k++)box(stucco,k*.169,6.408,.111,.129,.119,.438)
 upper(ivory,0,3.322,-2.536,3.03,2.324,5.944,4.462)
 for(let i=0;i<5;i++){
 let z=-.388-i*1.031
 for(let j=0;j<30;j++){
 let [a,b]=lancet(j/30,3.017,2.313),[x,y]=lancet((j+1)/30,3.017,2.313)
 box(i%2?stucco:sandstone,(a+x)/2,3.32+(b+y)/2,z,hyp(a-x,y-b)+.005,.079,.183,0,0,Math.atan2(y-b,x-a))
 }}
 smallRoof(6.046,0,-2.547,6.761,4.346)
 })
 layer(iwalls,()=>{
 for(let s of sides){
 box(stucco,3.255*s,3.157,-2.463,.482,5.664,4.418)
 place(s*2.995,0,-2.512,-s*pi*.5,()=>{
 for(let x of [-1.017,1.017]){
 box(sandstone,x,1.573,0,1.61,1.98,.049)
 upper(stucco,x,2.56,0,.802,.676,3.354,.108)
 keyArch(x,2.559,.069,.803,.676)
 panel(indigo,x,2.386,.04,1.483,.319)
 for(let j of sides)box(ivory,x+.712*j,1.497,.076,.041,1.684,.12)
 box(ivory,x,1.224,.153,1.482,.116,.362)
 for(let i=-1;i<2;i++)vessel(x+i*.382,1.29,.192,.355+.046*i,i+1,i%2?glaze:creamPot,i===0)
 }
 panel(inlaid,0,.762,.166,4.29,.234)
 })
 }
 facade(stucco,-3.618,3.618,.31,5.991,-4.75,.415,[[0,2.49,.31,3.193]])
 upper(sandstone,0,2.685,-4.746,1.245,.67,3.543,.442)
 keyArch(0,2.679,-4.506,1.241,.67)
 for(let s of sides)panel(silk,s*2.171,2.204,-4.526,1.319,.38)
 panel(inlaid,0,3.816,-4.526,5.482,.401)
 })
}
function windTower(){
 // Open base, crossing diagonal blades and 4 independent sets of open slots share one footprint.
 layer(plinth,()=>{
 for(let s of sides)box(sandstone,s*1.379,1.908,ez,.249,3.118,3.015)
 box(stucco,0,1.908,ez-1.379,2.525,3.118,.25)
 })
 layer(spire,()=>{
 for(let i=0;i<4;i++)place(0,0,ez,i*pi*.5,()=>{
 box(sandstone,0,5.578,1.375,3.014,4.274,.253)
 for(let s of sides){
 box(stucco,s*1.372,5.531,1.501,.135,4.167,.061)
 for(let u of [.34,.978])box(honeyBrick,u*s,6.656,1.506,.039,1.828,.038)
 }
 for(let y of [7.244,7.354,7.624])box(y>7.3?stucco:honeyBrick,0,y,1.497,3.164,.087,.194)
 for(let j=-3;j<=3;j++)rod(wood,j*.398,7.029,1.376,j*.398,7.029,1.898,.079)
 })
 })
 layer(septa,()=>{let divider=surface("daub_wall",0x987766,1.51,1.171);divider.side=T.DoubleSide;for(let s of sides)box(divider,0,6.923,ez,.079,7.265,3.66,0,s*pi/4)})
 layer(cowl,()=>{
 for(let i=0;i<4;i++)place(0,0,ez,i*pi/2,()=>{
 for(let k=-2;k<=2;k++){
 let w=abs(k)===2?.279:.099,x=k*.68
 box(stucco,x,9.146,1.318,w,2.921,.355)
 box(honeyBrick,x,9.115,1.518,.042,2.86,.044)
 if(abs(k)<2)box(stucco,x,9.176,1.108,.057,2.873,.214)
 }
 for(let j=-1.5;j<=1.5;j++){
 let x=j*.68;upper(stucco,x,10.078,1.346,.301,.383,10.608,.317)
 box(ivory,x,7.759,1.419,.603,.092,.346)
 }
 for(let j=-2;j<=2;j++)rod(heartWood,j*.658,10.583,1.278,j*.658,10.583,1.855,.069)
 })
 })
 layer(cap,()=>{
 for(let [m,w,h,y] of [[honeyBrick,3.22,.14,10.676],[stucco,3.471,.112,10.776],[sandstone,3.159,.375,10.99],[ivory,3.261,.084,11.204]])box(m,0,y,ez,w,h,w)
 for(let i=0;i<4;i++)place(0,0,ez,i*pi/2,()=>{
 for(let k=-7;k<=7;k++){box(honeyBrick,k*.206,10.988,1.594,.135,.132,.044,0,0,pi/4)
 box(ivory,k*.206,10.992,1.622,.058,.059,.037,0,0,pi/4)}
 })
 })
}
