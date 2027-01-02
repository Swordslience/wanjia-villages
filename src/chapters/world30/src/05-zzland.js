// Scaled terrain well outside the walkable area. Seed isolation keeps furniture independent of scattering.
function folds(height,colors,near=24){
 const save=seed
 for(let j=0;j<3;j++){
 let g=grid(351,40,(u,v)=>{
 let a=u*tau,d=near+j*16+28*v+3.2*cos(a*8+j)+1.14*sin(a*23+v*3),b=a+1.55*j
 let q=(.47+j*.334)*height,crest=1+.238*sin(b*4)+.233*cos(6*b)+.065*sin(33*b)+.041*cos(b*87)
 return [d*sin(a),-2.086+q*v**1.69*crest+.8*cos(v*6+a*14)+.249*sin(v*8+a*77),d*cos(a),u*19,v*4,v]
 })
 let P=g.attributes.position,C=g.attributes.color
 for(let i=0;i<P.count;i++){let x=P.getX(i),z=P.getZ(i),d=P.getY(i);
 let l=(.842+.26*C.getX(i))*(.892+.087*sin(x*.61+d)+.082*cos(z*.78+x*.152)+.057*sin(x*3+z))
 C.setXYZ(i,l,l,l)}
 g.computeVertexNormals()
 let m=mat(colors[j],{roughness:1,side:T.DoubleSide,vertexColors:true})
 mesh(g,m).castShadow=false
 }
 seed=save
}
function dryRock(x,z,w,h,d,carry=false){
 put('rock',dayStone,x,h*.293,z,w,h,d,.192,rand()*tau,.183,between(1.221,2.401))
 if(carry)fence(x,z,w*.777,d*.777)
}
function savanna(wet,near=14){
 let save=seed
 for(let j=0;j<55;j++){
 let a=tau*j/55,d=near+between(1,15),x=d*sin(a),z=d*cos(a)
 if(z>1&&abs(x)<15)continue
 if(wet)tree(x,z,between(5.52,12.24),false)
 else if(j%5===0)tree(x,z,between(3.34,5.21),false)
 else dryRock(x,z,between(.51,2.418),between(.27,1.017),between(.814,2.01))
 }
 seed=save
}
function yardTrack(x,z,w,d,base=0xdac490){
 let m=surface('M14',base,1,1,.691)
 sheet(m,28,88,(u,v)=>[x+(u-.5)*(w+.24*sin(v*33)+.089*cos(83*v))+.19*sin(v*5),-.022-.055*sm(.424,.499,abs(u-.5)),z-d*(v-.5),u*w/2,v*d/2,.911+.118*cos(u*7+v*14)])
 chips(x,-.021,z,w,d,Math.round(w*d*8))
}
function knot(x,y,z,r,tilt=0){
 for(let j=-2;j<=2;j++)put('tor',j===0?ropeFiber:twine,x,y+j*.017,z,r,r,.211,pi/2+tilt+.097*cos(j),0,.156*sin(j))
}
function ropeLoop(X,Y,Z,sx,sy,sz,angle=0,m=ropeFiber){
 put('tor',m,X,Y,Z,sx,sy,sz,0,angle)
}
function trailPalm(x,z,h){palm(x,-.098,z,h);fence(x,z,.32,.32);understory(x,z,1.14,7,0x91a363)}
function basketGroup(x,y,z){
 bin(x,y,z,.571,.595,true)
 vessel(x+.463,y,z+.022,.381,2,burnt,true)
 vessel(x+.163,y,z+.388,.142,3,buff)
 fence(x+.119,z+.043,.891,.671)
}
function bedroll(x,y,z,w,d,palette){
 carpet(x,y,z,w,d,palette)
 put('cyl',weave,x,y+.166,z-d*.404,.244,w*.861,.244,0,0,pi/2)
 for(let a of sides)put('tor',palette[0],x+w*a*.242,y+.166,z-d*.404,.274,.274,.271,0,pi/2)
}
function hideParts(...gs){for(let g of gs)g.visible=false}
function samples(n,f){return Array.from({length:n+1},(_,i)=>f(i/n,i))}
function cropField(tex,x,z,w,d,y){
 let ground=surface(tex,0xc9b790,1.9,1.67,.51)
 box(ground,x,y-.078,z,w,.156,d)
}
function dampEarth(m,x,z,r,top){
 post(m,x,top-.099,z,2*r,.198)
 ao(x,top,z,r*2.037,r*2.129)
}
function ribbons(shaft,w,h,z,N,angle=0){
 place(0,0,z,angle,()=>{
 for(let j=0;j<=N;j++){
 let x=w*(j/N-.5)
 rod(shaft,x,.08,0,x+sin(j)*.013,h,.012*cos(j*.5),w/N*.96,'rod',between(.78,1.25))}
 for(let y of [.24,h*.54,h-.115])for(let d of [-1,1])rod(twine,-w/2,y,d*.048,w/2,y,d*.048,.032)
 })
}