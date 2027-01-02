const ring=(m,x,y,z,d,w=.114)=>put('tor',m,x,y,z,d,d,w,pi/2)
function vessel(x,y,z,h,type=0,m=clay,pattern=false){
 const designs=[
 [[0,0],[.158,0],[.183,.042],[.166,.081],[.212,.192],[.319,.468],[.339,.644],[.297,.765],[.148,.843],[.122,.935],[.156,.955],[.157,.994],[.116,1],[.101,.96],[.09,.853],[.25,.728],[.293,.602],[.237,.318],[0,.113]],
 [[0,0],[.117,0],[.144,.041],[.116,.091],[.257,.461],[.246,.583],[.19,.688],[.095,.765],[.089,.926],[.122,.951],[.113,1],[.067,.987],[.056,.765],[.2,.566],[0,.127]],
 [[0,0],[.18,0],[.215,.026],[.316,.29],[.368,.613],[.325,.781],[.228,.888],[.229,.957],[.274,.964],[.274,1],[.217,.996],[.184,.89],[.275,.755],[.29,.496],[0,.108]],
 [[0,0],[.34,.004],[.349,.113],[.521,.204],[.884,.562],[1,.933],[.983,1],[.884,.971],[.827,.682],[.487,.323],[.267,.247],[0,.242]]]
 profile(designs[type].map(([u,v])=>[u*h,v*h]),m,x,y,z,44)
 let r=[.33,.247,.369,.989][type],Y=type===3?.972:.603
 if(pattern){
 for(let a of [-.081,-.058,.031,.069]){
 let rad=r-(type===1?.018:0)-abs(a)*.065
 ring(a<0?ink:warm,x,y+h*(Y+a),z,h*rad*2.19,.116*h)
 }
 for(let i=0;i<22&&type!==3;i++){
 let a=tau*i/22;put('box',warm,x+sin(a)*h*(r+.006),y+h*(Y-.011),z+cos(a)*h*(r+.006),.031*h,.032*h,.012,.01,a,.78)
 }}
 if(type===1||type===2)for(let s of sides)put('tor',m,x+s*(type===2?.339:.214)*h,y+.776*h,z,.168*h,.232*h,.421*h,0,0,s*.293)
 if(type===3)post(buff,x,y+h*.386,z,h*1.05,h*.047)
 ao(x,y,z,2.9*r*h,2.9*r*h)
 if(h>.37&&y<.426)fence(x,z,h*1.75*r,h*1.75*r)
}
function grain(x,y,z,r){
 post(ochre,x,y-.052,z,r*1.96,.128)
 for(let i=0;i<297;i++){let a=rand()*tau,d=r*sqrt(rand());put('leaf',warm,x+cos(a)*d,y+(r-d)*.329+rand()*.019,z+sin(a)*d,.028,.021,.053,0,a*6,0,between(.43,1.16))}
}
function bin(x,y,z,w,h,fill=false){
 put('cone',weave,x,y+.48*h,z,w*.777,h*.89,w*.777,pi)
 for(let i=0;i<=14;i++){let d=w*(.611+.0278*i);ring(i%4===0?twine:straw,x,y+(.041+.066*i)*h,z,d,.28*w)}
 for(let i=0;i<21;i++){
 let a=tau*i/21;rod(straw,x+w*.277*cos(a),y,z+w*.277*sin(a),x+w*.454*cos(a),y+h,z+w*.454*sin(a),.018)}
 if(fill)grain(x,y+.947*h,z,.414*w)
 ao(x,y,z,1.54*w,1.54*w);if(h>.28&&y<.42)fence(x,z,w*.791,w*.791)
}
function bench(x,y,z,w,d,h,m=wood){
 soft(m,x,y+h-.036,z,w,.071,d)
 for(let s of sides)for(let t of sides){post(m,x+s*(w/2-.068),y+h*.47,z+t*(d/2-.076),.073,h*.94);post(ink,x+s*(w/2-.068),y+.054,z+t*(d/2-.076),.082,.082)}
 for(let k of sides)box(log,x,y+h*.64,z+k*(d/2-.073),w-.1,.074,.04)
 ao(x,y,z,w*1.47,d*1.93);fence(x,z,w,d)
}
function carpet(x,y,z,w,d,palette){
 const [b,c,e]=palette
 box(weave,x,y+.013,z,w,.022,d)
 for(let s of sides){
 let u=z+s*(d*.5-.154)
 for(let [j,m] of [[0,b],[.105,e],[-.103,c],[-.129,b],[.164,b]])box(m,x,y+.028,u+j*s,w,.008,j?.022:.137)
 for(let i=0;i<w/.17-1;i++)box(i%2===1?e:c,x-w*.5+.163+i*.17,y+.035,u,.081,.006,.081,0,.785)
 for(let i=0;i<w/.036;i++)box(twine,x-w*.5+.018+i*.036,y+.013,z+s*(d*.5+.027),.018,.009,between(.06,.132),0,between(-.11,.11))
 }
}
function oil(x,y,z,lit=true){
 profile([[0,0],[.052,0],[.091,.02],[.12,.082],[.113,.09],[.08,.057],[0,.047]],burnt,x,y,z)
 post(ink,x,y+.061,z,.184,.015)
 rod(ink,x,y+.049,z,x+.083,y+.128,z,.016)
 if(lit)put('cone',M.flame,x+.088,y+.157,z,.023,.081,.034,0,0,-.18)
}
function grainStone(x,y,z,m=stoneface){
 put('soft',m,x,y+.12,z,.5,.228,.865,-.111,0,0,2.24)
 put('rod',stoneface,x,y+.319,z+.105,.128,.581,.131,0,.199,pi/2,1.4)
 for(let i=0;i<47;i++)put('leaf',warm,x+between(-.16,.16),y+.269,z+.29+between(-.058,.056),.018,.028,.039,rand(),rand())
 fence(x,z,.45,.78)
}
function palm(x,y,z,h){
 let f=h/7,r=.416*f,p=vec(x,y,z),a=rand()*tau
 for(let i=0;i<20;i++){
 let q=vec(x+cos(a)*h*.092*sin(i*.084),y+h*(i+1)/20,z+sin(a)*h*.062*sin(i*.134))
 rod(bark,...p.toArray(),...q.toArray(),r*(1.21-i*.016),'cone',1.35)
 for(let s=0;s<5;s++){let t=s*tau/5+i*.753;put('leaf',log,q.x+r*.432*cos(t),q.y-.079*f,q.z+r*.432*sin(t),.221*f,.273*f,.203*f,0,-t,.47,between(.44,.83))}
 p=q
 }
 let frond=mat(0xffffff,{side:T.DoubleSide,vertexColors:true}),P=[],C=[],I=[]
 for(let j=0;j<25;j++){
 let t=a+j*2.399,A=between(2.4,3.08)*f,b=vec(cos(t),0,sin(t)),u=vec(-sin(t),0,cos(t)),tilt=j/24
 function at(s){return p.clone().addScaledVector(b,A*s*(1-.62*tilt**4)).add(vec(0,A*(sin(s*pi*.793)*(.39+.13*tilt)+s*(1.46*tilt-.783)),0))}
 let tone=new T.Color(pick([0x5e692d,0x8d9346,0xa09445,0x436338,0x58723f,0x777634])).multiplyScalar(.65+.57*tilt)
 for(let k=0;k<12;k++)rod(straw,...at(k/12).toArray(),...at((k+1)/12).toArray(),(.052-.0027*k)*f,'rod',.65)
 for(let k=0;k<39;k++)for(let s of sides){
 let r=(k+rand()*.69)/44+.086,O=at(r),L=f*(.134+.499*sin(pi*r)**.714)*between(.7,1.13),v=O.clone().addScaledVector(u,s*L*.59).addScaledVector(b,L*.56),tip=O.clone().addScaledVector(u,s*L*.76).addScaledVector(b,L*1.04)
 v.y-=L*.101;tip.y-=L*between(.49,.89)
 let id=P.length/3
 for(let [q,k] of [[O,.54],[v.clone().addScaledVector(b,-.044*f),.8],[v.clone().addScaledVector(b,.043*f),.99],[tip,1.12]]){P.push(...q.toArray());C.push(tone.r*k,tone.g*k,tone.b*k)}
 I.push(id,id+1,id+2,id+1,id+3,id+2)
 }
 }
 let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('color',new T.Float32BufferAttribute(C,3));g.setIndex(I);g.computeVertexNormals();mesh(g,frond)
 for(let j=0;j<5;j++){
 let X=p.x+.362*f*cos(tau*j/5),Z=p.z+.362*f*sin(tau*j/5)
 rod(log,p.x,p.y,p.z,X,p.y-.452*f,Z,.044*f)
 for(let k=0;k<42;k++)put('leaf',ochre,X+f*between(-.133,.133),p.y-f*between(.311,.751),Z+f*between(-.147,.147),.075*f,.116*f,.081*f,0,a,a,between(.47,1.176))
 }
 ao(x,y,z,r*4.2,r*4.2)
}
function dunes(height){
 box(earth,0,-.248,0,131,.416,123)
 for(let i=0;i<3;i++){
 let g=new T.CylinderGeometry(57+i*31,34+i*29,1,292,9,true),p=g.attributes.position,C=[]
 for(let j=0;j<p.count;j++){
 let a=Math.atan2(p.getX(j),p.getZ(j)),y=p.getY(j)+.5,top=height*(.885+.17*cos(a*9+2*i)+.079*cos(a*23)+.1*rand())*(.75+i*.28)
 p.setY(j,-.76+y*top);let c=new T.Color(0xb18660).lerp(new T.Color(0xd3a772),y).multiplyScalar(between(.871,1.029));C.push(c.r,c.g,c.b)}
 g.setAttribute('color',new T.Float32BufferAttribute(C,3));g.computeVertexNormals()
 let o=mesh(g,mat(0xffffff,{vertexColors:true,side:T.DoubleSide}));o.castShadow=false
 }
}
function chips(x,y,z,w,d,n){
 for(let i=0;i<n;i++)put('rock',stoneface,x+between(-.5,.5)*w,y+.003,z+between(-.5,.5)*d,between(.023,.131),between(.013,.064),between(.032,.097),rand(),rand(),rand(),between(.84,2.89))
}
const useOrtho=()=>mode===2&&!alternate
function normalScene(){modeReset();outside.visible=true;route.g.visible=false;resetExtra()}
function topStudy(){roofParts.forEach(o=>o.visible=false);route.g.visible=true;route.run(val)}

