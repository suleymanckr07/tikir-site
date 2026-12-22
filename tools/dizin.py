"""Site haritasını (sitemap.xml) sayfalardaki hreflang bağlantılarından yeniden üretir,
arama dizinine (assets/search.js IDX) eksik yabancı dil sayfalarını ekler."""
import re, glob, os, json, html, datetime, subprocess
S = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
B = 'https://suleymanckr07.github.io/tikir-site/'
SKIP = re.compile(r'^(tools|assets|fonts)/|^404\.html$|/app/|^canli-demo/app')
pages = []
for f in sorted(glob.glob(S + '/**/index.html', recursive=True)):
    r = os.path.relpath(f, S)
    if SKIP.search(r): continue
    s = open(f, encoding='utf8').read()
    if re.search(r'<meta name="robots" content="[^"]*noindex', s): continue
    pages.append((r[:-len('index.html')], s))
def lastmod(r):
    try:
        d = subprocess.check_output(['git', '-C', S, 'log', '-1', '--format=%cs', '--', r + 'index.html'], text=True).strip()
        dirty = subprocess.check_output(['git', '-C', S, 'status', '--porcelain', '--', r + 'index.html'], text=True).strip()
        return datetime.date.today().isoformat() if (dirty or not d) else d
    except Exception: return datetime.date.today().isoformat()
order = {'': 0}
out = ['<?xml version="1.0" encoding="UTF-8"?>', '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1" xmlns:xhtml="http://www.w3.org/1999/xhtml">']
def key(p):
    r = p[0]; L = r.split('/')[0] if r.split('/')[0] in ('en', 'de', 'ru', 'ar') else ''
    return (('', 'en', 'de', 'ru', 'ar').index(L), r.count('/'), r)
for r, s in sorted(pages, key=key):
    alts = ''.join('<xhtml:link rel="alternate" hreflang="%s" href="%s"/>' % a for a in re.findall(r'<link rel="alternate" hreflang="([^"]+)" href="([^"]+)">', s))
    img = '<image:image><image:loc>%sog.png</image:loc></image:image>' % B if r in ('', 'en/', 'de/', 'ru/', 'ar/') else ''
    out.append('  <url><loc>%s%s</loc><lastmod>%s</lastmod>%s%s</url>' % (B, r, lastmod(r), alts, img))
out.append('</urlset>')
open(S + '/sitemap.xml', 'w', encoding='utf8').write('\n'.join(out) + '\n')
print('sitemap url', len(pages))
# arama dizini
js = open(S + '/assets/search.js', encoding='utf8').read()
m = re.search(r'const IDX=(\[.*?\]);', js, re.S)
idx = json.loads(m.group(1)); have = {x['u'] for x in idx}
def txt(x): return html.unescape(re.sub(r'<[^>]+>', '', x)).strip()
add = 0
for r, s in pages:
    L = r.split('/')[0]
    if L not in ('en', 'de', 'ru', 'ar') or '/' + r in have: continue
    t = txt(re.search(r'<title>(.*?)</title>', s, re.S).group(1)); t = re.sub(r'\s*[|·–-]\s*Tıkır\s*$', '', t)
    d = html.unescape(re.search(r'<meta name="description" content="([^"]*)"', s).group(1))
    main = s[s.find('<main'):s.find('</main>')] if '<main' in s else s
    hs = []
    for h in re.findall(r'<h[23][^>]*>(.*?)</h[23]>', main, re.S):
        h = re.sub(r'\s+', ' ', txt(h))
        if h and h not in hs and len(h) < 90: hs.append(h)
    idx.append({'u': '/' + r, 'l': L, 't': t, 'd': d, 'k': ' · '.join(hs[:30])}); add += 1
idx.sort(key=lambda x: (x['l'], x['u']))
js = js.replace(m.group(1), json.dumps(idx, ensure_ascii=False, separators=(',', ':')))
open(S + '/assets/search.js', 'w', encoding='utf8').write(js)
print('arama dizinine eklenen', add, 'toplam', len(idx))
