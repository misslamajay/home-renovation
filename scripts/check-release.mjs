import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import vm from 'node:vm';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { validateShoeFrame } from './check-shoe-frame.mjs';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const args=process.argv.slice(2),directoryIndex=args.indexOf('--directory');
const index=JSON.parse(await fs.readFile(path.join(root,'releases.json'),'utf8'));
if(directoryIndex>=0&&!args[directoryIndex+1])throw Error('--directory 需要预览目录。');
const dir=directoryIndex>=0?path.resolve(args[directoryIndex+1]):path.join(root,'versions',index.latest);
const manifest=JSON.parse(await fs.readFile(path.join(dir,'release.json'),'utf8'));
const linked=manifest.editions?.full?.access==='link';
if(directoryIndex<0){
const standalone=await fs.readFile(path.join(root,'shoe-cabinet/index.html'),'utf8');
assert(standalone.includes('../versions/'+index.latest+'/aluminum/designs/aluminum/elevator-shoe-cabinet/index.html'),'Standalone shoe preview redirects to the current public model');
assert.equal(index.defaultEdition,linked?'full':'admin');
}
assert.equal(manifest.defaultEdition,linked?'full':'admin');
const lines=(await fs.readFile(path.join(dir,'SHA256SUMS'),'utf8')).trim().split('\n');
for(const line of lines){const [hash,name]=line.split('  ');assert.equal(crypto.createHash('sha256').update(await fs.readFile(path.join(dir,name))).digest('hex'),hash,name+' checksum');}
async function walk(directory){return (await Promise.all((await fs.readdir(directory,{withFileTypes:true})).map(e=>e.isDirectory()?walk(path.join(directory,e.name)):[path.join(directory,e.name)]))).flat();}
const files=await walk(dir);
const publicWorkbook='aluminum/designs/aluminum/mobile-tv-stand/downloads/tv-stand-v9-materials-audit.xlsx';
assert(!files.some(f=>/住记数据|自动备份|admin-access|credentials/.test(f)));
assert(!files.some(f=>/\.xlsx$/.test(f)&&path.relative(dir,f).split(path.sep).join('/')!==publicWorkbook));
assert.equal(crypto.createHash('sha256').update(await fs.readFile(path.join(dir,publicWorkbook))).digest('hex'),crypto.createHash('sha256').update(await fs.readFile(path.join(root,'versions/v9.0.0/downloads/tv-stand-v9-materials-audit.xlsx'))).digest('hex'),'Only the previously public TV materials workbook may ship');
const publicFiles=await walk(path.join(dir,'aluminum'));
assert(!publicFiles.some(f=>/\/vault\/|\/evidence\/|\/data\//.test(f)));
assert(!publicFiles.some(f=>/switch-panels|shoe-cabinet-reference\.png|admin-access/.test(f)),'No private lighting files or complete reference originals in public design package');
const publicHTML=await fs.readFile(path.join(dir,'aluminum/index.html'),'utf8');
assert(!/全部设备|待办事项|导出备份|管理员/.test(publicHTML));
const publicApp=await fs.readFile(path.join(dir,'aluminum/public-app.js'),'utf8');
assert(!/api\/data|paidCents|orderNumber|ZhujiSession/.test(publicApp));
if(linked){
 const html=await fs.readFile(path.join(dir,'index.html'),'utf8');
 assert(!/type="password"|unlock-form|access\.js|bridge\.js/.test(html),'Complete site opens without authentication');
 const app=await fs.readFile(path.join(dir,'app.js'),'utf8');
 assert(app.includes("fetch('./data/source.json',"),'Ledger uses a relative static URL');
 assert(app.includes("const key='zhuji-full-link-v1';"),'Drafts use a stable key across linked versions');
 assert(!/ZhujiSession|ZhujiStorage|ZhujiSource|ZhujiEvidence|\/api\/data/.test(app),'No password session or server API is needed');
 assert(!files.some(f=>/\/(?:vault|admin)\//.test(f)),'No password-protected shell ships in the linked edition');
 const ledger=JSON.parse(await fs.readFile(path.join(dir,'data/source.json'),'utf8'));
 assert(Array.isArray(ledger.items)&&Array.isArray(ledger.spaces));
 assert(!Object.hasOwn(ledger,'archivedItems'),'Deleted item archive is not published');
 const evidence=JSON.parse(await fs.readFile(path.join(dir,'data/evidence.json'),'utf8'));
 const referenced=new Set(ledger.items.flatMap(i=>(i.evidence||[]).map(e=>(e.imported?'imported/':'')+e.filename)));
 assert.deepEqual(new Set(Object.keys(evidence)),referenced,'Every active original is included once');
 for(const entry of Object.values(evidence)){
  const file=path.resolve(dir,entry.path);assert(file.startsWith(path.join(dir,'evidence')+path.sep));
  assert.equal(crypto.createHash('sha256').update(await fs.readFile(file)).digest('hex'),entry.sha256,'Original screenshot checksum');
 }
 for(const name of ['lighting-page.html','lighting-workspace.js','shoe-reference-original.png'])await fs.access(path.join(dir,'resources',name));
 assert((await fs.readFile(path.join(dir,'complete-resources.js'),'utf8')).includes('window.ZhujiPrivate=Object.freeze'));
}else{
const adminApp=await fs.readFile(path.join(dir,'admin/app.js'),'utf8');
assert(adminApp.includes("window.ZhujiPrivate.url('lighting-workspace')"),'Lighting is decrypted after administrator unlock');
assert(!/localStorage\.(getItem|setItem)/.test(adminApp));
assert(adminApp.includes('window.ZhujiSource()'));assert(adminApp.includes('await window.ZhujiEvidence.prepare'));
}
const model=await fs.readFile(path.join(dir,'aluminum/designs/aluminum/living-mirror-cabinet/option-two.html'),'utf8');
new vm.Script(model.match(/<script>\s*([\s\S]*?)<\/script>/)[1]);
assert(model.includes('displayNetHeight:400'));
const aluminum=await fs.readFile(path.join(dir,'aluminum/aluminum.js'),'utf8');
assert(aluminum.includes("id: 'mobile-tv-stand'"));assert(aluminum.includes("id: 'living-mirror-cabinet'"));
const tvDirectory=path.join(dir,'aluminum/designs/aluminum/mobile-tv-stand');
for(const name of ['index.html','dimensions.html','materials.html']){
  const html=await fs.readFile(path.join(tvDirectory,name),'utf8');
  assert(!html.includes('本地视觉预览 · 尚未发布'));assert(html.includes('assets/zhuji-embed.js'));
  for(const match of html.matchAll(/(?:src|href)="([^"#]+)"/g)){
    if(/^[a-z]+:|^\/\//i.test(match[1]))continue;
    const target=path.resolve(tvDirectory,match[1].split(/[?#]/)[0]);
    assert(target.startsWith(tvDirectory+path.sep));await fs.access(target);
  }
}
for(const name of ['model.js','site.js','zhuji-embed.js'])new vm.Script(await fs.readFile(path.join(tvDirectory,'assets',name),'utf8'));
const {createFoundation,stability}=await import(new URL('file://'+path.join(tvDirectory,'assets/foundation-geometry.js')).href);
for(const depth of [800,1000]){
  const frame=createFoundation(depth);assert.equal(frame.profiles.length,20);assert.equal(new Set(frame.profiles.map(p=>p.id)).size,20);
  assert.deepEqual(frame.clear.openings.map(p=>p.height),[269,520,320,255]);
  for(const profile of frame.profiles)assert(Math.abs(profile.length-Math.hypot(...profile.end.map((v,i)=>v-profile.start[i])))<1e-6);
  assert.equal(frame.wheels.length,4);assert.equal(frame.bounds.supportDepth,depth-240);
  const s=stability(frame);assert.equal(s.factor>1.5,depth===1000);
}
assert(manifest.projects.some(p=>p.id==='elevator-shoe-cabinet'));
const shoeFrame=await validateShoeFrame(dir,{preview:manifest.preview===true});
assert.equal(manifest.projects.find(p=>p.id==='elevator-shoe-cabinet').revision,shoeFrame.layoutRevision??1,'Published catalog matches shoe model');
console.log(JSON.stringify({version:manifest.version,preview:manifest.preview===true,verifiedFiles:lines.length,publicFiles:publicFiles.length,defaultEdition:manifest.defaultEdition,dataAccess:linked?'link':'encrypted',shoeFrame,checks:'passed'}));
