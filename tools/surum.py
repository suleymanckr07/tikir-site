"""assets/ altındaki css/js dosyalarının ?v= sürüm etiketlerini içeriğe göre günceller."""
import re, glob, hashlib, os
S = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
h = {}
for f in glob.glob(S + '/assets/**/*.*', recursive=True):
    if f.endswith(('.css', '.js')):
        h[os.path.relpath(f, S + '/assets')] = hashlib.md5(open(f, 'rb').read()).hexdigest()[:8]
n = 0
for f in glob.glob(S + '/**/*.html', recursive=True):
    s = open(f, encoding='utf8').read()
    s2 = re.sub(r'assets/([\w/.-]+\.(?:css|js))\?v=[0-9a-f]+', lambda m: 'assets/%s?v=%s' % (m.group(1), h.get(m.group(1), m.group(0).split('=')[-1])), s)
    if s2 != s: open(f, 'w', encoding='utf8').write(s2); n += 1
print('güncellenen sayfa', n)
