/* Tıkır: paket bulucu, telefona QR, içindekiler takibi, paylaş, menü matrisi */
(()=>{
const SRC=document.currentScript&&document.currentScript.src;
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---- paket bulucu ---- */
$$('.pf').forEach(pf=>{const f=$('.pf-f',pf),r=$('.pf-r',pf);f.addEventListener('submit',e=>e.preventDefault());
 f.addEventListener('change',()=>{
  const v=i=>{const x=f.querySelector(`[name=pf${i}]:checked`);return x?+x.value:null};
  $$('.pf-q',f).forEach((q,i)=>q.classList.toggle('done',v(i)!==null));
  const a=v(0),b=v(1),c=v(2);if(a===null||b===null||c===null)return;
  const k=(a===1||b===2)?'zincir':(b===1||c===0)?'isletme':'baslangic';
  const btn=$(`.pk a[href*="paket=${k}"]`);const card=btn&&btn.closest('.pk');
  $$('.pk').forEach(x=>x.classList.toggle('pick',x===card));
  $('b',r).textContent=card?$('h3',card).textContent:k;$('p',r).textContent=pf.dataset[k]||'';
  $('a',r).href=(SRC?new URL(pf.dataset.to.slice(1)+(/\/index\.html$/.test(location.pathname)?'index.html':''),new URL('../',SRC)).href:pf.dataset.to)+'?paket='+k;r.hidden=false;
  if(card&&!RM){card.classList.remove('flash');void card.offsetWidth;card.classList.add('flash')}
 })});

/* ---- telefona QR (yalnız geniş ekranda) ---- */
const qrs=$$('[data-qr]');
if(qrs.length&&SRC&&matchMedia('(min-width:821px)').matches&&/^https?:/.test(location.protocol)){
 const s=document.createElement('script');s.src=new URL('vendor/qrcode.js',SRC).href;
 s.onload=()=>qrs.forEach(el=>{try{const url=location.href.split('#')[0]+(el.dataset.qr||'');const q=qrcode(0,'M');q.addData(url);q.make();
  const n=q.getModuleCount();let d='';for(let y=0;y<n;y++)for(let x=0;x<n;x++)if(q.isDark(y,x))d+=`M${x} ${y}h1v1h-1z`;
  el.innerHTML=`<svg viewBox="-2 -2 ${n+4} ${n+4}" shape-rendering="crispEdges" aria-hidden="true"><rect x="-2" y="-2" width="${n+4}" height="${n+4}" rx="1.5" fill="#fff"/><path d="${d}" fill="#0E1216"/></svg>`;
  el.closest('.qrc').classList.add('ready')}catch(_){}});
 document.head.appendChild(s)}

/* ---- içindekiler: okunan başlığı işaretle ---- */
const toc=$('.toc');
if(toc){const links=$$('a[href^="#"]',toc);
 const hs=links.map(a=>document.getElementById(decodeURIComponent(a.hash.slice(1))));let raf=0;
 const upd=()=>{raf=0;const lim=innerHeight*.3;let k=-1;hs.forEach((h,i)=>{if(h&&h.getBoundingClientRect().top<lim)k=i});links.forEach((a,i)=>a.classList.toggle('on',i===k))};
 addEventListener('scroll',()=>{if(!raf)raf=requestAnimationFrame(upd)},{passive:true});upd()}

/* ---- paylaş ---- */
$$('[data-share]').forEach(b=>b.addEventListener('click',async()=>{const u=location.href.split('#')[0],t=document.title;
 try{if(navigator.share){await navigator.share({title:t,url:u});return}await navigator.clipboard.writeText(u);
  const o=b.innerHTML;b.textContent=document.documentElement.lang==='tr'?'Bağlantı kopyalandı':'Link copied';setTimeout(()=>b.innerHTML=o,1800)}catch(_){}}));

/* ---- menü matrisi ---- */
const mx=$('#mmx');
if(mx){
 const SAMPLE=[['Lahmacun',420,110,70],['Fırın sütlaç',90,160,40],['Izgara köfte',380,320,140],['Çoban salata',60,90,60],['Ayran',300,40,12]];
 const G={y:['Yıldız','g-y','Koruyun; menüde göze çarpan yerde tutun.'],e:['Emektar','g-e','Maliyeti ya da porsiyonu gözden geçirin.'],b:['Bilmece','g-b','Görünür kılın; garsonlar önersin.'],z:['Zayıf','g-z','Çıkarmayı ya da yenilemeyi düşünün.']};
 let rows=SAMPLE.map(r=>r.slice());
 const tb=$('tbody',mx),svg=$('svg',mx),sum=$('.mmx-s',mx);
 const num=v=>{const n=parseFloat(String(v).replace(',','.'));return isFinite(n)&&n>=0?n:0};
 const fmt=n=>Math.round(n).toLocaleString('tr-TR');
 const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 function table(){tb.innerHTML=rows.map((r,i)=>`<tr data-i="${i}"><td><input aria-label="Ürün adı" value="${esc(r[0])}" maxlength="40"></td>`+
  [1,2,3].map(j=>`<td><input type="number" inputmode="decimal" min="0" step="any" aria-label="${['','Satış adedi','Satış fiyatı','Reçete maliyeti'][j]}" value="${r[j]}"></td>`).join('')+
  `<td class="grp"></td><td><button type="button" class="mmx-x" aria-label="Satırı sil">×</button></td></tr>`).join('');calc()}
 function calc(){
  const ok=rows.filter(r=>r[0].trim()&&r[1]>0);const sales=ok.reduce((a,r)=>a+r[1],0);
  const avgS=ok.length?sales/ok.length:0,avgC=sales?ok.reduce((a,r)=>a+r[1]*(r[2]-r[3]),0)/sales:0;
  const grp=r=>{const c=r[2]-r[3],hi=r[1]>=avgS,hc=c>=avgC;return hi&&hc?'y':hi?'e':hc?'b':'z'};
  $$('tr',tb).forEach((tr,i)=>{const r=rows[i],td=$('.grp',tr);if(!(r[0].trim()&&r[1]>0)){td.innerHTML='';return}const g=G[grp(r)];td.innerHTML=`<span class="gb ${g[1]}" title="${g[2]}">${g[0]}</span>`});
  // grafik
  const W=680,H=340,L=46,B=34,T=14,R=14,pw=W-L-R,ph=H-T-B;
  const mxS=Math.max(1,...ok.map(r=>r[1]))*1.12,cs=ok.map(r=>r[2]-r[3]),mnC=Math.min(0,...cs),mxC=Math.max(1,...cs)*1.15;
  const X=v=>L+v/mxS*pw,Y=v=>T+ph-(v-mnC)/(mxC-mnC)*ph;
  let o=`<rect x="${L}" y="${T}" width="${pw}" height="${ph}" class="pl"/>`;
  if(ok.length){const ax=X(avgS),ay=Y(avgC);
   o+=`<rect x="${ax}" y="${T}" width="${L+pw-ax}" height="${ay-T}" class="q qy"/><rect x="${L}" y="${ay}" width="${ax-L}" height="${T+ph-ay}" class="q qz"/>`;
   o+=`<line x1="${ax}" y1="${T}" x2="${ax}" y2="${T+ph}" class="av"/><line x1="${L}" y1="${ay}" x2="${L+pw}" y2="${ay}" class="av"/>`;
   o+=`<text x="${L+pw-6}" y="${T+14}" class="ql" text-anchor="end">Yıldız</text><text x="${L+6}" y="${T+14}" class="ql">Bilmece</text><text x="${L+pw-6}" y="${T+ph-8}" class="ql" text-anchor="end">Emektar</text><text x="${L+6}" y="${T+ph-8}" class="ql">Zayıf</text>`}
  o+=`<text x="${L+pw/2}" y="${H-6}" class="ax" text-anchor="middle">Satış adedi</text><text x="12" y="${T+ph/2}" class="ax" text-anchor="middle" transform="rotate(-90 12 ${T+ph/2})">Kâr katkısı (₺)</text>`;
  o+=ok.map(r=>{const g=G[grp(r)];const x=X(r[1]),y=Y(r[2]-r[3]);return `<g class="pt ${g[1]}"><circle cx="${x}" cy="${y}" r="6"/><text x="${x+(x>L+pw-90?-10:10)}" y="${y+4}" text-anchor="${x>L+pw-90?'end':'start'}">${esc(r[0])}</text></g>`}).join('');
  svg.innerHTML=o;
  const cnt={y:0,e:0,b:0,z:0};ok.forEach(r=>cnt[grp(r)]++);
  sum.textContent=ok.length?`Ortalama satış ${fmt(avgS)} adet, ağırlıklı ortalama kâr katkısı ₺${fmt(avgC)}. `+Object.keys(cnt).filter(k=>cnt[k]).map(k=>`${cnt[k]} ${G[k][0].toLocaleLowerCase('tr')}`).join(', ')+'.':'Satış adedi girilmiş en az bir ürün yazın.'}
 tb.addEventListener('input',e=>{const tr=e.target.closest('tr');if(!tr)return;const i=+tr.dataset.i,c=[...tr.querySelectorAll('input')].indexOf(e.target);rows[i][c]=c?num(e.target.value):e.target.value;calc()});
 tb.addEventListener('click',e=>{const b=e.target.closest('.mmx-x');if(!b)return;rows.splice(+b.closest('tr').dataset.i,1);table()});
 $('.mmx-add',mx).addEventListener('click',()=>{if(rows.length>=20)return;rows.push(['',0,0,0]);table();const ins=$$('tr:last-child input',tb);ins[0]&&ins[0].focus()});
 $('.mmx-rst',mx).addEventListener('click',()=>{rows=SAMPLE.map(r=>r.slice());table()});
 table()}
})();

