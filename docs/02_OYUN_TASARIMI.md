# Oyun Tasarımı

## Oyun döngüsü

1. Öğretmen süreyi ve modu seçer.
2. A harfi aktif olur ve ilgili soru görünür.
3. Öğrenci yanıt verir; öğretmen işaretler veya yanıt metin olarak kontrol edilir.
4. Harf doğru/yanlış/pas rengine dönüşür ve sıradaki harfe geçilir.
5. Z harfinden sonra pas verilen harfler ikinci turda açılır.
6. Pas kalmadığında veya süre bittiğinde sonuç ekranı gösterilir.

## Harf dizisi

`A, B, C, Ç, D, E, F, G, Ğ, H, I, İ, J, K, L, M, N, O, Ö, P, R, S, Ş, T, U, Ü, V, Y, Z`

## Puanlama

- Doğru: +10 puan
- Yanlış: 0 puan
- Pas/boş: 0 puan
- Başarı yüzdesi: `doğru / 29 × 100`
- Hız bonusu kullanılmaz; tarih bilgisinin doğruluğu hızdan önemlidir.

## Zaman

- Varsayılan: 120 saniye
- Seçenekler: süresiz, 60, 90, 120, 180 saniye
- Süre yalnızca aktif oyun sırasında azalır.
- Duraklatıldığında sayaç durur.
- Süre biterse açık soru ve kalan sorular boş sayılır; sonuç ekranına geçilir.

## Yanıt değerlendirme

- Metin girişi normalize edilir: kırpma, küçük harf, Türkçe yerel dönüşüm, yinelenen boşlukların azaltılması.
- Kabul edilen cevap listesinde tam eşleşme aranır.
- Noktalama ve tire farkları yok sayılabilir.
- Yakın anlam veya yazım benzerliği otomatik olarak doğru sayılmaz; öğretmen manuel Doğru düğmesini kullanabilir.

## Geri bildirim

- Doğru: kısa olumlu ses, yeşil renk, “Doğru” etiketi.
- Yanlış: yumuşak uyarı sesi, kırmızı renk, “Yanlış” etiketi.
- Pas: sarı renk, “Tur sonunda yeniden gelecek” mesajı.
- Hareket azaltma tercihi olan kullanıcıda animasyonlar kapatılır.

## Sınıf uygulama önerisi

- Bireysel: Bir öğrenci bütün çemberi tamamlar.
- Takım: Takımlar dönüşümlü cevaplar; öğretmen takım skorlarını yönetir.
- Değerlendirme: Oyun sonundaki yanlış ve boş sorular sınıfça yeniden tartışılır.

