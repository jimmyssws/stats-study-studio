// IST401 Dönem Sonu Projesi & Two-Way MANOVA R Lab Verileri
// Kaynak: Department Faculty two_way_manova.R, manova_two-way.xlsx, mevki_departman.sav
// ve 3 adet MSGSÜ İstatistik Bölümü proje raporu

export const PROJECT_LAB_FILES = [
  {
    id: 'r-script',
    title: 'two_way_manova.R (Hocanın R Lab Kodu)',
    fileName: 'two_way_manova.r',
    url: '/materials/ist401/lab/two_way_manova.r',
    type: 'R Script · 11.7 KB',
    description: '12 bölümden + 2 ekten (profil grafikleri & HC3 Tukey simple effects) oluşan uçtan uca İki Yönlü MANOVA şablonu.'
  },
  {
    id: 'excel-cars',
    title: 'manova_two-way.xlsx (Otomobil Veri Seti)',
    fileName: 'manova_two-way.xlsx',
    url: '/materials/ist401/lab/manova_two-way.xlsx',
    type: 'Excel · 406 Satır',
    description: 'mpg, engine, horse, weight, accel, origin (3 bölge), cylinder değişkenlerini içeren gerçek veri (4/6 silindir filtresiyle n = 282 tam gözlem).'
  },
  {
    id: 'spss-mevki',
    title: 'mevki_departman.sav (SPSS Örnek Veri Seti)',
    fileName: 'mevki_departman.sav',
    url: '/materials/ist401/lab/mevki_departman.sav',
    type: 'SPSS · 125 × 5',
    description: '3 mevki (işçi, şef, yönetici) × 5 departman (Üretim, Stok, Muhasebe, Pazarlama, AR-GE) dengeli tasarımı + 1–10 ölçekli tatmin, sahiplenme, kalıcılık skorları.'
  }
];

export const SAMPLE_REPORTS = [
  {
    id: 'rep-zeynep',
    student: 'Zeynep Gözübek (20191101083)',
    year: 'Aralık 2022 · 53 Sayfa',
    advisor: 'Department Faculty & Assistants',
    dataset: 'Saratoga Houses (N = 1.729 -> Dengeli n = 160 Alt Örneklem)',
    pdfUrl: '/materials/ist401/proje/20191101083-cok-degiskenli-istatistiksel-yontemler-proje-raporu.pdf',
    highlights: [
      'Büyük veri setinden (1729 konut) MANOVA hücre dengesini sağlamak için n = 160 dengeli rastgele alt örneklem çekilmiştir.',
      'Hem SPSS hem R çıktılarını bir arada sunarak varsayımları (Kolmogorov-Smirnov, Box M, Levene) tek tek yorumlamıştır.',
      'Ayrımsama analizinde 2 gruplu ve çok gruplu modelleri kurup Stepwise değişken seçimi ile gereksiz değişkenleri elemiştir.',
      'Kümeleme analizinde Hiyerarşik Ward yöntemi ile küme sayısını belirleyip K-Ortalamalar (K-Means) ile konut profilleri çıkarmıştır.'
    ]
  },
  {
    id: 'rep-derya',
    student: 'Sample Project (20191101088)',
    year: '2022–2023 · 42 Sayfa',
    advisor: 'Department Faculty',
    dataset: 'xAPI-Edu-Data / Öğrenci Performansı (Kaggle, N = 480, 17 Değişken)',
    pdfUrl: '/materials/ist401/proje/cda-rapor-20191101088.pdf',
    highlights: [
      'Veri ön işlemede R paketi `VIM::aggr()` ile eksik değer taraması yapmış, ardından saçılım/balon grafikleriyle görsel EDA sunmuştur.',
      'Tek yönlü (StageID) ve iki yönlü (StageID × SectionID) MANOVA uygulamıştır.',
      'Faktör analizinde Anti-Image ve Communalities (ortak varyans < 0.50 kontrolü) adımlarını atlamadan Varimax döndürmesi yapmıştır.',
      'Kümeleme analizinde okunaklı dendrogram elde etmek için n = 79 alt örneklemi üzerinden Ward + K-Means uygulamıştır.'
    ]
  },
  {
    id: 'rep-halil',
    student: 'Halil Özgür Çelik (halil-abi-cda)',
    year: '2022 · 85 Sayfa (Çok Kapsamlı Referans)',
    advisor: 'Department Faculty',
    dataset: 'IBM HR Attrition (Kaggle, N = 1.470, 24 Değişken)',
    pdfUrl: '/materials/ist401/proje/halil-abi-cda.pdf',
    highlights: [
      'Aynı veri setinden analiz ihtiyacına göre Python ile iki ayrı alt örneklem üretmiştir: dengeli MANOVA örneklemi (n = 189) ve DSA örneklemi (n = 1176).',
      'PCA sonucunda yalnızca boyut indirgemekle kalmayıp temel bileşen skorlarından yeni bir "İndeks Değişkeni" hesaplayarak ekstra puan kazandıran kalıba örnek olmuştur.',
      'Diskriminant analizinde 2 gruplu (Cinsiyet) + 3 gruplu (Medeni Hal) modeller kurup Nıspi Şans Kriteri (∑ p_i²) kıyaslaması yapmıştır.',
      'Kümeleme analizinde (n = 30 alt örneklem) 26. gözlemi aykırı değer olarak tespit edip çıkardıktan sonra Ward + K-Means çalıştırmıştır.'
    ]
  }
];

