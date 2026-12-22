# parca/*.tsv (id, en, de, ru, ar) + kaynak.tsv (id, türkçe) → en.json de.json ru.json ar.json
import glob, json, os
K = os.path.dirname(os.path.abspath(__file__))
src = {}
for l in open(K + '/kaynak.tsv', encoding='utf-8').read().split('\n'):
    if l and not l.startswith('## '):
        i, t = l.split('\t', 1); src[i] = t
out = {L: {} for L in ('en', 'de', 'ru', 'ar')}
for f in sorted(glob.glob(K + '/parca/*.tsv')):
    for n, l in enumerate(open(f, encoding='utf-8').read().split('\n'), 1):
        if not l.strip(): continue
        c = l.split('\t')
        assert len(c) == 5, (f, n, len(c), l[:80])
        assert c[0] in src, (f, n, c[0])
        for L, v in zip(('en', 'de', 'ru', 'ar'), c[1:]):
            out[L][src[c[0]]] = v.strip()
            if '\\"' in src[c[0]]: out[L][src[c[0]].replace('\\"', '"')] = v.strip()
for L, d in out.items():
    json.dump(d, open(K + f'/{L}.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=0)
print({L: len(d) for L, d in out.items()}, 'kaynak', len(src))
