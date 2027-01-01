"""Offline single-file export. Run rebuild.py first. python export_one.py [B09 D04 ...]"""
from pathlib import Path
import json, sys, base64, hashlib
root=Path(__file__).resolve().parent
R=root/'release'
C=json.loads((R/'stations.json').read_text('utf8'))
assets={a['id']:a for a in C['assets']}
where=root/'single';where.mkdir(exist_ok=True)
scripts={f.stem:f for f in (root/'chapters').glob('*/dist/*.html') if f.stem!='index'}
requested=set(sys.argv[1:])
if requested-set(x['id']for x in C['stations']):raise ValueError('请使用站点编号，例如 B09')
for s in C['stations']:
 id=s['id'];n=int(s['num'])
 if requested and id not in requested:continue
 main=(root/'chapters'/('p'+str(n+1))/'dist/index.html' if n<=6 else scripts[id]).read_text('utf8')
 addon=(root/'dist'/id/'index.html').read_text('utf8').split('<!--WJ-SOUND-->')[1]
 track={l['asset']for l in s['layers'] if l['enabled'] or l.get('whenDripping')}
 track.update(s['bgm'][i]for i in ['day','dusk','night']if s['bgm'][i])
 rows=[]
 for key in sorted(track):
  a=assets[key];b=(R/a['file']).read_bytes()
  assert hashlib.sha256(b).hexdigest()==a['sha256']
  raw=base64.b64encode(b).decode()
  rows.append('<script type="application/octet-stream" id="mp3-'+key+'" data-length="'+str(a['loopSamples'])+'">'+raw+'</script>')
 start=addon.index('  window.WJ_ASSET=')
 stop=addon.index('  function adjust(',start)
 addon=addon[:start]+"""  function read(id){
   const tag=$('mp3-'+id)
   if(!tag)throw Error(id)
   return {id,loopSamples:Number(tag.dataset.length),b64:tag.textContent}
  }
"""+addon[stop:]
 html=main.rsplit('</body>',1)[0]+''.join(rows)+addon
 assert '<script src=' not in html and '../声音试听台/assets/' not in html
 file=where/(s['num']+'_'+id+'_'+s['name']+'.html')
 file.write_text(html,'utf8',newline='\n')
 print(id,len(track),file.stat().st_size)
