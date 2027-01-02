const shadowSpan=12,fogValue=.0095,hills=[0x92813f,0x677152,0x627884],tent=group('三杆圆锥帐篷'),tripod=group('三根主杆',tent),ribs=group('围杆与举皮杆',tent),lining=group('内衬',tent),cover=group('拼接的皮面',tent),flaps=group('烟耳',tent),door=group('卷起门帘',tent),loads=group('收纳与比较'),wings=[],parts=[]
const rawhide=surface('daub_wall',0xffe8c7,1,1,.21,.96),fawn=surface('daub_wall',0xffdfaa,1,1,.25,.94),robe=surface('fc_bark',0xc4895a,1,1,.45),hem=mat(0x895634),latte=mat(0xffdb9a)
white(rawhide,1.89);white(fawn,1.47);white(robe,1.62)
const N=15,H=4.495,R=3.148,angleStep=tau/N
function mouth(y){return y<1.58?.584*Math.pow(max(0,1-((y-.591)/.989)**2),.48)/(R*(1-y/H)):y>2.761?.13+1.07*sm(2.76,4.42,y):0}
function skin(a,y,d=0){
 let k=y/H,g=a/angleStep+.5,i=floor(g),f=g-i,u=(i-.5)*angleStep
 let radius=R*(1-k)+.106+d+.017*sin(57*a+.73*sin(y*2))*(.61+.468*cos(2*y))+(.036*sin(15*a)*exp(-y*2))
 return [radius*mix(sin(u),sin(u+angleStep),f),y,.512*k+radius*mix(cos(u),cos(u+angleStep),f)]
}
function robePanel(y,Y,n,m,inside=false){
 let offset=inside?-.277:0
 const at=(u,v)=>{let h=mix(y,Y,v),t=mouth(h)+(inside?.128:0),a=mix(t,tau-t,u)
 let p=skin(a,h,offset)
 let C=inside?.86:1-.317*exp(-5*h)-.39*sm(2.65,4.39,h)+.026*sin(13*a+.31*h)
 if(!inside&&h<.28)p[1]+=.028*cos(15*a)*sm(.28,0,h)
 return [...p,a*1.736,h*.745,C]}
 sheet(m,328,n,at)
 for(let u of [0,1])pathStick(Array.from({length:n+1},(_,i)=>at(u,i/n)),inside?.017:.033,hem)
}
function setupTent(){
 for(let i=0;i<N;i++){
 let a=(i+.5)*angleStep,is3=[1,6,11].includes(i)
 layer(is3?tripod:ribs,()=>{
 let x=sin(a)*R,z=cos(a)*R,l=between(5.456,6.135),f=l/H
 let X=x*(1-f)+.13*cos(a)*f,Z=z*(1-f)+.512*f-.13*sin(a)*f
 stake(is3?smoked:poleWood,x,-.038,z,l,is3?.128:.088,X,Z,between(1,1.67))
 if(i===7||is3)for(let j=0;j<6;j++){let k=.296+j*.021;put('tor',straw,mix(x,X,k/l),k,mix(z,Z,k/l),.144,.144,.146,pi/2,.14,0)}
 })
 }
 layer(tripod,()=>{wrapJoint(0,H,.512,.446,16);for(let j=0;j<4;j++)put('tor',twine,0,4.454,.49,.431,.412,.237,pi/2,.12*j,j*.13)})
 layer(cover,()=>{
 robePanel(.103,1.58,52,rawhide);robePanel(1.58,2.762,34,rawhide);robePanel(2.762,4.247,41,rawhide)
 for(let h of [.116,.861,1.735,2.604,3.494]){
 let t=mouth(h)
 let arc=Array.from({length:271},(_,i)=>{let a=mix(t,tau-t,i/270);return skin(a,h+.054*sin(4*a+h)+.021*sin(13*a),.004)})
 pathStick(arc,h<.23?.022:.009,h<.23?hem:twine)
 }
 for(let j=0;j<4;j++)for(let i=1;i<10-j;i++){
 let a=tau*(i+(j%2?.37:0))/(10-j)
 pathStick(Array.from({length:24},(_,t)=>skin(a+.019*sin(t*.231),.881+j*.861+t*.036,.006)),.008,twine)
 }
 for(let i=0;i<10;i++){
 let y=1.665+i*.112,z=skin(0,y)[2]+.04
 rod(smoked,-.142,y,z,.14,y+.018*sin(i),z,.033)
 for(let u of sides)ball(fiber,u*.049,y,z-.023,.049,.086,.066)
 }
 for(let i=1;i<=21;i++){let a=tau*i/22,r=3.476,p=skin(a,.122)
 stake(log,r*sin(a),-.034,r*cos(a),.263,.061,(r+.08)*sin(a),(r+.08)*cos(a),1.21)
 for(let s of sides)rod(twine,...p,(r+.047)*sin(a)+.03*s,.156,(r+.047)*cos(a),.019)}
 })
 layer(door,()=>{for(let j=0;j<5;j++)put('rod',fawn,-.553+.027*j,.77,2.63+.049*j,.127,1.646,.128,-.576,.052,-.057)
 for(let k of [.41,1.171])wrapJoint(-.517,k,3.231-k*.67,.266,4)})
 layer(lining,()=>{robePanel(.028,1.447,42,fawn,true)
 pathStick(Array.from({length:226},(_,i)=>skin(mix(.32,tau-.32,i/225),1.447,-.277)),.026,smoked)})
 for(let s of sides){
 let panel=group('烟耳与调节杆',flaps)
 wings.push([panel,s]);panel.position.set(0,0,1.006)
 layer(panel,()=>{
 const wing=(u,v)=>{let y=mix(2.78,4.256,v),edge=skin(mouth(y),y)
 return [edge[0]*s+s*u*(.246+.806*v),y+u*(.443+.236*v),edge[2]-1.006+u*(.167+.422*v)-.113*sin(u*pi)*sin(v*pi),u,v,.67+v*.317]}
 sheet(fawn,16,37,wing,s)
 for(let u of [0,1])pathStick(Array.from({length:31},(_,i)=>wing(u,i/30)),.026,hem)
 for(let v of [0,1])pathStick(Array.from({length:13},(_,i)=>wing(i/12,v)),.024,hem)
 let [x,y,z]=wing(1,1);stake(poleWood,3.25*s,-.03,1.461,y+.118,.071,x,z,1.25)
 rod(twine,...wing(1,0).slice(0,3),1.658*s,.01,2.346,.017)
 })
 }
}
function household(){
 blaze(.004,.018,.061,1.093);vapor(0,.34,.061,4.23)
 for(let s of sides){
 place(1.711*s,0,-.538,s*.23,()=>{
 for(let j=0;j<11;j++)put('rod',log,-.549+.109*j,.072,0,.103,2.02,.102,pi/2)
 sheet(robe,37,53,(u,v)=>[(u-.5)*(1.303+.101*sin(13*v)),.146+.04*sin(7*v+u*6)+.016*cos(26*u),2.12*v-1.04+.035*cos(17*u),u,v])
 for(let j=0;j<3;j++)put('cyl',j?fawn:robe,0,.22+j*.055,-.844,.193,.981,.207,0,0,pi/2)
 for(let i of sides)put('tor',twine,i*.283,.282,-.844,.296,.31,.23,0,pi/2)
 ao(0,.009,0,1.855,2.95);fence(0,0,1.046,1.771)
 })
 }
 for(let i=0;i<3;i++){
 let x=(i-1)*.649,z=-2.144+.143*abs(i-1)
 soft(i===1?fawn:rawhide,x,.213,z,.583,.321,.417)
 for(let s of sides){soft(hem,x+.175*s,.218,z,.02,.362,.432);put('tor',twine,x+.17*s,.363,z,.093,.117,.33,.44)}
 soft(hem,x,.287,z+.212,.541,.024,.019)
 fence(x,z,.557,.411);ao(x,0,z,.881,.79)}
 for(let i=0;i<4;i++)rod(log,-.89+i*.11,.062,1.173,-.736+i*.091,.127,.529,.071)
 profile([[0,0],[.124,.014],[.209,.106],[.215,.158],[.188,.156],[.113,.05],[0,.034]],smoked,.898,.014,-.821)
}
function packing(){
 const skins=group('折卷皮面',loads),bundle=group('捆扎长杆',loads),lattice=group('蒙古包格栅原理',loads);parts.push(skins,bundle,lattice)
 layer(skins,()=>{for(let i=0;i<3;i++){
 put('cyl',i===2?fawn:rawhide,.054,.187+i*.153,.694,.372,1.61,.397,0,0,pi/2)}
 for(let x of [-.51,.493])for(let k=0;k<4;k++)put('tor',hem,x+.021*k,.336,.693,.698,.437,.222,0,pi/2)})
 layer(bundle,()=>{for(let i=0;i<15;i++)put('cyl',i%3?poleWood:smoked,0,.071+.091*floor(i/5),-.563+.095*(i%5),.087,between(6.93,7.16),.087,0,0,pi/2)
 for(let x of [-2.141,0,2.141])for(let k=0;k<6;k++)put('tor',twine,x+k*.021,.176,-.368,.429,.627,.183,0,pi/2)})
 layer(lattice,()=>{for(let i=0;i<12;i++)for(let s of sides){
 rod(log,-2.276+i*.298,.04,-.147*s,-2.276+i*.298+1.19*s,1.91,-.147*s,.062)}
 for(let i=0;i<8;i++)for(let j=0;j<7;j++)rod(twine,-1.072+i*.298+.149*(j%2),.273+j*.234,-.158,-1.072+i*.298+.149*(j%2),.273+j*.234,.158,.042)
 for(let i=0;i<12;i++)put('cyl',wood,0,.053+floor(i/6)*.08,.628+.082*(i%6),.072,3.113,.072,0,0,pi/2)})
 loads.visible=false
}
function build(){
 setupTent();packing()
 layer(stageFloor,()=>patch(0,0,4.76,4.977,1.022,.006))
 layer(fittings,household)
 layer(outside,()=>{
 field('withered_grass',134,6,1.953,0xeed4a9)
 for(let i=0;i<292;i++){let a=rand()*tau,r=between(4.21,11.982),x=sin(a)*r,z=cos(a)*r
 if(z>2&&abs(x)<1.013)continue
 natural('M01',1+i%2,x,-.095,z,between(.69,2.07),pick([0xeeca89,0xe1b458,0xc6ad5c]),between(1,2.6))}
 for(let i=0;i<310;i++){let a=rand()*tau,r=between(4.491,13.399),x=sin(a)*r,z=cos(a)*r
 if(z>2&&abs(x)<1.013)continue
 for(let j=0;j<16;j++){let X=x+between(-.317,.323),Z=z+between(-.32,.32),h=between(.176,.718)
 rod(j%4?straw:ochre,X,-.054,Z,X+.083,h,Z+.044,.006)
 put('leaf',warm,X+.106,h,Z+.062,.023,.142,.024,.16,0,-.314,between(.57,1.477))}}
 chips(0,.006,2.684,5.812,2.348,91)
 })
 localLight(.04,.831,.057,14,5.471,3.18);localLight(.138,2.711,.404,3.732,5.1,1.367)
}

