import { Question } from '../domain/types';

export const questionsData: Record<string, Question> = {
  A: {
    id: 'q-a',
    letter: 'A',
    clueMode: 'startsWith',
    prompt: "1917'de İtilaf Devletleri yanında savaşa katılan ve Başkanı Wilson'un yayımladığı ilkelerle tanınan devlet.",
    answer: "Amerika Birleşik Devletleri",
    acceptedAnswers: ["Amerika Birleşik Devletleri", "ABD", "Amerika"],
    category: "devletler"
  },
  B: {
    id: 'q-b',
    letter: 'B',
    clueMode: 'startsWith',
    prompt: "I. Dünya Savaşı'nın başlamasından önce Avrupa'da silahlanma yarışına giren ve çıkar çatışması yaşayan siyasi gruplara verilen ad.",
    answer: "Bloklaşma",
    acceptedAnswers: ["Bloklaşma", "bloklasma"],
    category: "nedenler"
  },
  C: {
    id: 'q-c',
    letter: 'C',
    clueMode: 'startsWith',
    prompt: "Osmanlı Devleti'nin Süveyş Kanalı'nı ele geçirip İngiltere'nin sömürgeleriyle bağlantısını kesmek amacıyla açtığı cephe.",
    answer: "Cemal Paşa'nın yönettiği Kanal Cephesi",
    acceptedAnswers: ["Kanal Cephesi", "Kanal", "Cemal Paşa'nın yönettiği Kanal Cephesi", "Cemal Paşa - Kanal Cephesi"],
    category: "cepheler"
  },
  Ç: {
    id: 'q-ç',
    letter: 'Ç',
    clueMode: 'startsWith',
    prompt: "İtilaf Devletlerinin boğazları geçmek amacıyla saldırdığı, Mustafa Kemal'in büyük başarı kazandığı cephe.",
    answer: "Çanakkale Cephesi",
    acceptedAnswers: ["Çanakkale", "Çanakkale Cephesi"],
    category: "cepheler"
  },
  D: {
    id: 'q-d',
    letter: 'D',
    clueMode: 'startsWith',
    prompt: "I. Dünya Savaşı'nın genel nedenlerinden biri olan, devletlerin çıkar ve üstünlük mücadelesini anlatan ifade.",
    answer: "Devletler arası rekabet",
    acceptedAnswers: ["Devletler arası rekabet", "devletlerarası rekabet"],
    category: "nedenler"
  },
  E: {
    id: 'q-e',
    letter: 'E',
    clueMode: 'startsWith',
    prompt: "Sarıkamış Harekâtı'nı yöneten Osmanlı Harbiye Nazırı.",
    answer: "Enver Paşa",
    acceptedAnswers: ["Enver Paşa", "Enver"],
    category: "kisiler"
  },
  F: {
    id: 'q-f',
    letter: 'F',
    clueMode: 'startsWith',
    prompt: "Saraybosna'da öldürülmesi I. Dünya Savaşı'nı başlatan gelişmeye dönüşen Avusturya-Macaristan veliahdının adı.",
    answer: "Franz Ferdinand",
    acceptedAnswers: ["Franz Ferdinand", "Ferdinand"],
    category: "kisiler"
  },
  G: {
    id: 'q-g',
    letter: 'G',
    clueMode: 'startsWith',
    prompt: "Osmanlı Devleti'nin savaşa fiilen girmesine yol açan gemilerden biri.",
    answer: "Goeben",
    acceptedAnswers: ["Goeben", "Yavuz", "Yavuz zırhlısı"],
    category: "savasa-giris"
  },
  Ğ: {
    id: 'q-ğ',
    letter: 'Ğ',
    clueMode: 'contains',
    prompt: "Osmanlı Devleti'nin I. Dünya Savaşı'nda savaştığı cephelerin genel sınıflandırmalarından biri; ülke sınırları dışında müttefiklerine yardım için açılmıştır.",
    answer: "Müttefiğe yardım cepheleri",
    acceptedAnswers: ["Yardım cepheleri", "yardım cephesi", "müttefiğe yardım cepheleri"],
    category: "cepheler"
  },
  H: {
    id: 'q-h',
    letter: 'H',
    clueMode: 'startsWith',
    prompt: "Mekke Emiri Şerif Hüseyin'in İngiliz desteğiyle Osmanlı Devleti'ne karşı başlattığı isyanın adı.",
    answer: "Hicaz İsyanı",
    acceptedAnswers: ["Hicaz İsyanı", "Hicaz isyani"],
    category: "cepheler"
  },
  I: {
    id: 'q-ı',
    letter: 'I',
    clueMode: 'startsWith',
    prompt: "Osmanlı Devleti'nin İngiltere'ye karşı petrol bölgelerini korumaya çalıştığı cephe.",
    answer: "Irak Cephesi",
    acceptedAnswers: ["Irak", "Irak Cephesi"],
    category: "cepheler"
  },
  İ: {
    id: 'q-i',
    letter: 'İ',
    clueMode: 'startsWith',
    prompt: "İngiltere, Fransa ve Rusya'nın oluşturduğu devletler grubunun adı.",
    answer: "İtilaf Devletleri",
    acceptedAnswers: ["İtilaf Devletleri", "İtilaf"],
    category: "devletler"
  },
  J: {
    id: 'q-j',
    letter: 'J',
    clueMode: 'contains',
    prompt: "I. Dünya Savaşı'nda İtilaf Devletleri yanında yer alan Uzak Doğu devleti.",
    answer: "Japonya",
    acceptedAnswers: ["Japonya"],
    category: "devletler"
  },
  K: {
    id: 'q-k',
    letter: 'K',
    clueMode: 'startsWith',
    prompt: "Sarıkamış Harekâtı'nı gerçekleştirdiğimiz cephe.",
    answer: "Kafkas Cephesi",
    acceptedAnswers: ["Kafkas", "Kafkas Cephesi"],
    category: "cepheler"
  },
  L: {
    id: 'q-l',
    letter: 'L',
    clueMode: 'contains',
    prompt: "Avusturya-Macaristan'ın veliahdı Franz Ferdinand'ın öldürüldüğü Balkan şehri.",
    answer: "Veliahdın öldürüldüğü yer: Saraybosna",
    acceptedAnswers: ["Saraybosna", "Saraybosna şehri", "Veliahdın öldürüldüğü yer: Saraybosna"],
    category: "savasa-giris"
  },
  M: {
    id: 'q-m',
    letter: 'M',
    clueMode: 'startsWith',
    prompt: "Osmanlı Devleti'nin I. Dünya Savaşı'ndan çekilmesini sağlayan 30 Ekim 1918 tarihli ateşkes.",
    answer: "Mondros Ateşkes Antlaşması",
    acceptedAnswers: ["Mondros", "Mondros Ateşkes Antlaşması", "Mondros Mütarekesi"],
    category: "antlasmalar"
  },
  N: {
    id: 'q-n',
    letter: 'N',
    clueMode: 'startsWith',
    prompt: "Tarafsız bir devletin savaşan taraflardan hiçbirini desteklememesi durumu.",
    answer: "Nötr olma",
    acceptedAnswers: ["Nötr", "nötr olma", "nötrlük"],
    category: "kavramlar"
  },
  O: {
    id: 'q-o',
    letter: 'O',
    clueMode: 'startsWith',
    prompt: "I. Dünya Savaşı sırasında Kanal Cephesi'ni açan ve birçok cephede savaşan devlet.",
    answer: "Osmanlı Devleti",
    acceptedAnswers: ["Osmanlı", "Osmanlı Devleti"],
    category: "devletler"
  },
  Ö: {
    id: 'q-ö',
    letter: 'Ö',
    clueMode: 'startsWith',
    prompt: "Bir devletin kendi çıkar ve hedeflerinden kaynaklanan, yalnız o devlete özgü savaş sebebine verilen ad.",
    answer: "Özel neden",
    acceptedAnswers: ["Özel neden", "özel sebepler", "özel sebep"],
    category: "nedenler"
  },
  P: {
    id: 'q-p',
    letter: 'P',
    clueMode: 'startsWith',
    prompt: "Savaş sırasında gizli antlaşmalarla devletler arasında paylaştırılmak istenen Osmanlı topraklarının bütünü için kullanılan ifade.",
    answer: "Paylaşım bölgeleri",
    acceptedAnswers: ["Paylaşım bölgeleri", "paylaşım alanları"],
    category: "antlasmalar"
  },
  R: {
    id: 'q-r',
    letter: 'R',
    clueMode: 'startsWith',
    prompt: "1917'de yaşadığı ihtilal sonrası savaştan çekilen devlet.",
    answer: "Rusya",
    acceptedAnswers: ["Rusya", "Çarlık Rusyası"],
    category: "devletler"
  },
  S: {
    id: 'q-s',
    letter: 'S',
    clueMode: 'startsWith',
    prompt: "Enver Paşa yönetiminde Kafkas Cephesi'nde gerçekleştirilen, ağır kayıplarla sonuçlanan harekât.",
    answer: "Sarıkamış Harekâtı",
    acceptedAnswers: ["Sarıkamış", "Sarıkamış Harekâtı", "Sarıkamış Harekatı"],
    category: "cepheler"
  },
  Ş: {
    id: 'q-ş',
    letter: 'Ş',
    clueMode: 'startsWith',
    prompt: "İngilizlerle iş birliği yaparak Osmanlı Devleti'ne karşı Arap İsyanı'nı başlatan Mekke Emiri.",
    answer: "Şerif Hüseyin",
    acceptedAnswers: ["Şerif Hüseyin", "Hüseyin bin Ali"],
    category: "kisiler"
  },
  T: {
    id: 'q-t',
    letter: 'T',
    clueMode: 'startsWith',
    prompt: "Osmanlı Devleti'nin düşman topraklarına ilerlemek amacıyla açtığı Kafkas ve Kanal cephelerinin ortak sınıflandırması.",
    answer: "Taarruz cepheleri",
    acceptedAnswers: ["Taarruz cepheleri", "taarruz cephesi"],
    category: "cepheler"
  },
  U: {
    id: 'q-u',
    letter: 'U',
    clueMode: 'startsWith',
    prompt: "I. Dünya Savaşı'nın temel nedenlerinden olan devletler arası egemenlik ve çıkar mücadelesini anlatan kavram.",
    answer: "Uluslararası rekabet",
    acceptedAnswers: ["Uluslararası rekabet", "uluslararasi rekabet"],
    category: "nedenler"
  },
  Ü: {
    id: 'q-ü',
    letter: 'Ü',
    clueMode: 'startsWith',
    prompt: "İngiltere, Fransa ve Rusya'nın savaş öncesinde oluşturduğu birlik için kullanılan ad.",
    answer: "Üçlü İtilaf",
    acceptedAnswers: ["Üçlü İtilaf", "Üçlü Anlaşma"],
    category: "devletler"
  },
  V: {
    id: 'q-v',
    letter: 'V',
    clueMode: 'startsWith',
    prompt: "Avusturya-Macaristan veliahdı Franz Ferdinand'ın unvanı.",
    answer: "Veliaht",
    acceptedAnswers: ["Veliaht", "veliaht prens"],
    category: "savasa-giris"
  },
  Y: {
    id: 'q-y',
    letter: 'Y',
    clueMode: 'startsWith',
    prompt: "Goeben gemisine Osmanlı bayrağı çekildikten sonra verilen ad.",
    answer: "Yavuz",
    acceptedAnswers: ["Yavuz", "Yavuz Sultan Selim"],
    category: "savasa-giris"
  },
  Z: {
    id: 'q-z',
    letter: 'Z',
    clueMode: 'startsWith',
    prompt: "Goeben ve Breslau gibi kalın çelik levhalarla korunan savaş gemilerinin türü.",
    answer: "Zırhlı",
    acceptedAnswers: ["Zırhlı", "zırhlı gemi"],
    category: "savasa-giris"
  }
};

export const lettersList: string[] = [
  'A', 'B', 'C', 'Ç', 'D', 'E', 'F', 'G', 'Ğ', 'H',
  'I', 'İ', 'J', 'K', 'L', 'M', 'N', 'O', 'Ö', 'P',
  'R', 'S', 'Ş', 'T', 'U', 'Ü', 'V', 'Y', 'Z'
];
