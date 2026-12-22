"""Çalışma anı çeviri dosyalarını üretir ve yabancı dil sayfalarına ekler.
Sıra: python3 tools/ceviri/yap.py  ->  python3 tools/ceviri/js-yap.py
assets/i18n/<dil>.js = (JS'de geçen metinlerin statik çevirileri + js-sozluk.tsv) + calisma-ani.js"""
import json, os, re, subprocess, glob, hashlib
K = os.path.dirname(os.path.abspath(__file__)); SITE = os.path.dirname(os.path.dirname(K))
DIL = ['en', 'de', 'ru', 'ar']
env = dict(os.environ, NODE_PATH='/opt/node-tools/node_modules')
lit = {}
for all_ in ('', '1'):
    e = dict(env); e.pop('ALL', None)
    if all_: e['ALL'] = '1'
    lit.update(json.loads(subprocess.check_output(['node', K + '/js-cikar.js'], env=e)))
keys = set(k.strip('">< ').strip() for k in lit)
SRC = ''.join(open(SITE + '/assets/' + f, encoding='utf8').read() for f in ('site.js', 'extra.js', 'scene.js'))
plain, pats = {L: {} for L in DIL}, {L: [] for L in DIL}
for line in open(K + '/js-sozluk.tsv', encoding='utf8'):
    line = line.rstrip('\n')
    if not line or line.startswith('#'): continue
    c = line.split('\t'); assert len(c) == 5, line
    for i, L in enumerate(DIL):
        if c[0].startswith('~'): pats[L].append([c[0][1:], c[i + 1]])
        else: plain[L][c[0]] = c[i + 1]
run = open(K + '/calisma-ani.js', encoding='utf8').read()
os.makedirs(SITE + '/assets/i18n', exist_ok=True)
hs = {}
for L in DIL:
    st = json.load(open(K + '/' + L + '.json', encoding='utf8'))
    d = {k: v for k, v in st.items() if v != k and (k in keys or k.rstrip('.:!?… ').strip() in SRC)}
    d.update(plain[L])
    js = 'self.TKI_D=' + json.dumps(d, ensure_ascii=False, separators=(',', ':')) + ';self.TKI_P=' + json.dumps(pats[L], ensure_ascii=False, separators=(',', ':')) + ';\n' + run
    open(SITE + '/assets/i18n/' + L + '.js', 'w', encoding='utf8').write(js)
    hs[L] = hashlib.md5(js.encode()).hexdigest()[:8]
    print(L, 'sözlük', len(d), 'kalıp', len(pats[L]))
# yabancı dil sayfalarına ekle (demo uygulaması hariç: arayüz Türkçe)
n = 0
for L in DIL:
    for f in glob.glob(SITE + '/' + L + '/**/*.html', recursive=True):
        if re.search(r'/(app)/index\.html$', f): continue
        s = open(f, encoding='utf8').read()
        m = re.search(r'<script src="((?:\.\./)*)assets/config\.js"', s)
        if not m: continue
        tag = '<script src="%sassets/i18n/%s.js?v=%s"></script>' % (m.group(1), L, hs[L])
        s2 = re.sub(r'<script src="(?:\.\./)*assets/i18n/\w+\.js[^"]*"></script>', '', s)
        s2 = s2.replace(m.group(0), tag + m.group(0), 1)
        if s2 != s: open(f, 'w', encoding='utf8').write(s2); n += 1
print('sayfa', n)
# yabancı dil ana sayfaları: importmap yolu bir üst klasöre, CSP özeti yeniden
import base64
for L in DIL:
    f = SITE + '/' + L + '/index.html'
    s = open(f, encoding='utf8').read()
    m = re.search(r'<script type="importmap">(.*?)</script>', s, re.S)
    if not m or '"./assets/' not in m.group(1): continue
    old_h = base64.b64encode(hashlib.sha256(m.group(1).encode()).digest()).decode()
    new = m.group(1).replace('"./assets/', '"../assets/')
    new_h = base64.b64encode(hashlib.sha256(new.encode()).digest()).decode()
    assert old_h in s, (L, 'CSP özeti bulunamadı')
    s = s.replace(m.group(0), '<script type="importmap">' + new + '</script>').replace(old_h, new_h)
    open(f, 'w', encoding='utf8').write(s); print(L, 'importmap düzeltildi')
