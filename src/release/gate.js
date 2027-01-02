// 进站前强制选画质：没有显式 ?tier= 参数时，场景先按安全的课堂档准备，
// 并显示不可跳过的选择层；只有用户明确点击“最高画质”才重新加载最高画质。
;(()=>{
 'use strict'
 let q=null
 try{q=new URLSearchParams(location.search).get('tier')}catch(e){}
 if(q==='classroom'||q==='ultra')return
 const show=()=>{
  if(document.getElementById('wjTierGate'))return
  const el=document.createElement('div')
  el.id='wjTierGate';el.setAttribute('role','dialog');el.setAttribute('aria-modal','true');el.setAttribute('aria-labelledby','wjGateTitle');el.setAttribute('aria-describedby','wjGateSub')
  el.innerHTML='<div class="wj-gate-box"><p class="wj-gate-kicker">万家灯火 · 37 站民居</p><h2 id="wjGateTitle">先选画质，再进入</h2><p class="wj-gate-sub" id="wjGateSub">不自动检测，也不默认跳到最高画质。请按当前使用的电脑选择；进入后仍可在右上角随时切换。</p><div class="wj-gate-options"><button type="button" class="wj-tier-btn is-classroom" data-wj-tier="classroom"><strong>课堂档（推荐）</strong><span>轻材质、低显存、动态分辨率；适合教室电脑、核显、笔记本与手机。</span><em>更稳妥，进入更轻快</em></button><button type="button" class="wj-tier-btn" data-wj-tier="ultra"><strong>最高画质</strong><span>完整几何、PBR、POM、阴影与倒影；适合独立显卡或高性能电脑。</span><em>老电脑或核显可能明显卡顿</em></button></div><p class="wj-gate-note">进入后可在声音面板中调整环境声与背景音乐；环境声默认自动开启。</p></div>'
  document.body.append(el)
  document.documentElement.classList.add('wj-gate-open')
  const buttons=[...el.querySelectorAll('[data-wj-tier]')]
  try{buttons[0].focus({preventScroll:true})}catch(e){}
  el.addEventListener('keydown',e=>{
   if(e.key==='Tab'){e.preventDefault();const i=buttons.indexOf(document.activeElement);buttons[(i+(e.shiftKey?-1:1)+buttons.length)%buttons.length].focus()}
  })
  el.addEventListener('click',e=>{
   const b=e.target.closest&&e.target.closest('[data-wj-tier]');if(!b)return
   const pick=b.getAttribute('data-wj-tier')
   if(pick==='ultra'){
    try{const u=new URL(location.href);u.searchParams.set('tier','ultra');location.href=u.href}catch(err){try{location.href=location.pathname+'?tier=ultra'}catch(e2){}}
    return
   }
   document.documentElement.classList.remove('wj-gate-open')
   el.remove()
   try{window.WJ_TIER='classroom';window.WJ_CLASSROOM=true;document.documentElement.dataset.tier='classroom'}catch(e){}
   try{document.dispatchEvent(new CustomEvent('wj-tier-gate-chosen',{detail:{tier:'classroom'}}))}catch(e){}
  })
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',show);else show()
})()
