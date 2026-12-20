# -*- coding: utf-8 -*-
"""Tıkır sitesinin "Sesli dinle" seslerini VoxCPM2 Türkçe ses paketiyle üretir.

Ses paketi: https://github.com/alexturkey/voxcpm2-turkce-ses-tasarimi (Apache-2.0)
Bu betik paketin KLASÖRÜNDEN, paketin kendi Python'uyla çalıştırılır:

  cd C:\\voxcpm2-turkce-ses-tasarimi
  .venv\\Scripts\\python.exe C:\\yol\\tikir-site\\tools\\seslendirme\\seslendir.py

Seçenekler:
  --ses hazir/cekici_spiker   kullanılacak ses (liste: .venv\\Scripts\\python.exe -m ses_tasarim.oku --liste)
  --sayfa restoran            yalnız bu sayfa (birden çok kez yazılabilir)
  --yeniden                   önceden üretilmiş sayfaları da baştan üret

Çıktı: tikir-site/assets/ses/<sayfa>.mp3 ve <sayfa>.json. Dosyalar oluşunca site o sayfada
tarayıcı sesi yerine bu sesi çalar. Ayrıca tikir-site/tikir-ses.zip hazırlanır; bu zip'i
Claude'a gönderirseniz siteye o yükler. Yarıda kalırsa aynı komutu yeniden çalıştırın,
biten sayfalar atlanır.
"""
import argparse
import json
import sys
import zipfile
from pathlib import Path

BURASI = Path(__file__).resolve().parent
SITE = BURASI.parent.parent
METINLER = BURASI / "metinler"
HEDEF = SITE / "assets" / "ses"


def main():
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    p.add_argument("--ses", default="hazir/cekici_spiker")
    p.add_argument("--sayfa", action="append")
    p.add_argument("--yeniden", action="store_true")
    p.add_argument("--ayarlar")
    a = p.parse_args()
    sys.path.insert(0, str(Path.cwd()))  # paket klasöründen çalıştırılır
    try:
        from ses_tasarim import ayarlar, oku
    except ImportError:
        sys.exit("Bu betiği ses paketinin klasöründen, paketin .venv Python'uyla çalıştırın (yukarıdaki örneğe bakın).")
    import soundfile as sf

    settings = ayarlar.load(a.ayarlar)
    voice = oku.find_voice(settings, a.ses)
    HEDEF.mkdir(parents=True, exist_ok=True)
    sayfalar = sorted(f.stem for f in METINLER.glob("*.txt"))
    if a.sayfa:
        sayfalar = [s for s in sayfalar if s in a.sayfa]
    for i, slug in enumerate(sayfalar, 1):
        mp3, js = HEDEF / f"{slug}.mp3", HEDEF / f"{slug}.json"
        if js.exists() and not a.yeniden:
            print(f"[{i}/{len(sayfalar)}] {slug}: zaten var, atlandı")
            continue
        print(f"[{i}/{len(sayfalar)}] {slug} okunuyor...", flush=True)
        text = (METINLER / f"{slug}.txt").read_text(encoding="utf-8")
        cikti = BURASI / "_cikti" / slug
        ozet = oku.oku(settings, voice, text, cikti,
                       lambda d, t, s: print(f"   {d}/{t} cümle, {s:.0f} sn", flush=True))
        data, sr = sf.read(ozet["wav"])
        try:
            sf.write(mp3, data, sr, format="MP3", compression_level=0.6)
            ad = mp3.name
        except Exception:  # eski libsndfile: MP3 yoksa OGG yaz
            ogg = HEDEF / f"{slug}.ogg"
            sf.write(ogg, data, sr, format="OGG", subtype="VORBIS")
            ad = ogg.name
        es = json.loads((METINLER / f"{slug}.esles.json").read_text(encoding="utf-8"))
        satir = ozet["satirlar"]
        items, k = [], 0
        for e in es:
            if e["n"] and k + e["n"] <= len(satir):
                items.append({"h": e["h"], "t0": satir[k]["t0"], "t1": satir[k + e["n"] - 1]["t1"]})
            k += e["n"]
        js.write_text(json.dumps({"src": ad, "ses": ozet.get("ses"), "sure": ozet["ses_sn"], "yapay": True,
                                  "items": items}, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
        print(f"   bitti: {ozet['ses_sn']} sn ses → {ad}")
    z = SITE / "tikir-ses.zip"
    with zipfile.ZipFile(z, "w", zipfile.ZIP_DEFLATED) as zf:
        for f in sorted(HEDEF.iterdir()):
            zf.write(f, f"ses/{f.name}")
    print(f"\nHazır. Sesler: {HEDEF}\nClaude'a göndermek için: {z}")


if __name__ == "__main__":
    main()
