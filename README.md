# Staj ve İş İlanı Panosu

**Ad Soyad:** Pınar Topçu

**Yayın adresi:** https://pinartopcu.github.io/webtek-ilan-panosu/

Web Teknolojileri dersi dönem ödevi. Staj ve iş ilanlarını tek sayfada toplayan, ilanları süzebilen ve başvuru bırakılabilen bir sayfa. Yalnızca HTML, CSS ve JavaScript kullanıldı.

## Adımlar

- **Adım 0:** GitHub'da `webtek-ilan-panosu` adlı herkese açık bir depo açtım, bilgisayara indirdim ve GitHub Pages'i `main` dalı üzerinden açtım.
- **Adım 1:** Sayfanın iskeletini `header`, `nav`, `main`, `section` ve `footer` gibi anlamsal HTML5 öğeleriyle kurdum. `lang="tr"`, `charset` ve viewport etiketlerini ekledim.
- **Adım 2:** Zorunlu alanları olan başvuru formunu yaptım. Telefon için `pattern`, bağlantı için `type="url"` kullandım. `form.js` ile sayfa yenilenmeden "Başvurunuz alındı." yazıyor ve form temizleniyor.
- **Adım 3:** `stil.css` dosyasında `--ton` değişkeniyle ana rengi tanımladım ve renkleri bu değişkenden ürettim.
- **Adım 4:** `grid-template-columns: repeat(auto-fit, minmax(280px, 1fr))` ile ilan kartlarını duyarlı bir ızgaraya dizdim. Telefonda tek sütun, geniş ekranda çok sütun oluyor.
- **Adım 5:** `app.js` içindeki iki boşluğu doldurdum: yanıt başarısızsa durum kodlu hata fırlatılıyor, başarılıysa gövde JSON olarak okunuyor. `ilanlar.json`'a 9 ve 10 numaralı iki hayali ilan ekledim.
- **Adım 6:** Alana göre süzgeç ve pozisyon ya da firma adında arama ekledim. İkisi birlikte çalışıyor, ilan kalmazsa "bos" durumu gösteriliyor.
- **Adım 7:** Her karta "Listeme ekle / Listemden çıkar" düğmesi koydum. Liste `basvuracaklarim` anahtarıyla localStorage'da saklanıyor, sayfa yenilenince korunuyor ve sayaç güncelleniyor. Tıklamaları `#ilanlar` üzerinde tek dinleyiciyle (olay delegasyonu) yakaladım.
- **Adım 8:** Veri getiren kodu `veri.js` modülüne taşıdım, `app.js` onu `import` ile alıyor ve `index.html`'de betik `type="module"` oldu.

## Yapay zekâ kullanımı

Bu ödevde iki yapay zekâ asistanından yararlandım: Claude (Anthropic) ve Gemini (Google).

- **Claude:** Git ve GitHub kurulumunda, komutlarda ve çıkan hataların çözümünde yardım aldım. HTML, CSS ve JavaScript kodlarının taslağını Claude yazdı. Kodları kaydedip denedim, çalıştırdım ve Deneyin kutularındaki adımları kendi ekranımda uyguladım.
- **Gemini:** Kodları daha iyi anlamak ve hata yapmamak için kullandım. Anlamadığım kısımları ona sorarak ne işe yaradıklarını öğrendim.
- Kodların ne işe yaradığını asistanların açıklamalarından öğrendim.