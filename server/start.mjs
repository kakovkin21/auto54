import http from 'node:http';
import fs from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {createProvider,identifier,keyword} from './oem-provider.mjs';
const root=fileURLToPath(new URL('../',import.meta.url));
const port=Number(process.env.PORT||8080),host='127.0.0.1';
const provider=createProvider({key:process.env.SOLOCATALOG_API_KEY});
const mime={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.jpg':'image/jpeg','.png':'image/png','.webp':'image/webp','.svg':'image/svg+xml','.ico':'image/x-icon'};
const publicFiles=new Set(['index.html','app.js','style.css','catalog-visual.js','vehicle-identification.js','vehicle-research.js','japanese-directory.js','catalog-expansion.js','swap-plans.js','oem-client.js','interchange-compare.js','interchange-client.js','demo-oem.js']);
const send=(res,status,data)=>{res.writeHead(status,{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store','X-Content-Type-Options':'nosniff'});res.end(JSON.stringify(data))};
async function readBody(req){let text='';for await(const chunk of req){text+=chunk;if(text.length>4096)throw Object.assign(new Error('Request too large.'),{status:413})}return JSON.parse(text)}
const server=http.createServer(async(req,res)=>{
 try{
  const hosts=[host+':'+port,'localhost:'+port];if(!hosts.includes(req.headers.host))return send(res,403,{error:'Unrecognized host.'});
  const route=new URL(req.url,'http://'+host+':'+port).pathname;
  if(route.startsWith('/api/oem/')){
   if(req.headers.origin&&!hosts.some(h=>req.headers.origin==='http://'+h))return send(res,403,{error:'Cross-origin request rejected.'});
   if(route==='/api/oem/status'&&req.method==='GET')return send(res,200,{configured:Boolean(process.env.SOLOCATALOG_API_KEY),provider:'SoloCatalog'});
   if(req.method!=='POST'||!['/api/oem/decode','/api/oem/search'].includes(route)||!/^application\/json(?:;|$)/i.test(req.headers['content-type']||''))return send(res,405,{error:'Unsupported request.'});
   const body=await readBody(req);let vin,q;
   try{vin=identifier(body?.identifier);if(route.endsWith('/search'))q=keyword(body?.query)}catch(e){return send(res,400,{error:e.message})}
   const data=route.endsWith('/search')?await provider.search(vin,q):await provider.decode(vin);return send(res,200,data);
  }
  if(req.method!=='GET')return send(res,405,{error:'Unsupported request.'});
  const file=route==='/'?'index.html':decodeURIComponent(route.slice(1));
  if(!publicFiles.has(file)&&!/^assets\/[A-Za-z0-9_.\/-]+\.(?:png|jpg|webp|svg|ico)$/i.test(file))return send(res,404,{error:'Not found.'});
  if(file.split('/').includes('..'))return send(res,404,{error:'Not found.'});
  const data=await fs.readFile(path.join(root,file));
  res.writeHead(200,{'Content-Type':mime[path.extname(file)]||'application/octet-stream','X-Content-Type-Options':'nosniff'});res.end(data);
 }catch(e){send(res,e.status|| (e.code==='ENOENT'?404:e instanceof SyntaxError?400:502),{error:e.status?e.message:e.code==='ENOENT'?'Not found.':'Request failed or provider unavailable.'})}
});
server.listen(port,host,()=>console.log('AUTO54 local server: http://'+host+':'+port+' (OEM provider '+(process.env.SOLOCATALOG_API_KEY?'configured':'not configured')+')'));
