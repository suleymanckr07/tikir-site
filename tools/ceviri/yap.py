# Türkçe sayfalardan EN/DE/RU/AR sayfalarını üretir.
#   python3 tools/ceviri/yap.py [en de ...]
# Çeviriler: tools/ceviri/<dil>.json  {türkçe metin: çeviri}. Eksik çeviri Türkçe kalır ve listelenir.
import re, json, os, sys, html, posixpath
from cikar import TOK, ATTR, META, pages, SITE, K
from harita import SAYFA, KORUNAN, LANGS, yol

BASE = 'https://suleymanckr07.github.io/tikir-site/'
LOC = {'tr': 'tr_TR', 'en': 'en_US', 'de': 'de_DE', 'ru': 'ru_RU', 'ar': 'ar_AR'}
HL = {'tr': 'tr-TR', 'en': 'en', 'de': 'de', 'ru': 'ru', 'ar': 'ar'}
LD_KEYS = r'(name|description|headline|text|alternateName|slogan)'

def key_of(rel):
    """'otel/index.html' → 'otel'"""
    d = posixpath.dirname(rel)
    return d

def rel_to(frm_dir, target):
    """frm_dir ve target site köküne göre; göreli yol döner"""
    r = posixpath.relpath(target or '.', frm_dir or '.')
    return r

def page_target(root_path):
    """kökten yol (ör. 'otel/index.html' ya da 'otel/') → sayfa anahtarı ya da None"""
    p = root_path
    if p.endswith('index.html'): p = p[:-10]
    p = p.rstrip('/')
    return p if p in SAYFA else None

def map_url(val, src_dir, dst_dir, L):
    """bir href/src değerini yeni sayfa konumuna ve dile göre çevirir"""
    if not val or val.startswith(('#', 'mailto:', 'tel:', 'javascript:', 'data:', 'blob:')): return val
    if val.startswith(BASE) or val.startswith('http'):
        if not val.startswith(BASE): return val
        rest = val[len(BASE):]
        path, frag = (rest.split('#', 1) + [''])[:2]
        k = page_target(path)
        if k is not None and L != 'tr':
            n = yol(k, L)
            return BASE + (n + '/' if n else '') + ('#' + frag if frag else '')
        return val
    path, frag = (val.split('#', 1) + [''])[:2]
    path, q = (path.split('?', 1) + [''])[:2]
    root = posixpath.normpath(posixpath.join(src_dir or '.', path)) if path else ''
    if root == '.': root = ''
    k = page_target(root + ('/' if path.endswith('/') else '')) if path else None
    if k is not None or path in ('index.html',) or root.endswith('index.html'):
        k = page_target(root) if k is None else k
        if k is not None:
            n = yol(k, L) if L != 'tr' else k
            tgt = (n + '/index.html') if n else 'index.html'
            out = rel_to(dst_dir, tgt)
            return out + ('#' + frag if frag else '')
    if L != 'tr' and re.search(r'assets/video/tanitim-tr\.', root):
        root = root.replace('tanitim-tr.', 'tanitim-' + L + '.')
    out = rel_to(dst_dir, root) if path else ''
    return out + ('?' + q if q else '') + ('#' + frag if frag else '')

def esc_t(s): return html.escape(s, quote=False)
def esc_a(s): return html.escape(s, quote=True)

class Tr:
    def __init__(self, L):
        self.L = L
        f = K + '/' + L + '.json'
        self.d = json.load(open(f, encoding='utf-8')) if os.path.exists(f) else {}
        self.miss = {}
    def __call__(self, raw, page):
        t = html.unescape(raw)
        if self.L == 'tr': return t
        v = self.d.get(t)
        if v is None:
            self.miss.setdefault(t, page); return t
        return v

URL_ATTR = re.compile(r'\b(href|src|poster|srcset|data-src|data-poster|data-href|data-url|content)="([^"]*)"')

def fix_tag(tag, src_dir, dst_dir, L, tr, page):
    # çevrilecek öznitelikler
    if tag.startswith('<meta'):
        tag = META.sub(lambda m: m.group(0).replace('content="' + m.group(2) + '"', 'content="' + esc_a(tr(m.group(2), page)) + '"'), tag)
        if 'og:locale' in tag and 'alternate' not in tag:
            tag = re.sub(r'content="[^"]*"', 'content="' + LOC[L] + '"', tag)
        if 'og:url' in tag:
            tag = re.sub(r'content="([^"]*)"', lambda m: 'content="' + map_url(m.group(1), src_dir, dst_dir, L) + '"', tag)
        if re.search(r'(og|twitter):image"', tag):
            tag = re.sub(r'content="([^"]*)"', lambda m: 'content="' + m.group(1) + '"', tag)
        return tag
    tag = ATTR.sub(lambda m: m.group(1) + '="' + esc_a(tr(m.group(2), page)) + '"', tag)
    # dil bağlantıları: aynı sayfanın o dildeki karşılığı
    hm = re.search(r'\bhreflang="([^"]+)"', tag)
    if hm and tag.startswith(('<a', '<link')):
        hl = hm.group(1)
        hl = 'tr' if hl == 'x-default' else hl.split('-')[0]
        k = key_of(page)
        tgt = yol(k, hl) if hl != 'tr' else k
        if tag.startswith('<link'):
            tag = re.sub(r'href="[^"]*"', 'href="' + BASE + (tgt + '/' if tgt else '') + '"', tag)
        else:
            tag = re.sub(r'href="[^"]*"', 'href="' + rel_to(dst_dir, (tgt + '/index.html') if tgt else 'index.html') + '"', tag)
            tag = tag.replace(' aria-current="true"', '')
            if hl == L: tag = tag.replace('<a ', '<a aria-current="true" ', 1)
        return tag
    if tag.startswith('<link') and 'canonical' in tag:
        k = key_of(page); tgt = yol(k, L) if L != 'tr' else k
        return re.sub(r'href="[^"]*"', 'href="' + BASE + (tgt + '/' if tgt else '') + '"', tag)
    if tag.startswith('<html'):
        tag = re.sub(r'lang="[^"]*"', 'lang="' + L + '"', tag)
        tag = tag.replace(' dir="rtl"', '')
        if L == 'ar': tag = tag.replace('<html ', '<html dir="rtl" ', 1)
        return tag
    if src_dir == dst_dir and L == 'tr':
        return tag
    def u(m):
        a, v = m.group(1), m.group(2)
        if a == 'content': return m.group(0)
        if a == 'srcset':
            return a + '="' + ', '.join(' '.join([map_url(p.split()[0], src_dir, dst_dir, L)] + p.split()[1:]) for p in v.split(',')) + '"'
        return a + '="' + map_url(v, src_dir, dst_dir, L) + '"'
    return URL_ATTR.sub(u, tag)