export const PROJECT_SEVEN_STEPS = [
  {
    step: '0. Keşifçi Analiz & Ön İşleme',
    tools: 'R (VIM, rstatix) / SPSS / Python',
    mustHave: 'Eksik veri analizi (`VIM::aggr`), betimsel istatistikler, kutu/saçılım grafikleri, Mahalanobis aykırı değer kontrolü ve gerekirse MANOVA için dengeli alt örneklem seçimi.'
  },
  {
    step: '1. Tek & İki Yönlü MANOVA',
    tools: "R (`car::Manova`, `heplots::boxM`) / SPSS",
    mustHave: "Varsayımlar: Hücre sayısı n > p, Box's M kovaryans eşitliği, Shapiro/mshapiro. Box's M bozulursa veya dengesizse Pillai's Trace kullan! Sonrasında Levene + Bonferroni ANOVA (α/k) + etkileşim grafiği + HC3 Tukey post-hoc."
  },
  {
    step: '2. Temel Bileşenler Analizi (PCA)',
    tools: 'SPSS / R (`prcomp`, `FactoMineR`)',
    mustHave: 'Özdeğer > 1 kuralı ve Scree Plot ile bileşen sayısı seçimi; açıklanan toplam varyans oranı (%60+ ideal); tercihen 1. bileşen ağırlıklarıyla yeni bir bileşik İndeks oluşturma.'
  },
  {
    step: '3. Açıklayıcı Faktör Analizi (FA)',
    tools: 'SPSS / R (`psych::KMO`, `cortest.bartlett`, `principal`)',
    mustHave: 'KMO (> 0.50 / 0.60), Bartlett Küresellik (p < 0.05), Anti-Image köşegenleri (> 0.50), Communalities (h² < 0.50 ise değişken çıkar!) ve Varimax döndürmeli faktör isimlendirmesi.'
  },
  {
    step: '4. Ayrımsama (Diskriminant) Analizi',
    tools: 'SPSS / R (`MASS::lda`)',
    mustHave: "Hem 2 gruplu hem 3+ gruplu kategori üzerine kurulması ideal. Box's M, Wilks' Λ anlamlılığı, Yapı Matrisi, Stepwise seçim ve Doğru Sınıflandırma Oranı > Nıspi Şans Kriteri (∑ p_i²)."
  },
  {
    step: '5. İkili Lojistik Regresyon',
    tools: 'SPSS / R (`glm(..., binomial)`)',
    mustHave: '0/1 ikili hedef üzerine kurulur. Omnibus ki-kare testi (p < 0.05), Cox&Snell / Nagelkerke R², Hosmer-Lemeshow (p > 0.05 istenir!), Exp(B) Odds oranlarının anlamlı yorumu ve karışıklık matrisi.'
  },
  {
    step: '6. Kümeleme Analizi (Clustering)',
    tools: 'SPSS / R (`dist`, `hclust(method="ward.D2")`, `kmeans`)',
    mustHave: 'Sürekli değişkenleri standartlaştır (Z-skoru!). Önce Ward Hiyerarşik Kümeleme + Dendrogram ile küme sayısı k belirlenir (n çok büyükse alt örneklem alınır), ardından K-Means ile kümeler profillenir.'
  }
];

