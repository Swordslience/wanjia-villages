// Shared offline mixer. Keep the original scene renderer and its tick independent.
;(()=>{
 'use strict'
 const st=/*STATION*/null
 const $=id=>document.getElementById(id)
 const mount=()=>{
  const tier=$('wjTier'),host=tier?.parentElement||document.querySelector('header .controls,header .actions')
  if(!host||$('wjSound'))return
  const button=document.createElement('button'),panel=document.createElement('div')
  button.id='wjSound';button.type='button';button.className=host.classList.contains('controls')?'glass icon':''
  button.setAttribute('aria-label','声音设置');button.setAttribute('aria-expanded','false');button.setAttribute('aria-controls','wjMix')
  button.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9h4l5-4v14l-5-4H3z"/><path id="mixIcon"/></svg>'
  if(tier)tier.after(button);else host.append(button)
  panel.id='wjMix';panel.setAttribute('role','region');panel.hidden=true;panel.setAttribute('aria-label','声音设置')
  const track=(key,label,val)=>'<div class="mixtrack"><label><input type="checkbox" id="mix'+key+'"'+(key==='Env'?' checked':'')+'>'+label+'</label><input type="range" aria-label="'+label+'音量" min="0" max="100" value="'+val+'" id="vol'+key+'"><output id="out'+key+'">'+val+'%</output></div>'
  panel.innerHTML='<div class="mixrow"><strong>场景声音</strong><button id="mixClose" aria-label="关闭设置">×</button></div>'+track('Env','环境声',70)+track('Bgm','背景音乐',45)+'<div class="mixrow"><select aria-label="听音位置" id="mixSpace"><option value="auto">跟随机位</option><option value="indoor">固定室内</option><option value="outdoor">固定室外</option></select><button id="mixStop">全部静音</button></div><span id="mixState" role="status"></span>'
  document.body.append(panel)
  const env=$('mixEnv'),bgm=$('mixBgm'),space=$('mixSpace'),status=$('mixState')
  const voices=new Map(),pending=new Map(),failed=new Set()
  let ctx=null,bus=null,clock=0,signature='',lastSpace='',lastHour='',desired=new Map(),serial=Promise.resolve(),hintEl=null,autoTimer=0
  const active=()=>env.checked||bgm.checked
  function icon(){
   const on=active(),live=!!ctx&&ctx.state==='running'
   button.dataset.on=on?'1':'0';button.dataset.audio=ctx?(ctx.state||''):'off'
   button.title=on?(live?'声音已开启 · 调整音量或静音':'环境声已开启 · 点击页面任意处开始播放'):'声音设置 · 当前静音'
   $('mixIcon').setAttribute('d',on?'M16 9q3 3 0 6M19 6q6 6 0 12':'M16 10l5 5m0-5-5 5')
  }
  function showHint(show){
   if(show){
    if(!hintEl){hintEl=document.createElement('div');hintEl.id='wjSoundHint';hintEl.setAttribute('role','status');hintEl.textContent='环境声已开启 · 点击页面任意处开始播放';document.body.append(hintEl)}
    hintEl.hidden=false
   }else if(hintEl)hintEl.hidden=true
  }
  function markRunning(){showHint(false);icon();if(ctx)failed.clear();sync(true)}
  function resumeAudio(){
   if(!ctx||!active())return null
   const current=ctx
   let p=null
   try{p=current.resume()}catch(e){}
   if(p&&p.then)p.then(()=>{if(current===ctx&&ctx&&ctx.state==='running')markRunning()}).catch(()=>{})
   return p
  }
  function position(){panel.style.setProperty('--mixY',Math.max(10,Math.min(innerHeight-235,button.getBoundingClientRect().bottom+10))+'px')}
  function hide(){panel.hidden=true;button.setAttribute('aria-expanded','false')}
  button.onclick=()=>{if(!panel.hidden)return hide();panel.hidden=false;button.setAttribute('aria-expanded','true');position();sync(true)}
  $('mixClose').onclick=()=>{hide();button.focus()}
  window.addEventListener('resize',position)
  document.addEventListener('pointerdown',e=>{if(!panel.hidden&&!panel.contains(e.target)&&!button.contains(e.target))hide()},true)
  window.addEventListener('keydown',e=>{
   if(panel.hidden)return
   if(e.key==='Escape'){hide();button.focus();e.stopImmediatePropagation();e.preventDefault()}
   else if(panel.contains(e.target))e.stopImmediatePropagation()
  },true)
  function zone(y){
   if(space.value!=='auto')return space.value
   if(!y)return 'outdoor'
   const state=y.state||y
   let k=state.current||0
   const {x,y:h,z}=y.cam.position
   if(state.walk){
    const badge=$('floorBadge')?.textContent.trim()||''
    if(st.id==='A01')return Math.abs(x)<5.4&&Math.abs(z+6.3)<2.8?'indoor':'outdoor'
    if(st.id==='A02')return z> -4.1&&z<.81&&Math.abs(x)<4.7?'indoor':'outdoor'
    if(st.id==='A03')return state.ascending>=0||(Math.hypot(x,z)>30.72&&Math.hypot(x,z)<36.75)||Math.hypot(x,z)<5.8?'indoor':'outdoor'
    if(st.id==='D04')return Math.abs(z)<=7.91&&Math.abs(x)<=3.8?'indoor':'outdoor'
    if(st.id==='B09')return Math.hypot(x,z)>7.21&&Math.hypot(x,z)<14.33?'indoor':'outdoor'
    if(badge)return /^(中窑|雪沟|低入口|卧台|门坑|厅堂|门厅|正房|屋内|前室|主室|盥洗间|泥板间|备餐间|中厅|侧室|寝室|帐内|帐门|后室|居住面|门道|折返|临街梯段|内向梯段|[一二三四]层|火塘|铺席|端门|堂间|灶|炕|卧|中间屋|起居|下层|楼梯|半层|木梯|二楼|首层|居室|主间|阁梯|上阁|下阁|席间|围炉|大间|小间|穿堂|木架|后部|火旁|石砌|地炉|储藏|主岩|坐榻|圆室|陶器|门洞|穹下|低门|夏厅|风塔|毡房|中室|温突|大木厅)/.test(badge)?'indoor':'outdoor'
   }
   if(state.touring&&y.poses){
    let best=Infinity
    y.poses.forEach((p,i)=>{let d=(x-p[0])**2+(h-p[1])**2+(z-p[2])**2;if(d<best){best=d;k=i}})
   }
   return st.views[k]?.space||'outdoor'
  }
  function light(){
   const i=$('clock')?st.times.indexOf($('clock').textContent.trim()):[0,1,2].findIndex(n=>$('sun'+n)?.getAttribute('aria-pressed')==='true')
   return ['day','dusk','night'][i]||'day'
  }
  // file:// permits script resources. No fetch, blob URL, network or audio cache on startup.
  window.WJ_ASSET=o=>{const ticket=pending.get(o.id);if(ticket)ticket.data=o}
  function read(id){
   return new Promise((resolve,reject)=>{
    const s=document.createElement('script'),ticket={};pending.set(id,ticket)
    s.src='../声音试听台/assets/'+id+'.js'
    s.onerror=s.onload=()=>{s.remove();pending.delete(id);if(ticket.data)resolve(ticket.data);else reject(Error(id))}
    document.head.appendChild(s)
   })
  }
  function adjust(v,m,tau){
   const t=ctx.currentTime
   v.gain.gain.setTargetAtTime(m.gain,t,tau)
   v.filter.frequency.setTargetAtTime(Math.min(ctx.sampleRate*.46,m.cut||19000),t,tau)
  }
  function release(v,seconds){
   if(!v.src)return
   const t=v.ac.currentTime
   v.gain.gain.cancelScheduledValues(t);v.gain.gain.setTargetAtTime(0,t,seconds/6)
   v.src.stop(t+seconds)
  }
  async function start(v){
   const {id,ac}=v
   const valid=()=>ctx===ac&&voices.get(id)===v&&desired.has(id)
   if(!valid())return
   try{
    const meta=await read(id);if(!valid())return
    const raw=atob(meta.b64),bin=new Uint8Array(raw.length)
    for(let i=0;i<raw.length;i++)bin[i]=raw.charCodeAt(i)
    const buffer=await ac.decodeAudioData(bin.buffer)
    if(!valid())return
    const src=v.src=ac.createBufferSource(),g=v.gain=ac.createGain(),f=v.filter=ac.createBiquadFilter()
    const span=Math.min(buffer.duration,meta.loopSamples/44100)
    src.buffer=buffer;src.loop=true;src.loopStart=(buffer.duration-span)/2;src.loopEnd=src.loopStart+span
    g.gain.value=0;f.type='lowpass';f.Q.value=-3;f.frequency.value=desired.get(id).cut||19000
    src.connect(f);f.connect(g);g.connect(bus)
    src.onended=()=>{src.disconnect();f.disconnect();g.disconnect()}
    src.start(0,src.loopStart+(id.startsWith('bgm_')?0:Math.random()*span*.75))
    adjust(v,desired.get(id),.22)
   }catch(e){if(valid()){failed.add(id);voices.delete(id);status.textContent='部分素材未能载入，请检查声音试听台文件夹。'}}
  }
  function sync(force=false){
   const y=window.yard||window['p'+(+st.num+1)],where=zone(y),hour=light()
   const state=y?.state||y
   const dripping=!!(st.id==='B11'&&state?.lab&&state.mode===1&&state.dripping)
   const view=state?.current||0
   const walking=!!(state?.walk||state?.touring)
   const high=walking&&y.cam.position.y>3.65
   const key=[where,hour,!!state?.lab,dripping,view,walking,high].join('/')
   if(!force&&signature===key)return
   signature=key
   const tau=hour!==lastHour?st.transition.time/4:where!==lastSpace?st.transition.space/4:force ? .08 : .32
   lastHour=hour;lastSpace=where
   const bg=st.bgm[hour],mix=new Map()
   const spaceText=where==='indoor'?'室内':'室外'
   const mode=!active()?'静音':!ctx||ctx.state!=='running'?'等待点击页面开启':failed.size?'部分素材未载入':bgm.checked&&!bg?'此时段无配乐':'随场景播放'
   status.textContent=(st.times[['day','dusk','night'].indexOf(hour)]||'')+' · '+spaceText+' · '+mode
   panel.dataset.space=where;panel.dataset.hour=hour
   if(!ctx)return
   const gain=st.level*(y?.state?.lab ? .52 : 1)
   if(env.checked)for(const l of st.layers){
    // Keep hearths close to their level, including when walking off a preset.
    const trim=!l.viewTrim?1:walking?(high ? .08 : .7):l.viewTrim[view]??1
    const g=trim*gain*l.gain*l[where].gain*l.time[hour]*Number($('volEnv').value)/100
    if((l.enabled||l.whenDripping&&dripping)&&g>0)mix.set(l.asset,{gain:g,cut:l[where].lowpass})
   }
   if(bgm.checked&&bg&&+$('volBgm').value)mix.set(bg,{gain:gain*st.bgm.gain*Number($('volBgm').value)/100,cut:0})
   desired=mix
   for(const [id,v] of voices)if(!mix.has(id)){release(v,Math.min(1.5,tau*3));voices.delete(id)}
   for(const [id,m] of mix){
    const v=voices.get(id)
    if(v){if(v.src)adjust(v,m,tau);continue}
    if(failed.has(id))continue
    const n={id,ac:ctx};voices.set(id,n)
    serial=serial.then(()=>start(n))
   }
  }
  function stop(immediate=false){
   env.checked=bgm.checked=false;clearInterval(clock);desired.clear();failed.clear();clearTimeout(autoTimer);showHint(false)
   if(ctx){
    const ac=ctx
    for(const v of voices.values())release(v,.11)
    voices.clear();ctx=null;bus=null
    const close=()=>ac.close().catch(()=>{})
    if(immediate)close();else setTimeout(close,145)
   }
   icon();sync(true)
  }
  function change(auto=false){
   if(!active())return stop()
   if(!ctx)try{
    const AC=window.AudioContext||window.webkitAudioContext
    try{ctx=new AC({sampleRate:44100})}catch{ctx=new AC()}
    bus=ctx.createDynamicsCompressor();bus.threshold.value=-4;bus.knee.value=3;bus.ratio.value=6;bus.connect(ctx.destination)
    clock=setInterval(()=>sync(),180)
   }catch{stop();status.textContent='设备暂不支持音频播放。';return}
   const current=ctx
   let p=null
   try{p=current.resume()}catch(e){}
   if(p&&p.then)p.then(()=>{if(current===ctx&&ctx&&ctx.state==='running')markRunning()}).catch(()=>{if(current===ctx&&!auto){stop();status.textContent='未能启动，请重试。'}})
   failed.clear();icon();sync(true)
   clearTimeout(autoTimer);autoTimer=setTimeout(()=>{if(current===ctx&&ctx&&ctx.state!=='running'){showHint(true);icon();sync(true)}},auto?420:80)
  }
  env.onchange=()=>change(false);bgm.onchange=()=>change(false);space.onchange=()=>sync(true)
  for(const key of ['Env','Bgm'])$('vol'+key).oninput=e=>{$('out'+key).textContent=e.target.value+'%';sync(true)}
  $('mixStop').onclick=()=>stop()
  window.addEventListener('pagehide',()=>{hide();stop(true)})
  document.addEventListener('visibilitychange',()=>{if(!ctx)return;if(document.hidden){ctx.suspend().catch(()=>{})}else{const current=ctx;resumeAudio();setTimeout(()=>{if(current===ctx&&ctx&&ctx.state!=='running'&&active())showHint(true)},350)}})
  function unlock(){
   if(!active())return
   if(!ctx){change(true);return}
   if(ctx.state==='running'){showHint(false);return}
   resumeAudio()
  }
  ['pointerdown','touchstart','keydown'].forEach(ev=>window.addEventListener(ev,unlock,{capture:true,passive:true}))
  icon()
  if(active())change(true)
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mount);else mount()
})()
