const lanternGeo=new T.LatheGeometry([[0,-.5],[.239,-.498],[.338,-.419],[.46,-.23],[.50,0],[.46,.23],[.338,.419],[.239,.499],[0,.5]].map(p=>new T.Vector2(...p)),20)
const flares=[]
const red=std(0xe5451c,{emissive:0xff3b06}),silk=std(0xffb854,{emissive:0xff8325})
function lantern(g,x,y,z,q){
 let m=rand()<.68?red:silk
 let glow=new T.Sprite(new T.SpriteMaterial({map:fuzzy,color:m===red?0xff6125:0xffb747,transparent:true,depthWrite:false,blending:T.AdditiveBlending,opacity:.2}))
 glow.position.set(x,y,z+.088);glow.scale.setScalar(2.15*q);g.add(glow);flares.push(glow)
 add(g,lanternGeo,m,x,y,z,q*.424,q*.553,q*.424,cr(0xfffbde))
 for(let i of [-1,1]){
 pole(g,x,y+i*.296*q,z,.224*q,.069*q,0x503125,round,metal)
 pole(g,x,y+i*.239*q,z,.274*q,.018*q,0xde9637,round,metal)}
 for(let k=0;k<7;k++){let b=(k-3)*.062*q;add(g,ring,metal,x,y+b,z,q*(.427-abs(k-3)**2*.0119),q*.351,q*(.427-abs(k-3)**2*.0119),0xb45820)}
 pole(g,x,y+.43*q,z,.015*q,.29*q,0x312119,oct,simple)
 pole(g,x,y-.415*q,z,.048*q,.206*q,0xae3218,oct,simple)
}
for(let [x,z] of [[.91,8.532],[5.57,8.532],[-4.54,1.59],[-1.41,-4.34],[1.41,-4.34],[.678,4.1]])lantern(life,x,F+2.296,z,.884)
function vessel(g,x,y,z,r,h,c){
 let profile=[[0,0],[.61,.01],[.78,.12],[.988,.57],[1,.69],[.93,.805],[.616,.935],[.61,.971],[.705,.98],[.7,1],[.55,1],[.5,.9],[.78,.62],[.48,.153],[0,.12]]
 let geo=jarShape??=new T.LatheGeometry(profile.map(p=>new T.Vector2(...p)),28)
 add(g,geo,ceramic,x,y,z,r,h,r,c);ao(g,x,y,z,3.3*r,3.21*r)
}
let jarShape
for(let [x,z,r,h,col] of [[-4.51,.83,.294,.644,0x59351f],[-3.968,.81,.214,.417,0x967245],[1.423,6.36,.215,.45,0x513117],[1.415,6.805,.196,.544,0x74503e],[-1.334,-2.767,.204,.54,0x4a3221],[4.41,-3.751,.274,.585,0x6c4223]])vessel(life,x,F,z,r,h,col)
function table(x,z,w,d,h){
 wood(life,x,F+h-.051,z,w,.092,d,edged,null,true)
 for(let a of [-1,1]){wood(life,x,F+h-.149,z+d*.393*a,w*.847,.11,.068,0xd1a172,null,true)
 for(let b of [-1,1]){wood(life,x+w*.381*b,F+(h-.085)*.5,z+d*.393*a,.081,h-.07,.081,shadeWood,null,true);ao(life,x+w*.381*b,F,z+d*.393*a,.33,.33)}
 wood(life,x+w*.381*a,F+h*.336,z,.051,.059,d*.79,warm)}
 ao(life,x,F,z,w*1.45,d*1.66)
}
table(-1.125,-1.347,.806,1.338,.806);table(-1.165,-.295,.68,.319,.454);table(-1.091,-2.432,.78,.318,.46)
table(1.32,-1.583,.526,2.343,.954)
vessel(life,-1.184,F+.81,-1.68,.105,.21,0x425555);vessel(life,1.298,F+.961,-1.974,.165,.34,0x2d3734)
for(let j=0;j<3;j++)vessel(life,-.954,F+.81,-1.21+j*.155,.053,.068,0xb5bbab)
for(let i=0;i<5;i++)wood(life,1.29,F+.986+i*.044,-1.33,.251,.039,.412,i%2?0xc3a570:0x758a80,rr(-.13,.13))
for(let z of [-1.92,-.865]){pole(life,1.26,F+1.101,z,.065,.287,0x9b3617,round,simple);add(life,bud,wax,1.26,F+1.286,z,.046,.117,.046)}
lantern(life,-.365,F+2.292,-1.167,.875)
const wicker=std(0xad703b),reed=new T.CylinderGeometry(.5,.37,1,28,1,true);wicker.side=T.DoubleSide
function basket(x,z,s){
 add(life,reed,wicker,x,F+.22*s,z,.57*s,.432*s,.57*s,0xdfbf88)
 for(let i=0;i<16;i++){let w=s*(.44+.0096*i);add(life,ring,timber,x,F+s*(.02+.0271*i),z,w,.748*s,w,cr(0xffe399,1.16,1.94))}
 for(let i=0;i<18;i++){let a=i*TA/18;plank(life,[x+.213*s*cos(a),F,z+.213*s*sin(a)],[x+.285*s*cos(a),F+.444*s,z+.285*s*sin(a)],.017,edged)}
 ao(life,x,F,z,.946*s,.946*s)}
basket(1.444,5.664,.973);basket(-2.842,.865,.832)
function hang(x,y,z){
 for(let i=0;i<7;i++){let X=x+i*.127,Y=y-rr(.1,.27)
 pole(life,X,(Y+y)*.5+.06,z,.01,y-Y+.113,0x835934,oct,simple)
 for(let a=0;a<3;a++)add(life,bud,simple,X+.066*cos(a*2.12),Y-a*.087,z+.061*sin(a*2.12),.083,rr(.184,.304),.091,pick([0xee9919,0xe7ac3c,0xffbd28,0xe6880c]),[rr(-.27,.27),0,rr(-.51,.51)])
 }}
hang(4.3,F+2.749,8.476);hang(-3.643,F+2.74,1.6)
for(let j=0;j<4;j++)for(let i=0;i<9-j;i++){
 let z=6.147+i*.171+j*.084,y=land(4,z)+.093+j*.161
 span(world,bark,[3.942,y,z],[5.315+rr(-.13,.16),y+.045,z],.16,cr(0xc5b09e),oct)}
flush()