export const MANOVA_R_STEPS = [
  {
    id: 'step-1-load',
    badge: 'Bölüm 1–3',
    title: 'Veri Yükleme, Eksik Değerler & Dengeli Hücre Kontrolü',
    code: `araba <- read_excel("manova_two-way.xlsx")
colSums(is.na(araba)) # mpg:8, horse:6, origin:1, cylinder:1
araba1 <- araba %>% drop_na() %>% mutate(
  origin = factor(origin, levels=c(1,2,3), labels=c("Amerikan","Avrupa","Japon")),
  cylinder = factor(cylinder, levels=c(3,4,5,6,8), labels=c("3 sil","4 sil","5 sil","6 sil","8 sil"))
)
table(araba1$origin, araba1$cylinder)
# 3, 5, 8 silindirlerde boş hücre olduğu için sadece 4 ve 6 silindir tutulur -> n = 282`,
    explanation: `406 satırlık veriden eksikler atılınca 391 tam gözlem kalır. 3 silindir sadece Japon, 5 silindir sadece Avrupa, 8 silindir sadece Amerikan'da olduğu için tam çapraz faktör tasarımı adına 4 ve 6 silindir filtrelenir (n = 282). Hücre sayıları: Amerikan (69, 73), Avrupa (61, 4), Japon (69, 6). En büyük/en küçük hücre oranı 73/4 = 18.25 olup ciddi dengesizlik vardır!`
  },
  {
    id: 'step-2-outliers',
    badge: 'Bölüm 4–6',
    title: 'Çok Değişkenli Aykırı Değer (Mahalanobis) & Normallik',
    code: `# Hücre içi gözlem > p+1 şartıyla Mahalanobis uzaklığı:
mahalanobis_uygun <- araba2 %>% group_by(goze) %>% filter(n() > length(bagimli) + 1) %>%
  mahalanobis_distance(mpg, horse, weight)
araba2 %>% filter(is.outlier == TRUE) # χ²(p, 0.001) eşiği ile 2 aykırı değer (91 ve 166)

# Çok değişkenli normallik (hücre bazında):
araba2 %>% group_by(goze) %>% summarise(mshapiro_test(cur_data()[, bagimli]))`,
    explanation: `Tek tek değişkenlerde kutu grafiği/IQR ile aykırı değer aranırken, MANOVA için asıl kritik kontrol **hücre içi Mahalanobis uzaklığı**dır (χ²(p, 0.001) eşiği). Bulunan aykırı değerler direkt silinmez; hem aykırılarla hem aykırısız (` + "`araba2_aykirisiz`" + `) model kurulup sonuç değişiyor mu diye duyarlılık analizi yapılır.`
  },
  {
    id: 'step-3-multicol',
    badge: 'Bölüm 7–8',
    title: 'Çoklu Doğrusallık Elemesi & Box\'s M Testi',
    code: `araba1 %>% cor_mat(mpg, engine, horse, weight, accel)
# engine ile weight arası r > 0.90 çoklu bağlantıya yakın -> bagimli <- c("mpg", "horse", "weight")
boxM(araba2[, c("mpg", "horse", "weight")], araba2$goze)`,
    explanation: `Bağımlı değişkenler arası korelasyon 0.90 üzerine çıkarsa tekillik/çoklu doğrusallık oluşur, bu yüzden 5 sürekli değişkenden temsil gücü yüksek 3 tanesi (` + "`mpg`, `horse`, `weight`" + `) seçilir. Box's M testinde p < 0.001 çıktığı için kovaryans matrisleri homojen DEĞİLDİR (aykırılar çıkarılsa bile p < 0.001 kalır).`
  },
  {
    id: 'step-4-pillai',
    badge: 'Bölüm 9–10',
    title: 'Neden Pillai\'s Trace & Tip III Çarpım Modeli?',
    code: `model_manova <- lm(cbind(mpg, horse, weight) ~ origin * cylinder, data = araba2,
                   contrasts = list(origin = contr.sum, cylinder = contr.sum))
Manova(model_manova, type = 3, test.statistic = "Pillai")
etasq(model_manova, test.statistic = "Pillai", type = 3)`,
    explanation: `Wilks' Lambda sadece Box's M sağlanıp hücreler dengeli olduğunda önerilir. Burada 3 varsayım (Box's M bozuk, hücreler 4–73 arası dengesiz, 4/6 hücrede MVN bozuk) birden ihlal edildiğinden **Pillai's Trace** ve dengesiz tasarım için **Type III Sum of Squares** (` + "`contr.sum`" + `) kullanılır!`
  },
  {
    id: 'step-5-followup',
    badge: 'Bölüm 11–12 & Ek',
    title: 'Bonferroni ANOVA, Profil Grafiği & HC3 Tukey Post-Hoc',
    code: `# 1. Bonferroni düzeltmeli anlamlılık düzeyi: alpha_bonf = 0.05 / 3 = 0.0167
# 2. Etkileşim grafiği:
interaction.plot(araba2$cylinder, araba2$origin, araba2$horse)
# 3. Etkileşim varsa Simple Effects (joint_tests) & Levene ihlalinde HC3 Tukey:
emmeans(model_horse, ~ origin | cylinder, vcov. = vcovHC(model_horse, type = "HC3")) %>%
  pairs(adjust = "tukey")`,
    explanation: `MANOVA anlamlı çıktıktan sonra her bağımlı değişken için tek yönlü Type III ANOVA yapılır ancak Tip I hata şişmesini önlemek için α düzeltmesi (0.05/p = 0.0167) uygulanır. Etkileşim anlamlı ise ana etkiler yerine koşullu basit etkiler (simple effects) ve Levene testi bozulmuşsa varyans ihlaline dayanıklı **HC3 sağlam standart hatalı Tukey** testi yorumlanır.`
  }
];

