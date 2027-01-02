// Reusable planting and household props. Positions in metres, y=0 at the threshold.
const pavers=surface('bj_flagstone',0xfff5df,2.17,2.12,.71),creamPot=mat(0xd9c59a,{roughness:.38}),leafGreen=mat(0x597631)
function paths(x,z,w,d,ny,top=0,m=pavers){
 let h=d/ny;for(let j=0;j<ny;j++){
 let a=-w/2
 while(a<w/2-.01){
 let b=min(w/2,a+between(.392,1.025));if(b>w/2-.24)b=w/2
 box(m,x+(a+b)/2,top-.056+between(-.003,.003),z-d/2+h*(j+.5),b-a-.012,.11,h-.012,0,0,0,between(.73,1.32))
 a=b}}
}
function wildflowers(x,y,z,r,n,colors=[0xbc3935,0xce6658,0xffe7c7]){
 for(let j=0;j<n;j++){
 let a=2.4*j,t=sqrt(rand())*r,X=x+t*cos(a),Z=z+t*sin(a),Y=y+between(.169,.431),C=new T.Color(pick(colors))
 rod(leafGreen,x+.35*t*cos(a),y,z+.35*t*sin(a),X,Y,Z,.01)
 for(let k=0;k<4;k++)put('leaf',leafGreen,X+.054*sin(a+k*1.71),Y-.065-.033*k,Z+.042*cos(a+k*1.71),.084,.047,.154,.293,a+k*1.71,0,between(.54,1.08))
 for(let k=0;k<5;k++)put('leaf',warm,X+.029*sin(1.257*k),Y+.013*sin(a-k),Z+.029*cos(1.257*k),.065,.043,.074,.35,a,k,C)
 ball(ochre,X,Y+.022,Z,.035)
 }}
function potFlowers(x,y,z,h){
 vessel(x,y,z,h,2,sunClay);post(ink,x,y+h-.028,z,h*.384,.032);wildflowers(x,y+h-.028,z,h*.51,13);ao(x,y,z,h*1.45,h*1.45)
 if(y<.32)fence(x,z,h*.61,h*.61)
}
function understory(x,z,r,n,col=0xa8a251,fern=false){
 grassBed(x,z,r,n)
 for(let i=0;i<n*.43;i++){
 let a=rand()*tau,q=r*sqrt(rand())
 natural(fern&&i%3===1?'M06':'M01',1+i%2,x+cos(a)*q,-.046,z+sin(a)*q,between(.57,1.25),col,1.1)
 }}
function shelfPots(x,y,z,w,n,scale=.29){
 for(let j=0;j<n;j++){let X=x+w*((.5+j)/n-.5);vessel(X,y,z,between(.74,1.19)*scale,j%3,pick([glaze,creamPot,clay,bronze,creamPot]),j%4===0)}
}
function tableSet(x,y,z,w,d){
 bench(x,y,z,w,d,.81,grainWood);let u=y+.81
 vessel(x+.24*w,u,z,.376,1,glaze,true)
 for(let s of sides){vessel(x+s*.16*w,u,z+d*.274,.127,3,creamPot);rod(wood,x+s*.16*w+.137,u+.022,z+.161,x+s*.16*w+.166,u+.033,z+.341,.016)}
 vessel(x-.16*w,u,z-.131,.179,3,creamPot,true)
 for(let j=0;j<9;j++)ball(j%3?ochre:rust,x-.16*w+sin(j*2.4)*.089,u+.176+.037*cos(j*4),z-.131+cos(j*2.4)*.088,.083,.089,.096)
 lampAt(x-.38*w,u,z-.216,4)
}
function rusticChair(x,y,z,rot=0){
 place(x,y,z,rot,()=>{
 bench(0,0,0,.461,.432,.455,smoked);box(weave,0,.461,0,.413,.018,.396)
 for(let s of sides)post(smoked,.198*s,.683,-.185,.045,.58)
 for(let i=0;i<3;i++)box(heartWood,0,.912-.122*i,-.184,.415,.072,.029)
 })}
function smoothBed(x,y,z,w,d,b){
 bench(x,y,z,w,d,.4);soft(warm,x,y+.46,z,w,.145,d)
 for(let i=0;i<2;i++)soft(creamPot,x+(i-.5)*w*.46,y+.57,z-d*.343,w*.404,.135,.372)
 soft(b,x,y+.564,z+d*.133,w+.033,.096,d*.663)
 for(let s of sides){box(b,x+s*w*.498,y+.436,z+d*.133,.057,.294,d*.649)
 for(let j=0;j<2;j++)box(warm,x,y+.615,z+d*(.328+.043*j),w,.014,.027)}
 for(let s of sides)post(wood,x+s*w*.475,y+.44,z-d*.473,.097,.896)
 for(let j=0;j<6;j++)box(heartWood,x+w*(j-2.5)/6,y+.601,z-d*.472,w*.165,.513,.072)
}