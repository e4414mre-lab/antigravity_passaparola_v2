# Ürün Gereksinimleri

## Ürün özeti

Öğretmenin sınıfta bireysel öğrenciyle veya takımlarla oynatabileceği, 29 harfli çember üzerinden ilerleyen bir I. Dünya Savaşı tekrar oyunudur.

## Kullanıcılar

- Birincil: 8. sınıf öğrencileri
- Yönetici: Sosyal Bilgiler / İnkılap Tarihi öğretmeni
- Ortam: Akıllı tahta ve sınıf içi toplu kullanım

## Temel kullanıcı hikâyeleri

- Öğretmen olarak süreyi seçip tek tıkla oyunu başlatmak istiyorum.
- Öğrenci olarak aktif harfi ve soruyu uzaktan kolayca okumak istiyorum.
- Öğretmen olarak sözlü cevabı Doğru, Yanlış veya Pas şeklinde işaretlemek istiyorum.
- Öğrenci olarak pas verdiğim sorulara tur sonunda dönmek istiyorum.
- Öğretmen olarak oyun sonunda sınıfın güçlü ve eksik konularını görmek istiyorum.
- Öğretmen olarak soru listesini kodun geri kalanına dokunmadan değiştirmek istiyorum.

## P0 özellikleri

1. Başlangıç ekranı: oyun adı, kısa açıklama, süre seçimi, takım/öğrenci adı için isteğe bağlı alan, Başlat.
2. Oyun ekranı: 29 harfli çember, aktif harf, soru, yanıt alanı, Doğru/Yanlış/Pas, süre, skor.
3. Klavye: Enter=yanıtı kontrol et, P=pas, D=doğru, Y=yanlış; kısayollar giriş alanına yazarken tetiklenmemeli.
4. Pas turu: paslar aynı sırada yeniden sorulur; ikinci turda da pas geçilirse boş sayılır.
5. Sonuç ekranı: doğru, yanlış, boş, yüzde, süre ve harf bazlı özet.
6. Yeniden oyna: durum tamamen sıfırlanır; soruların sırası öğretmen tercihine göre sabit veya karışık olabilir fakat harf çemberi alfabetik kalır.
7. Ses aç/kapat; ses dosyası yüklenmezse uygulama sessiz çalışır.
8. Yerel saklama ve bağlantısız çalışma.

## P1 özellikleri

- Takım modu: iki takım için ayrı skor.
- Öğretmen panelinden soru düzenleme ve JSON dışa/içe aktarma.
- Sonuçları yazdırılabilir tek sayfalık rapor olarak görüntüleme.
- Konu filtresi: savaşın nedenleri, cepheler, antlaşmalar, sonuçlar.

## Kapsam dışı

- Öğrenci hesabı ve giriş sistemi
- Çevrim içi çok oyunculu mod
- Liderlik tablosu veya bulut kaydı
- Yapay zekâyla serbest yanıt değerlendirme
- Reklam, analitik ve kişisel veri toplama

## Başarı ölçütleri

- Öğretmen 30 saniyeden kısa sürede oyun başlatabilmeli.
- Ana soru ve düğmeler 3 metre mesafeden okunabilmeli.
- 29 soruluk oyun hatasız tamamlanmalı.
- P0 testlerinin tamamı geçmeli.

