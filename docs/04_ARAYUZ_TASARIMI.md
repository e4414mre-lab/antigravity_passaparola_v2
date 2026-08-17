# Arayüz ve Deneyim Tasarımı

## Görsel yön

Modern, ciddi fakat öğrenci dostu bir sınıf oyunu. Tarih teması için parşömen taklidi yerine temiz ve yüksek kontrastlı bir arayüz kullanılmalı.

## Renkler

- Lacivert: `#102A43` — ana zemin
- Açık krem: `#F7F3E8` — kart zemini
- Altın: `#D4A72C` — aktif harf/vurgu
- Yeşil: `#18864B` — doğru
- Kırmızı: `#C93636` — yanlış
- Sarı: `#E3A008` — pas
- Açık gri: `#D9E2EC` — bekleyen
- Metin: `#102A43` / koyu zeminde `#FFFFFF`

## Tipografi

- Başlık: system sans-serif, 700 ağırlık
- Gövde: system sans-serif, en az 18 px
- Akıllı tahtada soru: en az 32 px
- Düğmeler: en az 20 px ve 52 px yükseklik

## Ekranlar

### 1. Başlangıç

- Başlık: “I. Dünya Savaşı Passaparola”
- Alt başlık: “29 harf, 29 soru — bil, pas geç, yeniden dene!”
- Süre seçici, mod seçici, isteğe bağlı ad alanı
- Büyük “Oyunu Başlat” düğmesi

### 2. Oyun

- Sol/üst: 29 harfli halka; dar ekranda ölçeklenir.
- Merkez: aktif harf büyük daire içinde.
- Sağ/alt: soru kartı, yanıt alanı ve kontrol düğmeleri.
- Üst çubuk: kalan süre, doğru, yanlış, pas, ses, duraklat.
- Aktif harf hafif nabız animasyonu; `prefers-reduced-motion` durumunda sabit vurgu.

### 3. Sonuç

- Başarı yüzdesi ve özet kartları
- Harflerin durum tablosu
- “Yanlışları İncele”, “Tekrar Oyna”, “Sonucu Yazdır”
- Kutlama animasyonu yalnızca %70 ve üzerindeyse, kısa ve kapatılabilir.

## Erişilebilirlik

- WCAG AA kontrast hedeflenir.
- Durum yalnızca renkle anlatılmaz; simge ve metin de kullanılır.
- Bütün kontroller klavye ile erişilebilir.
- Görünür odak halkası kullanılır.
- Sayaç `aria-live=off`, kritik son 10 saniye uyarısı nazik biçimde duyurulur.
- Ses varsayılan olarak orta/düşük, tek tıkla kapatılabilir.
- Yanıp sönen efekt kullanılmaz.

## Görsel içerik

- Harita, pusula, belge, gemi silüeti gibi soyut tarih motifleri kullanılabilir.
- Cephe görüntüleri, silah ve kayıp fotoğrafları kullanılmamalıdır.
- Bayraklar dekoratif üstünlük sıralaması oluşturmayacak biçimde dengeli kullanılmalıdır.

