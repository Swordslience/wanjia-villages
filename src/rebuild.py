"""Python 3.10+, Node.js. Run npm ci in the root once, then python rebuild.py."""
import os,sys,subprocess,shutil,json,hashlib,re
from pathlib import Path
root=Path(__file__).resolve().parent
os.chdir(root)
target=root/'dist'
if not (root/'node_modules/esbuild').is_dir():sys.exit('请先在工程根目录执行 npm ci')
def sha(f):return hashlib.sha256(f.read_bytes()).hexdigest()
target.mkdir(exist_ok=True)
for f in (root/'catalog').iterdir():
 if f.is_dir():shutil.copytree(f,target/f.name,dirs_exist_ok=True)
 else:shutil.copyfile(f,target/f.name)
c=0
for p in sorted((root/'chapters').glob('*/build.cjs')):
 subprocess.run(['node',p.name],cwd=p.parent,check=True)
 g=p.parent/'dist'
 for f in g.glob('???/manifest.json'):
  m=json.loads(f.read_text('utf8'));id=m['id']
  if not re.fullmatch(r'[A-D][0-9]{2}',id):raise ValueError(id)
  c+=1
  (target/id).mkdir(exist_ok=True)
  for file in ['index.html','manifest.json']:shutil.copy2(f.parent/file,target/id/file)
  for k,v in m['assets'].items():
   assert re.fullmatch(r'[a-f0-9]{24}',k)
   file=k+'.js';path=g/'pool'/file
   if sha(path)!=v['wrappedSha256']:raise ValueError(file)
   (target/'pool').mkdir(exist_ok=True)
   shutil.copy2(path,target/'pool'/file)
assert c==37,c
subprocess.run([sys.executable, str(root/'release/compile.py')],check=True)
ref=json.loads((root/'baseline.json').read_text('utf8'))
changed=[f for f,v in ref.items()if not (target/f).exists() or sha(target/f)!=v]
changed.extend(sorted(p.relative_to(target).as_posix() for p in target.rglob('*') if p.is_file() and p.relative_to(target).as_posix() not in ref))
print('37 个场景已生成。与交付版不同的文件数',len(changed))
if changed:print('变更清单',changed[:50])
