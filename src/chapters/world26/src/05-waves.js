// Coastal sites share the water and hand-set masonry tools. Roofs are separate.
function tide(grey){
 let sea=new T.ShaderMaterial({side:T.DoubleSide,uniforms:{clock:time,dusk:coastTime,deep:{value:new T.Color(grey?0x285a75:0x10777e)},air:envMat.uniforms.horizon},
 vertexShader:`varying vec3 p;uniform float clock;
 void main(){p=position; p.y+=.066*sin(.46*p.x+.81*p.z+clock)+.048*cos(.19*p.x-1.03*p.z+clock*.88);
 gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,
 fragmentShader:`varying vec3 p;uniform vec3 deep,air;uniform float clock,dusk;
 float chop(vec2 v,float q){return sin(v.y+2.3*sin(v.x*.67+q))+.5*cos(2.4*v.x+3.3*sin(v.y*.8-q));}
 void main(){vec2 u=p.xz*vec2(.84,2.91);float t=clock*.81;
 float d=length(cameraPosition-p);float w=chop(u,t)+.53*chop(u*2.76,-t)+.31*chop(u*7.6,t)+.21*chop(u*12.7,t);
 vec3 col=mix(deep,vec3(.089,.325,.352),.42+.12*w);
 col*=dusk>1.5?.115:(dusk>.5?.58:1.);
 float f=1.-max(.0,(cameraPosition.y-p.y)/d);
 col=mix(col,air,.32*pow(f,4.)+.54*smoothstep(55.,186.,d));
 float crest=smoothstep(1.92,2.51,w)*.36;
 col+=air*crest*(1.-smoothstep(52.,91.,d));
 gl_FragColor=vec4(col,1.);}`})
 let ocean=mesh(grid(152,152,(u,v)=>[(u-.5)*344,-1.867,(.5-v)*344]),sea);ocean.castShadow=false
 let soil=normalM(surface('M14',grey?0xfceac5:0xd1c6ab,1,1,1.13));soil.vertexColors=true
 let land=mesh(grid(181,161,(u,v)=>{
 let x=mix(-63,29,u),z=mix(65,-26,v),k=sm(10,21,-z+sin(.53*x)+.6*cos(.39*z))+sm(11,21,x+.91*sin(z))
 let d=sm(14,30,max(abs(x),z))*(.27+.54*sin(z*.33)+.44*sin(.24*x+.167*z)+.243*cos(z*.41+x*.37))
 return [x,-.035-3.37*k+d,z,x/3.24,z/3.24,.824+.13*sin(x*.88+sin(z))+.14*cos(z*.82+.991*x)]}),soil)
 land.castShadow=false
 const island=mat(grey?0x617477:0x65776a,{side:T.DoubleSide})
 for(let j=0;j<11;j++){
 let a=-2.81+j*.543,r=between(75,154),w=between(16,81),h=between(4,19)
 let g=mesh(grid(73,18,(u,v)=>{
 let t=tau*u,R=sin(v*pi)*(.76+.204*cos(3*t+j)+.109*cos(t*8)+.06*sin(t*23+v*6))
 return [cos(t)*R*w,-2.2+h*cos(v*pi)+1.2*sin(R*11+j)+.416*cos(t*16)*R,sin(t)*R*w*.43]}),island,r*sin(a),0,-r*cos(a))
 g.rotation.y=-a;g.castShadow=false}
 for(let i=0;i<565;i++){
 let x=between(-34,21),z=between(-21.5,-8.77)
 if(i%3===1){x=between(10,21);z=between(-19,28)}
 let r=between(.387,2.19),Y=-.267-1.73*sm(10,18,max(x,-z))
 put('rock',stoneface,x,Y,z,r*1.62,r,r*1.49,rand(),rand()*tau,rand(),between(.71,1.33))}
 for(let j=0;j<95;j++){let x=between(-24,12),z=between(-9.05,22)
 if(x> -6.41&&x<6.57&&z> -3.75&&z<10.85)continue
 grassBed(x,z,between(.51,1.69),16)
 if(j%2===0)natural('M01',1+j%3%2,x,-.064,z,between(.64,1.7),grey?0xcacd70:0x9baf56,1.31)}
 for(let j=0;j<14;j++)tree(-between(10.8,17.5),between(-6.07,17.6),between(3.14,7.93),true)
 for(let j=0;j<10;j++)tree(between(-11,9),between(14,18),between(2.62,5.73))
 const fieldBlades=stalkBatch()
 for(let j=0;j<346;j++){
 let x=between(-16,11),z=between(-10,14)
 if(abs(x)<6.07&&z> -3.52&&z<10.416||abs(x)<1.4||sin(.69*x+cos(z*.784))+.56*sin(z*1.878)<-.762)continue
 for(let i=0;i<174;i++){let t=rand()*tau,d=1.7*sqrt(rand()),X=x+sin(t)*d,Z=z+cos(t)*d,y=between(.086,.421)*(1-d*.29)
 let dx=between(-.087,.247),dz=between(-.137,.136)
 fieldBlades.add([X,-.074,Z],[X+.32*dx,y*.76,Z+.21*dz],[X+dx,y,Z+dz],cos(t),sin(t),between(.006,.024),pick(grey?[0xb39451,0x8a712e,0x697331,0x9e9b45]:[0x4e6328,0x889338,0xa6a742,0x385c29]))}
 }
 fieldBlades.finish()
}
// Build courses around actual openings. Every face has a cut stone skin, including the reveal.
function mason(long){
 dayStone.color.setRGB(...(long?[2.66,3.92,6.02]:[2.11,2.56,3.21]))
 let family=Array.from({length:9},(_,k)=>{
 let g=new RoundedBoxGeometry(1,1,1,1,long?.049:.092),p=g.attributes.position
 for(let i=0;i<p.count;i++){
 let x=p.getX(i),y=p.getY(i),z=p.getZ(i),A=long?.023:.064
 p.setXYZ(i,x+A*(sin(4*y+3*z+k)+.21*sin(21*z+k)),y+.58*A*cos(5*x+z+k),z+A*(sin(5*y+4*x+k)+.257*cos(24*x+k)))}
 g.computeVertexNormals();return g})
 let palette=long?[0xe1ded5,0xc4c8c3,0xb2b7bf,0xe3d5bc,0xc9b6aa,0xfff3d9,0xb5b6b9]:[0xc1b69f,0xffdc93,0xfad8a1,0xfbf3d4,0xb0a99d,0xbda68e,0xffffff]
 let joint=surface('daub_wall',long?0x605950:0x7b684f,.83,.68,1.1)
 function range(L,R,z,y,h,d,n){
 let x=L
 while(x<R-.001){
 let w=between(.9,2.17)*h*(long?1.83:1.19)
 if(x+w>R-h*.89)w=R-x
 put(pick(family),dayStone,x+w*.5,y,z+between(-.014,.014),w-.004,h*.983,d*between(.977,1.069),between(-.011,.011),between(-.02,.02),between(-.019,.019),new T.Color(pick(palette)).multiplyScalar(between(.93,1.58)))
 x+=w}
 }
 return function wall(l,r,z,base,top,d,holes=[],n=9){
 let marks=new Set([base,top])
 for(let [L,R,B,H] of holes){marks.add(B);marks.add(H)}
 let a=[...marks].sort((a,b)=>a-b)
 for(let i=1;i<a.length;i++){
 let lo=a[i-1],hi=a[i],N=max(1,Math.round((hi-lo)*n/(top-base))),h=(hi-lo)/N,X=l
 for(let [L,R,B,H] of [...holes,[r,r,base,top]]){
 if(B>=hi||H<=lo)continue
 if(L>X){
 box(joint,(L+X)/2,(hi+lo)/2,z,max(.016,L-X-.109),max(.035,hi-lo-.045),d*.815)
 for(let j=0;j<N;j++)range(X,L,z,lo+(j+.5)*h,h,d,n)}
 X=R}
 }
 }
}
function windowFrame(x,z,b,h,w,deep,stone=false){
 let sill=stone?dayStone:wood
 for(let s of sides){
 for(let y of [b-.013,b+h+.016])soft(sill,x,y,z+s*.105,w+.267,.138,deep-.024,1.22)
 box(sill,x+s*(w/2-.014),b+h/2,z,stone?.125:.096,h,deep+.035)
 }
 let n=stone?4:10
 for(let j=1;j<n;j++)box(stone?dayStone:heartWood,x+(j/n-.5)*w,b+h*.5,z+.056,stone?.073:.029,h,.072)
 if(!stone){
 for(let i=0;i<5;i++)box(heartWood,x,b+(.15+i*.175)*h,z+.065,w,.027,.038)
 for(let j=0;j<5;j++)box(log,x+(j-2)*w*.2,b+h*.5,z+.097,.049,h,.044)
 for(let s of sides){
 for(let j=0;j<4;j++)box(ashWood,x+s*(w/2+.112+j*.143),b+.5*h,z+deep*.5+.062,.139,h*.92,.044,0,0,0,between(.76,1.31))
 for(let q of [.17,.82])box(wood,x+s*(w/2+.319),b+q*h,z+deep*.5+.089,.56,.061,.033)
 }}
}
function fishProps(x,z,w,rot=0){
 place(x,0,z,rot,()=>{
 for(let s of sides){barkPost(s*.5*w,0,.012,2.11,.106,ashWood);wrapJoint(s*.5*w,1.774,0,.13,7)}
 net(0,.521,0,w,1.387);fence(0,.131,w,.43)
 bin(-.26*w,.018,.69,.71,.488)
 for(let i=0;i<5;i++)put('tor',twine,w*.268,.041+.05*i,.74,.626-.031*i,.58,.5,pi/2,.23*i)
 ao(w*.268,.01,.74,1,.87);fence(w*.268,.74,.53,.59)
 })
}
function stove(x,z,sw){
 place(x,.134,z,sw,()=>{
 soft(adobe,0,.345,0,1.49,.698,.96)
 for(let s of sides)soft(dayStone,.535*s,.361,.484,.347,.691,.097)
 soft(ink,0,.332,.495,.562,.409,.062);soft(charcoal,0,.324,.538,.446,.326,.028)
 for(let j=0;j<5;j++)rod(j%2?coal:log,-.177+j*.086,.215,.533,between(-.226,.26),between(.193,.258),between(.671,.889),.069)
 soft(stoneface,0,.724,0,1.595,.098,1.014)
 put('ball',charcoal,-.192,.789,0,.842,.326,.851)
 post(wood,-.192,.94,0,.762,.052);post(board,-.192,.994,0,.111,.085)
 vessel(.533,.772,.111,.21,3,glaze);fence(0,.148,1.538,1.259);ao(0,0,.149,2.32,1.68)
 })
 localLight(x,.56,z+.46,2.93,3.06,.64)
}
function cupboard(x,z,w,h,turn=0){
 place(x,.13,z,turn,()=>{rack(0,0,0,w,h,.49,4)
 for(let i=0;i<4;i++)for(let j=0;j<4;j++){
 let X=(j-1.5)*w/4,Y=.167+(h-.213)*i/3
 if(i===0&&j===1)continue
 vessel(X,Y,0,between(.154,.319),j%2===0?3:1,pick([glaze,limestone,buff,burnt]),false)}
 })
}
function lantern(x,y,z,h){
 let paper=luminous(0xc16135,0xff8838,1.2)
 rod(log,x,h,z,x,y+.138,z,.03)
 put('ball',paper,x,y,z,.338,.396,.338)
 for(let j=0;j<8;j++){let r=j*pi*.25
 for(let k=0;k<6;k++){let p=i=>[x+.17*cos(r)*sin(pi*i/6),y+.2*cos(pi*i/6),z+.17*sin(r)*sin(pi*i/6)]
 rod(heartWood,...p(k),...p(k+1),.012)}}
 for(let s of sides)post(wood,x,y+s*.184,z,.177,.041)
 localLight(x,y-.06,z+.146,6.17,4.56,.27)
}
function interiorTable(x,z){
 bench(x,.131,z,1.38,.816,.711,heartWood)
 for(let s of sides){bench(x+s*.948,.13,z,.435,.461,.399);vessel(x+s*.476,.84,z,.147,3,limestone)}
 vessel(x-.019,.844,z-.145,.246,2,glaze);lampAt(x+.22,.84,z+.184,2.79)
}
function coastYard(flag,grey){
 for(let j=0;j<15;j++)for(let i=-1;i<=1;i++)
 put('soft',flag,i*.53+between(-.012,.012),.017,3.068+j*.475,.526,.096,.48,0,between(-.02,.02),0,between(.72,1.17))
 for(let j=0;j<79;j++){
 let x=pick(sides)*between(.935,5.9),z=between(3.33,9.48)
 put('rock',dayStone,x,.002,z,between(.047,.291),.062,between(.072,.201),rand()*.2,rand()*tau,.1,between(.52,1.28))}
 for(let s of sides){grassBed(5.65*s,5.21,1.011,41);grassBed(5.19*s,8.868,.85,37)}
}