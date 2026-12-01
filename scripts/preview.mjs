import http from 'node:http';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const repository=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const args=process.argv.slice(2);
const option=(name,fallback)=>{const index=args.indexOf(name);if(index<0)return fallback;if(!args[index+1]||args[index+1].startsWith('--'))throw Error(name+' 需要参数。');return args[index+1]};
const root=path.resolve(option('--directory',repository));
const port=Number(option('--port',process.env.PORT||4175));
if(!Number.isInteger(port)||port<1||port>65535)throw Error('端口无效。');
const types={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.json':'application/json; charset=utf-8','.md':'text/plain; charset=utf-8','.png':'image/png','.jpg':'image/jpeg'};
const prefix='/home-renovation';
http.createServer(async(req,res)=>{try{
  const url=new URL(req.url,'http://localhost');
  const relative=decodeURIComponent(url.pathname).replace(new RegExp('^'+prefix),'');
  if(relative.split('/').some(p=>p.startsWith('.'))){res.writeHead(404);res.end();return;}
  let file=path.resolve(root,'.'+relative);
  if(!file.startsWith(root+path.sep)&&file!==root){res.writeHead(404);res.end();return;}
  if((await fs.stat(file)).isDirectory())file=path.join(file,'index.html');
  const bytes=await fs.readFile(file);res.writeHead(200,{'Content-Type':types[path.extname(file)]||'application/octet-stream','Cache-Control':'no-store'});res.end(bytes);
}catch{res.writeHead(404);res.end('Not found');}}).listen(port,'127.0.0.1',()=>console.log('住记预览：http://127.0.0.1:'+port+prefix+'/'));
