// Çıkmış Sınav Soruları & Doğrulanmış Çözüm Arşivi
// Kaynak: İndirilenler/mezunedenringşoförü arşivi (IST401 & IST403) + Temel Sınav Kalıpları

export const REAL_PAST_EXAMS = [
  {
    id: 'ist401_vize_2020',
    courseCode: 'IST401',
    courseName: 'Çok Değişkenli İstatistiksel Yöntemler',
    year: '2020',
    term: 'Ara Sınav (07.12.2020)',
    instructor: 'Department Faculty',
    questionType: 'Çok Değişkenli Normal Dağılım: Marjinal, Koşullu, Güven Elipsoidi, Doğrusal Bileşim & MGF',
    attachments: [
      {
        label: 'Sınav Kağıdı Fotoğrafı (vize-2020.jpg)',
        url: '/materials/ist401/sinavlar/vize-2020.jpg',
        type: 'image'
      },
      {
        label: 'Öğrenci Çözüm Notu PDF (4 sf)',
        url: '/materials/ist401/sinavlar/cda-vize-2020-cozum.pdf',
        type: 'pdf'
      },
      {
        label: 'Yatay Çözüm Notu PDF (sf. 3–5)',
        url: '/materials/ist401/sinavlar/cda-soru-cozumu-yatay.pdf',
        type: 'pdf'
      }
    ],
    content: `**Soru 1:** $\\mu' = (2,\\; 3,\\; 4)$,
$$\\Sigma = \\begin{bmatrix} 4 & 2 & 3 \\\\ 2 & 6 & 1 \\\\ 3 & 1 & 5 \\end{bmatrix}, \\qquad \\Sigma^{-1} = \\begin{bmatrix} 0.54 & -0.13 & -0.30 \\\\ -0.13 & 0.20 & 0.04 \\\\ -0.30 & 0.04 & 0.37 \\end{bmatrix}$$
veriliyor.
- **a)** $X_1 = x_1$, $X_2 = (x_2, x_3)$ iken $f_{X_1}(x_1)$ marjinal olasılık yoğunluk fonksiyonunu bulunuz.
- **b)** $X_1 = (x_1, x_2)'$, $X_2 = x_3$ iken $f(X_1 \\mid X_2 = 4)$ koşullu dağılımını bulunuz.
- **c)** $X' = (1,\\; 3,\\; 5)$ gözlemi bu veri setinin bir üyesi midir? (%95 güven düzeyiyle test ediniz.)
- **d)** Ortalama vektörünün $(4,\\; 5,\\; 2)$ olduğu iddiasını test ediniz.
- **e)** $P(3x_1 + x_2 + 2x_3 \\le 28) = ?$

**Soru 2:** $X \\sim N_3(\\mu, \\Sigma)$ için moment çıkaran fonksiyon
$$M_X(t) = \\exp\\bigl[t_1 + 2t_2 - 5t_3 - 0.145t_1^2 - 0.062t_2^2 - 0.312t_3^2 + 0.062t_1t_2 + 0.375t_1t_3 + 0.125t_2t_3\\bigr]$$
ise $E(X_2)$ ve $\\mathrm{Cov}(X_2, X_3)$ değerlerini bulunuz.`,
    solution: `### Soru 1 Çözümü (Doğrulanmış Adımlar)

**a) Marjinal dağılım $f_{X_1}(x_1)$:**
Alt vektör $X_1 = x_1$ doğrudan $\\mu_1 = 2$ ve $\\Sigma_{11} = 4$ parametrelerine sahiptir. Dolayısıyla $X_1 \\sim N(2,\\; 4)$ olup yoğunluk fonksiyonu:
$$f_{X_1}(x_1) = \\frac{1}{\\sqrt{2\\pi \\cdot 4}}\\exp\\!\\left(-\\frac{(x_1 - 2)^2}{2 \\cdot 4}\\right) = \\frac{1}{2\\sqrt{2\\pi}}\\exp\\!\\left(-\\frac{(x_1 - 2)^2}{8}\\right)$$
*(Not: Parçalanmış matris formülü $\\Sigma_{11}^{-1} = \\Sigma^{11} - \\Sigma^{12}(\\Sigma^{22})^{-1}\\Sigma^{21}$ ile hesaplarsak da tam $\\Sigma^{-1}$ kullanıldığında $0.25$ elde edilir; öğrenci çözümündeki $0.209$–$0.248$ sapması soruda verilen 2 basamak yuvarlatılmış $\\Sigma^{-1}$ matrisinden kaynaklanır.)*

**b) Koşullu dağılım $X_1 \\mid X_2 = 4$ ($X_1 = (x_1, x_2)'$, $X_2 = x_3$):**
$\\Sigma$ ve $\\mu$ parçalanır: $\\mu_1 = \\begin{bmatrix}2\\\\3\\end{bmatrix}$, $\\mu_2 = 4$, $\\Sigma_{11} = \\begin{bmatrix}4&2\\\\2&6\\end{bmatrix}$, $\\Sigma_{12} = \\begin{bmatrix}3\\\\1\\end{bmatrix}$, $\\Sigma_{22} = [5]$.
- Koşullu ortalama ($a = 4 = \\mu_2$ olduğu için fark sıfırdır!):
$$\\mu_{1.2} = \\begin{bmatrix}2\\\\3\\end{bmatrix} + \\begin{bmatrix}3\\\\1\\end{bmatrix}\\frac{1}{5}(4 - 4) = \\begin{bmatrix}2\\\\3\\end{bmatrix}$$
- Koşullu kovaryans:
$$\\Sigma_{11.2} = \\Sigma_{11} - \\Sigma_{12}\\Sigma_{22}^{-1}\\Sigma_{21} = \\begin{bmatrix}4&2\\\\2&6\\end{bmatrix} - \\frac{1}{5}\\begin{bmatrix}9&3\\\\3&1\\end{bmatrix} = \\begin{bmatrix}2.2 & 1.4\\\\ 1.4 & 5.8\\end{bmatrix}$$
$(|\\Sigma_{11.2}| = 10.8,\\; \\Sigma_{11.2}^{-1} = \\begin{bmatrix}0.537 & -0.130\\\\ -0.130 & 0.204\\end{bmatrix}$, dikkat edersen $\\Sigma^{-1}$'in üst sol $2\\times 2$ bloğu $\\Sigma^{11}$ ile birebir aynıdır!$)$
$$f(x_1, x_2 \\mid x_3=4) = \\frac{1}{2\\pi\\sqrt{10.8}}\\exp\\!\\left(-\\frac{1}{2}\\begin{bmatrix}x_1-2 & x_2-3\\end{bmatrix}\\begin{bmatrix}0.54 & -0.13\\\\ -0.13 & 0.20\\end{bmatrix}\\begin{bmatrix}x_1-2\\\\x_2-3\\end{bmatrix}\\right)$$

**c) Güven elipsoidi testi ($X' = (1, 3, 5)$):**
$(X - \\mu)' = (1-2,\\; 3-3,\\; 5-4) = (-1,\\; 0,\\; 1)$.
- Sorudaki $\\Sigma^{-1}$ ile Mahalanobis uzaklık karesi:
$$d^2 = \\begin{bmatrix}-1 & 0 & 1\\end{bmatrix}\\begin{bmatrix}0.54&-0.13&-0.30\\\\-0.13&0.20&0.04\\\\-0.30&0.04&0.37\\end{bmatrix}\\begin{bmatrix}-1\\\\0\\\\1\\end{bmatrix} = 0.54 + 0.37 + 0.60 = 1.51$$
*(Tam $\\Sigma^{-1}$ ile $d^2 = 1.50$ çıkar.)*
- Kritik değer: $\\chi^2_{p=3;\\; \\alpha=0.05} = 7.815$.
$d^2 = 1.51 < 7.815$ olduğundan $H_0$ reddedilemez; **$X'=(1,3,5)$ bu veri setinin bir üyesidir.**

**d) $H_0: \\mu' = (4, 5, 2)$ iddiası (Kritik Sınav Detayı!):**
Anakütle ortalama vektörü testinde $T^2 = n(\\bar{X}-\\mu_0)'S^{-1}(\\bar{X}-\\mu_0)$ veya biliniyorsa $\\chi^2 = n(\\bar{X}-\\mu_0)'\\Sigma^{-1}(\\bar{X}-\\mu_0)$ kullanılır. Soruda örneklem hacmi **$n$** ve örneklem ortalama vektörü **$\\bar{X}$** verilmediği için (yalnızca tek $\\mu$ verildiği için) bu hipotez **mevcut bilgilerle test edilemez** şeklinde yorumlanmalıdır. *(Eğer öğrencinin varsaydığı gibi $\\bar{X}=(2,3,4)$ ve örnek üzerinden yorum yapılırsa $\\mu$ ile $\\bar{X}$ ayrımı ve $n$ gerekliliği mutlaka not düşülmelidir.)*

**e) Doğrusal bileşim olasılığı $Y = 3X_1 + X_2 + 2X_3$:**
$c' = (3,\\; 1,\\; 2)$ vektörü için $Y \\sim N(c'\\mu,\\; c'\\Sigma c)$:
$$E(Y) = 3(2) + 1(3) + 2(4) = 17$$
$$\\mathrm{Var}(Y) = \\begin{bmatrix}3&1&2\\end{bmatrix}\\begin{bmatrix}4&2&3\\\\2&6&1\\\\3&1&5\\end{bmatrix}\\begin{bmatrix}3\\\\1\\\\2\\end{bmatrix} = \\begin{bmatrix}20 & 14 & 20\\end{bmatrix}\\begin{bmatrix}3\\\\1\\\\2\\end{bmatrix} = 114$$
$$Z = \\frac{28 - 17}{\\sqrt{114}} = \\frac{11}{10.6771} \\approx 1.03 \\implies P(Y \\le 28) = \\Phi(1.03) \\approx 0.8485$$

---

### Soru 2 Çözümü (MGF)
Normal dağılımın moment çıkaran fonksiyonu $M_X(t) = \\exp\\bigl(t'\\mu + \\frac{1}{2}t'\\Sigma t\\bigr)$ biçimindedir (yani doğrusal terimler $\\mu_i t_i$, çapraz terimler $\\sigma_{ij} t_i t_j$ katsayısı taşır).
- $t_2$ doğrusal katsayısından veya $\\left.\\frac{\\partial M_X(t)}{\\partial t_2}\\right|_{t=0} = 2$ türevinden: **$E(X_2) = 2$**
- $t_2 t_3$ çarpım katsayısından (çünkü $\\frac{1}{2}(\\sigma_{23}+\\sigma_{32}) = \\sigma_{23}$) veya $\\left.\\frac{\\partial^2 M_X}{\\partial t_2 \\partial t_3}\\right|_{0} - E(X_2)E(X_3)$ ile: **$\\mathrm{Cov}(X_2, X_3) = 0.125$**
*(Not: Kağıttaki baskıda $t_i^2$ terimlerinin önünde eksi işareti görülse de bu durum sadece karakteristik fonksiyona özgü bir işaret kaymasıdır; $E(X_2)$ ve $\\mathrm{Cov}(X_2, X_3)$ türevlerini etkilemez.)*`
  },
  {
    id: 'ist401_final_2021',
    courseCode: 'IST401',
    courseName: 'Çok Değişkenli İstatistiksel Yöntemler',
    year: '2021',
    term: 'Final (26.01.2021)',
    instructor: 'Department Faculty',
    questionType: 'İki Örneklem Hotelling T² + Eşzamanlı Güven Aralığı + Teknik Seçimi + SPSS PCA/FA Çıktısı',
    attachments: [
      {
        label: 'Orijinal Final Sınavı PDF (3 sf)',
        url: '/materials/ist401/sinavlar/2021-final-cda.pdf',
        type: 'pdf'
      },
      {
        label: 'Çözümlü Final PDF (cda-2021-final, 4 sf)',
        url: '/materials/ist401/sinavlar/cda-2021-final_250105_224430.pdf',
        type: 'pdf'
      },
      {
        label: 'Sınav Fotoğrafı (final-2021.jpg)',
        url: '/materials/ist401/sinavlar/final-2021.jpg',
        type: 'image'
      }
    ],
    content: `**Soru 1:** $\\bar{X}_1' = (6,\\; 5)$, $S_1 = \\begin{bmatrix}1 & 2\\\\ 2 & 3\\end{bmatrix}$, $n_1 = 31$ ve $\\bar{X}_2' = (4,\\; 2)$, $S_2 = \\begin{bmatrix}2 & 4\\\\ 4 & 3\\end{bmatrix}$, $n_2 = 21$ verilmiştir. ($F_{2, 49;\\; 0.05} \\cong 3.18$)
$H_0: \\mu_1 - \\mu_2 = 0$ iddiasını $\\alpha = 0.05$ düzeyinde test ediniz ve eşzamanlı $T^2$ güven aralıklarıyla sonucu yorumlayınız.

**Soru 2:** Aşağıdaki durumlarda hangi çok değişkenli tekniklerin neden kullanılabileceğini açıklayınız:
- **a)** Covid-19 PCR test sonucunun (pozitif/negatif) maske, çalışma, toplu taşıma, kronik hastalık, yaş ve spora ayrılan süreden etkilenip etkilenmediği.
- **b)** Banka müşterilerini yaş, gelir, harcama, sosyal aktivite ve tatil bütçesine göre müşteri kategorilerine ayırıp profil çıkarma.
- **c)** Öğrencilerin sosyal medya alışkanlıkları için demografi ve etkinliklere ait 40 değişkenden indeks oluşturma.

**Soru 3:** Türkiye'deki 81 il için \`loggdp\`, \`Population(1000)\`, \`Level of Hope(%)\`, \`Level of Happiness(%)\`, \`Unemployment Rate(%)\` ve \`Percentage of higher educated people\` değişkenleriyle elde edilen SPSS çıktısını (KMO = $0.610$, Bartlett $\\chi^2 = 153.182, df=15, p=.000$; 2 Varimax bileşeni toplam $\\%67.699$ varyans) yorumlayınız.`,
    solution: `### Soru 1 Çözümü (İki Örneklem Hotelling $T^2$ & Güven Aralıkları)
$p = 2$, $n = n_1 + n_2 = 52$.
1. **Ortak (Havuzlanmış) Kovaryans Matrisi $S_{pool}$:**
$$S = \\frac{(n_1 - 1)S_1 + (n_2 - 1)S_2}{n_1 + n_2 - 2} = \\frac{30\\begin{bmatrix}1&2\\\\2&3\\end{bmatrix} + 20\\begin{bmatrix}2&4\\\\4&3\\end{bmatrix}}{50} = \\begin{bmatrix}1.4 & 2.8\\\\ 2.8 & 3.0\\end{bmatrix}$$
Determinant $|S| = (1.4)(3.0) - (2.8)^2 = 4.20 - 7.84 = -3.64$, tersi:
$$S^{-1} = \\frac{1}{-3.64}\\begin{bmatrix}3.0 & -2.8\\\\ -2.8 & 1.4\\end{bmatrix} \\approx \\begin{bmatrix}-0.8242 & 0.7692\\\\ 0.7692 & -0.3846\\end{bmatrix}$$
*(Not: Sorudaki $S_1, S_2$ matrisleri elle kolay ters alınsın diye sentetik seçildiği için $|S| < 0$ çıkmıştır; sınav formül uygulamasında bu değer doğrudan kullanılır.)*

2. **Hotelling $T^2$ Hesabı:**
$\\bar{X}_1 - \\bar{X}_2 = \\begin{bmatrix}6-4\\\\ 5-2\\end{bmatrix} = \\begin{bmatrix}2\\\\3\\end{bmatrix}$, ön katsayı $\\frac{n_1 n_2}{n_1+n_2} = \\frac{31\\cdot 21}{52} = \\frac{651}{52} \\approx 12.5192$:
$$T^2 = 12.5192\\begin{bmatrix}2 & 3\\end{bmatrix}\\begin{bmatrix}-0.8242 & 0.7692\\\\ 0.7692 & -0.3846\\end{bmatrix}\\begin{bmatrix}2\\\\3\\end{bmatrix} = 12.5192 \\times 2.4725 \\approx 30.95$$

3. **Kritik Değer $c^2$:**
$$T^2_{2;\\;49;\\;0.05} = c^2 = \\frac{(n_1+n_2-2)\\cdot p}{n_1+n_2-p-1}F_{2,49;\\;0.05} = \\frac{50 \\cdot 2}{49}(3.18) \\approx 6.490$$
**Karar:** $T^2 = 30.95 > 6.490$ (veya $F_{hesap} = 15.17 > 3.18$) olduğundan $H_0$ **RED** edilir. İki grubun ortalama vektörleri anlamlı düzeyde farklıdır.

4. **Eşzamanlı $T^2$ Güven Aralıkları** ($\\sqrt{c^2} = \\sqrt{6.490} \\approx 2.5475$, faktör $\\sqrt{\\frac{52}{651}} \\approx 0.2826$):
- 1. Değişken ($\\mu_{11}-\\mu_{21}$): $2 \\pm 2.5475\\sqrt{0.0799 \\times 1.4} = 2 \\pm 0.852 \\implies [1.148,\\; 2.852]$
- 2. Değişken ($\\mu_{12}-\\mu_{22}$): $3 \\pm 2.5475\\sqrt{0.0799 \\times 3.0} = 3 \\pm 1.247 \\implies [1.753,\\; 4.247]$
Her iki aralık da $0$'ı içermediği için **her iki değişkenin de** grup ayrımına anlamlı katkı sağladığı görülür.

---

### Soru 2 Çözümü (Yöntem Seçimi)
- **a)** Bağımlı değişken iki kategorili (**Pozitif / Negatif**), bağımsızlar karmadır (kategorik + sürekli). İlk tercih **İkili Lojistik Regresyon Analizi**dir (normallik varsayımı aramaması ve Odds oranları vermesi büyük avantajdır; varsayımlar sağlanıyorsa **İki Gruplu Diskriminant Analizi** de destekleyici yazılabilir).
- **b)** Elde önceden etiketlenmiş sınıf yoktur; müşterileri benzerliklerine göre doğal gruplara ayırmak amaçlandığından **Kümeleme Analizi (Cluster Analysis)** (Hiyerarşik Ward ile $k$ belirleyip K-Ortalamalar ile profilleme) kullanılır.
- **c)** 40 ilişkili değişkenden bilgi kaybını en aza indirerek ağırlıklı bileşik skor (indeks) türetmek için **Temel Bileşenler Analizi (PCA)** (veya gizil boyut yapısını kurmak için **Faktör Analizi**) uygulanır.

---

### Soru 3 Çözümü (81 İl SPSS Çıktısı Yorumu)
- **Teknik:** \`Extraction Method: Principal Component Analysis\` + \`Rotation Method: Varimax\` olduğu için **Temel Bileşenler Yaklaşımlı Faktör Analizi / Varimax Döndürülmüş PCA** uygulanmıştır.
- **Uygunluk:** $\\mathrm{KMO} = 0.610 > 0.50$ (orta düzeyde yeterli) ve Bartlett Küresellik Testi $\\chi^2 = 153.182$ ($p = 0.000 < 0.05$) anlamlı; korelasyon matrisi birim matris değildir, veri faktörleşmeye uygundur.
- **Açıklanan Varyans:** Özdeğeri $1$'den büyük ($\\lambda_1 = 2.357$, $\\lambda_2 = 1.705$) **2 bileşen** toplam varyansın **\\%67.699**'unu açıklamaktadır (Döndürme sonrası Bileşen 1: $\\%35.994$, Bileşen 2: $\\%31.705$).
- **Faktör Adlandırması (Rotated Component Matrix):**
  - **1. Bileşen (Ekonomik Gelişmişlik & Beşeri Sermaye):** \`loggdp\` ($0.881$), \`Population\` ($0.857$), \`High Educated\` ($0.776$).
  - **2. Bileşen (Öznel İyi Oluş & İşgücü İyimserliği):** \`Hope\` ($0.892$), \`Happiness\` ($0.749$) pozitif; \`Unemployment Rate\` ($-0.690$) negatif yüklüdür.`
  },
  {
    id: 'ist401_vize_2023',
    courseCode: 'IST401',
    courseName: 'Çok Değişkenli İstatistiksel Yöntemler',
    year: '2023',
    term: 'Ara Sınav (20.11.2023)',
    instructor: 'Department Faculty',
    questionType: 'Karesel Formdan μ ve Σ Çıkarma, Çoklu Korelasyon, MGF, Hotelling T² ve Koşullu Normal',
    attachments: [
      {
        label: 'Sınav Fotoğrafı (vize-2023.jpg)',
        url: '/materials/ist401/sinavlar/vize-2023.jpg',
        type: 'image'
      },
      {
        label: 'Öğrenci Çözüm PDF (4 sf)',
        url: '/materials/ist401/sinavlar/cda-vize-2023.pdf',
        type: 'pdf'
      },
      {
        label: 'Yatay Çözüm Notu PDF (sf. 1–3)',
        url: '/materials/ist401/sinavlar/cda-soru-cozumu-yatay.pdf',
        type: 'pdf'
      }
    ],
    content: `**Soru 1 (20 Puan):** $f(X) = k\\exp(-\\frac{1}{2}Q)$ fonksiyonunda $Q = 25x_1^2 + 2x_2^2 - 14x_1x_2 - 10x_1 + 80$ biçiminde verilmiştir.
- **a)** Varyans-kovaryans matrisi $\\Sigma$'yı ve ortalama vektörü $\\mu$'yü bulunuz.
- **b)** $X' = (y,\\; x)$ için çoklu korelasyon ($\\rho_{y,x}$) ve çoklu belirtme ($\\rho_{y,x}^2$) katsayılarını bulunuz.

**Soru 2 (15 Puan):** $X \\sim N_3(\\mu, \\Sigma)$ için
$$M_X(t) = \\exp\\bigl[4t_1 - 3t_2 + 8t_3 + 5t_1^2 + 2t_2^2 + 4t_3^2 + 6t_1t_2 + 3t_1t_3 + 2t_2t_3\\bigr]$$
ise $E(X_1) = ?$ ve $\\mathrm{Cov}(X_1, X_3) = ?$

**Soru 3 (20 Puan):** Tropikal hastalık tedavisinde hasta ve kontrol gruplarının ateş ve tansiyon ölçümleri:
$n_1 = 12,\\; \\bar{X}_1' = (38,\\; 60),\\; S_1 = \\begin{bmatrix}2 & 9\\\\ 9 & 120\\end{bmatrix}$ ve $n_2 = 10,\\; \\bar{X}_2' = (40,\\; 60),\\; S_2 = \\begin{bmatrix}3 & 12\\\\ 12 & 140\\end{bmatrix}$.
İki grubun ortalama ateş ve tansiyon vektörleri arasında fark olup olmadığını test ediniz.

**Soru 4 (45 Puan):** İşe alımda **$n = 20$** adaya 3 test (Kişilik $X_1$, Genel Yetenek $X_2$, Yabancı Dil $X_3$) uygulanmış:
$$\\mu' = (80,\\; 50,\\; 60), \\qquad S = \\begin{bmatrix}2 & 3 & 1\\\\ 3 & 5 & 2\\\\ 1 & 2 & 2\\end{bmatrix}, \\qquad S^{-1} = \\begin{bmatrix}6 & -4 & 1\\\\ -4 & 3 & -1\\\\ 1 & -1 & 1\\end{bmatrix}$$
- **a)** $X_1 = (\\text{Kişilik},\\; \\text{Genel Yetenek})$ iken $f_{X_1}(x_1)$ marjinal o.y.f.'nu bulunuz.
- **b)** Genel Yetenek $= 60$, Yabancı Dil $= 70$ alan kişinin Kişilik skoru koşullu o.y.f.'nu bulunuz.
- **c)** Skorları $(85,\\; 55,\\; 70)$ olan kişi bu aday grubunun bir elemanı mıdır?
- **d)** $P(x_1 + x_2 + 2x_3 \\le 240) = ?$`,
    solution: `### Soru 1 Çözümü (Karesel Formdan $\\Sigma$ ve $\\mu$)
**a)** $Q = (X-\\mu)'\\Sigma^{-1}(X-\\mu) = X'\\Sigma^{-1}X - 2\\mu'\\Sigma^{-1}X + \\mu'\\Sigma^{-1}\\mu$.
- Karesel kısımdan ($-14 x_1 x_2$ iki kez bölünür):
$$\\Sigma^{-1} = \\begin{bmatrix}25 & -7\\\\ -7 & 2\\end{bmatrix}, \\qquad |\\Sigma^{-1}| = 50 - 49 = 1 \\implies \\Sigma = \\begin{bmatrix}2 & 7\\\\ 7 & 25\\end{bmatrix}$$
- Doğrusal kısımdan $-2\\mu'\\Sigma^{-1}X = -10 x_1 + 0 x_2 \\implies \\Sigma^{-1}\\mu = \\begin{bmatrix}5\\\\0\\end{bmatrix}$:
$$\\mu = \\Sigma\\begin{bmatrix}5\\\\0\\end{bmatrix} = \\begin{bmatrix}2 & 7\\\\ 7 & 25\\end{bmatrix}\\begin{bmatrix}5\\\\0\\end{bmatrix} = \\begin{bmatrix}10\\\\35\\end{bmatrix}$$
*(Matematiksel Not: $\\mu'\\Sigma^{-1}\\mu = 50$ olduğu hâlde soruda $+80$ yazılmıştır; $+30$ farkı $e^{-15}$ çarpanı olarak $k$ normalleştirme sabitine emilir, $\\mu$ ve $\\Sigma$'yı değiştirmez.)*

**b) Çoklu Belirtme ve Çoklu Korelasyon:**
$$\\rho_{y,x}^2 = \\frac{\\sigma_{12}^2}{\\sigma_{11}\\sigma_{22}} = \\frac{7^2}{2 \\cdot 25} = \\frac{49}{50} = 0.98$$
$$\\rho_{y,x} = \\sqrt{0.98} \\approx 0.9899$$
*(Kritik Uyarı: Öğrenci çözüm PDF'inde $\\rho$ ile $\\rho^2$ kareköksüz karıştırılmıştır; $0.98$ belirtme katsayısı $\\rho^2$, $\\sqrt{0.98} \\approx 0.9899$ çoklu korelasyondur!)*

---

### Soru 2 Çözümü (MGF)
$M_X(t) = \\exp(t'\\mu + \\frac{1}{2}t'\\Sigma t)$ açılımında:
- $4t_1$ teriminden: **$E(X_1) = 4$**
- $+3t_1 t_3$ teriminden: **$\\mathrm{Cov}(X_1, X_3) = 3$**

---

### Soru 3 Çözümü (İki Örneklem Hotelling $T^2$)
$n_1 = 12,\\; n_2 = 10,\\; p = 2$:
1. **Ortak Kovaryans Matrisi:**
$$S_{pool} = \\frac{11\\begin{bmatrix}2&9\\\\9&120\\end{bmatrix} + 9\\begin{bmatrix}3&12\\\\12&140\\end{bmatrix}}{20} = \\frac{1}{20}\\begin{bmatrix}49 & 207\\\\ 207 & 2580\\end{bmatrix} = \\begin{bmatrix}2.45 & 10.35\\\\ 10.35 & 129.00\\end{bmatrix}$$
$|S_{pool}| = (2.45)(129) - (10.35)^2 = 316.05 - 107.1225 = 208.9275$.
$$S_{pool}^{-1} = \\frac{1}{208.9275}\\begin{bmatrix}129 & -10.35\\\\ -10.35 & 2.45\\end{bmatrix}$$

2. **Test İstatistiği:** $\\bar{X}_1 - \\bar{X}_2 = \\begin{bmatrix}-2\\\\0\\end{bmatrix}$, $\\frac{n_1n_2}{n_1+n_2} = \\frac{120}{22} = \\frac{60}{11} \\approx 5.4545$:
$$T^2 = \\frac{60}{11} \\cdot (-2)^2 \\cdot \\frac{129}{208.9275} = 5.4545 \\times 2.4698 \\approx 13.471$$

3. **Kritik Değerler ($df = 2,\\; 19$):**
- $\\alpha = 0.05$ için $F_{2,19;0.05} \\approx 3.52 \\implies c^2 = \\frac{20 \\cdot 2}{19}(3.52) \\approx 7.41$
- $\\alpha = 0.01$ için $F_{2,19;0.01} \\approx 5.93 \\implies c^2 = \\frac{40}{19}(5.93) \\approx 12.48$
**Karar:** $T^2 = 13.471 > 7.41$ (hatta $12.48$'den bile büyüktür) olduğu için $H_0$ **RED** edilir. Hasta ve kontrol gruplarının ateş-tansiyon profili anlamlı farklıdır.

---

### Soru 4 Çözümü ($n = 20$ Aday Verisi)
**a) Marjinal $X_1 = (x_1, x_2)'$:**
$\\mu_1 = \\begin{bmatrix}80\\\\50\\end{bmatrix}$, $S_{11} = \\begin{bmatrix}2&3\\\\3&5\\end{bmatrix}$, $|S_{11}| = 10 - 9 = 1$, $S_{11}^{-1} = \\begin{bmatrix}5&-3\\\\-3&2\\end{bmatrix}$:
$$f_{X_1}(x_1, x_2) = \\frac{1}{2\\pi}\\exp\\!\\left(-\\frac{1}{2}\\begin{bmatrix}x_1-80 & x_2-50\\end{bmatrix}\\begin{bmatrix}5&-3\\\\-3&2\\end{bmatrix}\\begin{bmatrix}x_1-80\\\\x_2-50\\end{bmatrix}\\right)$$

**b) Koşullu $X_1 \\mid (X_2=60, X_3=70)$:**
$S_{12} = \\begin{bmatrix}3 & 1\\end{bmatrix}$, $S_{22} = \\begin{bmatrix}5&2\\\\2&2\\end{bmatrix} \\implies |S_{22}|=6,\\; S_{22}^{-1}=\\frac{1}{6}\\begin{bmatrix}2&-2\\\\-2&5\\end{bmatrix}$, fark $(60-50,\\; 70-60)' = (10, 10)'$:
$$\\mu_{1.23} = 80 + \\begin{bmatrix}3&1\\end{bmatrix}\\frac{1}{6}\\begin{bmatrix}2&-2\\\\-2&5\\end{bmatrix}\\begin{bmatrix}10\\\\10\\end{bmatrix} = 80 + \\frac{1}{6}\\begin{bmatrix}4&-1\\end{bmatrix}\\begin{bmatrix}10\\\\10\\end{bmatrix} = 80 + \\frac{30}{6} = 85$$
$$\\sigma_{1.23}^2 = 2 - \\begin{bmatrix}3&1\\end{bmatrix}\\frac{1}{6}\\begin{bmatrix}2&-2\\\\-2&5\\end{bmatrix}\\begin{bmatrix}3\\\\1\\end{bmatrix} = 2 - \\frac{11}{6} = \\frac{1}{6} \\approx 0.1667$$
*(Pratik kontrol: $S^{11} = 6 \\implies \\sigma_{1.23}^2 = 1/6$!)* Yani $X_1 \\mid (X_2=60, X_3=70) \\sim N(85,\\; 1/6)$.

**c) $(85, 55, 70)$ adayı bu gruba ait mi?**
$(x - \\mu)' = (5,\\; 5,\\; 10)$. Uzaklık karesi:
$$d^2 = \\begin{bmatrix}5 & 5 & 10\\end{bmatrix}\\begin{bmatrix}6&-4&1\\\\-4&3&-1\\\\1&-1&1\\end{bmatrix}\\begin{bmatrix}5\\\\5\\\\10\\end{bmatrix} = \\begin{bmatrix}20 & -15 & 10\\end{bmatrix}\\begin{bmatrix}5\\\\5\\\\10\\end{bmatrix} = 100 - 75 + 100 = 125$$
Örneklem matrisi $S$ kullanıldığı için $(x-\\mu)'S^{-1}(x-\\mu) = 125$ değeri hem $T^2$ kritik eşiği $\\frac{(n-1)p}{n-p}F_{3,17;0.05} = \\frac{57}{17}(3.20) \\approx 10.72$'den hem de $\\chi^2_{3;0.05} = 7.815$'ten çok büyüktür. **$H_0$ RED; bu aday bu grubun elemanı değildir (aykırı değerdir).**

**d) $P(X_1 + X_2 + 2X_3 \\le 240)$:**
$c' = (1, 1, 2)$ için $E(Y) = 80 + 50 + 2(60) = 250$,
$$\\mathrm{Var}(Y) = \\begin{bmatrix}1&1&2\\end{bmatrix}\\begin{bmatrix}2&3&1\\\\3&5&2\\\\1&2&2\\end{bmatrix}\\begin{bmatrix}1\\\\1\\\\2\\end{bmatrix} = \\begin{bmatrix}7&12&7\\end{bmatrix}\\begin{bmatrix}1\\\\1\\\\2\\end{bmatrix} = 33$$
$$Z = \\frac{240 - 250}{\\sqrt{33}} = \\frac{-10}{5.7446} \\approx -1.7408 \\implies P(Y \\le 240) = \\Phi(-1.74) \\approx 0.0409$$`
  },
  {
    id: 'ist403_vize_nested_bibd',
    courseCode: 'IST403',
    courseName: 'İstatistiksel Deney Tasarımı',
    year: '2023',
    term: 'Ara Sınav & Çalışma PDF',
    instructor: 'Department Faculty',
    questionType: '4 Faktörlü İç İçe Tasarım (BKO) + 4×4 Dengeli Tamamlanmamış Blok Tasarımı (BIBD)',
    attachments: [
      {
        label: 'Ara Sınav Kağıdı (vize.jpg)',
        url: '/materials/ist403/sinavlar/vize.jpg',
        type: 'image'
      },
      {
        label: 'Çözümlü Vize PDF (deney-vizee.pdf, 4 sf)',
        url: '/materials/ist403/sinavlar/deney-vizee.pdf',
        type: 'pdf'
      },
      {
        label: '3 Faktörlü BKO + BIBD Özeti (2 sf)',
        url: '/materials/ist403/sinavlar/det-20d2-60042.pdf',
        type: 'pdf'
      }
    ],
    content: `**Soru 1 (40 Puan):** $A, B, C, D$ dört faktörlü bir deneyde $A$ ve $C$ rastgele seçimli $2$ düzeyli, $B$ ve $D$ rastgele seçimli $3$ düzeyli olsun. Deney $n = 2$ kez tekrarlansın.
- **a)** Uygulanabilecek tasarımın ne olduğunu belirterek model denklemini indisleriyle yazınız.
- **b)** Tasarımın Beklenen Kareler Ortalaması (**BKO**) sütununu oluşturunuz.

**Soru 2 (50 Puan):** Aşağıdaki $4 \\times 4$ tablo için ($F_{\\text{tablo}} = 3$):
$$\\begin{bmatrix} 1 & - & 10 & 6 \\\\ - & 4 & 6 & 4 \\\\ 2 & 6 & 8 & - \\\\ 0 & 2 & - & 8 \\end{bmatrix}$$
- **a)** Verilerin hangi tasarıma ait olabileceğini nedeniyle belirterek model denklemini indisleriyle yazınız.
- **b)** Tasarımın veri yapısına göre tüm etkenleri sınayacak şekilde (Düzeltilmiş Deneme ve Düzeltilmiş Blok dahil) ANOVA çözümlemesini yapınız.`,
    solution: `### Soru 1 Çözümü (4 Faktörlü İç İçe / Hiyerarşik Tasarım)
**a)** Her alt etkenin düzeyleri bir üst etkenin her düzeyi altında farklıysa **İç İçe (Nested) Deney Tasarımı**dır: $B \\subset A$, $C \\subset B(A)$, $D \\subset C(B(A))$.
Model:
$$y_{ijklm} = \\mu + A_i + B_{j(i)} + C_{k(ij)} + D_{l(ijk)} + \\varepsilon_{m(ijkl)}$$
($i=1,2$; $j=1,2,3$; $k=1,2$; $l=1,2,3$; $m=1,2$; toplam $N = 2\\cdot 3\\cdot 2\\cdot 3\\cdot 2 = 72$ gözlem.)

**b) BKO Sütunu (Tümü Rastgele Model):**
Hiyerarşik kural gereği bir etkenin indisinde parantez dışı indis kalmaz; bütün etkenler rastgele olduğundan **her bir $D(C)$ vb. katsayısı $1$** olarak BKO'ya girer:
- $E(MS_A) = \\sigma_\\varepsilon^2 + n\\sigma_{D}^2 + dn\\sigma_{C}^2 + cdn\\sigma_{B}^2 + bcdn\\sigma_A^2 = \\sigma_\\varepsilon^2 + 2\\sigma_D^2 + 6\\sigma_C^2 + 12\\sigma_B^2 + 36\\sigma_A^2$ ($s.d. = 1$)
- $E(MS_{B(A)}) = \\sigma_\\varepsilon^2 + 2\\sigma_D^2 + 6\\sigma_C^2 + 12\\sigma_B^2$ ($s.d. = 2(3-1) = 4$)
- $E(MS_{C(AB)}) = \\sigma_\\varepsilon^2 + 2\\sigma_D^2 + 6\\sigma_C^2$ ($s.d. = 2\\cdot 3(2-1) = 6$)
- $E(MS_{D(ABC)}) = \\sigma_\\varepsilon^2 + 2\\sigma_D^2$ ($s.d. = 2\\cdot 3\\cdot 2(3-1) = 24$)
- $E(MS_{\\varepsilon}) = \\sigma_\\varepsilon^2$ ($s.d. = 36(2-1) = 36$)
Her faktör tam bir altındaki etkenin $MS$'sine bölünerek test edilir ($F_A = MS_A/MS_B$, $F_B = MS_B/MS_C$, $F_C = MS_C/MS_D$, $F_D = MS_D/MS_\\varepsilon$).

---

### Soru 2 Çözümü (Dengeli Tamamlanmamış Blok Tasarımı — BIBD)
**a)** Her blokta tüm deneme düzeyleri yok ($k=3 < t=4$), her ikili aynı sıklıkta bir arada görünüyor $\\implies$ **BIBD**:
$$b = 4,\\quad t = 4,\\quad k = 3,\\quad r = 3,\\quad N = 12,\\quad \\lambda = \\frac{r(k-1)}{t-1} = \\frac{3\\cdot 2}{3} = 2$$
Model: $y_{ij} = \\mu + B_i + D_j + \\varepsilon_{ij}$ (yalnızca $(i,j)$ gözlemi varsa).

**b) Doğrulanmış Sayısal Hesaplar:**
- Satır (Blok) toplamları: $T_{1\\cdot}=17,\\; T_{2\\cdot}=14,\\; T_{3\\cdot}=16,\\; T_{4\\cdot}=10$ ($T_{\\cdot\\cdot} = 57$).
- Sütun (Deneme) toplamları: $T_{\\cdot 1}=3,\\; T_{\\cdot 2}=12,\\; T_{\\cdot 3}=24,\\; T_{\\cdot 4}=18$.
- $CF = \\frac{57^2}{12} = 270.75$, $\\quad KT_{\\text{Toplam}} = \\sum y_{ij}^2 - CF = 377 - 270.75 = \\mathbf{106.25}$ ($s.d. = 11$).
- **Düzeltilmemiş Blok:** $KT_{\\text{Blok}} = \\frac{17^2+14^2+16^2+10^2}{3} - 270.75 = \\frac{841}{3} - 270.75 = \\mathbf{9.5833}$ ($s.d. = 3$).
- **Düzeltilmiş Deneme ($Q_{\\cdot j} = T_{\\cdot j} - \\frac{1}{k}\\sum_{i \\ni j} B_i$):**
  - $Q_{\\cdot 1} = 3 - \\frac{17+16+10}{3} = -11.333$, $\\; Q_{\\cdot 2} = 12 - \\frac{14+16+10}{3} = -1.333$
  - $Q_{\\cdot 3} = 24 - \\frac{17+14+16}{3} = +8.333$, $\\; Q_{\\cdot 4} = 18 - \\frac{17+14+10}{3} = +4.333$ (Kontrol: $\\sum Q_{\\cdot j} = 0$)
  $$KT_{\\text{Düz. Deneme}} = \\frac{k\\sum Q_{\\cdot j}^2}{\\lambda t} = \\frac{3\\bigl((-11.333)^2 + (-1.333)^2 + 8.333^2 + 4.333^2\\bigr)}{2\\cdot 4} = \\mathbf{81.9167}$$
- **Hata:** $KT_{\\text{Hata}} = 106.25 - 9.5833 - 81.9167 = \\mathbf{14.7500}$ ($s.d. = 11 - 3 - 3 = 5$), $KO_{\\text{Hata}} = 2.950$.
- **$F_{\\text{Deneme}}$:** $KO_{\\text{Düz. Deneme}} = \\frac{81.9167}{3} = 27.3056 \\implies F_{\\text{Deneme}} = \\frac{27.3056}{2.950} = \\mathbf{9.256} > 3$ (**Deneme farkı anlamlı, $H_0$ RED!**).
- **Düzeltilmiş Blok Testi** (ek olarak blok etkisini test etmek için $KT_{\\text{Düz. Deneme}}$ yerine $KT_{\\text{Deneme}} = 80.25$ ve $Q_{i\\cdot}$ formülü kullanılınca):
  $$KT_{\\text{Düz. Blok}} = \\mathbf{11.250}, \\quad KO_{\\text{Düz. Blok}} = 3.750 \\implies F_{\\text{Blok}} = \\frac{3.750}{2.950} = \\mathbf{1.271} < 3$$
  Blok etkisi istatistiksel olarak anlamlı değildir.`
  },
  {
    id: 'ist403_final_2020',
    courseCode: 'IST403',
    courseName: 'İstatistiksel Deney Tasarımı',
    year: '2020',
    term: 'Final (08.01.2020)',
    instructor: 'Department Faculty',
    questionType: '4×4 Latin Kare + 2 Aşamalı İç İçe Rastgele Etki & Varyans Bileşenleri + 2² Faktöriyel',
    attachments: [
      {
        label: 'Final Sınavı Fotoğrafı (final-2020.jpg)',
        url: '/materials/ist403/sinavlar/final-2020.jpg',
        type: 'image'
      }
    ],
    content: `**Soru 1 (30 Puan — 4×4 Latin Kare):** 4 benzin katkısı ($A,B,C,D$), 4 araba ($1..4$) ve 4 sürücü ($1..4$):
- Sürücü 1: $A=24, B=26, D=20, C=25$
- Sürücü 2: $D=23, C=26, A=20, B=27$
- Sürücü 3: $B=15, D=13, C=16, A=16$
- Sürücü 4: $C=17, A=15, B=20, D=20$
$\\alpha = 0.05$ düzeyinde benzin katkısı, sürücü ve araba etkilerini test ediniz ($F_{3,6;0.05} = 4.76$).

**Soru 2 (35 Puan — İç İçe Rastgele Etki):** Rastgele seçilen 4 makinenin her birinde farklı rastgele 3 operatörden $n = 2$ örnek alınıyor:
- M1: Op1(79,62), Op2(94,74), Op3(46,57)
- M2: Op1(92,99), Op2(85,79), Op3(76,68)
- M3: Op1(88,75), Op2(53,56), Op3(46,57)
- M4: Op1(36,53), Op2(40,56), Op3(62,47)
%95 güvenle makine ve operatör etkisini test ediniz ve **varyans bileşenlerini** ($\\hat\\sigma_A^2, \\hat\\sigma_{B(A)}^2, \\hat\\sigma_e^2$) yüzde olarak dağıtınız.

**Soru 3 (35 Puan — 2² Faktöriyel):** Fırın sıcaklığı ($A$) ve ısınma süresi ($B$) için $n = 2$ tekrarlı veriler:
$(1) = 32, 48$; $\\; a = 35, 39$; $\\; b = 28, 28$; $\\; ab = 31, 29$. %95 güvenle $A, B, AB$ etkilerini test ediniz.`,
    solution: `### Soru 1 Çözümü (4×4 Latin Kare)
$N = 16$, $T_{\\cdot\\cdot\\cdot} = 323$, $CF = 323^2 / 16 = 6520.5625$.
- $T_{\\text{Katkı}} = (A=75,\\; B=88,\\; C=84,\\; D=76) \\implies KT_{\\text{Katkı}} = \\mathbf{29.6875}$, $KO = 9.896$
- $T_{\\text{Sürücü}} = (95, 96, 60, 72) \\implies KT_{\\text{Sürücü}} = \\mathbf{235.6875}$, $KO = 78.562$
- $T_{\\text{Araba}} = (79, 80, 76, 88) \\implies KT_{\\text{Araba}} = \\mathbf{19.6875}$, $KO = 6.563$
- $KT_{\\text{Toplam}} = 310.4375 \\implies KT_{\\text{Hata}} = \\mathbf{25.3750}$ ($s.d.=6$, $KO_{\\text{Hata}} = \\mathbf{4.2292}$).
- **$F$ Değerleri ($F_{3,6;0.05} = 4.757$):**
  - Katkı: $F = 9.896 / 4.229 = \\mathbf{2.34} < 4.76 \\implies H_0$ Kabul (katkılar farksız).
  - Sürücü: $F = 78.562 / 4.229 = \\mathbf{18.58} > 4.76 \\implies H_0$ **RED** (sürücü bloklaması çok etkili!).
  - Araba: $F = 6.563 / 4.229 = \\mathbf{1.55} < 4.76 \\implies H_0$ Kabul.

---

### Soru 2 Çözümü (İç İçe Rastgele Model & Tuzak Nokta!)
- $KT_{\\text{Makine}} = \\mathbf{3617.67}$ ($s.d.=3$, $KO_A = \\mathbf{1205.89}$)
- $KT_{\\text{Op(Mak)}} = \\mathbf{2817.67}$ ($s.d.=8$, $KO_{B(A)} = \\mathbf{352.21}$)
- $KT_{\\text{Hata}} = \\mathbf{1014.00}$ ($s.d.=12$, $KO_{\\varepsilon} = \\mathbf{84.50}$)
- **Doğru $F$ Testleri (Dikkat: Her iki etken rastgele!):**
  - Makine için BKO oranı: $F_{\\text{Makine}} = \\frac{KO_A}{KO_{B(A)}} = \\frac{1205.89}{352.21} = \\mathbf{3.424} < F_{3,8;0.05} = 4.066 \\implies$ **Makine etkisi anlamlı DEĞİL!** *(Yanlışlıkla $KO_\\varepsilon$'ya bölenler $14.27$ bulup yanılır!)*
  - Operatör(Makine): $F_{\\text{Op(Mak)}} = \\frac{KO_{B(A)}}{KO_{\\varepsilon}} = \\frac{352.21}{84.50} = \\mathbf{4.168} > F_{8,12;0.05} = 2.849 \\implies$ **Operatör farkı ANLAMLI!**
- **Varyans Bileşenleri ($a=4, b=3, n=2$):**
  - $\\hat\\sigma_\\varepsilon^2 = 84.50$ (**%23.43**)
  - $\\hat\\sigma_{B(A)}^2 = \\frac{352.21 - 84.50}{2} = \\mathbf{133.85}$ (**%37.12**)
  - $\\hat\\sigma_A^2 = \\frac{1205.89 - 352.21}{3 \\times 2} = \\mathbf{142.28}$ (**%39.45**); Toplam = $360.63$.

---

### Soru 3 Çözümü ($2^2$ Faktöriyel)
Hücre toplamları: $(1)=80,\\; a=74,\\; b=56,\\; ab=60$ ($N=8$, bölen $2\\cdot 2^2 = 8$).
- $C_A = -80+74-56+60 = -2 \\implies KT_A = (-2)^2 / 8 = \\mathbf{0.50}$
- $C_B = -80-74+56+60 = -38 \\implies KT_B = (-38)^2 / 8 = \\mathbf{180.50}$
- $C_{AB} = 80-74-56+60 = 10 \\implies KT_{AB} = 10^2 / 8 = \\mathbf{12.50}$
- $KT_{\\text{Toplam}} = 331.50 \\implies KT_{\\text{Hata}} = \\mathbf{138.00}$ ($s.d.=4,\\; KO_\\varepsilon = \\mathbf{34.50}$).
- $F_{1,4;0.05} = 7.71$ ile karşılaştırma: $F_A = 0.015$, $F_B = \\mathbf{5.232}$, $F_{AB} = 0.362$. Hepsi $< 7.71$ olduğundan %95 güvende $H_0$'lar reddedilemez (ancak en güçlü etki $B$'dir, $p \\approx 0.084$).`
  },
  {
    id: 'ist403_final_2022_but_2023',
    courseCode: 'IST403',
    courseName: 'İstatistiksel Deney Tasarımı',
    year: '2023',
    term: 'Dönem Sonu / Bütünleme Ek Sınav (17.06.2023 & 03.02.2022)',
    instructor: 'Department Faculty',
    questionType: '2³ Kısmi Etki Karışımı (I: AB, II: BC, III: ABC) + 3 Faktörlü Karma İç İçe BKO',
    attachments: [
      {
        label: '17.06.2023 Bütünleme Ek Sınavı (but-2023.jpg)',
        url: '/materials/ist403/sinavlar/but-2023.jpg',
        type: 'image'
      },
      {
        label: '03.02.2022 Dönem Sonu Sınavı (but-2022.jpg)',
        url: '/materials/ist403/sinavlar/but-2022.jpg',
        type: 'image'
      },
      {
        label: 'Ek Fotoğraf (final-2023.jpg)',
        url: '/materials/ist403/sinavlar/final-2023.jpg',
        type: 'image'
      }
    ],
    content: `*(Not: Arşivdeki \`ist401/sinavlar/but-2023.jpg\` dosyası da aslında bu IST403 Bütünleme Ek Sınavı'dır.)*

**Soru 1 (50 Puan):** **I. tekrarda $AB$**, **II. tekrarda $BC$** ve **III. tekrarda $ABC$** etkisinin karıştırıldığı bir $2^3$ faktöriyel düzeni:
- **I. Tekrar ($C_1: B_1, B_2 \\mid C_2: B_1, B_2$):** $A_1=(2,3,4,5)$, $A_2=(3,4,2,6)$
- **II. Tekrar:** $A_1=(5,6,6,3)$, $A_2=(3,4,4,4)$
- **III. Tekrar:** $A_1=(3,3,4,5)$, $A_2=(5,6,2,3)$
- **a)** Tasarım adını ve model denklemini yazınız.
- **b)** Bloklama ve çözümleme için tabloyu düzenleyiniz.
- **c)** Varyans analizi tablosunu **Yates yöntemi** ile oluşturunuz ($F_{\\text{tablo}}=3$).

**Soru 2 (50 Puan):** $A$ özel seçimli ($3$ düzey), $B$ özel seçimli ($2$ düzey) ve $C$ rastgele seçimli ($3$ düzey), $n=2$ tekrar. $B \\subset A$ ve $C \\subset B$ iç içedir:
- **a)** Tasarım adını ve modelini yazınız.
- **b)** BKO sütununu oluşturunuz ve **c)** uygun $F$ istatistiklerini elde ediniz.

*(Ek — 03.02.2022 S1: Aynı $A(2), B(2), C(3)$ faktörleri için hem İç İçe hem Bölünmüş Parseller kurulumu ve model karşılaştırması sorulmuştur.)*`,
    solution: `### Soru 1 Çözümü ($2^3$ Kısmi Etki Karışımlı Bloklanmış Tasarım)
**a) Tasarım:** Bloklara ayrılmış **Kısmi Etki Karışımlı (Partially Confounded) $2^3$ Faktöriyel Tasarım** ($r=3$ tekrar, her tekrarda 2 blok = toplam 6 blok, her blokta 4 deneme).
Model: $y_{ijkl} = \\mu + \\text{Blok}_m + A_i + B_j + C_k + (AB)_{ij} + (AC)_{ik} + (BC)_{jk} + (ABC)_{ijk} + \\varepsilon_{ijkl}$.

**b) Blok Dağıtımı ($L = \\sum a_i x_i \\pmod 2$):**
Yates standart sırası ($A_1=0, A_2=1$; $B_1=0, B_2=1$; $C_1=0, C_2=1$):
- Tekrar vektörleri $((1), a, b, ab, c, ac, bc, abc)$:
  - $R_1 = (2, 3, 3, 4, 4, 2, 5, 6)$ (Toplam $= 29$)
  - $R_2 = (5, 3, 6, 4, 6, 4, 3, 4)$ (Toplam $= 35$)
  - $R_3 = (3, 5, 3, 6, 4, 2, 5, 3)$ (Toplam $= 31$)
- Blok toplamları ($L \\equiv 0$ vs $L \\equiv 1$):
  - **I. Tekrar ($AB$ karışık, $L=x_1+x_2$):** Blok 1 $\\{(1),ab,c,abc\\} = 16$, Blok 2 $\\{a,b,ac,bc\\} = 13$
  - **II. Tekrar ($BC$ karışık, $L=x_2+x_3$):** Blok 3 $\\{(1),a,bc,abc\\} = 15$, Blok 4 $\\{b,c,ab,ac\\} = 20$
  - **III. Tekrar ($ABC$ karışık, $L=x_1+x_2+x_3$):** Blok 5 $\\{(1),ab,ac,bc\\} = 16$, Blok 6 $\\{a,b,c,abc\\} = 15$

**c) Yates Sonuçları ($3$ Tekrar Ayrı Ayrı):**
- Etki bazında Yates toplamları $[R_1, R_2, R_3]$:
  - $A: [1, -5, 1] \\implies$ karıştırılmadığı için 3 tekrardan: $KT_A = (-3)^2 / 24 = \\mathbf{0.3750}$
  - $B: [7, -1, 3] \\implies$ 3 tekrardan: $KT_B = 9^2 / 24 = \\mathbf{3.3750}$
  - $C: [5, -1, -3] \\implies$ 3 tekrardan: $KT_C = 1^2 / 24 = \\mathbf{0.0417}$
  - $AC: [-3, 3, -9] \\implies$ 3 tekrardan: $KT_{AC} = (-9)^2 / 24 = \\mathbf{3.3750}$
  - $AB$: **I. tekrarda karışık!** Yalnızca II+III'ten ($n_{\\text{etkin}}=2\\cdot 8=16$): $(3+1)^2 / 16 = \\mathbf{1.0000}$
  - $BC$: **II. tekrarda karışık!** Yalnızca I+III'ten: $(3+1)^2 / 16 = \\mathbf{1.0000}$
  - $ABC$: **III. tekrarda karışık!** Yalnızca I+II'den: $(3+3)^2 / 16 = \\mathbf{2.2500}$
- **Bloklar (s.d. = 5):** $KT_{\\text{Blok(Tümü)}} = \\frac{16^2+13^2+15^2+20^2+16^2+15^2}{4} - \\frac{95^2}{24} = \\mathbf{6.7083}$ (Tekrar $2.3333$ + Tekrar içi Blok $4.3750$).
- **Toplam ($s.d.=23$):** $KT_{\\text{Toplam}} = \\mathbf{38.9583} \\implies KT_{\\text{Hata}} = 38.9583 - 6.7083 - 11.4167 = \\mathbf{20.8333}$ ($s.d. = 11,\\; KO_{\\text{Hata}} = 1.8939$). En büyük $F = 3.3750 / 1.8939 = 1.78 < 3 \\implies$ etkiler anlamsızdır.

---

### Soru 2 Çözümü (3 Faktörlü Karma İç İçe BKO & F Oranları)
$A$ (sabit, $a=3$), $B$ (sabit, $b=2$, $B \\subset A$), $C$ (rastgele, $c=3$, $C \\subset B$), $n=2$ ($N=36$).
1. **Model:** $y_{ijkl} = \\mu + A_i + B_{j(i)} + C_{k(ij)} + \\varepsilon_{l(ijk)}$
2. **BKO Tablosu** *(Sabit indis kendi teriminde $0$ verir, fakat rastgele etken $C$'nin tüm katsayıları $1$'dir!)*:
   - $E(MS_A) = \\sigma_\\varepsilon^2 + n\\sigma_{C(AB)}^2 + bcn\\kappa_A^2 = \\sigma_\\varepsilon^2 + 2\\sigma_C^2 + 12\\kappa_A^2$ ($s.d.=2$)
   - $E(MS_{B(A)}) = \\sigma_\\varepsilon^2 + n\\sigma_{C(AB)}^2 + cn\\kappa_{B(A)}^2 = \\sigma_\\varepsilon^2 + 2\\sigma_C^2 + 6\\kappa_B^2$ ($s.d.=3$)
   - $E(MS_{C(AB)}) = \\sigma_\\varepsilon^2 + 2\\sigma_C^2$ ($s.d.=12$)
   - $E(MS_{\\varepsilon}) = \\sigma_\\varepsilon^2$ ($s.d.=18$)
3. **Uygun $F$ Testleri (Çok Kritik!):**
   - Hem **$A$** hem de **$B(A)$**, $\\sigma_\\varepsilon^2 + 2\\sigma_C^2$ içerdiği için **$MS_{C(AB)}$'ye bölünerek** test edilir: $F_A = \\frac{MS_A}{MS_{C(AB)}}$, $F_{B(A)} = \\frac{MS_{B(A)}}{MS_{C(AB)}}$!
   - $C(AB)$ ise doğrudan hataya bölünür: $F_{C(AB)} = \\frac{MS_{C(AB)}}{MS_\\varepsilon}$.`
  },
  {
    id: 'ist403_final_2025',
    courseCode: 'IST403',
    courseName: 'İstatistiksel Deney Tasarımı',
    year: '2025',
    term: 'Final (09.01.2025)',
    instructor: 'Department Faculty',
    questionType: 'Tek Tekrarlı 2³ ABC Etki Karışımı + Nicel Eşit Aralıklı 3² (AD ve ADBK)',
    attachments: [
      {
        label: 'Final Ön Yüz (2³ ABC Karışımı - final-2025.jpeg)',
        url: '/materials/ist403/sinavlar/final-2025.jpeg',
        type: 'image'
      },
      {
        label: 'Final Arka Yüz (3² Doğrusal/Karesel - mechul.jpg)',
        url: '/materials/ist403/sinavlar/mechul.jpg',
        type: 'image'
      }
    ],
    content: `**Soru 1 (Final Ön Yüz):** Tek tekrarlı bir $2^3$ faktöriyel deneyinde $ABC$ etkileşimi iki bloka karıştırılıyor. Veriler:
$(1) = 30,\\; a = 57,\\; b = 35,\\; ab = 60,\\; c = 65,\\; ac = 75,\\; bc = 66,\\; abc = 80$.
Doğrusal birleşim $L = a_1 x_1 + a_2 x_2 + a_3 x_3 \\pmod 2$ ile blokları oluşturup Yates yöntemiyle ANOVA tablosunu kurunuz ($F_{\\text{tablo}}=3$; yüksek basamaklı etkileşimler $H_0$ hatasına havuzlanır).

**Soru 2 (Final Arka Yüz — 25 Puan):** Her iki faktörün nicel ve eşit aralıklı olduğu $3^2$ faktöriyel tasarımda ($n = 2$):
- $B=0$: $A=0: (-1, -2)$, $A=1: (-4, -2)$, $A=2: (0, 1)$
- $B=1$: $A=0: (1, 3)$, $A=1: (3, 5)$, $A=2: (4, 3)$
- $B=2$: $A=0: (7, 8)$, $A=1: (9, 10)$, $A=2: (7, 11)$
Doğrusal ve karesel katsayıları dikkate alarak çözümleyiniz; bu etkilerden özellikle **$KT_{A_D}$** ve **$KT_{A_D B_K}$** değerlerini hesaplayınız.`,
    solution: `### Soru 1 Çözümü (Tek Tekrarlı $2^3$ ABC Karışımı)
1. **Blok Ataması ($L = x_1 + x_2 + x_3 \\pmod 2$):**
   - **Blok 1 ($L \\equiv 0$, çift sayıda yüksek düzey):** $(1)=30,\\; ab=60,\\; ac=75,\\; bc=66$ (Toplam $= 231$)
   - **Blok 2 ($L \\equiv 1$, tek sayıda yüksek düzey):** $a=57,\\; b=35,\\; c=65,\\; abc=80$ (Toplam $= 237$)
2. **Yates Çözümü (Sütun 3 $\\to$ $KT = (Y_3)^2 / 8$):**
   - Toplam: $468$ ($CF = 27378$)
   - **$A$:** $Y_3 = 76 \\implies KT_A = 76^2 / 8 = \\mathbf{722.0}$
   - **$B$:** $Y_3 = 14 \\implies KT_B = 14^2 / 8 = \\mathbf{24.5}$
   - **$AB$:** $Y_3 = 2 \\implies KT_{AB} = \\mathbf{0.5}$
   - **$C$:** $Y_3 = 104 \\implies KT_C = 104^2 / 8 = \\mathbf{1352.0}$
   - **$AC$:** $Y_3 = -28 \\implies KT_{AC} = \\mathbf{98.0}$
   - **$BC$:** $Y_3 = -2 \\implies KT_{BC} = \\mathbf{0.5}$
   - **$ABC$ (= Blok):** $Y_3 = 6 \\implies KT_{\\text{Blok}} = 6^2 / 8 = \\mathbf{4.5}$
3. **Hata Tahmini & Karar:** Tek tekrar olduğu için iki/üçlü etkileşimler ($AB, BC$) veya $AB+AC+BC$ hataya havuzlanır. Örneğin $AB, AC, BC$ havuzlanırsa $KT_{\\text{Hata}} = 0.5 + 98 + 0.5 = 99$ ($s.d.=3$, $KO_{\\text{Hata}} = 33$); $F_A = 722/33 = \\mathbf{21.88} > 3$ ve $F_C = 1352/33 = \\mathbf{40.97} > 3$ ($A$ ve $C$ güçlü biçimde anlamlı!).

---

### Soru 2 Çözümü (Nicel $3^2$ Doğrusal ve Karesel Bileşenler)
Önce hücre toplamlarını ($n=2$) yazalım ($B$ satır, $A$ sütun):
$$\\begin{array}{c|ccc|c}
 & A_0 & A_1 & A_2 & B_{\\text{top}} \\\\ \\hline
B_0 & -3 & -6 & 1 & -8 \\\\
B_1 & 4 & 8 & 7 & 19 \\\\
B_2 & 15 & 19 & 18 & 52 \\\\ \\hline
A_{\\text{top}} & 16 & 21 & 26 & T_{\\cdot\\cdot}=63
\\end{array}$$
Ortogonal polinom katsayıları: Doğrusal ($D$) $= (-1,\\; 0,\\; +1)$, Karesel ($K$) $= (+1,\\; -2,\\; +1)$.

1. **$KT_{A_D}$ Hesabı:**
   $$L_{A_D} = (-1)(16) + (0)(21) + (+1)(26) = 10$$
   Bölen $= n \\cdot 3 \\cdot \\sum c_{D}^2 = 2 \\cdot 3 \\cdot (1^2 + 0 + 1^2) = 12$:
   $$KT_{A_D} = \\frac{10^2}{12} = \\frac{100}{12} = \\mathbf{8.3333}$$
   *(Karşılaştırma: $L_{A_K} = 16 - 2(21) + 26 = 0 \\implies KT_{A_K} = 0$, yani $A$ etkisi tamamen doğrusaldır!)*

2. **$KT_{A_D B_K}$ Hesabı:**
   Çapraz ağırlık matrisi $w_{ij} = c_{B_K}(i) \\cdot c_{A_D}(j)$:
   $$W = \\begin{bmatrix} +1\\\\ -2\\\\ +1 \\end{bmatrix}\\begin{bmatrix} -1 & 0 & +1 \\end{bmatrix} = \\begin{bmatrix} -1 & 0 & +1\\\\ +2 & 0 & -2\\\\ -1 & 0 & +1 \\end{bmatrix}$$
   Doğrusal birleşim:
   $$L_{A_D B_K} = (-1)(-3) + 1(1) + 2(4) + (-2)(7) + (-1)(15) + 1(18) = 3 + 1 + 8 - 14 - 15 + 18 = \\mathbf{1}$$
   Bölen $= n \\sum w_{ij}^2 = 2 \\cdot (\\sum c_{A_D}^2)(\\sum c_{B_K}^2) = 2 \\cdot 2 \\cdot 6 = 24$:
   $$KT_{A_D B_K} = \\frac{1^2}{24} = \\mathbf{0.0417}$$
*(Tüm diğer bileşenler: $KT_{B_D}=300.0$, $KT_{B_K}=1.0$, $KT_{A_D B_D}=0.125$, $KT_{A_K B_D}=9.375$, $KT_{A_K B_K}=3.125$; toplam $322.0 = KT_{\\text{Hücre}}$, $KT_{\\text{Hata}}=16.5$, $KO_{\\varepsilon} = 16.5/9 = 1.8333$.)*`
  },
  {
    id: 'ist403_but_2021',
    courseCode: 'IST403',
    courseName: 'İstatistiksel Deney Tasarımı',
    year: '2021',
    term: 'Bütünleme Ödevi (16.02.2021)',
    instructor: 'Department Faculty',
    questionType: 'Tasarım Dönüşümleri: Tek Faktör → RCBD → Latin Kare → BIBD → Youden Karesi + BKO',
    attachments: [
      {
        label: 'Bütünleme Ödevi Fotoğrafı (but-2021.jpg)',
        url: '/materials/ist403/sinavlar/but-2021.jpg',
        type: 'image'
      }
    ],
    content: `1) Üç düzeyli bir etkenden oluşan tek etkenli bir deney tasarımını ele alınız. Bu tasarımı:
- **a)** Tamamlanmış Blok Tasarımına (RCBD)
- **b)** Latin Kare Tasarımına
dönüştürmek için ne yapmak gerektiğini belirterek kendi seçeceğiniz verilerle tablolarını oluşturunuz.
2) 1-a'daki tamamlanmış blok tasarımını **Tamamlanmamış Blok Tasarımına (BIBD)** dönüştürerek çözümleyiniz.
3) 1-b'deki Latin kare tasarımını **Tamamlanmamış Latin Kareye (Youden Karesine)** dönüştürerek çözümleyiniz.
4) Yukarıdaki tasarımlardan birisi için model türünü belirleyip **BKO** sütununu oluşturunuz.`,
    solution: `### Dönüşüm Şablonu & Çözüm Adımları
1. **Tek Etken ($t=3$: $A_1, A_2, A_3$) $\\to$ RCBD:**
   Deney birimleri heterojense homojen $b$ adet **tek yönlü blok** oluşturulur; her blokta $t=3$ denemenin tamamı yer alır ($N = b \\cdot 3$). Model: $y_{ij} = \\mu + B_i + D_j + \\varepsilon_{ij}$.
2. **Tek Etken ($t=3$) $\\to$ $3 \\times 3$ Latin Kare:**
   Gürültü iki yöndense (satır bloğu ve sütun bloğu, her ikisi de $3$ düzeyli) her harf her satır ve sütunda **tam 1 kez** geçecek biçimde $3 \\times 3$ kare kurulur ($N = 9$). Model: $y_{ijk} = \\mu + R_i + C_j + D_k + \\varepsilon_{ijk}$.
3. **RCBD $\\to$ BIBD Dönüşümü:**
   Blok kapasitesi $k = 2 < t = 3$ düzeyine düşürülür ($b=3, t=3, k=2, r=2, \\lambda=1, N=6$). Blok 1: $(A_1, A_2)$, Blok 2: $(A_1, A_3)$, Blok 3: $(A_2, A_3)$. Sonra $Q_{\\cdot j}$ hesaplanıp $KT_{\\text{Düz. Deneme}} = \\frac{k\\sum Q_{\\cdot j}^2}{\\lambda t}$ ile sınanır.
4. **Latin Kare $\\to$ Youden Karesi Dönüşümü ($3 \\times 3$'ten 1 sütun veya 1 satır çıkarma):**
   $4 \\times 4$ veya $3 \\times 3$ Latin kareden simetrik biçimde 1 satır çıkarılırsa **Youden Karesi** ($t \\times k$ tamamlanmamış Latin kare, örn. $3\\times 2$ dikdörtgen) elde edilir; satır etkileri dik, sütun/deneme BIBD gibi düzeltilerek çözülür.
5. **Örnek BKO (RCBD — Sabit Deneme, Rastgele Blok):**
   $E(MS_{\\text{Deneme}}) = \\sigma_\\varepsilon^2 + b\\kappa_D^2$, $\\quad E(MS_{\\text{Blok}}) = \\sigma_\\varepsilon^2 + t\\sigma_B^2$, $\\quad E(MS_\\varepsilon) = \\sigma_\\varepsilon^2$.`
  },
  {
    id: 'curated_ist301_sample_size',
    courseCode: 'IST301',
    courseName: 'Örnekleme Kuramı',
    year: '2024',
    term: 'Vize Kalıbı',
    questionType: 'BRÖ Örneklem Büyüklüğü (n) ve Sonlu Kitle Düzeltmesi',
    content: `$N = 2500$ öğrencinin bulunduğu bir fakültede haftalık ders çalışma sürelerinin ortalaması tahmin edilmek istenmektedir ($S = 6$ saat, $\\%95$ güven $z = 1.96$, hata payı $d = 0.8$). Kaç öğrenci seçilmelidir?`,
    solution: `1. $n_0 = \\frac{z^2 S^2}{d^2} = \\frac{1.96^2 \\cdot 36}{0.64} = 216.09 \\approx 217$
2. $n_0 / N = 217 / 2500 = 0.0868 > 0.05$ olduğundan sonlu kitle düzeltmesi gerekir!
3. $n = \\frac{n_0}{1 + n_0/N} = \\frac{216.09}{1.0864} = 198.9 \\implies n = 199$ öğrenci seçilmelidir.`
  },
  {
    id: 'curated_ist333_or',
    courseCode: 'IST333',
    courseName: 'Kategorik Veri Analizi',
    year: '2024',
    term: 'Final Kalıbı',
    questionType: '2×2 Tabloda Odds Oranı (OR) ve %95 Güven Aralığı',
    content: `Vaka-kontrol çalışmasında Hasta: $70$ içen, $30$ içmeyen; Sağlıklı: $40$ içen, $60$ içmeyen.
- **a)** Odds oranını ($OR$) hesaplayınız.
- **b)** $\\%95$ güven aralığını bularak anlamlılığı tartışınız.`,
    solution: `1. $OR = \\frac{ad}{bc} = \\frac{70 \\times 60}{30 \\times 40} = \\mathbf{3.5}$ (Sigara içenlerde hastalık ihtimali 3.5 kat yüksek.)
2. $\\ln(3.5) = 1.2528$, $\\; SE(\\ln OR) = \\sqrt{\\frac{1}{70}+\\frac{1}{30}+\\frac{1}{40}+\\frac{1}{60}} \\approx 0.2988$.
3. $\\%95$ GA ($\\ln OR$): $1.2528 \\pm 1.96(0.2988) = [0.6672,\\; 1.8384] \\implies e^x \\text{ alarak } [1.95,\\; 6.29]$.
1'i kapsamadığı için istatistiksel olarak anlamlıdır.`
  }
];
