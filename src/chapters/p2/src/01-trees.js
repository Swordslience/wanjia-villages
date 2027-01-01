function twigAtlas(){
 const can=document.createElement('canvas');can.width=can.height=512
 const c=can.getContext('2d');c.lineCap='round';c.lineJoin='round'
 function leaf(cx,cy,a,H,W){
 c.save();c.translate(cx,cy);c.rotate(a)
 const b=between(166,254);let g=c.createLinearGradient(0,0,0,-H)
 g.addColorStop(0,'rgb('+[b*.61,b*.59,b*.54]+')');g.addColorStop(.44,'rgb('+[b,b*.989,b*.87]+')');g.addColorStop(1,'rgb('+[b*.91,b*.91,b*.83]+')')
 c.fillStyle=g;c.beginPath();c.moveTo(0,0);c.bezierCurveTo(-W*.95,-H*.23,-W*.39,-H*.67,0,-H);c.bezierCurveTo(W*.35,-H*.75,W*.905,-H*.272,0,0);c.fill()
 c.lineWidth=2;c.strokeStyle='rgba(255,246,184,.52)';c.beginPath();c.moveTo(0,2);c.lineTo(0,-H*.87);c.stroke()
 c.restore()
 }
 c.lineWidth=6;c.strokeStyle='#655038';c.beginPath();c.moveTo(255,507);c.lineTo(244,262);c.lineTo(288,64);c.stroke()
 for(let i=0;i<5;i++){
 let s=i%2?1:-1,x=252+(i-2)*8,y=442-i*69
 c.strokeStyle='#715637';c.lineWidth=4;c.beginPath();c.moveTo(x,y);c.lineTo(x+s*116,y-92);c.stroke()
 leaf(x+s*109,y-86,s*between(.74,1.46),between(86,115),between(42,74))
 leaf(x+s*71,y-54,s*.29,between(84,116),between(51,67))
 leaf(x+s*47,y-35,s*between(1.4,1.95),between(98,125),between(46,81))
 }
 leaf(272,114,.433,110,54);leaf(269,110,-.646,108,59)
 const result=new T.CanvasTexture(can);result.colorSpace=T.SRGBColorSpace;result.anisotropy=4;return result
}
function addFoliageUV(g,n){
 const uv=new Float32Array(n*2)
 for(let i=0;i<uv.length;i+=8)uv.set([0,0,1,0,1,1,0,1],i)
 g.setAttribute('uv',new T.BufferAttribute(uv,2))
}
function moreHouses(){
 box(M.paving,0,-.17,0,290,.19,290)
 for(let k=-9;k<=9;k++)for(let j=-9;j<=9;j++){
 const x=k*11.65,z=j*9.15+((k+100)%2)*1.65
 if(Math.abs(x)<40&&Math.abs(z)<46)continue
 const h=between(3.35,4.51),D=between(5.32,6.9),W=between(8.45,11.15)
 box(M.wall,x,h*.5-.05,z,W,h,D)
 for(let s of [-1,1]){
 box(M.roof,x,h+.534,z+s*(D*.25+.12),W+.27,.171,D*.57+.21,s*.379,0,0,between(.7,1.15))}
 box(M.tile,x,h+D*.122+.632,z,W+.3,.222,.33)
 if(j%2===1&&rand()<.6)box(M.wall,x,h*.4,z+D/2+.92,11.6,h*.8,.31)
 }
 for(const sign of [-1,1])for(let i=0;i<8;i++)wallSeg(sign*22.77,-20+i*5.57,5.57,2.5,PI/2)
}
