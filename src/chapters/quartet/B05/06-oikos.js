const focusPoint=vec(0,2,0),shadowSpan=16,fogValue=.0085,hills=[0x99936b,0xb4a788,0x708889]
const house=group('Oikos.5 · 原院宅'),stoa=group('柱廊'),tiles=group('三翼陶瓦'),living=group('家庭作坊'),floorTop=group('后室楼盖'),passage=group('门道')
let paths
const colorMap=map('daub_wall_diff'),rockMap=map('fc_rock_diff'),woodMap=map('timber_diff')
function attic(portrait){
 const m=mat(0xffffff,{side:T.DoubleSide,flatShading:!portrait})
 m.customProgramCacheKey=()=>portrait?'atticTouch':'attic'
 m.onBeforeCompile=s=>{
 const vary='varying vec4 greek;varying float baked;varying vec3 qlocal;\n'
 s.uniforms.rockMap={value:rockMap};s.uniforms.woodMap={value:woodMap};s.uniforms.dustMap={value:colorMap}
 s.vertexShader='attribute vec4 pigment;attribute float shade;'+vary+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n greek=pigment;baked=shade;qlocal=position;')
 s.fragmentShader='uniform sampler2D dustMap,rockMap,woodMap;'+vary+s.fragmentShader.replace('#include <color_fragment>',`
 vec3 sideN=abs(normalize(cross(dFdx(qlocal),dFdy(qlocal))+vec3(.0000001)));
 vec2 slab=sideN.y>.67?qlocal.xz:vec2(sideN.x>sideN.z?qlocal.z:qlocal.x,qlocal.y);
 float plaster=texture2D(dustMap,slab*.49).r;
 float grain=texture2D(rockMap,slab*1.26).r;
 float wd=texture2D(woodMap,slab*vec2(.52,1.41)).r;
 float t=floor(greek.a*255.+.5);
 vec3 base=pow(greek.rgb,vec3(2.17));
 float d=t==5.?.58+.89*wd:t==1.?.61+.73*grain:t==2.?.63+.54*plaster+.26*grain:.788+.37*plaster+.096*grain;
 if(t==2.)base=mix(base,vec3(.894,.78,.61),.51);
 if(t==6.)d*=.55+.87*grain;
 diffuseColor.rgb=base*d*(.26+.8*baked)*mix(1.,.63,(1.-smoothstep(.11,.64,qlocal.y))*(1.-sideN.y)*.77);
 `)
 };return m
}
async function loadHouse(){
 let [{meshes,pal},take]=await packed('oikos'),basic=attic(false),faces=attic(true)
 for(let {k,n,nf,lo,span,pose:[x,z,y,a,X,Z,Y]} of meshes){
 let v=new Uint16Array(take(n*8).slice().buffer),idx=new Uint16Array(take(nf*6).slice().buffer),occ=take(n).slice(),c=new Uint8Array(n*4),p=new Float32Array(3*n)
 for(let i=0;i<n;i++){let u=j=>lo[j]+span[j]*v[4*i+j]/65535,l=u(0)*X,h=u(1)*Z
 p.set([x+l*cos(a)-h*sin(a),y+u(2)*Y,-z-l*sin(a)-h*cos(a)],3*i);c.set(pal[v[i*4+3]],4*i)}
 if(k!=='Oikos.5'){let o=mesh(geometry(p,idx,c,occ),k.startsWith('Attic')?faces:basic,0,0,0,living);if(k.includes('pottery bench'))o.position.x=.825;o.name=k;continue}
 // Only the planar infill shells and side trims that cross the three door openings are cut.
 // Vertex ranges are pinned to the exact ultra mesh in source/origins.json.
 if(n!==15145||nf!==13350)throw Error('雅典院宅版本不符')
 const buckets=new Map()
 for(let i=0;i<idx.length;i+=3){
 let t=[idx[i],idx[i+1],idx[i+2]],j=min(...t),z=t.map(o=>p[o*3+2]),mid=z.reduce((a,b)=>a+b)/3
 if([216,9492,9796].some(v=>j>=v&&j<v+8))continue
 if((j>=32&&j<56||j>=9388&&j<9412)&&max(...z)-min(...z)>.4&&max(...t.map(o=>p[o*3+1]))-min(...t.map(o=>p[o*3+1]))<.002)continue
 if((j>=24&&j<56&&mid> -2.4||j>=9380&&j<9412)&&max(...z)-min(...z)<.01)continue
 let b=j>=12983&&j<13991?stoa:j>=1352&&j<6442||j>=6666&&j<9380||j>=10052&&j<12983?tiles:house
 if(!buckets.has(b))buckets.set(b,[]);buckets.get(b).push(...t)
 }
 for(let i=0;i<n;i++){
 if(i<8)p[3*i+1]=max(p[3*i+1],-.19)
 let which=i>=216&&i<352?[216,1.86,-2.15]:i>=9492&&i<9628?[9492,1.83,6.4]:i>=9796&&i<9932?[9796,1.83,3.1]:null
 if(which){let [j,x,z]=which,r=i-j
 if(r>=8&&r<56||r>=80&&r<104||r>=112&&r<136){
 let dx=p[i*3]-x,side=dx>0?1:-1,b=(z>5?-1:1)
 if(z<0)b=-1
 p[i*3]=x+side*(.648+.21*(.685-abs(dx)))+side*(p[i*3+2]-z)*b
 p[i*3+2]=z+b*(.677-abs(dx))}}
 }
 for(let [g,I] of buckets){let o=mesh(geometry(p.slice(),new Uint16Array(I),c.slice(),occ.slice()),basic,0,0,0,g);o.name=k+' · '+g.name}
}
}
function build(){
 landscape(0,0,16,32)
 layer(outside,()=>{chips(0,-.027,7.831,14,2.71,221)
 for(let j=0;j<9;j++){let x=between(-7.3,7.4)
 if(abs(x-1.83)>1.5)naturalGrass(x,between(7.23,7.727))}
 for(let s of sides){for(let i=0;i<4;i++)tree(s*(9+rand()*3),-6+i*4,between(4,6),false)}})
 // Continue the retained front/back walls to the door frames; original lintels and opened leaves remain.
 layer(house,()=>{
 for(let [l,r,x,z,h] of [[-3.21,6.86,1.83,6.39,3.37],[-3.21,6.86,1.83,3.12,3.37],[-7.44,7.44,1.86,-2.17,6.51]]){
 for(let [u,v] of [[l,x-.61],[x+.61,r]]){
 let cx=(u+v)/2,d=v-u
 box(wash,cx,h/2,z,d,h,.241)
 box(limestone,cx,.313,z,d,.62,.274)
 box(ochre,cx,.679,z,d,.067,.301)
 }
 box(wash,x,(h+2.45)/2,z,1.244,h-2.45,.24)
 }
 for(let x of [.797,2.882]){box(wash,x,1.61,4.76,.198,3.156,3.22);box(rust,x,.465,4.76,.207,.75,3.26);fence(x,4.76,.23,3.22)}
 for(let x of [-3.412,4.58]){box(wash,x,1.71,-4.36,.21,3.28,4.376);box(rust,x,.498,-4.36,.25,.79,4.376)}
 box(rust,.56,.5,-6.483,7.939,.814,.066)
 for(let y of [.87,1.007])box(ochre,.56,y,-6.432,7.929,.031,.05)
 })
 layer(floorTop,()=>{
 box(board,.6,3.378,-4.42,8.14,.13,4.34)
 for(let j=0;j<11;j++)box(log,-3.16+j*.74,3.201,-4.394,.154,.209,4.379)
 for(let j=0;j<6;j++)box(log,1.83,2.96,3.39+j*.543,2.186,.189,.157)})
 layer(fittings,()=>{
 for(let [x,z,h] of [[5.148,2.56,.99],[5.97,2.42,.79],[4.42,2.36,.687],[6.45,1.66,.492]])vessel(x,.114,z,h,1,x>5.8?burnt:rust,true)
 bench(5.953,.113,-1.454,1.672,.682,.644);bin(5.446,.761,-1.413,.48,.456,true);vessel(6.229,.761,-1.396,.51,1,clay,true)
 lampAt(5.91,.77,-1.349,9)
 
 for(let x of [-1.83,2.963]){
 bench(x,.132,-5.73,2.172,.937,.428,wood)
 soft(weave,x,.628,-5.73,2.139,.136,.891)
 soft(x>0?rust:lapis,x+.755,.764,-5.728,.421,.196,.784)
 for(let s of sides)box(ochre,x-.565+s*.063,.705,-5.73,.035,.016,.887)}
 carpet(.22,.113,-4.229,3.244,1.72,[rust,warm,ink])
 bench(-.248,.158,-4.414,1.346,.693,.427,board);oil(-.628,.587,-4.345);vessel(.018,.587,-4.39,.236,0,ink,true);vessel(-.226,.588,-4.213,.117,3,rust)
 for(let [x,z,h] of [[-2.89,-3.006,.82],[-2.37,-2.887,.453],[-2.754,-3.699,.627],[3.812,-3.65,.795],[3.62,-2.979,.549]])vessel(x,.124,z,h,1,x>0?burnt:rust,true)
 bench(.698,.126,-6.049,.632,.539,.67);lampAt(.68,.8,-6.05,7.6)
 })
 localLight(.65,2.25,-4.17,3,6,5.5);localLight(1.83,1.8,4.59,2.75,4,1.3)
 paths=[teachingLine(flatPath([[1.83,8.29],[1.83,2.78],[2.19,1.87],[2.264,.236],[1.91,-1.26],[1.89,-3.56],[1.164,-4.54]],()=>.409),'穿堂入室',.105),teachingLine(flatPath([[-1.2,.657],[-.242,.854],[.39,1.32],[.466,1.958],[.217,2.16]],()=>.352),'井边到织机',.092)]
}
function naturalGrass(x,z){for(let j=0;j<16;j++)put('leaf',sap,x+rand()*.36,.076,z,.026,rand()*.29,.012,.31,rand()*pi,rand())}
const isStreet=(x,z)=>z>6.8||abs(x)>7.52||z< -6.61
function eye(){return 1.572}
function walkHeight(x,z){return isStreet(x,z)&&!(abs(x-1.83)<.91&&z<7&&z>6.5)?-.03:abs(x-1.85)<.9&&[6.58,2.93,-1.99].some(w=>abs(w-z)<.32)?.247:.117}
function free(x,z){
 if(abs(x)>11.92||abs(z)>12.57||!clearPath(x,z))return false
 if(abs(x)>7.891||z>7.121||z< -7.133)return true
 if(z>2.607)return abs(x-1.83)<.367
 if(z< -2.513)return x> -3.074&&x<4.28&&z> -6.144
 if(z< -1.565)return abs(x-1.865)<.371
 return x> -3.051&&x<6.833&&!(abs(z+.576)<.302&&abs(abs(x)-1.927)>.658&&abs(x)<3.17)&&hyp(x-1.54,z-1.36)>.66&&hyp(x-1.14,z-.55)>.453&&!(x>2.55&&x<4.02&&z<-.405&&z> -1.46)&&!(z>.378&&x<-.695&&x> -2.894)&&!(x<-.35&&z>1.946)}
