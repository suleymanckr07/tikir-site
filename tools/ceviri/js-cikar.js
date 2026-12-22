// JS dosyalarındaki Türkçe metin parçalarını çıkarır (çalışma anı çevirisi için)
// Kullanım: NODE_PATH=/opt/node-tools/node_modules node tools/ceviri/js-cikar.js > tools/ceviri/js-tr.json
const acorn=require('acorn'),walk=require('acorn-walk'),fs=require('fs'),path=require('path');
const R=path.join(__dirname,'../../assets');
const files=['site.js','extra.js','scene.js','search.js','motion.js'];
const TR=process.env.ALL?/^(?=.*\p{Lu}|.* )(?!.*[{}=;\/\\]|.*\b(var|px|rem|em|rgba?|const|function|return|data-|aria-|class|https?)\b)[\p{L}0-9 .,:;!?()'’“”"%₺×·–—+\-→←↑]+$/u:/[ğışçöüĞİŞÇÖÜâ]|\b(ve|için|bir|ile|yok|var|gün|saat|dk|adet|gece|kişi|Masa|Oda|Hesap|Kasa|Sipariş)\b/;
const out=new Map();
const ent=s=>s.replace(/&nbsp;/g,' ').replace(/&amp;/g,'&').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/&middot;/g,'·').replace(/&rarr;/g,'→');
function add(raw,f,partial){
  // HTML parçalara böl; etiket içi öznitelikleri ayrıca al
  const attrs=[...raw.matchAll(/\b(?:placeholder|aria-label|title|alt|data-tip)="([^"$]*)"/g)].map(m=>m[1]);
  const txt=raw.replace(/<[^>]*>/g,'\u0000').split('\u0000');
  for(let s of [...txt,...attrs]){s=ent(s).replace(/\s+/g,' ').trim();if(!s||!TR.test(s))continue;if(/^[\w.-]+$/.test(s)&&!/[ğışçöüİ]/.test(s))continue;
   if(!out.has(s))out.set(s,{f,partial})}
}
for(const f of files){
  const src=fs.readFileSync(path.join(R,f),'utf8');
  let ast;try{ast=acorn.parse(src,{ecmaVersion:'latest',sourceType:f==='scene.js'?'module':'script'})}catch(e){console.error(f,e.message);continue}
  walk.full(ast,n=>{
    if(n.type==='Literal'&&typeof n.value==='string')add(n.value,f,false);
    if(n.type==='TemplateLiteral')n.quasis.forEach(q=>add(q.value.cooked||'',f,n.expressions.length>0));
  });
}
console.log(JSON.stringify(Object.fromEntries(out),null,0));
