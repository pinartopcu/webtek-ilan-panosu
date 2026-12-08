// app.js: ilanlar.json dosyasını okur ve ilanları kart olarak sayfaya basar.
// Sayfayı Live Server ile açın. file:// ile açılan sayfada fetch çalışmaz.

const ADRES = "ilanlar.json";
const ANAHTAR = "basvuracaklarim";
const $ = (secici) => document.querySelector(secici);

const ALAN_ADI = { "on-yuz": "Ön yüz", "arka-uc": "Arka uç", veri: "Veri", sistem: "Sistem" };

let ilanlar = [];

// Başvuracaklarım listesi: ilan id'lerinden oluşan dizi (örnek: [2, 7]).
// localStorage boşsa ya da bozuksa boş liste ile başlanır.
function listeOku() {
  try {
    const kayitli = JSON.parse(localStorage.getItem(ANAHTAR));
    return Array.isArray(kayitli) ? kayitli : [];
  } catch {
    return [];
  }
}

let liste = listeOku();

function listeKaydet() {
  localStorage.setItem(ANAHTAR, JSON.stringify(liste));
}

function sayacGuncelle() {
  $("#liste-sayisi").textContent = "Başvuracaklarım: " + liste.length;
}

function dugmeYazisi(id) {
  return liste.includes(id) ? "Listemden çıkar" : "Listeme ekle";
}

// Dört durum tek yerden yönetilir: yukleniyor, bos, hata, veri.
function durum(tur, mesaj) {
  $("#durum").dataset.durum = tur;
  $("#durum").textContent = mesaj;
}

// Bir ilan nesnesinden bir kart (<li>) üretir.
function kart(ilan) {
  const li = document.createElement("li");
  li.className = "kart";
  li.dataset.id = ilan.id;

  const baslik = document.createElement("h3");
  baslik.textContent = ilan.pozisyon;

  const firma = document.createElement("p");
  firma.textContent = `${ilan.firma} · ${ilan.sehir}`;

  const bilgi = document.createElement("p");
  bilgi.textContent = `${ALAN_ADI[ilan.alan] ?? ilan.alan} · ` +
    `${ilan.tur === "staj" ? "Staj" : "İş"} · son başvuru ${ilan.sonBasvuru}`;

  const aciklama = document.createElement("p");
  aciklama.textContent = ilan.aciklama;

  const dugme = document.createElement("button");
  dugme.type = "button";
  dugme.className = "basvur";
  dugme.textContent = dugmeYazisi(ilan.id);

  li.append(baslik, firma, bilgi, aciklama, dugme);
  return li;
}

// Verilen listeyi #ilanlar içine çizer ve durumu günceller.
function ciz(liste) {
  $("#ilanlar").replaceChildren(...liste.map(kart));
  if (liste.length === 0) durum("bos", "Gösterilecek ilan yok.");
  else durum("veri", `${liste.length} ilan`);
}

// Seçili alana ve arama metnine göre listeyi süzer ve çizer.
function uygula() {
  if (ilanlar.length === 0) return; // veri gelmediyse hata iletisini bozma
  const alan = $("#alan").value;
  const metin = $("#arama").value.trim().toLocaleLowerCase("tr-TR");
  const sonuc = ilanlar.filter((ilan) =>
    (alan === "" || ilan.alan === alan) &&
    (ilan.pozisyon.toLocaleLowerCase("tr-TR").includes(metin) ||
     ilan.firma.toLocaleLowerCase("tr-TR").includes(metin))
  );
  ciz(sonuc);
}

async function baslat() {
  durum("yukleniyor", "İlanlar yükleniyor…");
  try {
    const yanit = await fetch(ADRES);

    // TAMAMLAYIN 1: Yanıt başarılı değilse hata fırlat, mesajda durum kodu olsun.
    if (!yanit.ok) {
      throw new Error("Sunucu yanıtı başarısız, durum kodu: " + yanit.status);
    }

    // TAMAMLAYIN 2: Yanıtın gövdesini JSON olarak oku.
    ilanlar = await yanit.json();

    uygula();
  } catch (hata) {
    durum("hata", "İlanlar yüklenemedi: " + hata.message);
  }
}

$("#alan").addEventListener("change", uygula);
$("#arama").addEventListener("input", uygula);

// Olay delegasyonu: tek dinleyici #ilanlar üzerinde, tıklanan .basvur düğmesini yakalar.
$("#ilanlar").addEventListener("click", (olay) => {
  const dugme = olay.target.closest(".basvur");
  if (!dugme) return;

  const id = Number(dugme.closest("li").dataset.id); // dataset metindir, sayıya çevir
  if (liste.includes(id)) {
    liste = liste.filter((x) => x !== id);
  } else {
    liste.push(id);
  }
  listeKaydet();
  dugme.textContent = dugmeYazisi(id);
  sayacGuncelle();
});

sayacGuncelle();
baslat();