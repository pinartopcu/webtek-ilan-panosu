// veri.js: ilanları getirir. Sayfayla ilgili hiçbir şey bilmez.
export async function ilanlariGetir(adres) {
  const yanit = await fetch(adres);

  // Adım 5, TAMAMLAYIN 1: yanıt başarılı değilse durum kodlu hata fırlat.
  if (!yanit.ok) {
    throw new Error("Sunucu yanıtı başarısız, durum kodu: " + yanit.status);
  }

  // Adım 5, TAMAMLAYIN 2: gövdeyi JSON olarak oku, değişkene atamadan döndür.
  return await yanit.json();
}