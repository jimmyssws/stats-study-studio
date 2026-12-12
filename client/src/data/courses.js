export const COURSES = [
  {
    id: "IST401",
    code: "IST401",
    name: "Çok Değişkenli İstatistiksel Yöntemler",
    nameEn: "Multivariate Statistical Methods",
    instructor: "Department Faculty",
    ects: 8,
    type: "Zorunlu",
    lang: "Türkçe",
    color: "#125b48",
    badgeBg: "bg-emerald-50 text-emerald-800 border-emerald-200",
    obsidianFolder: "Dersler/IST401 - Çok Değişkenli İstatistiksel Yöntemler",
    slots: [
      { day: "Pazartesi", dayIndex: 1, start: "09:00", end: "11:50", room: "İSTATİSTİK İST 2" },
      { day: "Cuma",      dayIndex: 5, start: "09:00", end: "11:50", room: "İSTATİSTİK LAB 1" }
    ],
    aim: "Çok değişkenli istatistiksel analizlerde kullanılan matris kuramını gözden geçirmek, çok değişkenli normal dağılım kavramını ve çok değişkenli hipotez testlerini öğrenmek; Çok Değişkenli Tekniklerin teorisini öğrenerek SPSS, R ve SAS programlarında uygulamalarını yapmaktır. (Değerlendirme: Ara Sınav %25, Proje %45, Final %30)",
    topics: [
      "Çok Değişkenli İstatistiksel Analizde Kullanılan Matris Kuramı",
      "Sürekli Çok Değişkenli Dağılımlar",
      "Çok Değişkenli Normal Dağılım",
      "Çok Değişkenli Hipotez Testleri (Hotelling T²)",
      "Çok Değişkenli Varyans Analizi (MANOVA)",
      "Temel Bileşenler Analizi (PCA)",
      "Faktör Analizi & Döndürme (Varimax)",
      "Ayrımsama (Diskriminant) Analizi",
      "Lojistik Regresyon Analizi",
      "Kümeleme Analizi",
      "Çok Boyutlu Ölçekleme (MDS)",
      "Genel Konu Tekrarı & Program Uygulamalarının Yorumlamaları"
    ],
    weeklyPlan: [
      { week: 1,  topic: "Çok Değişkenli İstatistiksel Analizde Kullanılan Matris Kuramı" },
      { week: 2,  topic: "Sürekli Çok Değişkenli Dağılımlar" },
      { week: 3,  topic: "Çok Değişkenli Normal Dağılım" },
      { week: 4,  topic: "Çok Değişkenli Hipotez Testleri (Hotelling T²)" },
      { week: 5,  topic: "Çok Değişkenli Varyans Analizi (MANOVA)" },
      { week: 6,  topic: "Temel Bileşenler Analizi (PCA)" },
      { week: 7,  topic: "Ara Sınav (%25)" },
      { week: 8,  topic: "Faktör Analizi" },
      { week: 9,  topic: "Faktör Analizi Devam" },
      { week: 10, topic: "Ayrımsama Analizi" },
      { week: 11, topic: "Logistik Regresyon Analizi" },
      { week: 12, topic: "Kümeleme Analizi" },
      { week: 13, topic: "Çok Boyutlu Ölçekleme" },
      { week: 14, topic: "Genel konu tekrarı, program uygulamalarının yorumlamaları" }
    ],
    references: [
      "Tatlıdil, H. (1996) — Uygulamalı Çok Değişkenli İstatistiksel Analiz, Ziraat Matbaa, Ankara",
      "Johnson, R.R. & Wichern, D.W. (2002) — Applied Multivariate Statistical Analysis, Prentice-Hall",
      "Mardia, K.V., Kent, J.T. & Bibby, J.M. (1989) — Multivariate Analysis, Academic Press",
      "Jobson, J.D. (1992) — Applied Multivariate Data Analysis, Springer",
      "Khattree, R. & Naik, D.N. (2003) — Applied Multivariate Statistics with SAS Software",
      "Hair, J., Tatham, R. & Anderson, R. (2005) — Multivariate Data Analysis",
      "İzenman, A.J. (2013) — Modern Multivariate Statistical Techniques, Springer",
      "Tabachnick, B. & Fidell, L. (2015) — Çok Değişkenli İstatistiklerin Kullanımı (Çev: M. Baloğlu, Nobel)",
      "Özdamar, K. (2015) — Paket Programlar ile İstatistiksel Veri Analizi, Cilt 1"
    ]
  },
  {
    id: "IST301",
    code: "IST301",
    name: "Örnekleme Kuramı",
    nameEn: "Sampling Theory",
    instructor: "Department Faculty",
    ects: 6,
    type: "Zorunlu",
    lang: "Türkçe",
    color: "#2563eb",
    badgeBg: "bg-blue-50 text-blue-800 border-blue-200",
    obsidianFolder: "Dersler/IST301 - Örnekleme Kuramı",
    slots: [
      { day: "Pazartesi", dayIndex: 1, start: "13:00", end: "14:50", room: "İSTATİSTİK İST 2" },
      { day: "Çarşamba",  dayIndex: 3, start: "16:00", end: "17:50", room: "İSTATİSTİK İST 1" }
    ],
    aim: "Anakütleden çekilmesi gereken örneklem büyüklüğüne karar vererek, anakütlenin yapısına ve amaca en uygun örnekleme yönteminin belirlenmesi. Olasılığa dayalı örnekleme yöntemleri tanıtılarak temel prensipleri aktarılacaktır.",
    topics: [
      "Temel Kavramlar, Chebyshev Teoremi, Merkezi Limit Teoremi",
      "Basit Tesadüfi Örnekleme (BRÖ)",
      "Anakütle Ortalaması ve Toplam Tahmini",
      "Örneklem Büyüklüğünün Belirlenmesi",
      "Tabakalı Örnekleme — Ortalama Tahmini",
      "Tabakalı Örnekleme — Standart Hata & Dağıtım",
      "Neyman Optimal Dağıtımı",
      "Kümelere Göre Örnekleme",
      "Sistematik Örnekleme",
      "Oran ve Regresyon Tahmin Edicileri"
    ],
    weeklyPlan: [
      { week: 1,  topic: "Temel Kavramlar, Chebyshev Teoremi, Merkezi Limit Teoremi" },
      { week: 2,  topic: "Basit Tesadüfi Örnekleme — Beklenen Değer, Standart Hata, Dağılım" },
      { week: 3,  topic: "Anakütle Ortalaması Tahmini, Toplam Değer Tahmini" },
      { week: 4,  topic: "Örneklem Oranları — Beklenen Değer, Standart Hata, Büyüklük Belirleme" },
      { week: 5,  topic: "Anakütle Oranının Dağılımı ve Oranlar Üzerine Uygulamalar" },
      { week: 6,  topic: "Tabakalı Örneklemede Ortalamanın Tahmini" },
      { week: 7,  topic: "Tabakalı Örneklemede Ortalamanın Standart Hatası" },
      { week: 8,  topic: "Ara Sınav" },
      { week: 9,  topic: "Neyman Optimal Dağıtımı ve Tabaka Büyüklüklerinin Belirlenmesi" },
      { week: 10, topic: "Kümelere Göre Örnekleme — Tek Aşamalı" },
      { week: 11, topic: "Kümelere Göre Örnekleme — Çok Aşamalı" },
      { week: 12, topic: "Sistematik Örnekleme" },
      { week: 13, topic: "Oran ve Regresyon Tahmin Edicileri" },
      { week: 14, topic: "Genel Tekrar ve Uygulama" }
    ],
    references: [
      "Cochran, W.G. — Sampling Techniques (Wiley)",
      "Scheaffer, Mendenhall & Ott — Elementary Survey Sampling",
      "Kalton, G. — Introduction to Survey Sampling"
    ]
  },
  {
    id: "IST403",
    code: "IST403",
    name: "İstatistiksel Deney Tasarımı",
    nameEn: "Statistical Design of Experiments",
    instructor: "Department Faculty",
    ects: 6,
    type: "Zorunlu",
    lang: "Türkçe",
    color: "#7c3aed",
    badgeBg: "bg-purple-50 text-purple-800 border-purple-200",
    obsidianFolder: "Dersler/IST403 - İstatistiksel Deney Tasarımı",
    slots: [
      { day: "Salı",    dayIndex: 2, start: "15:00", end: "16:50", room: "İSTATİSTİK İST 2" },
      { day: "Çarşamba",dayIndex: 3, start: "14:00", end: "15:50", room: "İSTATİSTİK İST 2" }
    ],
    aim: "Varyans analizi ve en küçük kareler yöntemine dayalı istatistiksel çıkarsamalarda bulunarak, farklı deney tasarım modellerini incelemek.",
    topics: [
      "Temel Kavramlar & Deneyin Planlanması",
      "Deney Büyüklüğü",
      "Tek Faktörlü Varyans Analizi (One-Way ANOVA)",
      "Faktör Düzeylerinin Testi — Dik Doğrusal Karşılaştırmalar",
      "İkili Karşılaştırmalar (Tukey HSD, Scheffe)",
      "İki ve Daha Çok Faktörlü Varyans Analizi",
      "Blok Tasarımı (RCBD)",
      "Kare Düzenler (Latin Kareleri)",
      "İç İçe Düzenler",
      "Bölünmüş Parseller",
      "2k ve 3k Faktöriyel Düzenler",
      "Etki Karışımı (Confounding)",
      "Kesirli Faktöriyel Düzenler"
    ],
    weeklyPlan: [
      { week: 1,  topic: "Temel Kavramlar" },
      { week: 2,  topic: "Deneyin Planlanması, Deney Büyüklüğü" },
      { week: 3,  topic: "Tek Faktörlü Varyans Analizi" },
      { week: 4,  topic: "Faktör Düzeylerinin Testi — Dik Doğrusal Karşılaştırmalar" },
      { week: 5,  topic: "Faktör Düzeylerinin İkili Karşılaştırmaları" },
      { week: 6,  topic: "İki ve Daha Çok Faktörlü Varyans Analizi" },
      { week: 7,  topic: "Blok Tasarımı (RCBD)" },
      { week: 8,  topic: "Ara Sınav" },
      { week: 9,  topic: "Kare Düzenler (Latin Kareleri)" },
      { week: 10, topic: "İç İçe Düzenler" },
      { week: 11, topic: "Bölünmüş Parseller" },
      { week: 12, topic: "2k ve 3k Faktöriyel Düzenler" },
      { week: 13, topic: "Etki Karışımı (Confounding)" },
      { week: 14, topic: "Kesirli Faktöriyel Düzenler" }
    ],
    references: [
      "Basılmamış Ders Notları (Department Faculty)",
      "Montgomery, D.C. — Design and Analysis of Experiments (Wiley)",
      "Box, Hunter & Hunter — Statistics for Experimenters"
    ]
  },
  {
    id: "IST333",
    code: "IST333",
    name: "Kategorik Veri Analizi",
    nameEn: "Categorical Data Analysis",
    instructor: "Department Faculty",
    ects: 5,
    type: "Seçmeli",
    lang: "Türkçe",
    color: "#d97706",
    badgeBg: "bg-amber-50 text-amber-800 border-amber-200",
    obsidianFolder: "Dersler/IST333 - Kategorik Veri Analizi",
    slots: [
      { day: "Perşembe", dayIndex: 4, start: "13:00", end: "15:50", room: "İSTATİSTİK İST 1" }
    ],
    aim: "Kategorik verilerin analizi ile ilgili temel kavramların verilmesi ve bu alandaki analizlerin gerçekleştirilmesi. 2×2 ve R×C boyutlu çapraz tablolar ile logaritmik doğrusal modeller konularından bahsedilecek ve SPSS/R uygulamaları yapılacaktır.",
    topics: [
      "Veri Türleri & Kategorik Değişken Tanımı",
      "Kategorik Verilerde Kullanılan Olasılık Dağılımları",
      "Çapraz Tablolara Giriş",
      "2×2 Boyutlu Tablolarda Oran Karşılaştırmaları",
      "Nominal-Nominal Tablolarda Bağımsızlık Testleri",
      "Nominal-Ordinal Tablolar",
      "R×C Boyutlu Çapraz Tablolar",
      "Logaritmik Doğrusal Modeller",
      "İkili Lojistik Regresyon",
      "Çok Terimli (Multinomial) Regresyon",
      "SPSS & R Uygulamaları"
    ],
    weeklyPlan: [
      { week: 1,  topic: "Veri türleri, kategorik değişken tanımı, ölçek türleri; Poisson, Binom, Multinomial Dağılımları" },
      { week: 2,  topic: "Çapraz tablolara giriş" },
      { week: 3,  topic: "İki yönlü çapraz tablolarda ortak, marjinal ve koşullu olasılıklar" },
      { week: 4,  topic: "2×2 boyutlu tablolarda oranların karşılaştırılması" },
      { week: 5,  topic: "Uygulama" },
      { week: 6,  topic: "Nominal-Nominal tablolarda bağımsızlık testleri" },
      { week: 7,  topic: "Nominal-Nominal tablolarda bağımsızlık testleri (Devam)" },
      { week: 8,  topic: "Uygulama" },
      { week: 9,  topic: "Ara Sınav" },
      { week: 10, topic: "İki yönlü Nominal-Ordinal tablolar" },
      { week: 11, topic: "R×C boyutlu çapraz tablolar" },
      { week: 12, topic: "Logaritmik Doğrusal Modeller" },
      { week: 13, topic: "Lojistik Regresyon" },
      { week: 14, topic: "SPSS & R Uygulamaları" }
    ],
    references: [
      "Agresti, A. — Categorical Data Analysis (Wiley)",
      "Hosmer & Lemeshow — Applied Logistic Regression (Wiley)"
    ]
  },
  {
    id: "IST331",
    code: "IST331",
    name: "Kamuoyu ve Pazar Araştırmaları",
    nameEn: "Public Opinion and Market Research",
    instructor: "Department Faculty",
    ects: 4,
    type: "Seçmeli",
    lang: "Türkçe",
    color: "#059669",
    badgeBg: "bg-teal-50 text-teal-800 border-teal-200",
    obsidianFolder: "Dersler/IST331 - Kamuoyu ve Pazar Araştırmaları",
    slots: [
      { day: "Cuma", dayIndex: 5, start: "14:00", end: "15:50", room: "İSTATİSTİK İST 2" }
    ],
    aim: "Pazarlama yaklaşımını anlamak ve stratejik planlama yaparken doğru araçları kullanmak.",
    topics: [
      "Pazarlama Nedir? Pazar Araştırmaları",
      "Pazar Dinamiklerini Tanımlamak — Masabaşı Çalışmaları",
      "Düşünce Sistemleri",
      "Kalitatif & Kantitatif Araştırma Teknikleri",
      "Soru Formu Dizaynı",
      "Tüketici Segmentleri & Hedefleme",
      "Tüketici Davranışları & Satın Alma Süreci",
      "Firma/Ürün Konumlandırma",
      "Fiyat Stratejisi",
      "Ürün Geliştirme Stratejisi (Konsept/Ürün Testleri)",
      "Pazarlama Kanallarının Yönetimi & Ölçüm",
      "Reklam, Satış, Promosyon & Kurumsal İletişim"
    ],
    weeklyPlan: [
      { week: 1,  topic: "Pazarlama Nedir? Pazarlama Araştırmaları nelerdir?" },
      { week: 2,  topic: "Pazar dinamiklerini tanımlamak — Masabaşı Çalışmaları (Desk Research)" },
      { week: 3,  topic: "Düşünce Sistemleri" },
      { week: 4,  topic: "Kalitatif ve Kantitatif Araştırma Teknikleri" },
      { week: 5,  topic: "Soru Formu Dizaynı" },
      { week: 6,  topic: "Tüketici segmentlerini tanımlamak ve hedefleme" },
      { week: 7,  topic: "Tüketici davranışları ve satın alma süreci" },
      { week: 8,  topic: "Pazarlamada Tüketicinin rolü (Memnuniyet, değer yaratma ve tutma)" },
      { week: 9,  topic: "Firma/Ürün Konumlandırma" },
      { week: 10, topic: "Fiyat Stratejisi" },
      { week: 11, topic: "Ürün Geliştirme Stratejisi (Konsept / Ürün Testleri)" },
      { week: 12, topic: "Pazarlama kanallarının yönetimi ve ölçüm" },
      { week: 13, topic: "Reklam, Satış, Promosyon ve Kurumsal İletişim Kullanımı ve Ölçüm" },
      { week: 14, topic: "Proje Sunumu (Grup bazında)" }
    ],
    references: [
      "Kotler, P. — Marketing Management",
      "Dranove & Marciano — Kellogg on Strategy",
      "Porter, M.E. — Competitive Strategy"
    ]
  },
  {
    id: "IST345",
    code: "IST345",
    name: "Sigorta İşletmeciliği",
    nameEn: "Insurance Management",
    instructor: "Department Faculty",
    ects: 4,
    type: "Seçmeli",
    lang: "Türkçe",
    color: "#dc2626",
    badgeBg: "bg-rose-50 text-rose-800 border-rose-200",
    obsidianFolder: "Dersler/IST345 - Sigorta İşletmeciliği",
    slots: [
      { day: "Pazartesi", dayIndex: 1, start: "15:00", end: "16:50", room: "İSTATİSTİK İST 3" }
    ],
    aim: "Lisans eğitimi sonrasında finans ya da sigorta alanında kariyer planlaması yapan öğrencilere mikro ve makro ekonomi temellerinin verilmesi; risk kavramı, prim fiyatlama ve aktüeryal temellerinin öğretilmesi.",
    topics: [
      "Risk Kavramı & Aktüeryal Temeller",
      "Sigortanın Hukuki Prensipleri",
      "Hayat Sigortası & Hayat Dışı Sigortacılık",
      "Prim Fiyatlama & Hasar-Prim Oranları",
      "Reasürans Mekanizmaları",
      "Rezerv & Teknik Karşılıklar",
      "Finansal Piyasalar",
      "Döviz Kurları"
    ],
    weeklyPlan: [
      { week: 1,  topic: "Ekonomi konusu, tarihçesi, ekonominin çevresi ve ekonomik tanımlar" },
      { week: 2,  topic: "Merkantalist, Fizyokrat, Klasik, Neo Klasik ekonomi yaklaşımları" },
      { week: 3,  topic: "Sosyolist, Karma, Parasalcı, Yeni Klasik ekonomi yaklaşımları" },
      { week: 4,  topic: "Mikro İktisat — Tanım ve Uygulama Alanları" },
      { week: 5,  topic: "Mikro İktisat Teorileri" },
      { week: 6,  topic: "Makro İktisat — Tanım ve Uygulama Alanları" },
      { week: 7,  topic: "Makro İktisat Teorileri" },
      { week: 8,  topic: "Arz-Talep; Piyasa Oluşumu, Tüketici Davranışları" },
      { week: 9,  topic: "Ara Sınav" },
      { week: 10, topic: "Piyasa Çeşitleri ve Özellikleri" },
      { week: 11, topic: "Finansal Piyasalar" },
      { week: 12, topic: "Para — Tahvil — Hisse Senedi: Tanım ve Özellikleri" },
      { week: 13, topic: "Döviz Kurları" },
      { week: 14, topic: "Genel Ekonomi Değerlendirmesi — Güncel İnceleme" }
    ],
    references: [
      "Eğilmez, M. — Makro Ekonomi (Remzi Kitabevi)",
      "Eğilmez, M. — Mikro Ekonomi (Remzi Kitabevi)",
      "The Economics Book — Alfa Yayınları"
    ]
  },
  {
    id: "ODB293S",
    code: "ODB293S",
    name: "İstanbul Müzeleri Koleksiyon, Kent, Bellek",
    nameEn: "Istanbul Museums: Collection, City, Memory",
    instructor: "Department Faculty",
    ects: 3,
    type: "Serbest Seçmeli",
    lang: "Türkçe",
    color: "#4f46e5",
    badgeBg: "bg-indigo-50 text-indigo-800 border-indigo-200",
    obsidianFolder: "Dersler/ODB293S - İstanbul Müzeleri Koleksiyon, Kent, Bellek",
    slots: [
      { day: "Çarşamba", dayIndex: 3, start: "10:00", end: "11:50", room: "MSGSÜ — Online" }
    ],
    aim: "İstanbul'un müze ve koleksiyonlarını kent tarihi ve bellek kavramı çerçevesinde incelemek.",
    topics: [
      "Müze Kavramının Doğuşu ve Evrimi",
      "Osmanlı Dönemi ve Osman Hamdi Bey",
      "İstanbul Arkeoloji Müzeleri Koleksiyonu",
      "Modern ve Çağdaş Sanat Müzeleri",
      "Kent Belleği ve Kültürel Miras",
      "Sergileme & Küratöryel Yaklaşımlar"
    ],
    weeklyPlan: [
      { week: 1,  topic: "Müze kavramının tarihsel gelişimi" },
      { week: 2,  topic: "Osmanlı Dönemi Koleksiyonculuğu ve Osman Hamdi Bey" },
      { week: 3,  topic: "İstanbul Arkeoloji Müzeleri" },
      { week: 4,  topic: "Modern Sanat Müzeleri (İstanbul Modern vb.)" },
      { week: 5,  topic: "Çağdaş Sanat Kurumları" },
      { week: 6,  topic: "Kent Belleği Kavramı" },
      { week: 7,  topic: "Kültürel Miras ve Koruma" },
      { week: 8,  topic: "Ara Sınav" },
      { week: 9,  topic: "Sergileme Teknikleri ve Küratöryel Yaklaşımlar" },
      { week: 10, topic: "Koleksiyon Politikaları" },
      { week: 11, topic: "Dijital Müzecilik" },
      { week: 12, topic: "Alan Ziyaretleri (Online Tur)" },
      { week: 13, topic: "Müzelerde Eğitim Programları" },
      { week: 14, topic: "Dönem Sonu Değerlendirme" }
    ],
    references: [
      "Belge, M. — Müzecilik: Tarih ve Toplum",
      "Bennett, T. — The Birth of the Museum"
    ]
  }
];