export const CURATED_REAL_DATASETS = [
  {
    id: 'ds-palmer',
    name: 'Palmer Penguins + Ek Özellikler (veya R `palmerpenguins`)',
    source: 'R Paketi / Kaggle (palmerpenguins)',
    size: 'N = 344 penguen (temiz 333)',
    fitScore: 'Hızlı R Testi İçin Mükemmel (Ancak PCA/FA için 4 sürekli sınırda)',
    factors: 'species (3 düzey: Adelie, Chinstrap, Gentoo) × island (3 düzey)',
    continuous: 'bill_length_mm, bill_depth_mm, flipper_length_mm, body_mass_g (4 sürekli)',
    binary: 'sex (male/female -> Lojistik & 2-grup Diskriminant)',
    tip: 'Hemen RStudio da 10 dakikada `two_way_manova.R` alıştırması yapmak için birebir; fakat 50 sayfalık dönemde 6+ sürekli değişkenli alttaki setler KMO ve Faktör Analizini çok daha güçlü kılar.'
  },
  {
    id: 'ds-heart',
    name: 'Heart Failure / Heart Disease Clinical Dataset',
    source: 'Kaggle / UCI Machine Learning Repository',
    size: 'N = 303 – 918 hasta',
    fitScore: '6 Tekniğin Tamamına %100 Uyumlu ⭐',
    factors: 'cp (Göğüs ağrısı tipi: 4 düzey) × restecg veya slope (3 düzey)',
    continuous: 'age, trestbps (tansiyon), chol (kolesterol), thalach (maks nabız), oldpeak (5+ sürekli)',
    binary: 'target (Hasta: 1 / Sağlıklı: 0)',
    tip: 'Sağlık veri setlerinde değişkenler arasındaki klinik korelasyon yüksek olduğu için Bartlett küresellik (p < 0.05) ve Hosmer-Lemeshow uyumu çok temiz çıkar; yorumlaması da hoca tarafından çok beğenilir.'
  },
  {
    id: 'ds-telco',
    name: 'Telco Customer Churn / Bank Marketing Dataset',
    source: 'Kaggle (blastchar/telco-customer-churn) / UCI Bank',
    size: 'N = 7.043 müşteri (dengeli n = 250 alt örneklem seçilir)',
    fitScore: 'İşletme & Finans Analitiği İçin Çok Güçlü ⭐',
    factors: 'Contract (Ay/1 Yıl/2 Yıl: 3 düzey) × PaymentMethod (4 düzey)',
    continuous: 'tenure, MonthlyCharges, TotalCharges, yaş/kredi skoru/harcama kalemleri (Bank Marketing veya Credit Card verisinde 6–8 sürekli sütun var)',
    binary: 'Churn (Evet=1 / Hayır=0) veya y (Vadeli Mevduat Açtı mı 1/0)',
    tip: 'Halil Özgür Çelik (IBM HR) tarzı tam bir iş analitiği projesi çıkar! Büyük N den R/Python ile MANOVA için dengeli ~180–240 satırlık alt örneklem seçip geri kalanıyla Lojistik Regresyon kurabilirsin.'
  },
  {
    id: 'ds-wine',
    name: 'Wine Quality Dataset (Red + White Birleşik)',
    source: 'UCI Machine Learning Repository / Kaggle',
    size: 'N = 6.497 (Kırmızı: 1.599, Beyaz: 4.898)',
    fitScore: 'Fizikokimyasal Veride Çok Yüksek KMO & Kümeleme ⭐',
    factors: 'wine_type (Kırmızı/Beyaz: 2 düzey) × quality_tier (Düşük/Orta/Yüksek: 3 düzey)',
    continuous: 'fixed acidity, volatile acidity, citric acid, residual sugar, chlorides, sulfur dioxide, density, pH, sulphates, alcohol (11 sürekli!)',
    binary: 'is_good_quality (quality >= 6 ise 1, değilse 0) veya wine_type (Kırmızı/Beyaz)',
    tip: '11 sürekli değişken olduğu için PCA ve Varimax Faktör Analizinde 3-4 anlamlı latent faktör (Asidite, Sülfür/Koruyucu, Alkol-Yoğunluk) kendiliğinden ortaya çıkar! Communalities elemesi yapmak kolaydır.'
  },
  {
    id: 'ds-student-life',
    name: 'Student Lifestyle, Mental Health & Exam Score',
    source: 'Kaggle (Student Performance / Lifestyle datasets)',
    size: 'N = 1.000 – 2.000 öğrenci',
    fitScore: 'Kolay Anlatım & Dengeli Hücreler ⭐',
    factors: 'Parental_Education_Level (3 düzey) × Gender veya School_Type (2 düzey)',
    continuous: 'Study_Hours, Sleep_Hours, Screen_Time, Attendance_Pct, Internal_Score, Final_GPA (6+ sürekli)',
    binary: 'Passed / Scholarship / Burnout (0/1)',
    tip: 'Sample Project raporuna benzer ama çok daha zengin sürekli değişkenlidir. The instructor "günlük hayat yorumlarını" sevdiği için etkileşim grafiklerini (interaction.plot) anlatması çok rahattır.'
  },
  {
    id: 'ds-tuik',
    name: 'TÜİK 81 İl Sosyo-Ekonomik / Yaşam Memnuniyeti Göstergeleri',
    source: 'TÜİK Bölgesel İstatistikler / Dünya Bankası Türkiye Verisi',
    size: 'N = 81 il (küçük N avantajı: kümelemede direkt 81 ili dendrogramda görebilirsin)',
    fitScore: 'Türkiye Özelliğiyle Özgün Proje ⭐ (2021 Final S3 Tarzı!)',
    factors: 'Coğrafi Bölge (gruplanmış 3-4 makro bölge) × Kıyı/İç Konum (2 düzey)',
    continuous: 'Kişi Başı GSYH, İşsizlik Oranı, Yükseköğretim Mezunu %, Yaşam Beklentisi, Beklenen Eğitim Süresi, Net Göç Hızı (8+ sürekli)',
    binary: 'Net Göç Durumu (Göç Alan = 1 / Göç Veren = 0)',
    tip: '2021 Final Soru 3 teki 81 il örneğinin birebir gerçek proje versiyonudur! Hoca illerin Ward dendrogramı ve K-Means harita kümelerini görmeye bayılır.'
  }
];