;(()=>{// 7. tur: cihaz rengi seçici + eğim
const D={deniz:['#22a69d','#e39a35',0x2aa39c,0xe0a050],gece:['#4a5f95','#7f93d6',0x3a4c72,0x56689f],kehribar:['#d9a45a','#f0c27a',0xd8a45c,0xc98f45],mercan:['#e47a66','#ffb4a6',0xe07a68,0xea8672],gumus:['#c5cad1','#4d5158',0xa4a8af,0x4a4e55]};
const NM={tr:['Renk',{deniz:'Deniz',gece:'Gece',kehribar:'Kehribar',mercan:'Mercan',gumus:'Gümüş'}],en:['Color',{deniz:'Teal',gece:'Midnight',kehribar:'Amber',mercan:'Coral',gumus:'Silver'}],de:['Farbe',{deniz:'Petrol',gece:'Mitternacht',kehribar:'Bernstein',mercan:'Koralle',gumus:'Silber'}],ru:['Цвет',{deniz:'Бирюза',gece:'Полночь',kehribar:'Янтарь',mercan:'Коралл',gumus:'Серебро'}],ar:['اللون',{deniz:'فيروزي',gece:'منتصف الليل',kehribar:'كهرماني',mercan:'مرجاني',gumus:'فضي'}]};
const L=(document.documentElement.lang||'tr').slice(0,2),T=NM[L]||NM.en,R=document.documentElement;
let cur='deniz';try{cur=localStorage.getItem('sc-dev')||'deniz'}catch(e){}if(!D[cur])cur='deniz';
function set(k,save){cur=k;R.dataset.dev=k;window.__devC=[D[k][2],D[k][3]];if(window.__dev3d)window.__dev3d(D[k][2],D[k][3]);
 document.querySelectorAll('.swp button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.c===k?'true':'false'));
 if(save)try{localStorage.setItem('sc-dev',k)}catch(e){}}
function picker(){const w=document.createElement('div');w.className='swp';w.setAttribute('role','group');w.setAttribute('aria-label',T[0]);
 const l=document.createElement('b');l.textContent=T[0];w.appendChild(l);
 Object.keys(D).forEach(k=>{const b=document.createElement('button');b.type='button';b.dataset.c=k;b.title=T[1][k];b.setAttribute('aria-label',T[1][k]);b.style.setProperty('--a',D[k][0]);b.style.setProperty('--b',D[k][1]);b.addEventListener('click',()=>set(k,true));w.appendChild(b)});return w}
const st=document.getElementById('stage');
if(st){const g=document.createElement('div');g.className='dglow';g.setAttribute('aria-hidden','true');st.insertBefore(g,st.firstChild);
 const h=st.querySelector('.htx .buy');if(h)h.parentNode.insertBefore(picker(),h.nextSibling)}
document.querySelectorAll('.phead .devs').forEach(d=>{const p=d.parentNode,s=p.querySelector('.shot');p.insertBefore(picker(),s?s.nextSibling:d.nextSibling);
 if(matchMedia('(hover:hover) and (prefers-reduced-motion:no-preference)').matches){const z=d.closest('.phead');
  z.addEventListener('pointermove',e=>{const b=d.getBoundingClientRect(),x=(e.clientX-b.left)/b.width-.5,y=(e.clientY-b.top)/b.height-.5;d.style.setProperty('--try',(Math.max(-.6,Math.min(.6,x))*9).toFixed(2)+'deg');d.style.setProperty('--trx',(Math.max(-.6,Math.min(.6,-y))*6).toFixed(2)+'deg')},{passive:true});
  z.addEventListener('pointerleave',()=>{d.style.setProperty('--try','0deg');d.style.setProperty('--trx','0deg')})}});
set(cur,false);
// 3B açılamazsa yedek laptop görseli yazının üstüne binmesin
if(st){const fb=st.querySelector('.fb'),hx=st.querySelector('.htx');let shown=false;
 const fit=()=>{if(!fb||!hx||st.classList.contains('gl'))return;fb.style.width='';const a=fb.getBoundingClientRect(),t=hx.querySelector('.hh')||hx,tb=t.getBoundingClientRect();
  const room=tb.top-a.top-24;if(a.height>room&&room>80)fb.style.width=Math.floor(a.width*room/a.height)+'px'};
 // 3B gelmezse yedek görsel, yazı tipleri yüklenip boyutu oturduktan sonra bir kez belirir; sonra yalnız pencere boyu değişince ayarlanır
 const ready=document.fonts&&document.fonts.ready?document.fonts.ready:Promise.resolve();
 const reveal=()=>{if(shown||st.classList.contains('gl'))return;shown=true;fit();requestAnimationFrame(()=>st.classList.add('nogl'))};
 new MutationObserver(()=>{if(st.dataset.nogl)ready.then(reveal)}).observe(st,{attributes:true,attributeFilter:['data-nogl']});
 if(st.dataset.nogl)ready.then(reveal);
 addEventListener('resize',()=>{if(shown)fit()});setTimeout(()=>ready.then(reveal),3200)}
})();

;(()=>{// 8. tur
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const low=s=>(s||'').toLocaleLowerCase('tr').normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/ı/g,'i');
const NS='http://www.w3.org/2000/svg',el=(n,a)=>{const e=document.createElementNS(NS,n);for(const k in a)e.setAttribute(k,a[k]);return e};

// ---------- yoğun saat planlayıcı (örnek veri)
const ru=$('#rush');
if(ru){const H=[11,12,13,14,15,16,17,18,19,20,21,22,23],DN=['Pazartesi','Salı','Çarşamba','Perşembe','Cuma','Cumartesi','Pazar'];
 const DATA=[[8,18,22,12,8,9,14,24,30,26,16,9,4],[9,19,24,13,8,10,15,26,32,28,17,10,5],[9,20,25,14,9,10,16,28,34,30,18,10,5],[10,21,26,14,10,11,18,31,38,33,21,12,6],[11,23,29,16,11,13,22,38,50,56,44,28,14],[16,28,34,26,20,22,30,44,54,52,46,34,20],[20,32,36,30,24,24,28,36,40,34,24,14,8]];
 const svg=$('svg',ru),rng=$('input',ru),out=$('output',ru),sum=$('.rush-s',ru);let d=4;
 const defs=el('defs',{});defs.innerHTML='<linearGradient id="rg1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2E9BF0"/><stop offset="1" stop-color="#14A3A0"/></linearGradient><linearGradient id="rg2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F06B5B"/><stop offset="1" stop-color="#F2A33A"/></linearGradient>';svg.appendChild(defs);
 const W=680,B=228,T=30,bw=34,gap=(W-40-H.length*bw)/(H.length-1),MX=60;
 for(let k=0;k<=3;k++){const y=B-(B-T)*k/3;svg.appendChild(el('line',{x1:20,x2:W-20,y1:y,y2:y,class:'rush-g'}))}
 const bars=H.map((h,i)=>{const x=20+i*(bw+gap),g=el('g',{});const r=el('rect',{x,y:B,width:bw,height:0,rx:6,fill:'url(#rg1)'});const t=el('text',{x:x+bw/2,y:B-6,'text-anchor':'middle',class:'rush-n'});const l=el('text',{x:x+bw/2,y:B+22,'text-anchor':'middle',class:'rush-x'});l.textContent=String(h);g.append(r,t,l);svg.appendChild(g);return{r,t}});
 function draw(){const v=DATA[d],cap=+rng.value;out.textContent=cap;let pk=0;v.forEach((n,i)=>{if(n>v[pk])pk=i});
  const need=v.map(n=>Math.max(1,Math.ceil(n/cap)));
  v.forEach((n,i)=>{const h=(B-T)*n/MX,b=bars[i];b.r.setAttribute('y',B-h);b.r.setAttribute('height',h);b.r.setAttribute('fill',i===pk?'url(#rg2)':'url(#rg1)');b.t.setAttribute('y',B-h-8);b.t.textContent=need[i];b.t.classList.toggle('pk',i===pk)});
  sum.innerHTML=`<b>${DN[d]}</b> en yoğun saat <b>${H[pk]}:00</b> (${v[pk]} sipariş). Bu saat için örnek tahmin: <b>${need[pk]} garson</b>. Gün boyunca en az ${Math.min(...need)}, en çok ${Math.max(...need)} garson.`}
 $$('.rush-d button',ru).forEach(b=>b.addEventListener('click',()=>{d=+b.dataset.d;$$('.rush-d button',ru).forEach(x=>x.setAttribute('aria-pressed',x===b?'true':'false'));draw()}));
 rng.addEventListener('input',draw);draw();}

// ---------- rol demosu
const ro=$('#rol');
if(ro){const M=[[1,0,0,0,0,0,0],[1,1,0,0,0,0,0],[1,1,1,1,1,1,0],[1,1,1,1,1,1,1]],li=$$('.rol-l li',ro);
 const set=r=>{li.forEach((l,i)=>{l.classList.toggle('on',!!M[r][i]);l.style.setProperty('--d',(i*0.04)+'s')});$$('.rol-t button',ro).forEach(b=>b.setAttribute('aria-pressed',+b.dataset.r===r?'true':'false'))};
 $$('.rol-t button',ro).forEach(b=>b.addEventListener('click',()=>set(+b.dataset.r)));set(0);}

// ---------- sektör arama
const gr=$('#groups');
if(gr){const w=document.createElement('div');w.className='sfind rv in';
 w.innerHTML='<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"></circle><path d="m20 20-3.5-3.5"></path></svg><input type="search" placeholder="Sektörünüzü yazın: kafe, berber, market…" aria-label="Sektör ara" autocomplete="off"><span class="sfind-c" aria-live="polite"></span>';
 gr.parentNode.insertBefore(w,gr);const inp=$('input',w),cnt=$('.sfind-c',w);
 const none=document.createElement('p');none.className='sfind-0';none.hidden=true;none.innerHTML='Bu adla bir sektör bulamadık. "Diğer" paneliyle başlayabilir ya da <a href="'+(($('a[href*="iletisim"]')||{}).getAttribute?$('a[href*="iletisim"]').getAttribute('href'):'/iletisim/')+'">bize yazabilirsiniz</a>.';gr.appendChild(none);
 const cards=$$('.card.sc',gr);
 inp.addEventListener('input',()=>{const q=low(inp.value.trim());let n=0;cards.forEach(c=>{const ok=!q||low(c.textContent).includes(q);c.hidden=!ok;if(ok)n++});
  $$('.grp',gr).forEach(g=>{g.hidden=!$$('.card.sc',g).some(c=>!c.hidden)});none.hidden=n>0;cnt.textContent=q?n+' sonuç':''});}

// ---------- rehber kategori filtresi
const ac=$('.acards');
if(ac&&!$('.ameta')){const cs=$$('.acard',ac),cats=[...new Set(cs.map(c=>($('.akat',c)||{}).textContent).filter(Boolean))];
 if(cats.length>1){const w=document.createElement('div');w.className='chips';w.setAttribute('role','group');w.setAttribute('aria-label','Kategori');
  ['Tümü',...cats].forEach((c,i)=>{const b=document.createElement('button');b.type='button';b.textContent=c;b.setAttribute('aria-pressed',i?'false':'true');
   b.addEventListener('click',()=>{$$('button',w).forEach(x=>x.setAttribute('aria-pressed',x===b?'true':'false'));cs.forEach(k=>{k.hidden=i&&(($('.akat',k)||{}).textContent!==c)})});w.appendChild(b)});
  ac.parentNode.insertBefore(w,ac)}}

// ---------- yukarı çık (ilerleme halkası)
const tb=document.createElement('button');tb.type='button';tb.className='totop';
const L={tr:'Yukarı çık',en:'Back to top',de:'Nach oben',ru:'Наверх',ar:'إلى الأعلى'}[(document.documentElement.lang||'tr').slice(0,2)]||'Top';
tb.setAttribute('aria-label',L);tb.title=L;
tb.innerHTML='<svg viewBox="0 0 44 44" aria-hidden="true"><circle class="tt-b" cx="22" cy="22" r="19"></circle><circle class="tt-p" cx="22" cy="22" r="19" pathLength="100"></circle><path class="tt-a" d="M22 29V16M16 21l6-6 6 6"></path></svg>';
document.body.appendChild(tb);
tb.addEventListener('click',()=>scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'}));
let tk=0;const tt=()=>{tk=0;const h=document.documentElement,m=h.scrollHeight-innerHeight,p=m>0?scrollY/m:0;tb.style.setProperty('--sp',(p*100).toFixed(1));tb.classList.toggle('on',scrollY>700)};
addEventListener('scroll',()=>{if(!tk)tk=requestAnimationFrame(tt)},{passive:true});tt();

// ---------- uygulama olarak yükle (destekleyen tarayıcılarda)
let dp=null;addEventListener('beforeinstallprompt',e=>{e.preventDefault();dp=e;
 const cp=$('footer .cp');if(!cp||$('.inst',cp))return;const b=document.createElement('button');b.type='button';b.className='inst';
 b.innerHTML='<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v11M7 10l5 5 5-5M5 20h14"></path></svg>'+({tr:'Uygulama olarak yükle',en:'Install app',de:'Als App installieren',ru:'Установить приложение',ar:'ثبّت التطبيق'}[(document.documentElement.lang||'tr').slice(0,2)]||'Install');
 b.addEventListener('click',async()=>{if(!dp)return;dp.prompt();await dp.userChoice;dp=null;b.remove()});cp.appendChild(b)});
})();

;(()=>{// 9. tur: form koruması (bal küpü, çok hızlı gönderim, art arda gönderim)
const T0=Date.now(),L=(document.documentElement.lang||'tr').slice(0,2);
const M={fast:{tr:'Lütfen bilgileri kontrol edip bir kez daha gönderin.',en:'Please check your details and send again.',de:'Bitte prüfen Sie Ihre Angaben und senden Sie erneut.',ru:'Проверьте данные и отправьте ещё раз.',ar:'يرجى التحقق من البيانات والإرسال مرة أخرى.'},
 wait:{tr:'Talebiniz az önce gönderildi. Yeni bir talep için lütfen bir dakika bekleyin.',en:'Your request was just sent. Please wait a minute before sending another.',de:'Ihre Anfrage wurde gerade gesendet. Bitte warten Sie eine Minute.',ru:'Заявка только что отправлена. Подождите минуту.',ar:'تم إرسال طلبك للتو. يرجى الانتظار دقيقة.'}};
const say=(f,k)=>{const m=f.querySelector('#ferr,.lf-msg');if(m){m.textContent=M[k][L]||M[k].en;if(m.classList.contains('lf-msg'))m.className='lf-msg bad'}};
const last=()=>{try{return +sessionStorage.getItem('sc-sent')||0}catch(_){return 0}};
document.addEventListener('submit',e=>{const f=e.target;if(!f.matches||!f.matches('#frm,.lead-f'))return;
 const stop=()=>{e.preventDefault();e.stopImmediatePropagation()};
 const hp=f.querySelector('[name=_gotcha]');if(hp&&hp.value){stop();return}
 if(Date.now()-T0<2500){stop();say(f,'fast');return}
 if(Date.now()-last()<60000){stop();say(f,'wait');return}},true);
document.addEventListener('reset',e=>{if(e.target.matches&&e.target.matches('#frm,.lead-f'))try{sessionStorage.setItem('sc-sent',Date.now())}catch(_){}},true);
})();

;(()=>{// 10. tur: tanıtım videosu
const v=document.getElementById('tvid');if(!v)return;const box=v.closest('.vbox'),pb=box.querySelector('.vplay');
const go=t=>{if(t!=null)try{v.currentTime=t}catch(_){}box.classList.add('on');v.play().catch(()=>{})};
const q=+(new URLSearchParams(location.search).get('t'))||0;pb.addEventListener('click',()=>go(q||null));
v.addEventListener('play',()=>box.classList.add('on'));
const bs=[...document.querySelectorAll('.vch button')];
bs.forEach(b=>b.addEventListener('click',()=>{go(+b.dataset.t);box.scrollIntoView({behavior:'smooth',block:'center'})}));
v.addEventListener('timeupdate',()=>{let k=-1;bs.forEach((b,i)=>{if(v.currentTime>=+b.dataset.t-.05)k=i});bs.forEach((b,i)=>b.classList.toggle('on',i===k))});
// ekrandan çıkınca duraklat
if('IntersectionObserver' in window)new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting&&!v.paused)v.pause()}),{threshold:.15}).observe(v);
})();

