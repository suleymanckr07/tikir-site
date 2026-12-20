# Tıkır — tanıtım sitesi

SC Mobile Studio tarafından Türkiye'de geliştirilen işletme programı Tıkır'ın tanıtım sitesi.

Bu klasör hazır (derlenmiş) sitedir; GitHub Pages ile doğrudan yayınlanır:
Settings → Pages → Build and deployment → Source: "Deploy from a branch", Branch: `main`, klasör: `/ (root)`.

Şu anki adres: https://suleymanckr07.github.io/tikir-site/

## 1. İletişim bilgilerini doldurun (müşteri talebi için şart)

`assets/config.js` dosyasını açın ve en az birini doldurun:

- `form`: Formspree gibi bir form servisinin adresi (ör. `https://formspree.io/f/xxxxxxx`). Talepler e-postanıza düşer.
- `whatsapp`: WhatsApp numaranız (ör. `+90 5xx xxx xx xx`). Doluysa her sayfanın sol altında "WhatsApp'tan yazın" düğmesi çıkar ve demo formu talebi WhatsApp'a taşır.
- `eposta`, `tel`: sitede iletişim olarak görünür.

Bunlar boşken demo ve ihtiyaç analizi formları gönderilemez.

`kayit` ve `giris` doluysa "Ücretsiz dene" ve "Giriş yap" programın kendi sayfalarına gider; boşken iletişim sayfasına gider.

## 2. Kendi alan adınıza geçiş

Tek komut yeterli (depo klasöründe):

```
python3 tools/alan-adi.py https://www.ornekalanadi.com.tr/
```

Bu komut canonical, hreflang, Open Graph, yapılandırılmış veri, `sitemap.xml`, `robots.txt`, `llms.txt` ve `security.txt` içindeki adresi değiştirir, `404.html` içindeki `<base>` yolunu ayarlar ve GitHub Pages için `CNAME` dosyasını yazar. Sonra:

1. Değişiklikleri GitHub'a gönderin.
2. Alan adı firmanızın DNS panelinde `www` için `suleymanckr07.github.io` adresine CNAME kaydı açın (çıplak alan adı için GitHub'ın A kayıtları: 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153).
3. GitHub'da Settings → Pages → Custom domain alanında adresi görün, "Enforce HTTPS" kutusunu işaretleyin.
4. Google Search Console'a yeni adresi ekleyip `sitemap.xml` dosyasını gönderin.

Not: `robots.txt` ve `.well-known/security.txt` yalnız alan adının kökünde çalışır; kendi alan adınıza geçince etkin olur.
