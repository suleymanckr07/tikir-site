# Sayfaları VoxCPM2 Türkçe sesle seslendirme

Sitedeki "Sesli dinle" düğmesi, bu klasördeki metinlerden üretilmiş ses dosyası varsa onu çalar;
yoksa tarayıcının kendi sesiyle okur. Sesleri bir kez kendi bilgisayarınızda üretirsiniz.

Gereken: [voxcpm2-turkce-ses-tasarimi](https://github.com/alexturkey/voxcpm2-turkce-ses-tasarimi)
kurulu olmalı (kendi kurulum adımları: NVIDIA ekran kartı en az 4 GB, ya da Vulkan sürümü).

1. PowerShell'de ses paketinin klasörüne geçin:
   `cd C:\voxcpm2-turkce-ses-tasarimi` (sizdeki klasör hangisiyse)
2. Betiği çalıştırın (yolu kendi tikir-site klasörünüze göre yazın):
   `.venv\Scripts\python.exe C:\...\tikir-site\tools\seslendirme\seslendir.py`
   Başka ses için: `--ses hazir/haber_spikeri` (liste: `.venv\Scripts\python.exe -m ses_tasarim.oku --liste`).
   Yalnız bir sayfa için: `--sayfa restoran`.
3. Bittiğinde `tikir-site\tikir-ses.zip` oluşur. Bu zip'i Claude'a gönderin ya da
   `assets\ses\` klasörünü GitHub'a yükleyin.

Yarıda kalırsa aynı komutu yeniden çalıştırın; biten sayfalar atlanır.
Metinler `metinler/` klasöründe; sayfa yazıları değişince Claude bunları yeniden üretir.

## Şu an sitedeki sesler (5 dil, Piper)

Sitedeki sesler Piper ile üretildi (TR fahrettin, EN lessac, DE thorsten, RU irina, AR kareem; ses dosyaları
huggingface.co/rhasspy/piper-voices). Sayfa yazıları değişince:

1. Siteyi yerelde açın (`python3 -m http.server 8000` site klasöründe).
2. `node metin-cikar.js http://localhost:8000/ sayfalar.txt metin` → her sayfanın okunan maddeleri.
3. `python3 piper-seslendir.py metin <piper ses klasörü> [sayfa ...]` → `assets/ses/` güncellenir.

Ses ile metin eşleşmesi maddelerin özetiyle yapılır; yazısı değişen madde okunurken vurgulanmaz, o sayfayı yeniden üretin.
