const fs=require('fs'),esbuild=require('esbuild'),path=require('path'),crypto=require('crypto')
process.chdir(__dirname)
for(const ID of (process.argv[2]?[process.argv[2]]:['C05','C06','C07','C08'])){
const cfg=JSON.parse(readCfg());function readCfg(){return fs.readFileSync(ID+'/page.json','utf8')}
const folder='dist/'+ID,src='src/',dir='dist/pool/'
for(const d of [folder,dir])fs.mkdirSync(d,{recursive:true})
const hash=b=>crypto.createHash('sha256').update(b).digest('hex'),read=f=>fs.readFileSync(f,'utf8')
const manifest={id:ID,version:({C05:28,C06:29,C07:30,C08:31})[ID],assets:{},maps:{},packs:{},glb:{},runtime:''},prior=fs.existsSync(folder+'/manifest.json')?JSON.parse(read(folder+'/manifest.json')):null
const esc=s=>s.replaceAll('</script','<\\/script')
function item(key,script,meta){
 const f=dir+key+'.js'
 if(!fs.existsSync(f))fs.writeFileSync(f,script)
 else if(hash(read(f))!==hash(script))throw Error('asset conflict '+f)
 manifest.assets[key]={...meta,wrappedBytes:Buffer.byteLength(script),wrappedSha256:hash(script)}
 return key
}
function blob(f,kind,old){
 if(!fs.existsSync(f)){
 if(!old||!prior?.assets[old])throw Error('missing '+f)
 const txt=read(dir+old+'.js')
 if(hash(txt)!==prior.assets[old].wrappedSha256)throw Error('bad '+old)
 manifest.assets[old]=prior.assets[old];return old
 }
 const b=fs.readFileSync(f),sha256=hash(b),key=sha256.slice(0,24)
 return item(key,'window.WJ_FILES["'+key+'"]="'+b.toString('base64')+'";',{kind,bytes:b.length,sha256})
}
const mapnames=new Set([...Object.keys(prior?.maps||{}),...(fs.existsSync('maps')?fs.readdirSync('maps').filter(f=>f.endsWith('.webp')).map(f=>f.slice(0,-5)):[])])
const prefixes=['timber','fc_rock','fc_bark','shared_dark_wood','pottery_corded','M14','daub_wall',...cfg.materials]
for(let name of cfg.packs)manifest.packs[name]=blob('asset/'+name+'.pack','pack',prior?.packs?.[name])
for(let name of cfg.models)manifest.glb[name]=blob('asset/'+name+'.glb','glb',prior?.glb[name])
for(const n of [...mapnames].sort().filter(n=>prefixes.some(p=>n.startsWith(p+'_'))))manifest.maps[n]=blob('maps/'+n+'.webp','map',prior?.maps[n])
const code=[src,ID+'/'].flatMap(d=>fs.readdirSync(d).filter(f=>f.endsWith('.js')).map(f=>[f,d])).sort(([a],[b])=>a<b?-1:1).map(([f,d])=>read(d+f)).join('\n')
const allImports=code.match(/^import .*$/gm).join('\n'),binding='{T,OrbitControls,GLTFLoader,MeshoptDecoder,RoundedBoxGeometry,mergeGeometries}'
const opts={target:'es2020',format:'iife',minify:true,legalComments:'inline'}
const runtime=esc(esbuild.buildSync({...opts,stdin:{contents:allImports+'\nwindow.WJ_THREE='+binding,resolveDir:process.cwd()},bundle:true,write:false}).outputFiles[0].text)
manifest.runtime=item(hash(runtime).slice(0,24),runtime,{kind:'vendor',sha256:hash(runtime),bytes:Buffer.byteLength(runtime)})
const js=esc(esbuild.transformSync('const '+binding+'=window.WJ_THREE;\n'+code.replace(/^import .*$/gm,''),opts).code)
const style=fs.readdirSync(src).sort().filter(f=>f.endsWith('.css')).map(f=>read(src+f)).join('\n')+(ID==='C05'?'\n@media(max-width:475px){.logo b{display:none}}':'')
const template=read(src+'page.html').replace(/%([a-z]+)%/g,(_,q)=>{if(!cfg[q])throw Error(q);return cfg[q]}).replace('/*style*/',()=>style).replace('</head>',()=>'<!--\n'+read('THIRD_PARTY.txt')+'\n-->\n</head>')
const boot='window.WJ_FILES=Object.create(null);const WJ_KEYS='+JSON.stringify({maps:manifest.maps,glb:manifest.glb,packs:manifest.packs})+';'
function html(single){
 const list=[...new Set([manifest.runtime,...Object.values(manifest.maps),...Object.values(manifest.glb),...Object.values(manifest.packs)])]
 const body=boot+'</script>'+list.map(k=>single?'<script>'+read(dir+k+'.js')+'</script>':'<script src="../pool/'+k+'.js"></script>').join('\n')+'<script>'+js
 return template.replace('/*engine*/',()=>body)
}
fs.writeFileSync(folder+'/index.html',html(false))
fs.writeFileSync('dist/'+ID+'.html',html(true))
fs.writeFileSync(folder+'/manifest.json',JSON.stringify(manifest,null,2))
console.log('single',fs.statSync('dist/'+ID+'.html').size,'scene',fs.statSync(folder+'/index.html').size,'pool',Object.keys(manifest.assets).length)


}
