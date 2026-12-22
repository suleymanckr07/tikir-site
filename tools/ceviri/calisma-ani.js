/* Tıkır çalışma anı çevirisi: JS'nin sonradan ürettiği Türkçe metinleri sayfa diline çevirir.
   Sözlük bu dosyanın önüne eklenir (tools/ceviri/js-yap.py). */
(()=>{const D=self.TKI_D||{},P=(self.TKI_P||[]).map(([k,v])=>[new RegExp('^'+k+'$','u'),v,!/\p{L}/u.test(v.replace(/\$\d/g,''))]);
const NR=/\d+(?:[.,]\d+)*/g,N=s=>s.replace(NR,'#'),DN={};
for(const k in D){const n=N(k);if(n!==k&&!(n in DN))DN[n]=k}
function tr(s,dep){if(!s)return null;if(Object.prototype.hasOwnProperty.call(D,s))return D[s];if(!/[.!?]$/.test(s)&&Object.prototype.hasOwnProperty.call(D,s+'.'))return D[s+'.'].replace(/[.。]$/,'');
 const k=DN[N(s)];if(k){const a=s.match(NR),b=k.match(NR);let t=D[k];b.forEach((v,i)=>{t=t.split(v).join('\u0001'+i+'\u0001')});return t.replace(/\u0001(\d+)\u0001/g,(_,i)=>a[i])}
 if((dep||0)>8)return null;
 for(const[re,v,g]of P){const m=s.match(re);if(!m)continue;let hit=0;const o=v.replace(/\$(\d)/g,(_,i)=>{const c=m[i]||'';const r=tr(c,(dep||0)+1);if(r!=null&&r!==c)hit++;return r==null?c:r});if(g&&!hit)continue;return o}
 return null}
const W=new WeakMap(),SKIP='script,style,textarea,[data-noi18n],code';
function txt(n){const v=n.nodeValue;if(!v||W.get(n)===v)return;const s=v.trim();if(!s||s.length>600||!/\p{L}/u.test(s))return;
 const p=n.parentElement;if(!p||p.closest(SKIP))return;const r=tr(s.replace(/\s+/g,' '));
 if(r!=null&&r!==s){const o=v.replace(s,r);W.set(n,o);n.nodeValue=o}else W.set(n,v)}
const AT=['placeholder','aria-label','title','alt'];
function att(el){for(const a of AT){const v=el.getAttribute&&el.getAttribute(a);if(!v)continue;const r=tr(v.trim());if(r!=null&&r!==v)el.setAttribute(a,r)}}
function walk(root){if(root.nodeType===3)return txt(root);if(root.nodeType!==1)return;if(root.closest&&root.closest(SKIP))return;att(root);
 root.querySelectorAll('[placeholder],[aria-label],[title],[alt]').forEach(att);
 const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let n;while(n=w.nextNode())txt(n)}
const mo=new MutationObserver(ms=>{for(const m of ms){if(m.type==='characterData')txt(m.target);else if(m.type==='attributes')att(m.target);else m.addedNodes.forEach(walk)}});
mo.observe(document.documentElement,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:AT});
const go=()=>walk(document.body);document.readyState==='loading'?document.addEventListener('DOMContentLoaded',go):go();
self.tkCevir=tr})();
