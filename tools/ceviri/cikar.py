# Türkçe sayfalardaki çevrilecek parçaları çıkarır → tools/ceviri/tr.json  {metin: [sayfa,...]}
import re, json, glob, os, html
K = os.path.dirname(os.path.abspath(__file__)); SITE = os.path.normpath(K + '/../..')
TOK = re.compile(r'(<script\b.*?</script>|<style\b.*?</style>|<!--.*?-->|<[^>]+>)', re.S | re.I)
ATTR = re.compile(r'\b(title|alt|aria-label|placeholder|data-tip|data-t|data-label)="([^"]*)"')
META = re.compile(r'<meta\s+(?:name|property)="(description|og:title|og:description|og:image:alt|twitter:title|twitter:description)"\s+content="([^"]*)"')
LANGS = ('en/', 'de/', 'ru/', 'ar/', 'tools/', '.git/')
def pages():
    out = []
    for f in sorted(glob.glob(SITE + '/**/*.html', recursive=True)):
        r = os.path.relpath(f, SITE)
        if r.startswith(LANGS) or r == '404.html': continue
        out.append(r)
    return out
def units(s):
    """(tür, metin) dizisi: metin düğümleri, öznitelikler, JSON-LD dizgeleri"""
    for part in TOK.split(s):
        if not part: continue
        if part.startswith('<script'):
            if 'application/ld+json' in part[:80]:
                for m in re.finditer(r'"(name|description|headline|text|alternateName|slogan)":"((?:[^"\\]|\\.)*)"', part):
                    yield 'ld', m.group(2)
            continue
        if part.startswith('<style') or part.startswith('<!--'): continue
        if part.startswith('<'):
            for m in META.finditer(part): yield 'a', m.group(2)
            if part.startswith('<meta'): continue
            for m in ATTR.finditer(part): yield 'a', m.group(2)
            continue
        t = part.strip()
        if t and re.search(r'[A-Za-zÇĞİÖŞÜçğıöşü]', t): yield 't', t
if __name__ == '__main__':
    D = {}
    for r in pages():
        s = open(SITE + '/' + r, encoding='utf-8').read()
        for k, t in units(s):
            D.setdefault(t, []).append(r)
    json.dump(D, open(K + '/tr.json', 'w'), ensure_ascii=False, indent=0)
    w = sum(len(html.unescape(t).split()) for t in D)
    print(len(pages()), 'sayfa', len(D), 'parça', w, 'kelime')
