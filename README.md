# YaisotRaf

Mehmet Maraş · 250408412 · BGP 201 Mobil Programlama

PC ve konsol oyunları için kişisel kütüphane ve istek listesi.

## 9. hafta

Expo, React Native, TypeScript, React Navigation ve React Context kullanılır.
Üç alt sekme, oyun ekleme formu ve detay ekranı ortak koyu temayı kullanır.
Oyun adı boşsa veya 80 karakteri aşarsa kaydetme engellenir. Geçerli kayıt
uygulama açıkken bellekte tutulur. Keşfet ve İstek Listem ekranlarının işlevleri
sonraki haftalarda eklenecek.

## 10. hafta

Keşfet sekmesi, Steam Charts'tan Steam genelinde anlık oyuncu sayısına göre
sıralamayı ve Steam Community'nin JSON API'sinden oyun adlarını `fetch` ile alır.
İlk beş oyunu gösterir. Listenin altındaki **Yenile** düğmesi listeyi sonraki
beş oyunla değiştirir. Ekran yükleme sırasında bir gösterge,
sonuç bulunmadığında boş liste mesajı ve istek başarısız olduğunda
**Tekrar dene** düğmesi gösterir.

## Çalıştırma

```powershell
npm install
npm run typecheck
npm start
```

Android için Expo SDK 54 ile uyumlu Expo Go veya emülatör kullan.

## Demo

Kütüphanem → Oyun Ekle → adı boş bırakıp Kaydet → uyarıyı gör.
Baldur’s Gate 3, PC ve Oynuyorum seçip kaydet. Kütüphanede oyunu aç ve
detayını kontrol et. Keşfet sekmesine geçip oyunların listelendiğini kontrol
et. **Yenile** düğmesine basıp farklı oyunların geldiğini gör. Son olarak
İstek Listem sekmesine geç.

## Yapay zekâ kullanım beyanı

Projenin detaylandırılması ve geliştirilmesi sırasında yapay zekâ desteği alındı.