;(()=>{// 12. tur: ihtiyaç analizi sihirbazı
const f=document.getElementById('ihf');if(!f)return;
const W=f.closest('.ih-w'),S=W.querySelector('.ih-side'),$=(q,r=f)=>r.querySelector(q),$$=(q,r=f)=>[...r.querySelectorAll(q)];
const secs=$$('.ih-s'),N=secs.length,T0=Date.now(),KEY='sc-ih';
const SEKN=JSON.parse(f.dataset.sekn||'{}'),MASA=JSON.parse(f.dataset.masa||'[]');
const PK=['Başlangıç','İşletme','Zincir'],PKK=['baslangic','isletme','zincir'];
const PRIV=['ad','telefon','eposta','kvkk','_gotcha','ozet'];
let step=0,seen=0,man=new Set();
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const val=n=>{const e=f.elements[n];if(!e)return'';if(e instanceof RadioNodeList||e.length&&e[0]&&e[0].type==='radio'){const c=$$(`[name="${n}"]`).find(x=>x.checked);return c?c.value:''}return(e.value||'').trim()};
const lab=n=>{const c=$$(`[name="${n}"]`).find(x=>x.checked);return c?c.nextElementSibling.textContent:''};
const multi=n=>$$(`[name="${n}"]:checked`).map(x=>x.value);
const needs=()=>$$('.ih-n').map(l=>{const i=l.querySelector('input');return{k:i.value,on:i.checked,s:l.dataset.s,l:l.dataset.l==null?null:+l.dataset.l,t:l.querySelector('.ih-nt').textContent,note:l.dataset.note||'',el:l,i}});

/* öneriler: sektör + sorunlar; kullanıcının elle değiştirdiklerine dokunmaz */
function suggest(){const sg=new Set((SEKN[val('sektor')]||'').split(' ').filter(Boolean));
 $$('[name=pain]:checked').forEach(p=>p.dataset.n.split(' ').forEach(k=>sg.add(k)));
 if(val('sube')&&val('sube')!=='1')sg.add('sube');
 if(['excel','program'].includes(val('mevcut')))sg.add('aktarim');
 needs().forEach(n=>{n.el.querySelector('.ih-sg').hidden=!sg.has(n.k);if(!man.has(n.k))n.i.checked=sg.has(n.k)})}

function pkg(){let l=0;needs().forEach(n=>{if(n.on&&n.l!=null)l=Math.max(l,n.l)});
 const sb=val('sube'),pr=val('personel');const why=[];
 if(sb&&sb!=='1'){l=2;why.push('birden fazla şube')}
 if(pr==='16+'){l=2;why.push('15 kişiden büyük ekip')}else if(pr==='4-15'&&l<1){l=1;why.push('4–15 kişilik ekip')}
 if(!why.length)needs().forEach(n=>{if(n.on&&n.l===l&&l>0&&why.length<2)why.push(n.t.charAt(0).toLowerCase()+n.t.slice(1))});
 return{l,why}}

function cover(){const on=needs().filter(n=>n.on);if(!on.length)return null;
 const sc=on.reduce((a,n)=>a+(n.s==='y'?1:n.s==='p'?.5:0),0);
 return{pc:Math.round(sc/on.length*100),on,y:on.filter(n=>n.s==='y'),p:on.filter(n=>n.s==='p'),n:on.filter(n=>n.s==='n')}}

const NOTE_N='Sitede anlatılan özellikler arasında yok. Görüşmede ihtiyacınızı dinleyip açıkça söyleyelim.';
function side(){const c=cover(),p=pkg(),sek=val('sektor');
 S.querySelector('.ih-pc').textContent=c?'%'+c.pc:'–';
 S.querySelector('.ih-cn').textContent=c?`Seçtiğiniz ${c.on.length} ihtiyacın ${c.y.length} tanesi programda hazır`+(c.p.length?`, ${c.p.length} tanesi şartlı`:'')+'.':'Henüz ihtiyaç seçmediniz.';
 S.querySelector('.ih-cov .v').style.strokeDasharray=(c?c.pc:0)+' 100';
 S.querySelector('.ih-pk').textContent=sek||val('sube')||c?PK[p.l]:'–';
 S.querySelector('.ih-sk').textContent=sek?sek:'–';
 const g=S.querySelector('.ih-gap'),ul=g.querySelector('ul');const gp=c?[...c.p,...c.n]:[];g.hidden=!gp.length;
 ul.innerHTML=gp.map(n=>`<li class="${n.s}"><b>${esc(n.t)}</b><span>${esc(n.s==='n'?(n.note?n.note+' ':'')+NOTE_N:n.note)}</span></li>`).join('');
 const mi=$('.ih-mini');if(mi){mi.querySelector('.ih-mp').textContent=c?'%'+c.pc:'–';mi.querySelector('.v').style.strokeDasharray=(c?c.pc:0)+' 100';mi.querySelector('.ih-mt').textContent=c?`${c.y.length}/${c.on.length} ihtiyaç hazır`:(sek?sek+' · ihtiyaç seçin':'İhtiyaç seçin, uyumu burada görün');mi.querySelector('.ih-mk').textContent=(sek||val('sube')||c)?PK[p.l]:''}
 const m=$('.ih-q.ih-masa');if(m)m.hidden=!MASA.includes(sek)}

/* ilk hafta planı: yalnız programda olan adımlar */
function week(){const on=new Set(needs().filter(n=>n.on&&n.s!=='n').map(n=>n.k)),cz=multi('cihaz'),sek=val('sektor')||'sektörünüz',st=[];
 st.push(['Hesabınızı açın',`Sektör olarak “${sek}” seçin; panel sektörünüze göre şekillenir.`]);
 if(['excel','program'].includes(val('mevcut'))||on.has('aktarim'))st.push(['Verinizi taşıyın','Ürünlerinizi ve müşterilerinizi Excel/CSV ile aktarın'+(on.has('veresiye')?'; veresiye bakiyeleri de gelir.':'.')]);
 else st.push(['Ürünlerinizi ekleyin','Kategorileri açın, ürünleri ve fiyatları girin'+(on.has('stok')?'; beden ve renk varyantlarını tanımlayın.':'.')]);
 if(on.has('recete'))st.push(['Reçeteleri girin','Satılan her üründe hammadde stoktan düşsün, maliyeti görün.']);
 if(on.has('masa'))st.push(['Masa planını çizin',(val('masa')?val('masa')+' masanızı':'Masalarınızı')+' salon, bahçe, teras gibi bölümlere yerleştirin.']);
 st.push(['Ekibinizi ekleyin','Personel hesaplarını açın ve rolleri verin: kim neyi görür, siz belirleyin.'+(on.has('vardiya')?' İlk haftanın vardiyasını planlayın.':'')]);
 if(cz.some(x=>/yazıcı/i.test(x))||on.has('yazici'))st.push(['Yazıcıları bağlayın','Fiş ve mutfak yazıcısını Windows yazdırma aracıyla tanıtın.']);
 if(on.has('garson')||on.has('mutfak'))st.push(['Siparişi mutfağa bağlayın',[on.has('garson')&&'garsonların telefonlarında garson ekranını açın',on.has('mutfak')&&'mutfak ekranını kurun'].filter(Boolean).join(', ').replace(/^./,c=>c.toUpperCase())+'.']);
 if(on.has('qr'))st.push(['QR menüyü hazırlayın','Menü dillerini seçin, alerjen ve diyet etiketlerini işaretleyin, QR kodları masalara koyun.']);
 if(on.has('randevu'))st.push(['Randevuyu açın','Koltuk ve ustaları tanımlayın, randevuları programdan alın.']);
 if(on.has('sadakat')||on.has('hediye'))st.push(['Müşteriyi geri getirin',[on.has('sadakat')&&'sadakat puanını',on.has('hediye')&&'hediye kartını'].filter(Boolean).join(' ve ')+' ayarlayın.']);
 if(on.has('sube'))st.push(['Şubeleri ekleyin','Diğer şubeleri tanımlayın, şube bazında yetki verin.']);
 st.push(['İlk gün sonunu alın','Kasayı kapatın, günlük özete ve satış raporlarına birlikte bakın.']);
 return st}

function plan(){const c=cover(),p=pkg(),sek=val('sektor'),is=val('isletme'),el=$('.ih-plan');
 const li=(a,cl)=>a.map(n=>`<li class="${cl}"><b>${esc(n.t)}</b>${n.note||cl==='n'?`<span>${esc(cl==='n'?(n.note?n.note+' ':'')+NOTE_N:n.note)}</span>`:''}</li>`).join('');
 const ek=val('ek'),cz=multi('cihaz');
 el.innerHTML=`<div class="ih-ph"><div><span class="eyebrow">${esc(is||'İşletmeniz')}${sek?' · '+esc(sek):''}</span><h3>${c?`İhtiyaçlarınızın %${c.pc}’i programda`:'Plan için en az bir ihtiyaç seçin'}</h3>
 <p class="mut">${[lab('sube'),lab('personel')&&lab('personel')+' çalışan',lab('fis')&&'günde '+lab('fis').toLowerCase()+' satış',val('masa')&&val('masa')+' masa'].filter(Boolean).map(esc).join(' · ')}</p></div>
 <div class="ih-pp-k"><span>Önerilen paket</span><b>${PK[p.l]}</b>${p.why.length?`<small>Çünkü: ${esc(p.why.join(', '))}.</small>`:''}</div></div>`+
 (c?`<div class="ih-cols"><div><h4>Programda hazır (${c.y.length})</h4><ul class="ih-ls">${li(c.y,'y')}</ul></div>`+
 `<div>${c.p.length?`<h4>Şartlı (${c.p.length})</h4><ul class="ih-ls">${li(c.p,'p')}</ul>`:''}${c.n.length?`<h4>Şu an yok (${c.n.length})</h4><ul class="ih-ls">${li(c.n,'n')}</ul>`:''}`+
 (ek?`<h4>Ayrıca yazdığınız</h4><p class="ih-ek">${esc(ek)}</p>`:'')+(cz.length?`<h4>Cihazlarınız</h4><p class="ih-ek">${esc(cz.join(', '))}</p>`:'')+`</div></div>`:'')+
 `<h4>İlk hafta planı</h4><ol class="ih-wk">${week().map(([a,b])=>`<li><b>${esc(a)}</b><span>${esc(b)}</span></li>`).join('')}</ol>`+
 `<p class="note">Fiyatı işletmenize göre birlikte belirleriz. Paket önerisi bir başlangıçtır, görüşmede netleşir.</p>`;
 const d=$('[data-ih=demo]');try{const u=new URL(d.dataset.base||(d.dataset.base=d.getAttribute('href')),location.href);if(sek)u.searchParams.set('sektor',sek);u.searchParams.set('paket',PKK[p.l]);d.href=u.href}catch(_){}
 const lv=$('[data-ih=live]');if(lv){const s=(sek||'').toLocaleLowerCase('tr');const k=/tekel|büfe/.test(s)?'t_tkl':/berber|kuaför|spor/.test(s)?'t_salon':(!s||/restoran|kafe|pastane/.test(s))?'t_rest':'t_mrkt';try{const u=new URL(lv.dataset.base||(lv.dataset.base=lv.getAttribute('href')),location.href);u.searchParams.set('hesap',k);lv.href=u.href}catch(_){}}}

function text(){const c=cover(),p=pkg();const L=['İhtiyaç analizi','Sektör: '+(val('sektor')||'-'),'İşletme: '+(val('isletme')||'-'),'Şehir: '+(val('sehir')||'-'),
 'Başlangıç: '+(lab('zaman')||'-'),'Şube: '+(lab('sube')||'-'),'Personel: '+(lab('personel')||'-'),'Günlük satış: '+(lab('fis')||'-')];
 if(val('masa'))L.push('Masa: '+val('masa'));L.push('Bugün: '+(lab('mevcut')||'-'));
 const pn=$$('[name=pain]:checked').map(x=>x.nextElementSibling.textContent);if(pn.length)L.push('Sorunlar: '+pn.join('; '));
 if(c){L.push('Karşılama: %'+c.pc,'Hazır: '+c.y.map(n=>n.t).join('; '));if(c.p.length)L.push('Şartlı: '+c.p.map(n=>n.t).join('; '));if(c.n.length)L.push('Şu an yok: '+c.n.map(n=>n.t).join('; '))}
 if(val('ek'))L.push('Ek: '+val('ek'));if(multi('cihaz').length)L.push('Cihazlar: '+multi('cihaz').join(', '));
 L.push('Önerilen paket: '+PK[p.l]);return L}

/* taslak: kişisel bilgiler hariç; bu cihazda ve paylaşılan bağlantıda */
function state(){const o={st:step,sn:seen,m:[...man]};for(const e of f.elements){if(!e.name||PRIV.includes(e.name))continue;
 if(e.type==='checkbox'||e.type==='radio'){if(e.checked)(o[e.name]=o[e.name]||[]).push(e.value)}else if(e.value)o[e.name]=e.value}return o}
function load(o){if(!o||typeof o!=='object')return;man=new Set(Array.isArray(o.m)?o.m:[]);
 for(const e of f.elements){if(!e.name||PRIV.includes(e.name))continue;const v=o[e.name];
  if(e.type==='checkbox'||e.type==='radio')e.checked=Array.isArray(v)&&v.includes(e.value);else if(typeof v==='string')e.value=v.slice(0,600)}
 seen=Math.min(N-1,+o.sn||0);return Math.min(N-1,+o.st||0)}
const enc=o=>btoa(unescape(encodeURIComponent(JSON.stringify(o)))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
const dec=s=>JSON.parse(decodeURIComponent(escape(atob(s.replace(/-/g,'+').replace(/_/g,'/')))));
let svT;const save=()=>{clearTimeout(svT);svT=setTimeout(()=>{try{localStorage.setItem(KEY,JSON.stringify(state()))}catch(_){}},250)};

function go(i,focus){if(i>0&&!val('sektor')){i=0;$('.ih-err0')||secs[0].querySelector('.ih-f2').insertAdjacentHTML('afterend','<p class="err ih-err0" role="alert"></p>');$('.ih-err0').textContent='Lütfen sektörünüzü seçin.';$('#ih-sek').focus();return}
 const e0=$('.ih-err0');if(e0)e0.textContent='';
 if(i===3&&step<3)suggest();step=Math.max(0,Math.min(N-1,i));seen=Math.max(seen,step);
 secs.forEach((s,k)=>s.hidden=k!==step);
 $$('.ih-st li').forEach((l,k)=>{l.classList.toggle('dn',k<step||k<=seen&&k!==step);if(k===step)l.setAttribute('aria-current','step');else l.removeAttribute('aria-current');l.querySelector('button').disabled=k>seen&&k>step+1});
 f.style.setProperty('--p',(step/(N-1)*100)+'%');
 $('[data-ih=prev]').hidden=step===0;const nx=$('[data-ih=next]');nx.hidden=step===N-1;nx.textContent=step===N-2?'Planımı göster':'Devam';
 W.classList.toggle('last',step===N-1);
 if(step===N-1)plan();side();save();
 if(focus){const h=secs[step].querySelector('h2');const r=f.getBoundingClientRect();if(r.top<0||r.top>innerHeight*.4)f.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'});h&&h.focus({preventScroll:true})}}

f.addEventListener('click',e=>{const b=e.target.closest('button,[data-ih]');if(!b)return;
 if(b.dataset.go!=null){go(+b.dataset.go,true);return}
 const a=b.dataset.ih;if(a==='next')go(step+1,true);else if(a==='prev')go(step-1,true);
 else if(a==='print'){plan();let pp=document.querySelector('body>.ih-pp');if(!pp){pp=document.createElement('div');pp.className='ih-pp';document.body.appendChild(pp)}
  pp.innerHTML='<h2>Tıkır · Size özel kurulum planı</h2>'+$('.ih-plan').innerHTML;document.documentElement.classList.add('ih-print');print()}
 else if(a==='link'){const u=location.href.split('#')[0]+'#p='+enc(state()),m=$('.ih-cp');
  const ok=()=>{m.textContent='Bağlantı kopyalandı. Ad ve telefon bağlantıya eklenmez.'};
  (navigator.clipboard&&navigator.clipboard.writeText?navigator.clipboard.writeText(u):Promise.reject()).then(ok,()=>{const t=document.createElement('textarea');t.value=u;t.setAttribute('readonly','');t.style.cssText='position:fixed;opacity:0';document.body.appendChild(t);t.select();let r=false;try{r=document.execCommand('copy')}catch(_){}t.remove();if(r)ok();else m.textContent=u})}});
addEventListener('afterprint',()=>document.documentElement.classList.remove('ih-print'));
S.querySelector('[data-ih=reset]').addEventListener('click',()=>{f.reset();man.clear();seen=0;try{localStorage.removeItem(KEY)}catch(_){}if(location.hash)history.replaceState(null,'',location.pathname+location.search);$('.ih-ok').style.display='';go(0,true)});

f.addEventListener('change',e=>{const t=e.target;
 if(t.name==='n')man.add(t.value);
 if(['sektor','pain','sube','mevcut'].includes(t.name)&&seen>=3)suggest();
 if(t.name==='sektor'){const e0=$('.ih-err0');if(e0)e0.textContent=''}
 side();if(step===N-1)plan();save()});
f.addEventListener('input',e=>{if(e.target.type!=='checkbox'&&e.target.type!=='radio'){side();save()}});

f.addEventListener('submit',async e=>{e.preventDefault();if(step<N-1){go(step+1,true);return}
 const er=$('.ih-err'),ok=$('.ih-ok'),say=m=>{er.textContent=m};say('');
 if($('[name=_gotcha]').value)return;
 const ad=val('ad'),tel=val('telefon').replace(/[\s()-]/g,''),ep=val('eposta');
 if(ad.length<2)return say('Lütfen adınızı yazın.');
 if(!/^(\+90|0)?5\d{9}$/.test(tel))return say('Lütfen geçerli bir cep telefonu yazın (05xx xxx xx xx).');
 if(ep&&!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(ep))return say('Lütfen e-posta adresini kontrol edin.');
 if(!$('#ih-kvkk').checked)return say('Devam etmek için KVKK aydınlatma metnini onaylayın.');
 if(Date.now()-T0<4000)return say('Lütfen bilgileri kontrol edip bir kez daha gönderin.');
 let last=0;try{last=+sessionStorage.getItem('sc-sent')||0}catch(_){}
 if(Date.now()-last<60000)return say('Talebiniz az önce gönderildi. Yeni bir talep için lütfen bir dakika bekleyin.');
 const L=text();L.push('Ad: '+ad,'Telefon: '+tel);if(ep)L.push('E-posta: '+ep);if(lab('arama'))L.push('Aranma zamanı: '+lab('arama'));
 f.elements.ozet.value=L.join('\n');
 const C=window.__cfg||window.SITE_CFG||{},b=$('button[type=submit]');b.disabled=true;
 try{if(C.form){const r=await fetch(C.form,{method:'POST',headers:{Accept:'application/json'},body:new FormData(f)});if(!r.ok)throw 0}
  else if(C.whatsapp)window.open('https://wa.me/'+C.whatsapp.replace(/\D/g,'')+'?text='+encodeURIComponent(L.join('\n')),'_blank','noopener');
  else if(C.eposta)location.href='mailto:'+C.eposta+'?subject='+encodeURIComponent('İhtiyaç analizi')+'&body='+encodeURIComponent(L.join('\n'));
  else throw 0;
  ok.style.display='block';try{sessionStorage.setItem('sc-sent',Date.now())}catch(_){}
  ['ad','telefon','eposta'].forEach(n=>f.elements[n].value='');$('#ih-kvkk').checked=false}
 catch(_){say('Şu an gönderilemedi. Planınızı yazdırabilir ya da bağlantısını kopyalayıp demo formuna geçebilirsiniz.')}
 b.disabled=false});

let st0=0;const h=location.hash.match(/^#p=([\w-]+)$/);
try{if(h)st0=load(dec(h[1]));else{const d=localStorage.getItem(KEY);if(d)st0=load(JSON.parse(d))}}catch(_){}
if(!val('sektor'))st0=0;go(st0,false);
})();
/* canlı demo: gerçek uygulamadaki demo girişi (assets/config.js → demoGiris) */
(()=>{const C=window.__cfg||window.SITE_CFG||{};
document.querySelectorAll('[data-demo-giris]').forEach(a=>{if(C.demoGiris)a.href=C.demoGiris});
document.querySelectorAll('[data-copy]').forEach(b=>b.addEventListener('click',async()=>{const v=C[b.dataset.copy]||'';let ok=false;
 try{await navigator.clipboard.writeText(v);ok=true}catch(_){try{const t=document.createElement('textarea');t.value=v;document.body.appendChild(t);t.select();ok=document.execCommand('copy');t.remove()}catch(_){}}
 const o=b.textContent;b.textContent=ok?'Kopyalandı':'Kopyalanamadı';setTimeout(()=>b.textContent=o,1600)}));
})();
/* 15. tur: masaüstü vitrin — açılışta cihazlar belirir ve büyür, kaydırdıkça ekran değişir */
(()=>{const stage=document.getElementById('stage'),story=document.getElementById('story'),vt=stage&&stage.querySelector('.vt');
if(!vt||!story)return; /* telefon dahil her ekranda aynı vitrin: monitör + tablet */
document.documentElement.classList.add('vt-on');
const M=[...vt.querySelectorAll('.vt-mon img')],T=[...vt.querySelectorAll('.vt-tab img')],P=[...stage.querySelectorAll('.vt-txt p')],B=[...stage.querySelectorAll('.vt-st button')],N=M.length;
const scrM=vt.querySelector('.vt-mon .vt-scr'),scrT=vt.querySelector('.vt-tab .vt-scr'),hx=stage.querySelector('.htx');
const HE=.14,OU=.9,cl=v=>Math.max(0,Math.min(1,v)),ease=t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;
let cur=-1,raf=0;
function show(k){if(k===cur)return;const first=cur<0;cur=k;
 M.forEach((m,i)=>m.classList.toggle('on',i===k));T.forEach((m,i)=>m.classList.toggle('on',i===k));
 P.forEach((m,i)=>m.classList.toggle('on',i===k));B.forEach((b,i)=>{b.classList.toggle('on',i===k);b.setAttribute('aria-current',i===k?'step':'false')});
 if(!first)[scrM,scrT].forEach(s=>{s.classList.remove('sw');void s.offsetWidth;s.classList.add('sw')});
 // sıradaki ekranı önceden yükle
 [M[k+1],T[k+1]].forEach(im=>{if(im&&im.loading==='lazy')im.loading='eager'})}
function tick(){raf=0;const r=story.getBoundingClientRect(),tot=r.height-innerHeight,p=tot>0?cl(-r.top/tot):0;
 const W=stage.clientWidth,H=stage.clientHeight,hh=hx?hx.offsetHeight:300,capH=W<760?230:150;
 const nar=W<760,s0=nar?Math.max(.26,Math.min(W*.92/1000,(H-hh-70)/640)):Math.max(.3,Math.min(W*.6/1000,(H-hh-110)/640)),s1=nar?Math.max(.26,Math.min(W*.94/1000,(H-capH-60)/640)):Math.max(.3,Math.min(W*.86/1000,(H-capH-40)/640));
 const g=ease(cl(p/HE)),o=ease(cl((p-OU)/(1-OU))),s=(s0+(s1-s0)*g)*(1-.14*o),y0=nar?Math.max(64,(H-hh-640*s0)/2+20):Math.max(12,(H-hh-90-640*s0)/2),y1=Math.max(10,(H-capH-640*s1)/2),y=y0+(y1-y0)*g-24*o;
 vt.style.setProperty('--s',s.toFixed(4));vt.style.setProperty('--y',y.toFixed(1)+'px');
 const q=cl((p-HE)/(OU-HE))*N;show(Math.min(N-1,Math.floor(q)));
 B.forEach((b,i)=>b.style.setProperty('--f',cl(q-i).toFixed(3)))}
const req=()=>{if(!raf)raf=requestAnimationFrame(tick)};
addEventListener('scroll',req,{passive:true});addEventListener('resize',req);
B.forEach((b,i)=>b.addEventListener('click',()=>{const r=story.getBoundingClientRect(),tot=r.height-innerHeight,top=scrollY+r.top;
 scrollTo({top:top+(HE+(i+.5)/N*(OU-HE))*tot,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})}));
tick();if(document.fonts&&document.fonts.ready)document.fonts.ready.then(req);addEventListener('load',req);})();
/* 15. tur: gerçek uygulama galerisi — süzgeç ve büyük görüntü */
(()=>{const g=document.querySelector('.rg-g');if(!g)return;
const C=[...g.querySelectorAll('.rg-c')],F=[...document.querySelectorAll('.rg-f button')];
F.forEach(b=>b.addEventListener('click',()=>{const k=b.dataset.k;F.forEach(x=>x.setAttribute('aria-pressed',x===b?'true':'false'));C.forEach(c=>{c.hidden=!(k==='hepsi'||c.dataset.k===k)})}));
const d=document.querySelector('.rg-dlg');if(!d||!d.showModal)return;
const im=d.querySelector('img'),cap=d.querySelector('.rg-bar span');let cur=0;
const vis=()=>C.filter(c=>!c.hidden);
const show=i=>{const v=vis();cur=(i+v.length)%v.length;const c=v[cur],s=c.querySelector('img');im.src=s.dataset.full||s.src;im.alt=s.alt;cap.textContent=c.querySelector('h3').textContent+' · '+(cur+1)+' / '+v.length};
g.addEventListener('click',e=>{const b=e.target.closest('.rg-i');if(!b)return;show(vis().indexOf(b.closest('.rg-c')));d.showModal()});
d.querySelector('[data-p]').onclick=()=>show(cur-1);d.querySelector('[data-n]').onclick=()=>show(cur+1);d.querySelector('[data-x]').onclick=()=>d.close();
d.addEventListener('click',e=>{if(e.target===d)d.close()});
d.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')show(cur-1);if(e.key==='ArrowRight')show(cur+1)});})();

/* 16. tur: sekmeli gerçek ekran gezgini */
(()=>{const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
document.querySelectorAll('[data-rsx]').forEach(x=>{
 const bs=[...x.querySelectorAll('.rsx-b')],im=[...x.querySelectorAll('.rsx-i img')],lab=x.querySelector('.rsb span');
 let k=0,t=0,auto=!RM,vis=false,hold=false,raf=0,last=0;const D=6500;
 function go(n,user){bs[k].style.setProperty('--p',0);k=(n+bs.length)%bs.length;
  bs.forEach((b,i)=>{const on=i===k;b.setAttribute('aria-selected',on);b.tabIndex=on?0:-1});
  im.forEach((m,i)=>{if(i===k||i===(k+1)%im.length)m.loading='eager';m.classList.toggle('on',i===k)});
  if(lab)lab.textContent='Tıkır · '+bs[k].dataset.l;t=0;if(user){auto=false;bs.forEach(b=>b.style.setProperty('--p',0))}
  if(user&&matchMedia('(max-width:900px)').matches)bs[k].scrollIntoView({block:'nearest',inline:'center',behavior:RM?'auto':'smooth'})}
 bs.forEach((b,i)=>{b.addEventListener('click',()=>go(i,1));
  b.addEventListener('keydown',e=>{const d={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1}[e.key];
   if(d){e.preventDefault();go(k+d,1);bs[k].focus()}else if(e.key==='Home'){e.preventDefault();go(0,1);bs[0].focus()}else if(e.key==='End'){e.preventDefault();go(bs.length-1,1);bs[k].focus()}})});
 x.addEventListener('pointerenter',()=>hold=true);x.addEventListener('pointerleave',()=>hold=false);
 x.addEventListener('focusin',()=>hold=true);x.addEventListener('focusout',()=>hold=false);
 function loop(ts){raf=0;if(!vis||!auto)return;const dt=last?Math.min(ts-last,100):0;last=ts;
  if(!hold&&!document.hidden){t+=dt/D;bs[k].style.setProperty('--p',Math.min(t,1).toFixed(3));if(t>=1)go(k+1)}
  raf=requestAnimationFrame(loop)}
 new IntersectionObserver(es=>{vis=es[0].isIntersecting;if(vis&&auto&&!raf){last=0;raf=requestAnimationFrame(loop)}},{threshold:.35}).observe(x);
});})();

/* 20. tur: otel sayfasında denenebilir mini otel programı (yalnız tarayıcıda, örnek veri) */
(()=>{const R=document.querySelector('[data-otd]');if(!R)return;
const N=14,TL=new Intl.NumberFormat('tr-TR',{maximumFractionDigits:0}),tl=v=>'₺'+TL.format(v);
const TY={S:['Standart',2200,2600],D:['Deniz Manzaralı',3200,3800],A:['Aile Odası',4200,4800]};
const PN={oda:['Yalnız oda',0],kah:['Oda + kahvaltı',200],yp:['Yarım pansiyon',450]};
const KY=['Telefon','Doğrudan','Kapıdan','Online sayfa','Acente','Booking.com','Expedia'];
const GUN=['Paz','Pzt','Sal','Çar','Per','Cum','Cmt'],AY=['Oca','Şub','Mar','Nis','May','Haz','Tem','Ağu','Eyl','Eki','Kas','Ara'];
const T0=new Date();T0.setHours(12,0,0,0);const dt=i=>{const d=new Date(T0);d.setDate(d.getDate()+i);return d};
const dtx=i=>{const d=dt(i);return d.getDate()+' '+AY[d.getMonth()]};
const ST={ops:'Opsiyonlu',onay:'Onaylı',kon:'Konaklıyor',cikti:'Çıktı',iptal:'İptal'};
const OD={kirli:'Kirli',temiz:'Temiz',kontrol:'Kontrol edildi',ariza:'Arızalı'},OK={kirli:'Kirli',temiz:'Temiz',kontrol:'Kontrol ✓',ariza:'Arızalı'};
const $=s=>R.querySelector(s),e=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
let rooms,bk,seq,view='onburo',hk='yap',q='',qs='';
function seed(){rooms=[['101','S','kontrol'],['102','S','kirli'],['103','S','temiz'],['104','S','temiz'],['201','D','temiz'],['202','D','kontrol'],['203','D','kirli'],['301','A','kontrol'],['302','A','ariza']].map(([no,t,s])=>({no,t,s,not:''}));
 rooms[8].not='Klima bakımda · '+dtx(3)+' tarihine kadar';
 const B=(r,t,f,n,ad,tel,a,c,p,k,s,x,kap)=>({r,t,f,n,ad,tel,a,c,p,k,s,x:x||[],kap:kap||0,ind:0});
 bk=[B('201','D',-2,2,'Mehmet Kaya','0533 999 88 77',2,0,'kah','Booking.com','kon',[['Minibar: su ×2, çikolata',180],['Restoran / bar: akşam yemeği',1200]],1500),
  B('202','D',-1,4,'John Smith','+44 7700 900123',2,0,'yp','Expedia','kon',[],0),
  B('101','S',0,3,'Ayşe Yılmaz','0532 111 22 33',2,0,'kah','Telefon','onay',[],1000),
  B('301','A',0,4,'Deniz Arslan','0544 111 22 00',2,2,'kah','Doğrudan','onay',[],2000),
  B(null,'S',0,1,'Zeynep Koç','0532 555 66 77',2,0,'oda','Kapıdan','onay',[],0),
  B('103','S',2,2,'Can Öztürk','0505 111 22 33',2,0,'kah','Telefon','onay',[],0),
  B('203','D',3,3,'Selin Aydın','0542 222 11 00',2,0,'oda','Acente','ops',[],0),
  B('202','D',5,4,'Elif Demir','0537 200 12 34',2,1,'kah','Online sayfa','ops',[],0),
  B('104','S',6,2,'Burak Şahin','0530 444 55 66',1,0,'oda','Telefon','onay',[],0),
  B('301','A',8,3,'Aras ailesi','0533 222 44 55',2,2,'yp','Booking.com','onay',[],3000)];
 bk.forEach((b,i)=>b.id='R-'+String(i+1).padStart(5,'0'));seq=bk.length}
const room=no=>rooms.find(r=>r.no===no),live=b=>b.s!=='iptal'&&b.s!=='cikti';
const ngt=i=>{const d=dt(i).getDay();return d===5||d===6};
const rate=(t,i)=>TY[t][ngt(i)?2:1];
function clash(r,f,n,skip){return bk.some(b=>b!==skip&&live(b)&&b.r===r&&b.f<f+n&&f<b.f+b.n)}
function freeRooms(t,f,n,skip){return rooms.filter(o=>o.t===t&&o.s!=='ariza'&&!clash(o.no,f,n,skip))}
function freeCount(t,i){const un=bk.filter(b=>live(b)&&!b.r&&b.t===t&&b.f<=i&&i<b.f+b.n).length;return Math.max(freeRooms(t,i,1).length-un,0)}
function typeFree(t,f,n){for(let i=f;i<f+n;i++)if(freeCount(t,i)<1)return false;return true}
function folyo(b){let k=0;for(let i=b.f;i<b.f+b.n;i++)k+=rate(b.t,i);const p=PN[b.p][1]*(b.a+b.c)*b.n,x=b.x.reduce((a,v)=>a+v[1],0),v=Math.round(k*.02),t=k+p+x-b.ind+v;return{k,p,x,v,t,kal:t-b.kap}}
const msg=$('.otd-m'),V=$('.otd-v'),D=$('.otd-d'),DB=D.querySelector('.otd-db');
function say(t){msg.textContent=t;msg.classList.remove('on');void msg.offsetWidth;msg.classList.add('on')}
const chip=s=>`<span class="otd-st ${s}">${ST[s]}</span>`;
const tonight=()=>bk.filter(b=>live(b)&&b.f<=0&&0<b.f+b.n&&(b.s==='kon'||b.f===0));
/* ---------- görünümler */
function vOnburo(){const tn=tonight(),sell=rooms.filter(r=>r.s!=='ariza').length,occ=tn.length,kon=bk.filter(b=>b.s==='kon');
 const adr=occ?Math.round(tn.reduce((a,b)=>a+rate(b.t,0),0)/occ):0,hz=rooms.filter(r=>r.s==='temiz'||r.s==='kontrol').length;
 const gir=bk.filter(b=>b.f===0&&(b.s==='onay'||b.s==='ops'||b.s==='kon')),cik=bk.filter(b=>(b.s==='kon'&&b.f+b.n<=0)||(b.s==='cikti'&&b.cd));
 const it=(b,btn)=>`<li><button type="button" class="otd-li" data-b="${b.id}"><span class="otd-no">${b.r||'—'}</span><span class="otd-nm"><b>${e(b.ad)}</b><small>${b.id} · ${TY[b.t][0]}</small></span>${chip(b.s)}</button>${btn||''}</li>`;
 return`<div class="otd-k"><div><small>Bu gece doluluk</small><b>%${sell?Math.round(occ/sell*100):0}</b><span>${occ} / ${sell} oda</span><i style="--w:${sell?occ/sell*100:0}%"></i></div>
 <div><small>Ortalama oda fiyatı</small><b>${tl(adr)}</b><span>bu gece, dolu oda başına</span></div>
 <div><small>Konaklayan</small><b>${kon.length} oda</b><span>${kon.reduce((a,b)=>a+b.a+b.c,0)} misafir</span></div>
 <div class="w"><small>Oda durumu</small><b>${hz} hazır</b><span>${rooms.filter(r=>r.s==='kirli').length} kirli · ${rooms.filter(r=>r.s==='ariza').length} arızalı</span></div></div>
 <div class="otd-act"><button type="button" class="otd-p" data-new>+ Yeni rezervasyon</button><button type="button" class="otd-q" data-walk>Kapıdan gelen misafir</button></div>
 <div class="otd-3"><div class="otd-box"><h4>Bugün girişler <span>${gir.length}</span></h4><ul>${gir.map(b=>it(b,b.s==='onay'?`<button type="button" class="otd-p sm" data-a="giris" data-id="${b.id}">Giriş yap</button>`:b.s==='ops'?`<button type="button" class="otd-q sm" data-a="onay" data-id="${b.id}">Onayla</button>`:'')).join('')||'<li class="otd-0">Bugün giriş yok.</li>'}</ul></div>
 <div class="otd-box"><h4>Bugün çıkışlar <span>${cik.length}</span></h4><ul>${cik.map(b=>it(b,b.s==='kon'?`<button type="button" class="otd-p sm" data-b="${b.id}">Çıkış</button>`:'')).join('')||'<li class="otd-0">Bugün çıkış yok.</li>'}</ul></div>
 <div class="otd-box"><h4>Konaklayanlar <span>${kon.length}</span></h4><ul>${kon.map(b=>it(b)).join('')||'<li class="otd-0">Konaklayan yok.</li>'}</ul></div></div>`}
function vSema(){
 const head='<div class="otd-row otd-h"><div class="otd-rc">Oda</div>'+Array.from({length:N},(_,i)=>{const d=dt(i);return`<div class="otd-dc${i===0?' td':''}${ngt(i)?' we':''}"><b>${GUN[d.getDay()]}</b>${d.getDate()} ${AY[d.getMonth()]}</div>`}).join('')+'</div>';
 let last='';const rows=rooms.map(r=>{let sec='';if(r.t!==last){last=r.t;
   sec=`<div class="otd-row otd-sec"><div class="otd-rc">${TY[r.t][0]} <span>${tl(TY[r.t][1])}</span></div>${Array.from({length:N},(_,i)=>{const v=freeCount(r.t,i);return`<div class="otd-fr${v?'':' z'}">${v}</div>`}).join('')}</div>`}
  const cells=Array.from({length:N},(_,i)=>`<button type="button" class="otd-c${i===0?' td':''}" style="grid-column:${i+2}" data-r="${r.no}" data-i="${i}"${r.s==='ariza'?' disabled':''} aria-label="Oda ${r.no}, ${dtx(i)}: boş, rezervasyon ekle"></button>`).join('');
  const bars=bk.filter(b=>b.r===r.no&&b.s!=='iptal'&&b.f+b.n>0&&b.f<N).map(b=>{const a=Math.max(b.f,0),z=Math.min(b.f+b.n,N);
   return`<button type="button" class="otd-b ${b.s}${b.f<0?' cut':''}" style="grid-column:${a+2}/span ${z-a}" data-b="${b.id}" title="${e(b.ad)} · ${ST[b.s]}"><span>${e(b.ad)}</span></button>`}).join('');
  return sec+`<div class="otd-row${r.s==='ariza'?' ar':''}"><div class="otd-rc"><b>${r.no}</b><span class="otd-s ${r.s}">${OK[r.s]}</span></div>${cells}${bars}</div>`}).join('');
 return`<div class="otd-w"><div class="otd-g">${head+rows}</div></div><div class="otd-leg"><span><i style="background:#f59e0b"></i>Opsiyonlu</span><span><i style="background:#2f7de1"></i>Onaylı</span><span><i style="background:#16a34a"></i>Konaklıyor</span><span><i style="background:#9aa5b1"></i>Çıktı</span><span class="h">Tip satırındaki sayı: o gece boş oda · boş hücre: rezervasyon ekle · çubuk: folyo</span></div>`}
function vListe(){const L=bk.filter(b=>(!qs||b.s===qs)&&(!q||(b.ad+' '+b.tel+' '+b.id+' '+(b.r||'')).toLocaleLowerCase('tr').includes(q))).sort((a,b)=>a.f-b.f);
 return`<div class="otd-fl"><label>Ara<input type="search" data-q value="${e(q)}" placeholder="Ad, telefon, no, oda" autocomplete="off"></label><label>Durum<select data-qs><option value="">Tümü</option>${Object.keys(ST).map(k=>`<option value="${k}"${qs===k?' selected':''}>${ST[k]}</option>`).join('')}</select></label><button type="button" class="otd-p" data-new>+ Yeni rezervasyon</button></div>
 <div class="otd-tw"><table class="otd-t"><thead><tr><th>No</th><th>Misafir</th><th>Giriş → Çıkış</th><th>Gece</th><th>Oda</th><th>Kişi</th><th>Kaynak</th><th class="n">Tutar</th><th>Durum</th></tr></thead><tbody>${L.map(b=>`<tr data-b="${b.id}" tabindex="0"><td>${b.id}</td><td><b>${e(b.ad)}</b><small>${e(b.tel)}</small></td><td>${dtx(b.f)} → ${dtx(b.f+b.n)}</td><td>${b.n} gece<small>${PN[b.p][0]}</small></td><td>${b.r||'—'}<small>${TY[b.t][0]}</small></td><td>${b.a}+${b.c}</td><td>${b.k}</td><td class="n">${tl(folyo(b).t)}</td><td>${chip(b.s)}</td></tr>`).join('')||'<tr><td colspan="9" class="otd-0">Kayıt bulunamadı.</td></tr>'}</tbody></table></div>`}
function vKat(){const F={yap:['Yapılacaklar',r=>r.s==='kirli'||r.s==='temiz'],kirli:['Kirli',r=>r.s==='kirli'],temiz:['Temiz',r=>r.s==='temiz'],kontrol:['Kontrol edildi',r=>r.s==='kontrol'],ariza:['Arızalı',r=>r.s==='ariza'],hep:['Tümü',()=>1]};
 const occ=no=>bk.find(b=>b.r===no&&b.s==='kon'),arr=no=>bk.find(b=>b.r===no&&b.f===0&&(b.s==='onay'||b.s==='ops'));
 const btn=(no,k,t,p)=>`<button type="button" class="${p?'otd-p':'otd-q'} sm" data-hk="${k}" data-o="${no}">${t}</button>`;
 return`<div class="otd-chips" role="group" aria-label="Süz">${Object.entries(F).map(([k,[t,fn]])=>`<button type="button" data-hf="${k}" aria-pressed="${hk===k}">${t} <span>${rooms.filter(fn).length}</span></button>`).join('')}</div>
 <div class="otd-hk">${rooms.filter(F[hk][1]).map(r=>{const o=occ(r.no),a=arr(r.no);return`<div class="otd-rm ${r.s}"><div class="h"><b>${r.no}</b><span class="otd-s ${r.s}">${OD[r.s]}</span></div><small>${TY[r.t][0]} · ${r.no[0]}. kat</small>
  <p>${r.s==='ariza'?'Satış dışı · '+e(r.not):o?'Dolu · '+e(o.ad):a?'Bugün giriş · '+e(a.ad):'Boş'}</p><div class="a">${
  r.s==='kirli'?btn(r.no,'temiz','Temizlendi',1)+btn(r.no,'ariza','Arızalı'):r.s==='temiz'?btn(r.no,'kontrol','Kontrol edildi',1)+btn(r.no,'kirli','Kirli')+btn(r.no,'ariza','Arızalı'):r.s==='kontrol'?btn(r.no,'kirli','Kirli')+btn(r.no,'ariza','Arızalı'):btn(r.no,'ac','Satışa aç',1)}</div></div>`}).join('')||'<p class="otd-0">Bu süzgeçte oda yok.</p>'}</div>`}
function vRapor(){let sold=0,gel=0;const day=Array.from({length:N},(_,i)=>{const L=bk.filter(b=>b.s!=='iptal'&&b.f<=i&&i<b.f+b.n);L.forEach(b=>{sold++;gel+=rate(b.t,i)});return L.length});
 const av=rooms.filter(r=>r.s!=='ariza').length*N,act=bk.filter(b=>b.s!=='iptal'),src={};
 act.forEach(b=>{const s=src[b.k]||(src[b.k]=[0,0,0]);s[0]++;for(let i=Math.max(b.f,0);i<Math.min(b.f+b.n,N);i++){s[1]++;s[2]+=rate(b.t,i)}});
 const mx=rooms.length;
 return`<p class="otd-per">Dönem: ${dtx(0)} – ${dtx(N-1)} (${N} gece)</p><div class="otd-k"><div><small>Doluluk</small><b>%${Math.round(sold/av*100)}</b><span>${sold} / ${av} oda-gece</span></div><div><small>Oda geliri</small><b>${tl(gel)}</b><span>${act.length} rezervasyon</span></div>
 <div><small>Ortalama oda fiyatı (ADR)</small><b>${tl(sold?Math.round(gel/sold):0)}</b><span>satılan gece başına</span></div><div><small>Oda başı gelir (RevPAR)</small><b>${tl(Math.round(gel/av))}</b><span>ort. kalış ${(act.reduce((a,b)=>a+b.n,0)/(act.length||1)).toFixed(1).replace('.',',')} gece · ${bk.filter(b=>b.s==='iptal').length} iptal</span></div></div>
 <div class="otd-ch" role="img" aria-label="Günlük dolu oda sayısı">${day.map((v,i)=>`<div><i style="height:${v/mx*100}%"><em>${v}</em></i><small>${dt(i).getDate()}</small></div>`).join('')}</div>
 <div class="otd-tw"><table class="otd-t"><thead><tr><th>Kaynak</th><th class="n">Rezervasyon</th><th class="n">Gece</th><th class="n">Gelir</th></tr></thead><tbody>${Object.entries(src).sort((a,b)=>b[1][2]-a[1][2]).map(([k,s])=>`<tr><td>${k}</td><td class="n">${s[0]}</td><td class="n">${s[1]}</td><td class="n">${tl(s[2])}</td></tr>`).join('')}</tbody></table></div>
 <p class="otd-not">Programdaki rapor ekranında kimlik bildirimi için konaklayanlar listesi de bulunur; bildirimi işletme kendisi yapar.</p>`}
const VW={onburo:vOnburo,sema:vSema,liste:vListe,kat:vKat,rapor:vRapor};
function draw(){V.innerHTML=VW[view]();R.querySelectorAll('.otd-tab').forEach(t=>{const on=t.dataset.v===view;t.setAttribute('aria-selected',on);t.tabIndex=on?0:-1})}
/* ---------- pencereler */
let cur=null;
function open(html){DB.innerHTML=html;if(!D.open)D.showModal();const f=DB.querySelector('input,select,button:not([data-x])');f&&f.focus()}
function newForm(o){cur=o;const f=o.f||0,n=o.n||1;
 open(`<div class="otd-dh"><h3>${o.walk?'Kapıdan gelen misafir':'Yeni rezervasyon'}</h3><button type="button" class="otd-q sm" data-x>Kapat</button></div><form class="otd-f" data-f="new">
 <div class="otd-4"><label>Giriş<select name="f">${Array.from({length:N},(_,i)=>`<option value="${i}"${i===f?' selected':''}>${dtx(i)}</option>`).join('')}</select></label>
 <label>Gece<select name="n">${[1,2,3,4,5,7].map(v=>`<option${v===n?' selected':''}>${v}</option>`).join('')}</select></label>
 <label>Yetişkin<select name="a">${[1,2,3,4].map(v=>`<option${v===2?' selected':''}>${v}</option>`).join('')}</select></label>
 <label>Çocuk<select name="c">${[0,1,2].map(v=>`<option>${v}</option>`).join('')}</select></label></div>
 <label>Pansiyon<select name="p">${Object.entries(PN).map(([k,[t,v]])=>`<option value="${k}"${k==='kah'?' selected':''}>${t}${v?` (+${tl(v)} kişi/gece)`:''}</option>`).join('')}</select></label>
 <div class="otd-ty" role="radiogroup" aria-label="Oda tipi"></div>
 <label>Oda<select name="r"></select></label>
 <div class="otd-tot"></div>
 <fieldset><legend>Misafir</legend><label>Ad soyad<input name="ad" value="${o.walk?'Kapıdan misafir':'Misafir'}" maxlength="40" required autocomplete="off"></label>
 <div class="otd-2"><label>Telefon<input name="tel" value="0532 000 00 00" maxlength="20" autocomplete="off"></label><label>Kaynak<select name="k">${KY.map(k=>`<option${k===(o.walk?'Kapıdan':'Telefon')?' selected':''}>${k}</option>`).join('')}</select></label></div>
 <div class="otd-3f"><label>Durum<select name="s"><option value="onay">Onaylı</option><option value="ops">Opsiyonlu</option></select></label><label>Kapora (₺)<input name="kap" inputmode="numeric" value="0" maxlength="7"></label><label>İndirim (₺)<input name="ind" inputmode="numeric" value="0" maxlength="6"></label></div></fieldset>
 <p class="otd-er" hidden></p><div class="otd-a"><button type="button" class="otd-q" data-x>Vazgeç</button><button class="otd-p">${o.walk?'Kaydet ve giriş yap':'Kaydet'}</button></div></form>`);
 const F=DB.querySelector('form');F.dataset.t=o.r?room(o.r).t:'S';upd(F,o.r)}
function upd(F,pick){const f=+F.f.value,n=+F.n.value,t=F.dataset.t;
 F.querySelector('.otd-ty').innerHTML=Object.entries(TY).map(([k,[ad]])=>{let s=0;for(let i=f;i<f+n;i++)s+=rate(k,i);const ok=typeFree(k,f,n),fr=Math.min(...Array.from({length:n},(_,j)=>freeCount(k,f+j)));
  return`<button type="button" role="radio" aria-checked="${k===t}" data-ty="${k}"${ok?'':' disabled'}><b>${ad}</b><span>${tl(s)}</span><small>${ok?fr+' boş oda':'Dolu'}</small></button>`}).join('');
 const keep=pick||F.r.value;F.r.innerHTML='<option value="">Girişte otomatik atansın</option>'+rooms.filter(o=>o.t===t&&o.s!=='ariza').map(o=>`<option value="${o.no}"${o.no===keep?' selected':''}>${o.no}${clash(o.no,f,n)?' · bu tarihlerde dolu':''}</option>`).join('');
 const b={t,f,n,a:+F.a.value,c:+F.c.value,p:F.p.value,x:[],ind:Math.max(+F.ind.value||0,0),kap:0},y=folyo(b);
 F.querySelector('.otd-tot').innerHTML=`<span>Konaklama ${tl(y.k)}${y.p?` · pansiyon ${tl(y.p)}`:''}${b.ind?` · indirim −${tl(b.ind)}`:''} · vergi (%2) ${tl(y.v)}</span><b>Toplam ${tl(y.t)}</b>`}
function card(id){const b=bk.find(x=>x.id===id);cur=b;const f=folyo(b);
 const A={ops:'<button class="otd-p" data-a="onay">Onayla</button><button class="otd-q" data-a="iptal">İptal et</button>',
  onay:'<button class="otd-p" data-a="giris">Giriş yap</button><button class="otd-q" data-a="iptal">İptal et</button>',
  kon:`<button class="otd-p" data-a="cikis">Çıkış yap · ${tl(f.kal)}</button>`,cikti:'',iptal:''}[b.s];
 const fr=b.s==='kon'||b.s==='onay'||b.s==='ops'?freeRooms(b.t,Math.max(b.f,0),b.f+b.n-Math.max(b.f,0),b).filter(o=>o.no!==b.r):[];
 open(`<div class="otd-dh"><h3>${b.id} · ${e(b.ad)}</h3><button type="button" class="otd-q sm" data-x>Kapat</button></div><p class="otd-sub">${chip(b.s)} ${TY[b.t][0]} · Oda ${b.r||'— (girişte atanır)'} · ${b.k}</p>
 <div class="otd-inf"><div><small>Giriş → çıkış</small><b>${dtx(b.f)} → ${dtx(b.f+b.n)}</b><span>${b.n} gece</span></div><div><small>Kişi</small><b>${b.a} yetişkin${b.c?' + '+b.c+' çocuk':''}</b><span>${PN[b.p][0]}</span></div><div><small>İletişim</small><b>${e(b.tel)}</b><span>${b.k}</span></div></div>
 <div class="otd-a l">${A}${b.s!=='iptal'?'<button class="otd-q" data-a="wa">WhatsApp onay mesajı</button><button class="otd-q" data-a="yaz">Folyoyu yazdır</button>':''}</div>
 ${fr.length?`<label class="otd-od">Oda değiştir<select data-od><option value="">${b.r||'—'} (şu an)</option>${fr.map(o=>`<option>${o.no}</option>`).join('')}</select></label>`:''}
 <div class="otd-fo"><b>Folyo</b><div><span>Konaklama (${b.n} gece)</span><span>${tl(f.k)}</span></div>${f.p?`<div><span>Pansiyon · ${PN[b.p][0]}</span><span>${tl(f.p)}</span></div>`:''}
 ${b.x.map((x,i)=>`<div><span>${e(x[0])}${b.s==='kon'?` <button type="button" class="otd-lk" data-xi="${i}">İptal</button>`:''}</span><span>${tl(x[1])}</span></div>`).join('')}
 ${b.ind?`<div><span>İndirim</span><span>−${tl(b.ind)}</span></div>`:''}<div><span>Konaklama vergisi (%2)</span><span>${tl(f.v)}</span></div><div class="t"><span>Toplam</span><span>${tl(f.t)}</span></div>
 ${b.kap?`<div><span>${b.s==='cikti'?'Ödeme':'Kapora'}</span><span>−${tl(b.kap)}</span></div>`:''}<div class="t"><span>Kalan</span><span>${tl(b.s==='cikti'?0:f.kal)}</span></div></div>
 ${b.s==='kon'?'<div class="otd-x"><span>Harcama ekle:</span><button class="otd-q sm" data-h="Minibar|180">Minibar ₺180</button><button class="otd-q sm" data-h="Restoran / bar|600">Restoran / bar ₺600</button><button class="otd-q sm" data-h="Çamaşırhane|250">Çamaşırhane ₺250</button></div>':''}
 <div class="otd-pv" hidden></div>`)}
function pv(b,k){const P=DB.querySelector('.otd-pv'),f=folyo(b);P.hidden=false;
 P.innerHTML=k==='wa'?`<b>Mesaj önizlemesi</b><p>Merhaba ${e(b.ad)}, Mavi Koy Otel rezervasyonunuz onaylandı. ${b.id} · Giriş ${dtx(b.f)} 14:00, çıkış ${dtx(b.f+b.n)} 12:00 · ${TY[b.t][0]} · ${PN[b.p][0]}. Toplam ${tl(f.t)}${b.kap?', kapora '+tl(b.kap):''}.</p><small>Bu denemede hiçbir mesaj gönderilmez. Mesajı gönderen her zaman sizsiniz; otomatik gönderim yoktur.</small>`
 :`<div class="otd-rc2"><b>MAVİ KOY OTEL</b><span>FOLYO · ${b.id}</span><span>${e(b.ad)} · Oda ${b.r||'—'}</span><span>${dtx(b.f)} → ${dtx(b.f+b.n)} · ${b.n} gece</span><hr><span><i>Konaklama</i><i>${tl(f.k)}</i></span>${f.p?`<span><i>Pansiyon</i><i>${tl(f.p)}</i></span>`:''}${b.x.map(x=>`<span><i>${e(x[0])}</i><i>${tl(x[1])}</i></span>`).join('')}${b.ind?`<span><i>İndirim</i><i>−${tl(b.ind)}</i></span>`:''}<span><i>Konaklama vergisi</i><i>${tl(f.v)}</i></span><hr><span class="t"><i>TOPLAM</i><i>${tl(f.t)}</i></span>${b.kap?`<span><i>Ödenen</i><i>−${tl(b.kap)}</i></span>`:''}<span class="t"><i>KALAN</i><i>${tl(b.s==='cikti'?0:f.kal)}</i></span></div><small>Yazdırma önizlemesi · örnek</small>`;
 P.scrollIntoView({block:'nearest',behavior:'smooth'})}
function act(b,k){
 if(k==='onay'){b.s='onay';say(`${b.id} onaylandı`)}
 else if(k==='iptal'){b.s='iptal';say(`${b.id} iptal edildi, oda boşaldı`)}
 else if(k==='giris'){if(!b.r){const L=freeRooms(b.t,b.f,b.n,b),o=L.find(r=>r.s!=='kirli')||L[0];if(!o){say('Bu tipte boş oda yok');return}b.r=o.no}
  const r=room(b.r);b.s='kon';say(`${b.ad} giriş yaptı · Oda ${b.r}${r.s==='kirli'?' (oda kirli görünüyor)':''}`)}
 else if(k==='cikis'){const f=folyo(b);b.kap=f.t;b.s='cikti';b.cd=1;b.n=Math.max(-b.f,1);say(`Çıkış: kalan ${tl(f.kal)} kasaya alındı`)}
 draw()}
/* ---------- olaylar */
const TB=R.querySelector('.otd-tabs');
TB.addEventListener('click',ev=>{const t=ev.target.closest('.otd-tab');if(t){view=t.dataset.v;draw()}});
TB.addEventListener('keydown',ev=>{const T=[...R.querySelectorAll('.otd-tab')],i=T.findIndex(t=>t.dataset.v===view);let j=-1;
 if(ev.key==='ArrowRight')j=(i+1)%T.length;else if(ev.key==='ArrowLeft')j=(i-1+T.length)%T.length;else if(ev.key==='Home')j=0;else if(ev.key==='End')j=T.length-1;
 if(j>=0){ev.preventDefault();view=T[j].dataset.v;draw();T[j].focus()}});
V.addEventListener('click',ev=>{const t=ev.target,a=t.closest('[data-a]'),bb=t.closest('[data-b]'),c=t.closest('.otd-c'),h=t.closest('[data-hk]'),hf=t.closest('[data-hf]');
 if(a)act(bk.find(x=>x.id===a.dataset.id),a.dataset.a);
 else if(t.closest('[data-new]'))newForm({f:0,n:2});
 else if(t.closest('[data-walk]'))newForm({f:0,n:1,walk:1});
 else if(h){const r=room(h.dataset.o),k=h.dataset.hk;r.s=k==='ac'?'temiz':k;if(k==='ariza')r.not='Bakımda';draw();say(`Oda ${r.no}: ${k==='ac'?'satışa açıldı':OD[k]}`)}
 else if(hf){hk=hf.dataset.hf;draw()}
 else if(bb)card(bb.dataset.b);else if(c)newForm({r:c.dataset.r,f:+c.dataset.i,n:2})});
V.addEventListener('keydown',ev=>{const tr=ev.target.closest('tr[data-b]');if(tr&&(ev.key==='Enter'||ev.key===' ')){ev.preventDefault();card(tr.dataset.b)}});
V.addEventListener('input',ev=>{if(ev.target.matches('[data-q]')){q=ev.target.value.trim().toLocaleLowerCase('tr');const p=ev.target.selectionStart;draw();const i=V.querySelector('[data-q]');i.focus();i.setSelectionRange(p,p)}});
V.addEventListener('change',ev=>{if(ev.target.matches('[data-qs]')){qs=ev.target.value;draw();V.querySelector('[data-qs]').focus()}});
D.addEventListener('click',ev=>{const t=ev.target;if(t===D||t.closest('[data-x]')){D.close();return}
 const F=DB.querySelector('form[data-f="new"]'),ty=t.closest('[data-ty]');if(F&&ty){F.dataset.t=ty.dataset.ty;upd(F);return}
 const b=cur;if(!b||!b.id)return;const a=t.closest('[data-a]'),h=t.closest('[data-h]'),xi=t.closest('[data-xi]');
 if(h){const[n,v]=h.dataset.h.split('|');b.x.push([n,+v]);draw();card(b.id);say('Folyoya eklendi')}
 else if(xi){b.x.splice(+xi.dataset.xi,1);draw();card(b.id);say('Satır iptal edildi')}
 else if(a&&(a.dataset.a==='wa'||a.dataset.a==='yaz'))pv(b,a.dataset.a);
 else if(a){act(b,a.dataset.a);D.close()}});
D.addEventListener('change',ev=>{const F=ev.target.form;if(F&&F.dataset.f==='new'){upd(F);return}
 if(ev.target.matches('[data-od]')&&cur&&ev.target.value){const o=cur.r;cur.r=ev.target.value;draw();card(cur.id);say(`Oda değişti: ${o||'—'} → ${cur.r}`)}});
D.addEventListener('input',ev=>{const F=ev.target.form;if(F&&F.dataset.f==='new'&&ev.target.name==='ind')upd(F)});
D.addEventListener('submit',ev=>{ev.preventDefault();const F=ev.target,f=+F.f.value,n=+F.n.value,t=F.dataset.t,r=F.r.value||null,er=F.querySelector('.otd-er');
 const bad=r?clash(r,f,n):!typeFree(t,f,n);
 if(bad){er.hidden=false;er.textContent=r?`Oda ${r} bu gecelerde dolu. Çakışan rezervasyon kaydedilmez; başka oda ya da tarih seçin.`:`${TY[t][0]} bu tarihlerde dolu. Çakışan rezervasyon kaydedilmez.`;return}
 const b={id:'R-'+String(++seq).padStart(5,'0'),r,t,f,n,ad:F.ad.value.trim()||'Misafir',tel:F.tel.value.trim(),a:+F.a.value,c:+F.c.value,p:F.p.value,k:F.k.value,s:F.s.value,x:[],kap:Math.max(+F.kap.value||0,0),ind:Math.max(+F.ind.value||0,0)};
 const w=cur&&cur.walk;bk.push(b);D.close();if(w&&f===0)act(b,'giris');else{draw();say(`${b.id} kaydedildi · ${r?'Oda '+r:TY[t][0]+', oda girişte atanacak'} · ${n} gece`)}});
$('.otd-rs').addEventListener('click',()=>{seed();q='';qs='';draw();say('Örnek veriler yenilendi')});
seed();draw();R.classList.add('on')})();
/* 21. tur: WhatsApp düğmesi — assets/config.js içinde whatsapp numarası doluysa her sayfada sol altta görünür */
(()=>{const C=window.__cfg||window.SITE_CFG||{},n=(C.whatsapp||'').replace(/\D/g,'');if(!n||document.querySelector('.wa-fab'))return;
const L=(document.documentElement.lang||'tr').slice(0,2);
const T={tr:['WhatsApp’tan yazın','Merhaba, Tıkır hakkında bilgi almak istiyorum.'],en:['Chat on WhatsApp','Hello, I would like to learn more about Tıkır.'],de:['Per WhatsApp schreiben','Hallo, ich möchte mehr über Tıkır erfahren.'],ru:['Написать в WhatsApp','Здравствуйте, хочу узнать больше о Tıkır.'],ar:['راسلنا على واتساب','مرحباً، أود معرفة المزيد عن Tıkır.']}[L]||['WhatsApp','Tıkır'];
const a=document.createElement('a');a.className='wa-fab';a.href='https://wa.me/'+n+'?text='+encodeURIComponent(T[1]);a.target='_blank';a.rel='noopener noreferrer';a.setAttribute('aria-label',T[0]);
a.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a9 9 0 0 0-7.8 13.5L3 21l4.6-1.2A9 9 0 1 0 12 3z"/><path d="M8.6 8.4c.2-.5.5-.5.8-.5h.5c.2 0 .4.1.5.4l.7 1.7c.1.2 0 .4-.1.6l-.5.6c-.1.1-.2.3 0 .5.6 1 1.4 1.8 2.4 2.4.2.1.4.1.5 0l.6-.7c.2-.2.4-.2.6-.1l1.6.8c.2.1.4.3.3.5 0 .7-.4 1.3-1 1.6-.6.3-1.4.3-2.3 0-2.2-.8-4-2.6-4.8-4.8-.3-.9-.3-1.6 0-2.1z"/></svg><span>'+T[0]+'</span>';
document.body.appendChild(a)})();
/* 22. tur: "Bir arada" yörüngesi — modüller sırayla öne çıkar, merkezde adı ve açıklaması görünür; üzerine gelince o modül kalır */
(()=>{const w=document.querySelector('.hubw');if(!w)return;
const L=[...w.querySelectorAll('.hub-o li')],cb=w.querySelector('.hub-c1 b'),cs=w.querySelector('.hub-c1 small');if(!L.length||!cb)return;
const wide=matchMedia('(min-width:761px)'),RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
let k=-1,t=0,vis=false,hold=false;
function set(i){k=i;L.forEach((l,j)=>l.classList.toggle('on',j===i));if(i<0){w.classList.remove('act');return}
 cb.textContent=L[i].querySelector('.hn b').textContent;cs.textContent=L[i].querySelector('.hd').textContent;w.classList.add('act')}
function loop(){clearTimeout(t);if(!vis||hold||RM||!wide.matches)return;t=setTimeout(()=>{set((k+1)%L.length);loop()},k<0?1400:2600)}
L.forEach((l,i)=>{const a=l.querySelector('.hn');
 const on=()=>{if(!wide.matches)return;hold=true;clearTimeout(t);set(i)},off=()=>{hold=false;loop()};
 a.addEventListener('pointerenter',on);a.addEventListener('pointerleave',off);a.addEventListener('focus',on);a.addEventListener('blur',off)});
if('IntersectionObserver' in window)new IntersectionObserver(es=>{vis=es[0].isIntersecting;if(vis)loop();else clearTimeout(t)},{threshold:.35}).observe(w);
wide.addEventListener&&wide.addEventListener('change',()=>{if(!wide.matches){clearTimeout(t);set(-1)}else loop()});
})();
/* 23. tur: telefonda modern menü — tek üst çubuk, tam ekran menü paneli */
(()=>{const lnav=document.getElementById('lnav'),hdr=document.getElementById('hdr');if(!lnav||!hdr||document.querySelector('.mm'))return;
const L=(document.documentElement.lang||'tr').slice(0,2);
const T={tr:['Menü','Menüyü kapat','Sektörler','Dil','Ara'],en:['Menu','Close menu','Industries','Language','Search'],de:['Menü','Menü schließen','Branchen','Sprache','Suche'],ru:['Меню','Закрыть меню','Отрасли','Язык','Поиск'],ar:['القائمة','إغلاق القائمة','القطاعات','اللغة','بحث']}[L]||['Menu','Close','Industries','Language','Search'];
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const main=[...hdr.querySelectorAll('nav.main a')],langs=[...hdr.querySelectorAll('.langm a')],cta=lnav.querySelector('[data-cta="kayit"]'),
 contact=document.querySelector('[data-contact]'),giris=hdr.querySelector('[data-cta="giris"]'),logo=hdr.querySelector('.logo');
let sek=[];document.querySelectorAll('footer h4').forEach(h=>{if(h.nextElementSibling&&h.parentNode.querySelectorAll('a').length>4&&!sek.length&&/Sekt|Indust|Branch|Отрасл|القطاع/.test(h.textContent))sek=[...h.parentNode.querySelectorAll('a')]});
const here=location.pathname.replace(/index\.html$/,'');
const isCur=a=>{try{return new URL(a.href).pathname.replace(/index\.html$/,'')===here}catch(_){return false}};
// üst çubuk düğmeleri
const bar=document.createElement('div');bar.className='mbar';
bar.innerHTML=(logo?`<a class="mlogo" href="${esc(logo.getAttribute('href'))}" aria-label="${esc(logo.getAttribute('aria-label')||'Tıkır')}"><span class="mark">T</span></a>`:'')+
 `<button type="button" class="mico ms" aria-label="${T[4]}"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg></button>`+
 `<button type="button" class="mico mb" aria-expanded="false" aria-controls="mm" aria-label="${T[0]}"><i></i><i></i></button>`;
lnav.querySelector('.lnav-in').appendChild(bar);
// panel
const p=document.createElement('div');p.className='mm';p.id='mm';p.setAttribute('role','dialog');p.setAttribute('aria-modal','true');p.setAttribute('aria-label',T[0]);p.hidden=true;
p.innerHTML=`<div class="mm-in">`+(langs.length?`<p class="mm-h mm-hl">${T[3]}</p><div class="mm-g mm-gt">${langs.map(a=>`<a href="${esc(a.getAttribute('href'))}" lang="${esc(a.lang)}"${a.hasAttribute('aria-current')?' aria-current="true"':''}>${esc(a.textContent)}</a>`).join('')}</div>`:'')+
 `<nav class="mm-l">${main.map((a,i)=>`<a href="${esc(a.getAttribute('href'))}" style="--i:${i}"${isCur(a)?' aria-current="page"':''}><span>${esc(a.textContent)}</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg></a>`).join('')}</nav>`+
 (sek.length?`<p class="mm-h">${T[2]}</p><div class="mm-s">${sek.map(a=>`<a href="${esc(a.getAttribute('href'))}">${esc(a.textContent)}</a>`).join('')}</div>`:'')+
  `<div class="mm-c">${cta?`<a class="btn b1" href="${esc(cta.getAttribute('href'))}" data-cta="kayit">${esc(cta.textContent)}</a>`:''}${contact?`<a class="btn b2" href="${esc(contact.getAttribute('href'))}">${esc(contact.textContent)}</a>`:''}${giris?`<a class="mm-gi" href="${esc(giris.getAttribute('href'))}" data-cta="giris">${esc(giris.textContent)}</a>`:''}</div></div>`;
document.body.appendChild(p);
// demo düğmesinin adı: sayfadaki ilk "Demo" bağlantısından
const demoA=[...document.querySelectorAll('main a.btn.b2, main a.more')].find(a=>/demo|Demo|демо|عرض/.test(a.textContent));
const b2=p.querySelector('.mm-c .btn.b2');if(b2&&demoA){b2.textContent=demoA.textContent.replace(/[›»]/g,'').trim();b2.href=demoA.href}
const mb=bar.querySelector('.mb');let last=null;
const set=o=>{p.hidden=!o;requestAnimationFrame(()=>p.classList.toggle('on',o));document.documentElement.classList.toggle('mm-open',o);mb.setAttribute('aria-expanded',o);mb.setAttribute('aria-label',o?T[1]:T[0]);
 if(o){last=document.activeElement;const f=p.querySelector('a');f&&f.focus({preventScroll:true})}else if(last)last.focus({preventScroll:true})};
mb.addEventListener('click',()=>set(p.hidden));
p.addEventListener('click',e=>{if(e.target===p||e.target.closest('a'))set(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!p.hidden)set(false);
 if(e.key==='Tab'&&!p.hidden){const f=[...p.querySelectorAll('a'),mb];const i=f.indexOf(document.activeElement);if(e.shiftKey&&i<=0){e.preventDefault();f[f.length-1].focus()}else if(!e.shiftKey&&i===f.length-1){e.preventDefault();f[0].focus()}}});
bar.querySelector('.ms').addEventListener('click',()=>{const k=hdr.querySelector('[data-ks]');if(k)k.click()});
matchMedia('(min-width:834px)').addEventListener('change',e=>{if(e.matches&&!p.hidden)set(false)});
})();
/* 24. tur: video bölüm kartlarında ilerleme çubuğu, oynayan bölüm şeritte görünür kalır */
(()=>{const v=document.getElementById('tvid'),strip=document.querySelector('.vch');if(!v||!strip)return;
const B=[...strip.querySelectorAll('button')],ts=B.map(b=>+b.dataset.t);let last=-1;
v.addEventListener('timeupdate',()=>{const t=v.currentTime,d=v.duration||ts[ts.length-1]+10;let k=-1;ts.forEach((x,i)=>{if(t>=x-.05)k=i});
 B.forEach((b,i)=>{const a=ts[i],e=i+1<ts.length?ts[i+1]:d;b.style.setProperty('--p',i<k?1:i===k?Math.min(1,Math.max(0,(t-a)/(e-a))).toFixed(3):0)});
 if(k!==last&&k>=0&&!v.paused){last=k;const b=B[k];const l=b.offsetLeft-strip.clientWidth/2+b.clientWidth/2;strip.scrollTo({left:Math.max(0,l),behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})}});
})();
/* 25. tur: sesli dinle. Sektör sayfaları ve rehber yazıları tarayıcının kendi sesiyle okunur (ücretsiz, hesap gerektirmez). */
(()=>{const S=window.speechSynthesis;if(!S||!window.SpeechSynthesisUtterance)return;
/* 5 dil, tüm sayfalar. Ses dosyasının adı sayfanın yolundan: restoran, rehber-x, en-pricing, de, ana-sayfa */
const sroot=new URL((document.querySelector('script[src*="extra.js"]')||{}).src||location.href,location.href).pathname.replace(/assets\/extra\.js$/,'');
let rel=location.pathname.startsWith(sroot)?location.pathname.slice(sroot.length):location.pathname.replace(/^\//,'');rel=rel.replace(/(^|\/)index\.html$/,'').replace(/\/$/,'');
const slug=rel?rel.replace(/\//g,'-'):'ana-sayfa';
const art=document.querySelector('main article');const head=document.querySelector('.phead')||document.getElementById('htx');
if(!head||document.querySelector('.dapp,[data-demo-app]'))return;
const lang=(document.documentElement.lang||'tr').toLowerCase();const LL={tr:{p:'Bu sayfayı sesli dinle',ps:'Duraklat',r:'Devam et',st:'Bitir',now:'Okunuyor',m:'dk',ai:'Yapay ses',no:'Bu cihazda sesli okuma kullanılamıyor'},
 en:{p:'Listen to this page',ps:'Pause',r:'Resume',st:'Stop',now:'Reading',m:'min',ai:'AI voice',no:'Speech is not available on this device'},
 de:{p:'Diese Seite anhören',ps:'Pause',r:'Weiter',st:'Beenden',now:'Wird gelesen',m:'Min.',ai:'KI-Stimme',no:'Vorlesen ist auf diesem Gerät nicht verfügbar'},
 ru:{p:'Прослушать страницу',ps:'Пауза',r:'Продолжить',st:'Стоп',now:'Читается',m:'мин',ai:'Синтезированный голос',no:'Озвучивание недоступно на этом устройстве'},
 ar:{p:'استمع إلى هذه الصفحة',ps:'إيقاف مؤقت',r:'متابعة',st:'إنهاء',now:'تتم القراءة',m:'د',ai:'صوت اصطناعي',no:'القراءة الصوتية غير متاحة على هذا الجهاز'}};
const lk=lang.slice(0,2),L=LL[lk]||LL.tr,VL={tr:'tr-TR',en:'en-US',de:'de-DE',ru:'ru-RU',ar:'ar-SA'}[lk]||'tr-TR';
const root=document.querySelector('main')||document.body;
const txt=e=>{const k=[...e.childNodes];if(e.matches('li')&&k.filter(n=>n.nodeType===1).length>1&&!k.some(n=>n.nodeType===3&&n.textContent.trim()))
 return k.map(n=>n.textContent.replace(/\s+/g,' ').trim()).filter(x=>x&&!/^\d+$/.test(x)).map(x=>/[.!?:;,]$/.test(x)?x:x+'.').join(' ');return e.textContent.replace(/\s+/g,' ').trim()};
const pick=()=>[...root.querySelectorAll('h1,h2,h3,p,li,blockquote,td,summary')].filter(e=>{if(e.closest('.ctaS,figure,nav,footer,form,.shot,.crumb,.ameta,a,.rsb,.ra-bar,button,[aria-hidden="true"],.tkr,.sr-only,[role="tabpanel"],[role="tablist"],[role="status"]'))return false;if(e.matches('p,li,td')&&e.parentElement.closest('p,li,td'))return false;
 if(e.querySelector('h1,h2,h3,h4,p,li,blockquote,td')||e.matches('li')&&e.querySelector('a,button'))return false;const t=txt(e);return t.length>2&&e.offsetParent!==null});
let items=[],i=0,st='idle',vo=null;
const voice=()=>{const v=S.getVoices(),b=lang.split('-')[0];return v.find(x=>x.lang.toLowerCase().replace('_','-').startsWith(lang))||v.find(x=>x.lang.toLowerCase().startsWith(b))||null};
S.addEventListener&&S.addEventListener('voiceschanged',()=>{vo=voice()});vo=voice();
const words=pick().reduce((n,e)=>n+txt(e).split(/\s+/).length,0),min=Math.max(1,Math.round(words/150));
const btn=document.createElement('button');btn.type='button';btn.className='ra-btn';btn.setAttribute('aria-pressed','false');
btn.innerHTML='<i class="ra-ic" aria-hidden="true"><b></b><b></b><b></b><b></b></i><span class="ra-t"></span><small>~'+min+' '+L.m+'</small>';
const bar=document.createElement('div');bar.className='ra-bar';bar.setAttribute('role','region');bar.setAttribute('aria-label',L.p);bar.hidden=true;
bar.innerHTML='<i class="ra-ic on" aria-hidden="true"><b></b><b></b><b></b><b></b></i><span class="ra-n"><small>'+L.now+'</small><b></b></span><button type="button" class="ra-pp"></button><button type="button" class="ra-x" aria-label="'+L.st+'">✕</button><i class="ra-pg"></i>';
document.body.appendChild(bar);
const lead=head.querySelector('.lead')||head.querySelector('.buy')||head.querySelector('h1');lead.insertAdjacentElement('afterend',btn);
const sec=e=>{let s=e.closest('section,article');const h=s&&s.querySelector('h1,h2');return(h?h.textContent:e.textContent).replace(/\s+/g,' ').trim().slice(0,70)};
const ui=()=>{const on=st!=='idle';btn.querySelector('.ra-t').textContent=st==='play'?L.ps:st==='pause'?L.r:L.p;btn.setAttribute('aria-pressed',on);btn.classList.toggle('on',st==='play');
 bar.hidden=!on;bar.querySelector('.ra-pp').textContent=st==='play'?L.ps:L.r;bar.querySelector('.ra-ic').classList.toggle('on',st==='play');
 if(items[i])bar.querySelector('.ra-n b').textContent=sec(items[i]);if(!au)bar.style.setProperty('--p',items.length?(i/items.length).toFixed(3):0)};
const mark=()=>{document.querySelectorAll('.ra-on').forEach(e=>e.classList.remove('ra-on'));const e=items[i];if(!e)return;e.classList.add('ra-on');
 const r=e.getBoundingClientRect();if(r.top<90||r.bottom>innerHeight-110)e.scrollIntoView({block:'center',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})};
let tok=0;const say=()=>{if(i>=items.length){stop();return}const my=++tok;const u=new SpeechSynthesisUtterance(txt(items[i]));
 u.lang=vo?vo.lang:VL;if(vo)u.voice=vo;u.rate=1;
 let ok=0;u.onstart=()=>{ok=1;fail=0};u.onend=()=>{if(my!==tok||st!=='play')return;if(!ok&&++fail>1){nov();return}i++;mark();ui();say()};u.onerror=ev=>{if(my!==tok||st!=='play')return;const er=ev&&ev.error;if(er==='interrupted'||er==='canceled')return;if(ok&&!/not-allowed|synthesis|voice|language|audio/.test(er||'')){u.onend();return}nov()};mark();ui();S.speak(u)};let fail=0;const nov=()=>{stop();const sm=btn.querySelector('small');sm.textContent=L.no;btn.classList.add('ra-no')};
const base=(document.querySelector('script[src*="extra.js"]')||{}).src||location.href,sslug=slug;window.__raItems=()=>pick().map(e=>({h:dj(txt(e)),t:txt(e)}));let man=null,au=null,hmap=[];
const dj=t=>{let h=5381;for(let k=0;k<t.length;k++)h=(Math.imul(h,33)^t.charCodeAt(k))>>>0;return h.toString(16).padStart(8,'0')};
window.fetch&&fetch(new URL('ses/'+sslug+'.json',base)).then(r=>r.ok?r.json():null).then(j=>{if(j&&j.src&&Array.isArray(j.items)&&j.items.length){man=j;btn.querySelector('small').textContent='~'+Math.max(1,Math.round(j.sure/60))+' '+L.m;if(j.yapay)bar.querySelector('.ra-n small').textContent=L.now+' · '+L.ai}}).catch(()=>{});
const aplay=()=>{if(!au){au=new Audio(new URL('ses/'+man.src,base).href);items=pick();i=0;const H={};items.forEach(e=>{H[dj(txt(e))]=e});hmap=man.items.map(x=>({e:H[x.h],t0:x.t0,t1:x.t1})).filter(x=>x.e);
 au.addEventListener('timeupdate',()=>{const t=au.currentTime,h=hmap.find(x=>t>=x.t0-.05&&t<x.t1+.3);if(h){const n=items.indexOf(h.e);if(n!==i){i=n;mark()}if(items[i])bar.querySelector('.ra-n b').textContent=sec(items[i])}bar.style.setProperty('--p',(t/(au.duration||man.sure||1)).toFixed(3))});
 au.addEventListener('ended',()=>stop());au.addEventListener('error',()=>{man=null;au=null;st='idle';play()})}
 st='play';const pr=au.play();pr&&pr.catch(()=>{});ui();mark()};
const play=()=>{if(man){aplay();return}if(st==='idle'){items=pick();i=0}st='play';S.cancel();vo=vo||voice();say()};
const pause=()=>{st='pause';tok++;S.cancel();if(au)au.pause();ui()};
const stop=()=>{st='idle';tok++;S.cancel();if(au){au.pause();au.currentTime=0}bar.style.setProperty('--p',0);document.querySelectorAll('.ra-on').forEach(e=>e.classList.remove('ra-on'));i=0;ui()};
btn.addEventListener('click',()=>st==='play'?pause():play());
bar.querySelector('.ra-pp').addEventListener('click',()=>st==='play'?pause():play());
bar.querySelector('.ra-x').addEventListener('click',stop);
root.addEventListener('dblclick',e=>{if(st==='idle')return;const t=e.target.closest('h1,h2,h3,p,li,blockquote,td');if(au){const h=hmap.find(x=>x.e===t);if(h){au.currentTime=h.t0;if(au.paused)aplay()}return}const k=items.indexOf(t);if(k>-1){i=k;st='play';tok++;S.cancel();say()}});
addEventListener('pagehide',()=>{S.cancel();if(au)au.pause()});ui();
})();
