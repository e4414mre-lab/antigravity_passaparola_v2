# I. Dünya Savaşı Passaparola — Uygulama Talimatı

## Zorunlu hedef

Bu projede yalnızca plan, tasarım veya örnek ekran üretme. Çalışan web uygulamasının bütün kaynak kodlarını oluştur, bağımlılıkları kur, testleri çalıştır, geliştirme sunucusunu başlat ve uygulamayı tarayıcı önizlemesinde aç.

## Başlamadan önce okunacak belgeler

Sırayla oku:

1. `START_HERE.md`
2. `docs/01_URUN_GEREKSINIMLERI.md`
3. `docs/02_OYUN_TASARIMI.md`
4. `docs/03_SORU_BANKASI.md`
5. `docs/04_ARAYUZ_TASARIMI.md`
6. `docs/05_TEKNIK_SARTNAME.md`
7. `docs/06_PEDAGOJIK_ILKELER.md`
8. `docs/07_KABUL_TESTLERI.md`

## Uygulama görevi

- React, TypeScript ve Vite kullan.
- Uygulama dosyalarını bu klasörün köküne oluştur.
- `docs/03_SORU_BANKASI.md` içindeki 29 ana soruyu veri dosyasına aktar.
- Türk alfabesindeki 29 harfi çember biçiminde göster.
- Doğru, yanlış, pas, ikinci tur, süre, duraklatma ve sonuç ekranını uygula.
- Akıllı tahta, tablet ve telefonda çalışan responsive arayüz oluştur.
- Oyun yenilenirse aktif durumu `localStorage` üzerinden geri yükle.
- İnternet olmadan temel oyun çalışabilsin.

## Durma yasağı

Aşağıdaki aşamalarda görevi tamamlanmış sayma:

- Yalnızca plan hazırlamak
- Yalnızca Markdown belgesi oluşturmak
- Yalnızca statik HTML maketi hazırlamak
- Kod yazıp uygulamayı çalıştırmamak
- Test veya build başarısızken bırakmak
- Kullanıcıdan rutin teknik seçimler için tekrar onay istemek

## Zorunlu çalıştırma sırası

1. Gerekli proje dosyalarını oluştur.
2. `npm install` çalıştır.
3. `npm run lint` çalıştır ve hataları düzelt.
4. `npm run typecheck` çalıştır ve hataları düzelt.
5. `npm run test` çalıştır ve hataları düzelt.
6. `npm run build` çalıştır ve hataları düzelt.
7. `npm run dev -- --host 0.0.0.0` komutuyla geliştirme sunucusunu başlat.
8. Sunucunun verdiği yerel adresi tarayıcı aracıyla aç.
9. Başlangıç ekranının göründüğünü doğrula.
10. Oyunu başlatıp en az bir doğru, bir yanlış ve bir pas işlemini tarayıcıda dene.
11. Görsel veya işlevsel hata varsa düzeltip yeniden doğrula.

## Bitirme raporu

Yalnızca çalışan önizleme doğrulandıktan sonra şunları bildir:

- Uygulamanın açıldığı yerel adres
- Oluşturulan temel dosyalar
- Test ve build sonuçları
- Tarayıcıda doğrulanan oyun akışları
- Varsa gerçek sınırlamalar