export const PREFLIGHT_R_SCRIPT = `# === IST401 PROJE VERI UYGUNLUK ON TESTI (10 SANIYEDE KONTROL) ===
# Indirdigin CSV veya Excel dosyasini buraya koy, projeye uygun mu hemen gor!
library(tidyverse); library(psych); library(rstatix); library(heplots)

df <- read.csv("veri_setin.csv") %>% drop_na()
str(df)

# 1) Surekli degiskenleri sec ve korelasyon + KMO/Bartlett kontrol et:
num_vars <- df %>% select(where(is.numeric))
cor_mat <- cor(num_vars)
print(round(cor_mat, 2))
print(KMO(cor_mat))                # Hedef: Overall MSA > 0.60
print(cortest.bartlett(cor_mat, n = nrow(df))) # Hedef: p.value < 0.05

# 2) Iki kategorik faktorun capraz hucre sayilarina bak:
# table(df$FaktorA, df$FaktorB)   # Her hucre > length(bagimli), ideal >= 15-20
# Dengesizse rastgele alt orneklem:
# df_manova <- df %>% group_by(FaktorA, FaktorB) %>% slice_sample(n = 20) %>% ungroup()

# 3) Ikili (0/1) hedef dagilimi (Lojistik Regresyon icin):
# table(df$IkiliHedef)             # Bir sinif %15-%85 araliginda olmali`;