function where(x,z){return z>6.81?'巷道':z>2.89?'门道':z>-.38?'庭院':z> -2.197?'柱廊':'后室'}
function restoreHouse(){for(let g of [house,stoa,tiles,living,floorTop,fittings]){g.visible=true;g.position.y=0}paths.forEach(l=>l.g.visible=false)}
function updateLab(){cleanStudy()
 if(!mode){tiles.position.y=val*4;tiles.visible=val<.97;stoa.position.y=2.4*val;floorTop.visible=!alternate;note(fraction())}
 if(mode===1){section('x',.22+val*3.48,-1);if(alternate)hideGroups(tiles,floorTop);note((.22+val*3.48).toFixed(1)+' 米')}
 if(mode===2){hideGroups(tiles,floorTop);section('y',1.97,-1);distanceOn(paths[+alternate])}}
const initial=[.48,.51,.37],useOrtho=()=>false
function labPose(){return fitStudy([[11,17.1,14.6,0,4,0,57],[14,5.57,1.04,0,2.11,0,62],alternate?[.6,9.48,2,.4,0,.31,45]:[1.57,18,4.64,.32,.11,.46,53]][mode],31)}
function tags(){return mode===2?[['街门',1.83,.51,6.56],['井栏',1.538,.82,1.38],['织机',-2.217,1.78,1.49],['后室',1.411,.757,-4.18]]:[['柱廊',0,2.91+stoa.position.y,-.585],['街门',1.86,1.89,6.63],['后室',-.62,1.465,-4.33],['井栏',1.541,.61,1.398]]}
