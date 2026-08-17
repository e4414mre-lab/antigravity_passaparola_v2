# Teknik Şartname

## Önerilen yığın

- React 19+
- TypeScript (strict)
- Vite
- Vitest + Testing Library
- Playwright (en az bir uçtan uca mutlu yol)
- CSS Modules veya sade CSS; küçük proje için UI kütüphanesi zorunlu değil

## Önerilen dizin

```text
src/
  app/
    App.tsx
  components/
    LetterRing.tsx
    QuestionCard.tsx
    ScoreBoard.tsx
    Timer.tsx
    ResultSummary.tsx
  data/
    questions.ts
  domain/
    gameEngine.ts
    answerNormalizer.ts
    types.ts
  hooks/
    useGame.ts
    useTimer.ts
    usePersistence.ts
  styles/
    tokens.css
    global.css
  tests/
```

## Veri modeli

```ts
type Letter = 'A' | 'B' | 'C' | 'Ç' | 'D' | 'E' | 'F' | 'G' | 'Ğ' | 'H' |
  'I' | 'İ' | 'J' | 'K' | 'L' | 'M' | 'N' | 'O' | 'Ö' | 'P' | 'R' | 'S' |
  'Ş' | 'T' | 'U' | 'Ü' | 'V' | 'Y' | 'Z';

type Question = {
  id: string;
  letter: Letter;
  clueMode: 'startsWith' | 'contains';
  prompt: string;
  answer: string;
  acceptedAnswers: string[];
  category: 'nedenler' | 'devletler' | 'cepheler' | 'antlasmalar' | 'sonuclar' | 'kavramlar' | 'kisiler' | 'cografya' | 'savasa-giris';
  explanation?: string;
};

type QuestionStatus = 'pending' | 'active' | 'correct' | 'wrong' | 'pass';
```

## Oyun motoru

- Saf fonksiyonlarla `startGame`, `submitAnswer`, `markCorrect`, `markWrong`, `passQuestion`, `advance`, `finishGame` işlemlerini uygula.
- İlk tur kuyruğu 29 kayıt, ikinci tur kuyruğu yalnızca pas kayıtlarıdır.
- Aynı harf ikinci turda tekrar pas geçilirse `wrong` değil `unanswered`/boş olarak sonuçlandırılmalıdır.
- Durum geçişleri test edilmelidir.

## Türkçe yanıt normalizasyonu

1. Unicode NFC uygula.
2. Baş/son boşlukları sil.
3. `toLocaleLowerCase('tr-TR')` kullan.
4. Birden fazla boşluğu teke indir.
5. İsteğe bağlı noktalama/tire normalizasyonu yap.
6. Türkçe harfleri ASCII'ye zorla dönüştürme; bunun yerine gerekiyorsa kabul edilen varyantı listeye ekle.

## Kalıcılık

- Anahtar: `inkilap-passaparola:v1`
- Saklananlar: ayarlar, başlangıç zamanı, kalan süre, soru durumları, aktif indeks, pas kuyruğu, skor.
- Şema sürümü uyuşmazsa güvenli biçimde yeni oyun başlat.
- Sonuç tamamlandığında eski aktif oturumu temizle.

## PWA

- Uygulama kabuğu ve soru verisini cache et.
- Güncelleme olduğunda kullanıcıya “Yeni sürüm hazır” bildirimi göster.
- Çevrimdışı durumda bütün P0 özellikleri çalışsın.

## Güvenlik ve gizlilik

- Harici betik, analitik ve reklam yok.
- HTML enjeksiyonuna izin verme.
- İçe aktarılan soru JSON'u varsa şema doğrulaması yap.
- Kişisel veri isteme; ad alanı yalnızca cihazda ve isteğe bağlı tutulur.

## Komutlar

```bash
npm install
npm run dev
npm run lint
npm run typecheck
npm run test
npm run build
```

