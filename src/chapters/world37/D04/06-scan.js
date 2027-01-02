// The two fragments are unfilled excerpts of an interior scan. Coordinates are centered for study.
const scanWall=group('Mudhif · Hussein Yaseen · end',study),scanRib=group('Mudhif · Hussein Yaseen · rib',study)
const sweepY={value:-4}
async function installScan(){
 await MeshoptDecoder.ready
 const b=new Uint8Array(await new Response(new Blob([await obtainPiece('mudhif')]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer())
 let at=4+new DataView(b.buffer).getUint32(0,true),meta=JSON.parse(new TextDecoder().decode(b.subarray(4,at)))
 function take(n){let s=b.subarray(at,at+n);at+=n;return s}
 const m=new T.MeshBasicMaterial({side:T.DoubleSide,fog:false,toneMapped:false})
 m.onBeforeCompile=s=>{
 s.uniforms.sweepY=sweepY
 s.vertexShader='varying float shY;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n shY=position.y;')
 s.fragmentShader='uniform float sweepY; varying float shY;\n'+s.fragmentShader.replace('#include <opaque_fragment>', 'float dY=abs(shY-sweepY); outgoingLight=mix(outgoingLight,vec3(.015,.94,.82),.65*(1.-smoothstep(.002,.013,dY))+.17*(1.-smoothstep(.0,.12,dY)));\n#include <opaque_fragment>')
 }
 for(let {k,n,ni,min:lo,max:hi,v,f} of meta){
 let bytes=new Uint8Array(n*16),q=new Uint16Array(bytes.buffer),idx=new Uint32Array(ni)
 MeshoptDecoder.decodeVertexBuffer(bytes,n,16,take(v));MeshoptDecoder.decodeIndexBuffer(new Uint8Array(idx.buffer),ni,4,take(f))
 let p=new Float32Array(n*3),u=new Float32Array(n*2)
 for(let i=0;i<n;i++){
 for(let j=0;j<3;j++)p[3*i+j]=(q[8*i+j]/65535-.5)*(hi[j]-lo[j])*.32
 u[2*i]=q[i*8+3]/65535;u[2*i+1]=q[i*8+4]/65535}
 let g=new T.BufferGeometry()
 g.setAttribute('position',new T.BufferAttribute(p,3));g.setAttribute('uv',new T.BufferAttribute(u,2));// Hide long triangles closing the rectangular capture volume, without filling gaps or resampling surfaces.
 let visible=new Uint32Array(ni),w=0
 function span2(a,b){a*=3;b*=3;return (p[a]-p[b])**2+(p[a+1]-p[b+1])**2+(p[a+2]-p[b+2])**2}
 for(let i=0;i<ni;i+=3){
 let a=idx[i],h=idx[i+1],c=idx[i+2]
 if(max(span2(a,h),span2(h,c),span2(c,a))>.167**2)continue
 visible[w++]=a;visible[w++]=h;visible[w++]=c}
 g.setIndex(new T.BufferAttribute(visible.subarray(0,w),1));g.userData.sourceTriangles=ni/3
 let obj=new T.Mesh(g,m);obj.rotation.y=k==='end'?pi:pi/2
 obj.name='mudhif-'+k
 ;(k==='end'?scanWall:scanRib).add(obj)
 }
 let url=URL.createObjectURL(new Blob([b.subarray(at)],{type:'image/webp'}))
 try{let tex=await new T.TextureLoader().loadAsync(url);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=8;m.map=tex;m.needsUpdate=true}
 finally{URL.revokeObjectURL(url)}
}