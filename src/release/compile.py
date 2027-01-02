import base64,hashlib,json,shutil,sys
from pathlib import Path as P
R=P(__file__).resolve().parent
out=R.parent/'dist'
C=json.loads((R/'stations.json').read_text('utf8'))
def dump(x):return json.dumps(x,ensure_ascii=False,separators=(',',':')).replace('</','<\\/')
def put(file,data):
 file.write_text(data,encoding='utf8',newline='\n')
def desk():
 d=out/'声音试听台'; lib=d/'assets';lib.mkdir(parents=True,exist_ok=True)
 shutil.copyfile(R/'desk.html',d/'index.html')
 put(d/'config.js','window.WJ_CONFIG='+dump(C)+';')
 for a in C['assets']:
  b=(R/a['file']).read_bytes()
  assert hashlib.sha256(b).hexdigest()==a['sha256']
  put(lib/(a['id']+'.js'),'window.WJ_ASSET('+dump(dict(id=a['id'],loopSamples=a['loopSamples'],loopSeconds=a['loopSeconds'],b64=base64.b64encode(b).decode()))+');')
def run():
 desk()
 js=(R/'sound.js').read_text('utf8')
 css=(R/'sound.css').read_text('utf8')
 gatejs=(R/'gate.js').read_text('utf8')
 gatecss=(R/'gate.css').read_text('utf8')
 for s in C['stations']:
  x={k:s[k] for k in ['id','num','views','level','times','transition','layers','bgm']}
  f=out/s['id']/'index.html';t=f.read_text('utf8').split('<!--WJ-SOUND-->')[0]
  code='<style>'+css+gatecss+'</style><script>'+gatejs+'</script><script>'+js.replace('/*STATION*/null',dump(x))+'</script>'
  if '</body>' in t:t=t.rsplit('</body>',1)[0]
  put(f,t+'<!--WJ-SOUND-->'+code+'</body></html>')
if __name__=='__main__':
 if '--desk' in sys.argv:desk()
 else:run()