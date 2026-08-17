# Kabul Testleri

## P0 — Zorunlu

- [ ] Uygulama hata vermeden açılır.
- [ ] Türk alfabesindeki 29 harf doğru sırada görünür.
- [ ] Her harfin tam bir ana sorusu vardır; editör notu veya boş cevap üretim verisine girmez.
- [ ] Aktif harf görsel ve metinsel olarak ayırt edilir.
- [ ] Doğru, yanlış ve pas işlemleri skoru/durumu doğru günceller.
- [ ] Pas verilen soru ilk turun sonunda yeniden gelir.
- [ ] İkinci kez pas verilen soru boş olarak sonuçlanır.
- [ ] Süresiz ve 60/90/120/180 saniye seçenekleri çalışır.
- [ ] Duraklatma sırasında süre azalmaz.
- [ ] Süre bitince oyun güvenli biçimde sonuçlanır.
- [ ] Sonuçtaki doğru + yanlış + boş toplamı 29'dur.
- [ ] Başarı yüzdesi doğru hesaplanır.
- [ ] `İ/ı/i/I`, boşluk ve büyük-küçük harf normalizasyonu test edilmiştir.
- [ ] Manuel Doğru/Yanlış/Pas düğmeleri çalışır.
- [ ] Sayfa yenilenince aktif oyun geri yüklenir.
- [ ] “Yeni Oyun” eski durumu temizler.
- [ ] Temel oyun internet bağlantısı olmadan çalışır.
- [ ] Klavye ile bütün temel kontroller kullanılabilir.
- [ ] Durumlar yalnız renkle aktarılmaz.
- [ ] 360×800, 1024×768 ve 1920×1080 boyutlarında taşma yoktur.
- [ ] Lint, type-check, unit test ve production build başarılıdır.

## Birim testleri

1. 29 harfin sırası ve benzersizliği.
2. Her sorunun harfi, modu ve kabul edilen en az bir yanıtı olması.
3. `startsWith` kaydında ana cevabın ilgili harfle başlaması.
4. `contains` kaydında ana cevabın harfi içermesi.
5. Türkçe normalizasyon örnekleri: `İTİLAF`, ` itilaf devletleri `, `Sarıkamış Harekâtı`.
6. İlk turdan pas kuyruğuna geçiş.
7. İkinci tur bitişi.
8. Zaman aşımı.
9. Kalıcı durumun bozuk/veri sürümü eski olduğunda güvenli sıfırlama.

## Uçtan uca mutlu yol

1. Uygulamayı aç.
2. 120 saniye seç.
3. Oyunu başlat.
4. A sorusunu doğru işaretle.
5. B sorusunu pas geç.
6. Kalan ilk tur sorularını yanıtla.
7. B sorusunun yeniden geldiğini doğrula.
8. B'yi cevapla ve sonuç ekranını doğrula.

## İçerik kalite kapısı

- [ ] Mondros “ateşkes” olarak geçer.
- [ ] İttifak ve İtilaf grupları karıştırılmaz.
- [ ] Cephe adları Türkçe ders kitabı kullanımına uygundur.
- [ ] “Ğ ile başlar” biçiminde soru yoktur.
- [ ] Öğrenci düzeyini aşan tartışmalı ayrıntı yoktur.