def fix_ld(part, src_dir, dst_dir, L, tr, page):
    def s(m):
        val = json.loads('"' + m.group(2) + '"')
        out = tr(html.escape(val, quote=False), page) if L != 'tr' else val
        return '"' + m.group(1) + '":' + json.dumps(out, ensure_ascii=False)
    part = re.sub(r'"' + LD_KEYS + r'":"((?:[^"\\]|\\.)*)"', s, part)
    part = re.sub(r'"(url|@id|item)":"([^"]*)"', lambda m: '"' + m.group(1) + '":"' + map_url(m.group(2), src_dir, dst_dir, L) + '"', part)
    part = re.sub(r'"inLanguage":"[^"]*"', '"inLanguage":"' + HL[L] + '"', part)
    return part

def build(rel, L, tr):
    k = key_of(rel)
    src_dir = posixpath.dirname(rel)
    tgt = yol(k, L) if L != 'tr' else k
    dst_dir = tgt
    s = open(SITE + '/' + rel, encoding='utf-8').read()
    out = []
    for part in TOK.split(s):
        if not part: continue
        if part.startswith('<script'):
            if 'application/ld+json' in part[:80]: part = fix_ld(part, src_dir, dst_dir, L, tr, rel)
            elif L != 'tr' or src_dir != dst_dir:
                part = re.sub(r'^<script[^>]*>', lambda m: fix_tag(m.group(0), src_dir, dst_dir, L, tr, rel), part)
            out.append(part); continue
        if part.startswith('<style') or part.startswith('<!--'): out.append(part); continue
        if part.startswith('<'): out.append(fix_tag(part, src_dir, dst_dir, L, tr, rel)); continue
        t = part.strip()
        if t and re.search(r'[A-Za-zÇĞİÖŞÜçğıöşü]', t) and L != 'tr':
            i = part.index(t)
            part = part[:i] + esc_t(tr(t, rel)) + part[i + len(t):]
        out.append(part)
    h = ''.join(out)
    if L != 'tr':
        h = re.sub(r'(<details class="langs"><summary[^>]*>.*?<span>)TR(</span>)', lambda m: m.group(1) + L.upper() + m.group(2), h, count=1, flags=re.S)
    return dst_dir, h

def alts(h, k):
    h = re.sub(r'\s*<link rel="alternate" hreflang="[^"]*" href="[^"]*">', '', h)
    links = ''.join('\n<link rel="alternate" hreflang="%s" href="%s">' % (HL[x], BASE + ((yol(k, x) if x != 'tr' else k) + '/' if (yol(k, x) if x != 'tr' else k) else ''))
                    for x in ['tr'] + LANGS)
    links += '\n<link rel="alternate" hreflang="x-default" href="%s">' % (BASE + yol(k, 'en') + '/')
    return re.sub(r'(<link rel="canonical"[^>]*>)', lambda m: m.group(1) + links, h, count=1)

BLOK = re.compile(r'(<header\b.*?</header>)', re.S)
FOOT = re.compile(r'(<footer\b.*?</footer>)', re.S)

if __name__ == '__main__':
    langs = sys.argv[1:] or LANGS
    for L in langs:
        tr = Tr(L)
        built = {}
        for rel in pages():
            k = key_of(rel)
            if k in KORUNAN: continue
            dst, h = build(rel, L, tr)
            h = alts(h, k); built[k] = h
            os.makedirs(SITE + '/' + dst, exist_ok=True)
            open(SITE + '/' + dst + '/index.html', 'w', encoding='utf-8').write(h)
        # korunan sayfalara yeni üst menü ve altbilgi (aynı derinlikteki bir sayfadan)
        for k in KORUNAN:
            dst = yol(k, L); f = SITE + '/' + dst + '/index.html'
            if not os.path.exists(f): continue
            _, h = build(k + '/index.html', L, tr)  # aynı derinlik: menü/altbilgi bağlantıları doğru
            s = open(f, encoding='utf-8').read()
            s = BLOK.sub(lambda m: BLOK.search(h).group(1), s, count=1)
            s = FOOT.sub(lambda m: FOOT.search(h).group(1), s, count=1)
            s = alts(s, k)
            open(f, 'w', encoding='utf-8').write(s)
        json.dump(tr.miss, open(K + '/eksik-' + L + '.json', 'w'), ensure_ascii=False, indent=0)
        print(L, 'sayfa', len(built), 'eksik çeviri', len(tr.miss))
    # Türkçe sayfalarda dil bağlantıları ve hreflang
    tr = Tr('tr')
    for rel in pages():
        dst, h = build(rel, 'tr', tr)
        open(SITE + '/' + rel, 'w', encoding='utf-8').write(alts(h, key_of(rel)))
