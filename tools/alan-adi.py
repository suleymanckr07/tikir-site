#!/usr/bin/env python3
"""Tıkır sitesinin adresini tek komutla değiştirir.

Kullanım (depo klasöründe):
    python3 tools/alan-adi.py https://www.ornekalanadi.com.tr/

Ne yapar:
  * canonical, hreflang, Open Graph, yapılandırılmış veri (JSON-LD),
    sitemap.xml, robots.txt, llms.txt ve security.txt içindeki eski adresi
    yeni adresle değiştirir,
  * 404.html içindeki <base href> değerini yeni adresin yoluna göre ayarlar,
  * adres github.io değilse GitHub Pages için CNAME dosyasını yazar,
  * yeni adresi tools/site-url.txt dosyasına kaydeder.
Sonra değişiklikleri commit edip GitHub'a gönderin.
"""
import os, re, sys
from urllib.parse import urlparse

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
STORE = os.path.join(ROOT, 'tools', 'site-url.txt')
EXT = ('.html', '.xml', '.txt', '.webmanifest')
SKIP_DIRS = {'.git', 'tools', 'node_modules'}


def main():
    if len(sys.argv) != 2:
        print(__doc__)
        sys.exit(1)
    new = sys.argv[1].strip()
    u = urlparse(new)
    if u.scheme != 'https' or not u.netloc:
        sys.exit('Adres https:// ile başlamalı, ör. https://www.ornekalanadi.com.tr/')
    if not new.endswith('/'):
        new += '/'
    old = open(STORE, encoding='utf-8').read().strip()
    if old == new:
        print('Adres zaten', new)
    changed = 0
    for d, dirs, files in os.walk(ROOT):
        dirs[:] = [x for x in dirs if x not in SKIP_DIRS]
        for f in files:
            if not f.endswith(EXT):
                continue
            p = os.path.join(d, f)
            s = open(p, encoding='utf-8').read()
            t = s.replace(old, new)
            if f == '404.html' and d == ROOT:
                t = re.sub(r'<base href="[^"]*">', '<base href="%s">' % urlparse(new).path, t)
            if t != s:
                open(p, 'w', encoding='utf-8').write(t)
                changed += 1
    host = urlparse(new).netloc
    cname = os.path.join(ROOT, 'CNAME')
    if host.endswith('.github.io'):
        if os.path.exists(cname):
            os.remove(cname)
    else:
        open(cname, 'w').write(host + '\n')
    open(STORE, 'w', encoding='utf-8').write(new + '\n')
    print('%d dosya güncellendi: %s -> %s' % (changed, old, new))
    if not host.endswith('.github.io'):
        print('CNAME yazıldı:', host)
        print('Şimdi alan adınızın DNS kayıtlarını GitHub Pages’e yönlendirin (README’deki adımlar).')


if __name__ == '__main__':
    main()
