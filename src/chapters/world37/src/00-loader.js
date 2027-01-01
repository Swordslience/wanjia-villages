// 万家灯火 · 工程优化：画质档位（ultra=最高画质；classroom=课堂兼容档，?tier=classroom 或右上角切换）
const WJ_TIER=(()=>{try{const q=new URLSearchParams(location.search).get('tier');if(q==='classroom'||q==='ultra'){try{localStorage.setItem('wj_tier',q)}catch(e){}return q}try{return localStorage.getItem('wj_tier')==='classroom'?'classroom':'ultra'}catch(e){return 'ultra'}}catch(e){return 'ultra'}})();
const CLASSROOM=WJ_TIER==='classroom';
try{window.WJ_TIER=WJ_TIER;window.WJ_CLASSROOM=CLASSROOM;document.documentElement.dataset.tier=WJ_TIER}catch(e){}
// 课堂档动态分辨率：连续交互时按真实渲染帧间隔在 0.65–1.0×局部缩放，最高画质档不调用。
function wjAdaptive(r){
 if(!CLASSROOM||!r||r.__wjAdapt||typeof requestAnimationFrame!=='function')return
 r.__wjAdapt=1
 try{let cap=Math.min(1,window.devicePixelRatio||1);let scale=1,lastFrame=-1,lastT=0,slow=0,fast=0,lastChange=performance.now()
 // The scene can pause immediately after a resize. Repaint the cleared buffer once.
 const apply=()=>{try{
   r.setPixelRatio(cap*scale);r.domElement.dataset.wjScale=scale.toFixed(2)
   const y=window.yard||window.p3||window.p4||window.p5||window.p6||window.p7
   if(y&&y.renderer===r)(y.renderNow||y.render)()
 }catch(e){};lastChange=performance.now()}
 addEventListener('resize',()=>{cap=Math.min(1,window.devicePixelRatio||1);scale=1;r.domElement.dataset.wjScale='1.00';slow=fast=lastT=0;lastChange=performance.now()})
 function tick(t){try{if(!document.hidden){const fr=r.info.render.frame;if(fr!==lastFrame){if(lastFrame>=0&&lastT>0&&t-lastT>0&&t-lastT<420){const dt=t-lastT
  if(dt>46){slow++;fast=0}else if(dt<24){fast++;slow=Math.max(0,slow-1)}else{slow=Math.max(0,slow-1);fast=Math.max(0,fast-1)}
  if(slow>=10&&scale>0.66&&t-lastChange>1600){scale=Math.max(0.65,+(scale-0.12).toFixed(2));apply();slow=0;fast=0}
  else if(fast>=150&&scale<0.999&&t-lastChange>3000){scale=Math.min(1,+(scale+0.06).toFixed(2));apply();fast=0}}
  lastFrame=fr;lastT=t}else{lastT=0;slow=fast=0}}else{lastT=0;slow=fast=0}}catch(e){}requestAnimationFrame(tick)}requestAnimationFrame(tick)}catch(e){}
}
// 课堂档：贴图在 CPU 侧压到 1024 以内后再上传，削减显存与采样带宽
function wjCapTexture(t,cap=1024){
 if(!CLASSROOM||!t||!t.image||t.userData.__wjCap)return t
 const im=t.image,w=im.width||0,h=im.height||0;if(Math.max(w,h)<=cap)return t
 try{const k=cap/Math.max(w,h),c=document.createElement('canvas');c.width=Math.max(1,Math.round(w*k));c.height=Math.max(1,Math.round(h*k));c.getContext('2d').drawImage(im,0,0,c.width,c.height);t.image=c;t.userData.__wjCap=1;t.needsUpdate=true}catch(e){}
 return t
}
// 课堂档：GLB 内嵌 PBR 材质降为 Lambert（保留漫反射图/自发光/透明/轮廓），并压贴图
function wjClassGLTF(root){
 if(!CLASSROOM||!root)return root
 const cache=new Map()
 const convert=m=>{if(!m||!m.isMeshStandardMaterial)return m;if(cache.has(m))return cache.get(m)
  const o={color:m.color.clone(),map:wjCapTexture(m.map),emissive:m.emissive.clone(),emissiveMap:wjCapTexture(m.emissiveMap),emissiveIntensity:m.emissiveIntensity,transparent:m.transparent,opacity:m.opacity,alphaTest:m.alphaTest,side:m.side,vertexColors:m.vertexColors,depthWrite:m.depthWrite,depthTest:m.depthTest,flatShading:m.flatShading}
  const n=new T.MeshLambertMaterial(o);if(o.emissiveMap)n.emissiveMap=o.emissiveMap;cache.set(m,n);return n}
 root.traverse(o=>{if(!o.isMesh||!o.material)return;o.material=Array.isArray(o.material)?o.material.map(convert):convert(o.material)})
 return root
}
// 右上角画质切换（最高画质 / 课堂兼容档），选择写入 localStorage，各站沿用
function wjMountTierButton(){
 try{const host=document.querySelector('.actions')||document.querySelector('.controls')||document.querySelector('header');if(!host||document.getElementById('wjTier'))return
  const b=document.createElement('button');b.id='wjTier';b.type='button';b.textContent=CLASSROOM?'课堂档':'最高画质';b.title=CLASSROOM?'当前：课堂兼容档（轻材质、低显存、动态分辨率）；点击切回最高画质':'当前：最高画质；点击切换课堂兼容档（适合老核显/低内存）';
  if(host.classList.contains('controls'))b.className='glass'
  if(CLASSROOM){b.style.background='#e3bc7a';b.style.color='#332316';b.style.fontWeight='700'}
  b.onclick=()=>{const next=CLASSROOM?'ultra':'classroom';try{localStorage.setItem('wj_tier',next)}catch(e){};try{const u=new URL(location.href);u.searchParams.set('tier',next);location.href=u.href}catch(e){location.reload()}}
  const ref=document.getElementById('helpBtn');if(ref&&ref.parentElement===host)host.insertBefore(b,ref);else host.append(b)
 }catch(e){}
}
try{if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',wjMountTierButton);else wjMountTierButton()}catch(e){}

const LOCAL_MAPS={}
for(const [name,key] of Object.entries(WJ_KEYS.maps)){
 if(!window.WJ_FILES[key])throw Error('缺少材质 '+name)
 LOCAL_MAPS[name]='data:image/webp;base64,'+window.WJ_FILES[key]
}
async function obtainPiece(id){
 const key=WJ_KEYS.glb[id]||WJ_KEYS.packs[id]
 if(!window.WJ_FILES[key])await new Promise((ok,fail)=>{
 const el=document.createElement('script')
 el.src='../pool/'+key+'.js'
 el.onload=()=>{el.remove();ok()};el.onerror=()=>{el.remove();fail(new Error('缺少构件 '+id))}
 document.head.append(el)
 })
 const s=window.WJ_FILES[key]
 if(!s)throw Error('无法读取构件 '+id)
 const bytes=Uint8Array.fromBase64?Uint8Array.fromBase64(s):(()=>{let str=atob(s),r=new Uint8Array(str.length);for(let i=0;i<str.length;i++)r[i]=str.charCodeAt(i);return r})()
 delete window.WJ_FILES[key]
 return bytes
}
