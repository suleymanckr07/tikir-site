# Piper ile 5 dilde seslendirme: python3 piper-seslendir.py METIN_KLASORU PIPER_SES_KLASORU [sayfa ...]
import json, sys, os, re, wave, io, subprocess, glob
import numpy as np
from piper import PiperVoice, SynthesisConfig
import argparse
ap = argparse.ArgumentParser(); ap.add_argument('metin'); ap.add_argument('sesler'); ap.add_argument('sayfa', nargs='*'); A = ap.parse_args()
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'assets', 'ses')
os.makedirs(OUT, exist_ok=True)
V = {'tr': 'vits-piper-tr_TR-fahrettin-medium/tr_TR-fahrettin-medium', 'en': 'en_US-lessac-medium',
     'de': 'de_DE-thorsten-medium', 'ru': 'ru_RU-irina-medium', 'ar': 'ar_JO-kareem-medium'}
NAME = {'tr': 'Piper fahrettin', 'en': 'Piper lessac', 'de': 'Piper thorsten', 'ru': 'Piper irina', 'ar': 'Piper kareem'}
CUR = {'tr': ' lira', 'en': ' lira', 'de': ' Lira', 'ru': ' лир', 'ar': ' ليرة'}
voices = {}
def norm(t, L):
    t = re.sub(r'₺\s*([\d.,]+)', lambda m: m.group(1) + CUR[L], t).replace('₺', CUR[L].strip())
    t = t.replace('→', ' ').replace('›', ' ').replace('·', ',').replace('…', '.')
    t = re.sub(r'\s+', ' ', t).strip()
    return t
only = A.sayfa
for f in sorted(glob.glob(A.metin + '/*.json')):
    j = json.load(open(f)); slug, L = j['slug'], j['lang'][:2]
    if slug in ('404.html',) or (only and slug not in only):
        continue
    if os.path.exists(f'{OUT}/{slug}.json') and not only:
        continue
    if L not in voices:
        voices[L] = PiperVoice.load(os.path.join(A.sesler, os.path.basename(V[L]) + '.onnx'))
    v = voices[L]; sr = v.config.sample_rate
    cfg = SynthesisConfig(length_scale=1.0 if L != 'tr' else 1.03, noise_scale=0.6, noise_w_scale=0.7)
    parts, items, t = [np.zeros(int(.3 * sr), np.int16)], [], .3
    for it in j['items']:
        s = norm(it['t'], L)
        if not re.search(r'\w', s):
            continue
        buf = io.BytesIO()
        with wave.open(buf, 'wb') as w:
            v.synthesize_wav(s, w, syn_config=cfg)
        buf.seek(0)
        with wave.open(buf) as w:
            a = np.frombuffer(w.readframes(w.getnframes()), np.int16)
        if not len(a):
            continue
        d = len(a) / sr
        items.append({'h': it['h'], 't0': round(t, 2), 't1': round(t + d, 2)})
        gap = .45 if len(s) > 40 else .35
        parts += [a, np.zeros(int(gap * sr), np.int16)]; t += d + gap
    x = np.concatenate(parts)
    p = subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 's16le', '-ar', str(sr), '-ac', '1', '-i', '-',
                        '-af', 'loudnorm=I=-17:TP=-1.5', '-ar', '22050', '-b:a', '40k', f'{OUT}/{slug}.mp3'], input=x.tobytes())
    assert p.returncode == 0
    json.dump({'src': slug + '.mp3', 'ses': NAME[L], 'sure': round(t, 1), 'yapay': True, 'items': items},
              open(f'{OUT}/{slug}.json', 'w'), ensure_ascii=False, separators=(',', ':'))
    print(slug, L, len(items), round(t), 's', flush=True)
print('BITTI')
