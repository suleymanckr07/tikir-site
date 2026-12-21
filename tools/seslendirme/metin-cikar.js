// Kullanım: node metin-cikar.js http://localhost:8000/ sayfalar.txt metin_klasoru  → her sayfanın okunan maddeleri (JSON)
const {chromium}=require('playwright');const fs=require('fs');
const pages=['',...fs.readFileSync(process.argv[3],'utf8').split('\n').filter(Boolean),'404.html'];
fs.mkdirSync(process.argv[4]+'',{recursive:true});
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1280,height:900}});const sum=[];
for(const u of pages){await p.goto(process.argv[2]+u,{waitUntil:'networkidle'});await p.waitForTimeout(200);
 const r=await p.evaluate(()=>{const btn=document.querySelector('.ra-btn');if(!btn||!window.__raItems)return null;
  const seg=location.pathname.replace('/tikir-site/','').replace(/(^|\/)(index|404)\.html$/,'$1').replace(/\/$/,'');
  return {lang:document.documentElement.lang,label:btn.innerText.split('\n')[0],items:window.__raItems()}});
 if(!r){sum.push([u,'YOK']);continue}
 const slug=(u.replace(/index\.html$/,'').replace(/\/$/,'').replace(/\//g,'-'))||'ana-sayfa';
 const w=r.items.reduce((n,x)=>n+x.t.split(/\s+/).length,0);
 fs.writeFileSync(process.argv[4]+'/'+slug+'.json',JSON.stringify({slug,lang:r.lang,items:r.items},null,0));
 sum.push([slug,r.lang,r.label,r.items.length,w])}
console.log(sum.map(x=>x.join('\t')).join('\n'));await b.close()})();
