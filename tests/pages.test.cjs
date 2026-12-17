// Anonymous, synthetic, loopback-only checks at the actual Pages subpath.
const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const http = require('node:http');
const crypto = require('node:crypto');
const {chromium} = require('playwright');
const root = path.resolve(__dirname, '..');
const prefix = '/claimnco-prototype/';
const types = {'.html':'text/html','.css':'text/css','.js':'text/javascript','.webmanifest':'application/manifest+json','.png':'image/png','.woff2':'font/woff2','.webp':'image/webp','.svg':'image/svg+xml'};
const digest = buf => crypto.createHash('sha256').update(buf).digest('hex');
const appAssets = ['index.html','app.js','styles.css','manifest.webmanifest','ridge.webp','publicsans.woff2','sourceserif4.woff2','assets/icons/apple-touch-icon.png','assets/icons/icon-192.png','assets/icons/icon-512.png','assets/icons/icon-maskable-512.png'];
const version = '23';
const active = 'claimnco-prototype-v'+version;
const cacheURL = n => n+(['app.js','styles.css','manifest.webmanifest'].includes(n)?'?v='+version:'');

test('Pages: versioned entry, mobile metadata and locally distributed assets',()=>{
 const html=fs.readFileSync(path.join(root,'index.html'),'utf8');
 for(const file of ['app.js','styles.css','manifest.webmanifest'])assert.ok(html.includes(cacheURL(file)),file);
 assert.ok(html.includes('assets/icons/apple-touch-icon.png'));
 assert.ok(html.includes('service-worker.js'));
 assert.ok(html.includes('Fictional details only.'));
 assert.doesNotMatch(html,/<script[^>]+src="https?:|<link[^>]+href="https?:/i);
 const manifest=JSON.parse(fs.readFileSync(path.join(root,'manifest.webmanifest')));
 assert.equal(manifest.scope,'./');assert.equal(manifest.start_url,'./');assert.equal(manifest.display,'standalone');
 assert.match(manifest.description,/fictional/i);assert.ok(html.includes(manifest.theme_color));
 for(const f of [...appAssets,'publicsans-OFL.txt','sourceserif4-OFL.txt'])assert.ok(fs.statSync(path.join(root,f)).size>0);
});

test('Pages: offline reload uses the matching shell, not another project or a previous case', {timeout:40000}, async()=>{
 const legacy=process.env.CLAIMNCO_OLD;let directory=legacy||root;
 const server=http.createServer((req,res)=>{
  const pathname=new URL(req.url,'http://localhost').pathname;
  const name=pathname.slice(prefix.length)||'index.html';const file=path.join(directory,name);
  if(!pathname.startsWith(prefix)||!/^([\w-]+\/)*[\w.-]+$/.test(name)||!types[path.extname(name)]||!fs.existsSync(file)){res.writeHead(404);res.end();return;}
  res.writeHead(200,{'Content-Type':types[path.extname(name)],'Cache-Control':'no-store'});res.end(fs.readFileSync(file));
 });
 await new Promise(r=>server.listen(0,'127.0.0.1',r));let b;
 try{
  const base='http://127.0.0.1:'+server.address().port+prefix;
  b=await chromium.launch({channel:'chrome'});const ctx=await b.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true});const p=await ctx.newPage();p.setDefaultTimeout(6500);
  const errors=[];p.on('pageerror',e=>errors.push(e.message));
  await ctx.route('**/*',r=>{const u=r.request().url();if(u.startsWith(base))return r.continue();if(directory===root)errors.push('unexpected origin');return r.abort()});
  await p.goto(base);await p.waitForFunction(async()=>!!(await navigator.serviceWorker.getRegistration())?.active);
  if(legacy){
   const old=await p.evaluate(async()=>{
    await navigator.serviceWorker.ready;const cache=(await caches.keys()).find(k=>/^claimnco-prototype-v(21|22)$/.test(k));if(!cache)return null;
    const previous=await caches.open(cache), sibling=await caches.open('other-project');
    for(const f of ['index.html','app.js']){const r=await previous.match('./'+f);await sibling.put('./'+f,r.clone());if(f==='app.js')await sibling.put('./app.js?v=23',r.clone());}
    return cache;
   });assert.ok(old);directory=root;
   await p.evaluate(async()=>{const reg=await navigator.serviceWorker.ready;await reg.update()});
  }
  await p.waitForFunction(async name=>{const ks=await caches.keys();return ks.includes(name)&&!ks.includes('claimnco-prototype-v21')&&!ks.includes('claimnco-prototype-v22')&&!!navigator.serviceWorker.controller},active);
  await p.reload();await p.waitForSelector('#packetButton');await p.evaluate(()=>document.fonts.ready);
  await p.tap('[data-add-condition]');await p.fill('#conditionName','Fictional issue 82');await p.fill('#vsoQuestions','Where is the example?');await p.tap('[data-condition-form] [type=submit]');await p.tap('#packetButton');assert.match(await p.innerText('#summaryOutput'),/Fictional issue 82/);
  const records=await p.evaluate(async name=>{
   const c=await caches.open(name);const out={};
   for(const req of await c.keys()){
    const r=await c.match(req);const bytes=await r.arrayBuffer();out[req.url]=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes)),b=>b.toString(16).padStart(2,'0')).join('');
   }return out;
  },active);
  const expected=Object.fromEntries(appAssets.map(n=>[base+cacheURL(n),digest(fs.readFileSync(path.join(root,n)))]));assert.deepEqual(records,expected);
  if(legacy)assert.equal(await p.evaluate(async()=>!!(await caches.match('./index.html',{cacheName:'other-project'}))),true);
  await ctx.setOffline(true);await p.reload();await p.waitForSelector('.landscape');
  const status=await p.evaluate(async()=>{
   await document.fonts.ready;const img=new Image();img.src='./ridge.webp';await img.decode();return {width:img.naturalWidth,fonts:[...document.fonts].filter(f=>f.status==='loaded').length,conditions:state.conditions.length,stage:state.stage,area:state.vso.searchLocation,storage:localStorage.length+sessionStorage.length};
  });assert.deepEqual(status,{width:2400,fonts:2,conditions:0,stage:'',area:'',storage:0});
  await p.tap('#packetButton');assert.doesNotMatch(await p.innerText('#summaryOutput'),/Fictional issue 82|Where is the example/);await p.tap('#askNcoButton');assert.equal(await p.locator('[data-ask-scenario]:visible').count(),18);assert.deepEqual(errors,[]);
 }finally{if(b)await b.close();server.closeAllConnections();server.close()}
});
