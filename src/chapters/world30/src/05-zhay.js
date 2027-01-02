// A closed thatch blanket with an independent intrados, two verges, a cut edge and real fibres.
// F(u,v,w) runs along the ridge, up the pitch and out through its depth respectively.
function strawBlanket(F,m,shadow,w,h,n,color){
 const step=(u,v,t)=>F(u,v,t).slice(0,3)
 sheet(m,152,78,(u,v)=>[...step(u,v,1),u*w*.642,v*h*.616,.927+.119*cos(28*u-5*v)+.071*sin(199*u+v*1.9)+.031*cos(91*v)])
 sheet(shadow,48,31,(u,v)=>[...step(u,v,0),u*w*.711,v*h*.665,.684+.145*sin(124*u)])
 for(let e of [0,1]){
 sheet(m,75,12,(v,t)=>[...step(e,v,t),t*.613,v*h*.821,.62+.421*t])
 sheet(m,153,12,(u,t)=>[...step(u,e,t),u*w*.797,t*.627,.708+.431*t-.085*cos(101*u)])
 }
 let hay=stalkBatch()
 for(let i=0;i<n;i++){
 let u=rand(),edge=i%4===0,v=edge?0:rand(),t=edge?rand():between(.984,1.036),len=between(.09,.437)/h
 let A=step(u,v,t),B=step(u,Math.min(1,v+len*.44),t+.007),C=step(clamp(u+between(-.002,.002)),Math.min(v+len,1),t-.009)
 if(edge){A[1]-=between(.014,.092);A[2]+=.036*Math.sign(A[2])}
 hay.add(A,B,C,1,0,between(.002,.012),pick(color))
 }
 hay.finish()
}
function litPaper(x,y,z,w,h,m,l=5){
 box(m,x,y,z,w,h,.049)
 for(let j=0;j<=l;j++)box(wood,x+w*(j/l-.5),y,z,.028,h+.031,.084)
 for(let i=0;i<=6;i++)box(wood,x,y+h*(i/6-.5),z,w+.051,.032,.085)
 for(let s of sides)box(heartWood,x+s*w*.5,y,z,.072,h+.066,.106)
}