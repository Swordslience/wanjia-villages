// Z points to the south entrance. Dimensions in metres. The bay count includes shared circulation.
const spec={R:36.5,bays:72,levels:[0,3.62,6.62,9.62,12.92],thickness:[1.5,1.3,1.1,.9],deck:29.35,face:31,stairs:[9,27,45,63],gates:[0,18,54],inner:[[40,25.9,19.24,5.75],[32,16.47,8.48,4.34]],sample:8}
const D=TA/spec.bays,Y=spec.levels,A=spec.sample*D,dist=Math.hypot,ang=(x,z)=>Math.atan2(x,z),wrap=a=>Math.atan2(sin(a),cos(a)),polar=(a,r,x=0)=>[r*sin(a)+x*cos(a),r*cos(a)-x*sin(a)],at=(a,x,y,r)=>[x*cos(a)+r*sin(a),y,r*cos(a)-x*sin(a)]
const mud=pbr('M21',1.17,.92,.9),boards=pbr('M19',1.8,.56,.82),lime=pbr('M21',1.15,.32,.9),pave=pbr('bj_flagstone',1.04,.63,.78),cap=pbr('bj_grey_tile',2.45,.52,.82)
lime.map=tex('M21_diff')
grain(lime,false,'vec2(2.81)');grain(boards,false,'vec2(2.)')
const roofC=C(0xd4cdbd),beam=0xc8a580,umber=0x92664a,sandal=0xb97555,bronze=0xcd9646,ash=0xa7a195
for(let m of [pave,mud,cap,boards]){m.side=T.DoubleSide;m.vertexColors=true}
const fine=`
float hn(vec2 p){vec3 a=fract(p.xyx*vec3(.1031,.103,.0973));a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
float nn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hn(i),hn(i+vec2(1,0)),f.x),mix(hn(i+vec2(0,1)),hn(i+1.),f.x),f.y);}
`
function pattern(m,code,id){
 m.onBeforeCompile=s=>s.fragmentShader=fine+s.fragmentShader.replace('#include <map_fragment>','#include <map_fragment>\n'+code)
 m.customProgramCacheKey=()=>id
}
pattern(mud,`
 vec2 p=vMapUv*4.;
 float b=nn(p*vec2(1.4,3.5)),n=nn(p*.6),s=nn(p*22.),c=nn(p*77.);
 float q=p.y*2.56+b*.043+s*.029+nn(p*vec2(.52,1.21))*.142;
 float lay=floor(q);float l=fract(q);float j=p.x*.716+.23*lay+hn(vec2(0.,lay))*.45+.014*b+.015*s;
 float dx=min(fract(j),1.-fract(j));
 float dy=min(l,1.-l);
 float fade=1.-smoothstep(.012,.35,fwidth(q));
 float mortar=(1.-smoothstep(.009,.049,dy))*(.22+b*.25)+(1.-smoothstep(.002,.014,dx))*.39*step(.35,n);
 float stain=nn(p*vec2(4.,.41))*.6+nn(p*vec2(11.,.6))*.4;
 float hole=1.-smoothstep(.025,.048,length(vec2((fract(j)-.12)*2.6,(l-.38))));
 float crack=abs(fract(p.x*.294+.11*nn(p*1.5)+.031*nn(p*6.)+.009*s)-.5);
 float fiss=(1.-smoothstep(.0007,.004,crack))*smoothstep(.34,.67,nn(p*.97));
 float hue=hn(vec2(floor(j),lay))*.135+.14*hn(vec2(0.,lay))+.28*b+.35*n+.32*s+.21*c;
 diffuseColor.rgb*=mix(vec3(.74,.62,.51),vec3(1.32,1.13,.81),n)*(.46+hue*.75)*max(.14,1.-fade*(mortar+.76*hole+.79*fiss));
 diffuseColor.rgb*=.69+.31*smoothstep(.22,1.85,p.y-.56*stain);
 diffuseColor.rgb*=1.-(.38+.35*stain)*smoothstep(10.5,13.65,p.y+1.24*stain);
`,'earth')
pattern(cap,`
 vec2 p=vMapUv*vec2(11.,8.4);p.y+=floor(p.x)*.132;
 vec2 f=fract(p);
 float fade=1.-smoothstep(.12,1.,fwidth(p.x));
 float dark=1.-smoothstep(.017,.082,f.y);
 float ridge=sin(6.283*f.x+.74)*.18+.11*cos(12.56*f.x);
 float a=hn(floor(p));float moss=nn(vMapUv*1.4)+.47*nn(vMapUv*9.);
 diffuseColor.rgb*=vec3(.94,.984,1.)*(.74+.32*a+fade*(ridge-.34*dark));
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.082,.093,.036),.56*smoothstep(.97,1.32,moss));
`,'tiles')
pattern(pave,`vec2 p=vMapUv*vec2(3.6,6.);p.x+=floor(p.y)*.5;vec2 v=abs(fract(p)-.5);float a=smoothstep(.46,.49,max(v.x,v.y));diffuseColor.rgb*=(.72+.47*hn(floor(p)))*(1.-.39*a);`,'paving')
const fanBins=new Map()
function quad(g,m,q,col,u,v,x=0,y=0){
 const k=g.id+'_'+m.id;let b=fanBins.get(k)
 if(!b){b={g,m,p:[],uv:[],colors:[],tri:[]};fanBins.set(k,b)}
 let i=b.p.length/3;for(let j=0;j<4;j++){let c=Array.isArray(col)?col[j]:col;if(!c?.isColor)c=C(c);b.p.push(...q[j]);b.colors.push(c.r,c.g,c.b)}
 b.uv.push(x,y,x+u,y,x+u,y+v,x,y+v);b.tri.push(i,i+1,i+2,i,i+2,i+3)
}
function join(){
 for(const {g,m,p,colors,uv,tri} of fanBins.values()){
 let a=new T.BufferGeometry();a.setAttribute('position',new T.Float32BufferAttribute(p,3));a.setAttribute('uv',new T.Float32BufferAttribute(uv,2));a.setAttribute('color',new T.Float32BufferAttribute(colors,3));a.setIndex(tri);a.computeVertexNormals()
 let o=mesh(g,a,m);o.userData.once=true
 }
 fanBins.clear();flush()
}
function sector(g,m,a,b,ri,ro,y,t,col,n=3,period=2.5){
 for(let j=0;j<n;j++){
 let l=mix(a,b,j/n),h=mix(a,b,(j+1)/n),p=(u,r,v)=>at(u,0,v,r),w=(h-l)*ro/period,z=(ro-ri)/period,s=(t-y)/period,k=l*ro/period
 let A=p(l,ri,y),B=p(h,ri,y),E=p(l,ro,y),F=p(h,ro,y),a1=p(l,ri,t),b1=p(h,ri,t),e=p(l,ro,t),f=p(h,ro,t)
 quad(g,m,[e,f,b1,a1],col,w,z,k,0)
 quad(g,m,[A,B,F,E],col,w,z,k,0)
 quad(g,m,[E,F,f,e],col,w,s,k,y/period)
 quad(g,m,[B,A,a1,b1],col,-w,s,k+w,y/period)
 if(!j)quad(g,m,[A,E,e,a1],col,z,s,0,y/period)
 if(j===n-1)quad(g,m,[F,B,b1,f],col,z,s,0,y/period)
 }
}
function rbox(g,m,a,x,y,r,w,h,d,c=0xffffff,rot=0,geo=cube){
 add(g,geo,m,...at(a,x,y,r),w,h,d,c,Array.isArray(rot)?[rot[0],a+rot[1],rot[2]]:a+rot)
}
function stick(g,a,x,y,r,w,h,d,c=0xffffff,rot=0,geo=cube){rbox(g,timber,a,x,y,r,w,h,d,c,rot,geo)}
function rod(g,a,r,x,y,d,h,c=beam,m=timber,shape=oct){rbox(g,m,a,x,y,r,d,h,d,c,0,shape)}
function signPanel(g,m,a,x,y,r,w,h,c=0xffffff){rbox(g,m,a,x,y,r,w,h,1,c,0,plane)}
const silk=std(0xb6300e,{emissive:0xf11d02,roughness:.61}),glow=std(0xffde98,{emissive:0xff8d28}),iron=0x322e22
function lantern(g,a,x,y,r,s=1){
 if(r<20||r>35)lightRibs(g,a,x,y,r,s)
 stick(g,a,x,y+s*.46,r,.019,.44*s,.019,0x603022)
 rbox(g,silk,a,x,y,r,.48*s,.52*s,.48*s,cr(0xffb284,.55,1.2),0,ball)
 for(let i of [-1,1])rod(g,a,r,x,y+i*.244*s,.236*s,.077*s,bronze,metal)
 rod(g,a,r,x,y-.385*s,.042*s,.215*s,0xd99836,clay)
}
const labels=new Map()
function calligraphy(g,a,x,y,r,w,h,str,fg='#22170e',bg='#f8e3ba',vertical=false){
 let key=str+fg+bg
 if(!labels.has(key)){
 let t=paint(512,(ctx,s)=>{
 ctx.fillStyle=bg;ctx.fillRect(0,0,s,s)
 ctx.strokeStyle=fg;ctx.lineWidth=5;ctx.strokeRect(9,9,494,494);ctx.lineWidth=1;ctx.strokeRect(16,16,480,480)
 ctx.scale(vertical?1:1/str.length,vertical?1/str.length:1);ctx.textAlign='center';ctx.textBaseline='middle'
 ctx.fillStyle=fg;ctx.font='bold 394px KaiTi, STKaiti, SimSun, serif'
 ;[...str].forEach((t,i)=>ctx.fillText(t,256+(vertical?0:i*512),273+(vertical?i*512:0)))
 })
 labels.set(key,flat(0xffffff,{map:t}))
 }
 signPanel(g,labels.get(key),a,x,y,r,w,h)
}
function pot(g,a,x,y,r,s,col=0x67412c){
 rbox(g,ceramic,a,x,y+.31*s,r,.56*s,.65*s,.56*s,col,0,ball)
 rod(g,a,r,x,y+.58*s,.36*s,.095*s,col,ceramic,round)
 rod(g,a,r,x,y+.631*s,.287*s,.012*s,0x1f180e,clay,round)
 rod(g,a,r,x,y+.045*s,.31*s,.09*s,col,ceramic)
}
const rib=new T.CylinderGeometry(.5,.5,1,6,1,true,-pi/2,pi).rotateX(-pi/2)
function roofing(g,a,b,ri,peak,ro,e,h,count,tint=roofC){
 // Tessellated circular tile deck, crown tiles, purlins, fascias and individual rafter tails.
 let seg=max(2,Math.ceil((b-a)*ro/1.03)),P=(u,r,y)=>at(u,0,y,r)
 for(let sign of [-1,1]){
 let r=sign<0?ri:ro,L=abs(peak-r),angle=Math.atan2((h-e)*sign,L),slope=dist(L,h-e)
 for(let j=0;j<seg;j++){
 let u=mix(a,b,j/seg),v=mix(a,b,(j+1)/seg),k=u*peak/2.22,w=(v-u)*peak/2.22
 let colors=[tint,tint,C(tint,.78),C(tint,.78)]
 quad(g,cap,[P(u,r,e),P(v,r,e),P(v,peak,h),P(u,peak,h)],colors,w,slope/2.22,k)
 let mid=(u+v)*.5
 stick(g,mid,0,e-.105,r,(v-u)*r+.014,.194,.15,0x896546)
 rbox(g,tile,mid,0,h+.097,peak,(v-u)*peak+.022,.22,.38,0xb3b0a2)
 for(let f of [.21,.64,.964]){
 let R=mix(r,peak,f);stick(g,mid,0,mix(e,h,f)-.201,R,(v-u)*R+.013,.18,.17,0xb6926a)
 }
 }
 for(let i=0;i<count;i++){
 let u=mix(a,b,(i+.5)/count),R=(r+peak)*.5,c=cr(0xb2afa2,.68,1.25)
 rbox(g,tile,u,0,(e+h)*.5+.012,R,.122,.127,slope+.106,c,[angle,0,0],rib)
 stick(g,u,0,(e+h)*.5-.093,R,.105,.118,slope+.036,cr(0xc9a27c),[angle,0,0])
 rbox(g,tile,u,0,e-.024,r+sign*.033,.132,.142,.139,c,[pi/2,0,0],oct)
 }
 }
}


