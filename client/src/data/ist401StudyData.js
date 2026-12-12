// IST401 — Çok Değişkenli İstatistiksel Yöntemler
// Department Faculty (Yardımcılar: Course Assistant, Course Assistant)
// Kaynak Kitap: Prof. Dr. Hüseyin Tatlıdil — Uygulamalı Çok Değişkenli İstatistiksel Analiz

export const IST401_PDF_FILES = [
  {
    id: 'tanitim',
    title: 'İST 401 Ders Tanıtım Formu (Müfredat)',
    fileName: 'ist401-ders-tanitim-formu.pdf',
    url: '/pdfs/ist401/ist401-ders-tanitim-formu.pdf',
    pages: 2,
    bookPages: '1–2',
    badge: 'Müfredat',
    description: '14 haftalık ders planı, sınav ağırlıkları (%25 Vize, %45 Proje, %30 Final) ve kaynak kitaplar.'
  },
  {
    id: 'duzeltme',
    title: 'Notlar Yanlış Düzeltme Listesi',
    fileName: 'notlar-yanlis-duzeltme-listesi.pdf',
    url: '/pdfs/ist401/notlar-yanlis-duzeltme-listesi.pdf',
    pages: 3,
    bookPages: 's. 34–316',
    badge: 'Çok Kritik',
    description: 'Kitaptaki formül ve sayısal işlem baskı hatalarının hoca tarafından verilen doğru halleri.'
  },
  {
    id: 'bolum1',
    title: 'Bölüm 1: Matrisler',
    fileName: 'matrisler.pdf',
    url: '/pdfs/ist401/matrisler.pdf',
    pages: 18,
    bookPages: 's. 11–28',
    badge: 'Bölüm 1',
    description: 'Matris işlemleri, özel matrisler, determinant, matris tersi, özdeğer-özvektör, karesel formlar, türev ve Jakobiyen.'
  },
  {
    id: 'bolum2',
    title: 'Bölüm 2: Sürekli Çok Değişkenli Dağılımlar',
    fileName: 'surekli-cok-degiskenli-dagilimlar.pdf',
    url: '/pdfs/ist401/surekli-cok-degiskenli-dagilimlar.pdf',
    pages: 11,
    bookPages: 's. 37–47',
    badge: 'Bölüm 2',
    description: 'Veri matrisi, ortalama vektörü, kovaryans (S) ve korelasyon (R) matrisleri, marjinal ve koşullu dağılımlar.'
  },
  {
    id: 'bolum3',
    title: 'Bölüm 3: Çok Değişkenli Normal Dağılım',
    fileName: 'cok-degiskenli-normal-dagilim.pdf',
    url: '/pdfs/ist401/cok-degiskenli-normal-dagilim.pdf',
    pages: 36,
    bookPages: 's. 53–87',
    badge: 'Bölüm 3',
    description: 'Normal dağılım yoğunluk fonksiyonu, MLE, marjinal ve koşullu normal dağılım, kısmi ve çoklu korelasyon, güven elipsoidi.'
  },
  {
    id: 'bolum4',
    title: 'Bölüm 4: Çok Değişkenli Hipotez Testleri',
    fileName: 'cok-degiskenli-hipotez-testleri.pdf',
    url: '/pdfs/ist401/cok-degiskenli-hipotez-testleri.pdf',
    pages: 15,
    bookPages: 's. 101–115',
    badge: 'Bölüm 4',
    description: 'Tek ve İki Örneklem Hotelling T² testleri, F dönüşümü, güven aralıkları, kovaryans testleri ve MANOVA.'
  }
];

export const IST401_ERRATA = [
  {
    location: 'Sayfa 34 — Soru 10 / Çözüm',
    wrongLatex: 'A_{11.2}^{-1} = \\begin{bmatrix} 2.06 & -0.62 \\\\ -0.62 & 0.676 \\end{bmatrix}',
    rightLatex: 'A_{11.2}^{-1} = \\begin{bmatrix} 0.1708 & -0.0518 \\\\ -0.0518 & 0.0559 \\end{bmatrix}',
    note: 'Parçalanmış matris tersi hesabında katsayı düzeltmesi.'
  },
  {
    location: 'Sayfa 39 — Eşitlik (2.18)',
    wrongLatex: 'S = \\frac{1}{n-1}\\left[XX\' - \\bar{x}\\bar{x}\'\\right]',
    rightLatex: 'S = \\frac{1}{n-1}\\left[XX\' - n\\bar{x}\\bar{x}\'\\right]',
    note: 'EN KRİTİK DÜZELTME: Örneklem kovaryans matrisinde ortalama vektörü çarpımının başında mutlaka n çarpanı bulunmalıdır!'
  },
  {
    location: 'Sayfa 40 — Örnek 1 (p=3, n=4)',
    wrongLatex: 'S = \\begin{bmatrix} 9.67 & 6.33 & 11.67 \\\\ 6.33 & 4.67 & 7.67 \\\\ 11.67 & 7.67 & 16.67 \\end{bmatrix},\\; r_{12}=0.9419',
    rightLatex: 'S = \\frac{1}{3}\\begin{bmatrix} 2 & 1 & -1 \\\\ 1 & 2 & -1 \\\\ -1 & -1 & 2 \\end{bmatrix} = \\begin{bmatrix} 0.66 & 0.33 & -0.33 \\\\ 0.33 & 0.66 & -0.33 \\\\ -0.33 & -0.33 & 0.66 \\end{bmatrix},\\; r_{12}=0.50',
    note: 'n=4 ile çarpılmadığı için kitaptaki tüm S, D ve R matrisleri hatalı çıkmıştır. Doğru korelasyon matrisi köşegen dışı ±0.50 olan matristir.'
  },
  {
    location: 'Sayfa 41 — Örnek 2',
    wrongLatex: 'S = \\frac{1}{n-1}\\left[XX\' - \\bar{x}\\bar{x}\'\\right]',
    rightLatex: 'S = \\frac{1}{n-1}\\left[XX\' - n\\bar{x}\\bar{x}\'\\right]',
    note: '12 sağlıklı birey örneğinde kovaryans formülü düzeltmesi.'
  },
  {
    location: 'Sayfa 49 — Soru 4 / Çözüm',
    wrongLatex: 'W(z) = 4z - z - 3',
    rightLatex: 'W(z) = 4z - z^2 - 3',
    note: 'İkinci derece terimdeki kare üssü baskıda düşmüştür.'
  },
  {
    location: 'Sayfa 49 — Soru 5',
    wrongLatex: 'A = (XX\' - \\bar{x}\\bar{x}\')',
    rightLatex: 'A = (XX\' - n\\bar{x}\\bar{x}\')',
    note: 'Ortalamadan düzeltilmiş kareler ve çapraz çarpımlar matrisi A için n çarpanı.'
  },
  {
    location: 'Sayfa 50 — Soru 7 / Çözüm',
    wrongLatex: 'x_2 = x_1 \\tan\\dots',
    rightLatex: 'x_2 = x_1 \\tan y_2 \\implies \\frac{x_2}{x_1} = \\tan y_2 \\implies y_2 = \\arctan\\left(\\frac{x_2}{x_1}\\right)',
    note: 'Kutupsal koordinat Jakobiyen dönüşümünde ters trigonometrik ifade düzeltmesi.'
  },
  {
    location: 'Sayfa 124 — Eşitlik (5.9) (PCA)',
    wrongLatex: '\\frac{\\partial L_1}{\\partial t_1} = 2Rt_1 - 2\\lambda_1 t_1 = 0',
    rightLatex: '\\frac{\\partial L_1}{\\partial t_1} = 0 \\implies (R - \\lambda_1 I)t_1 = 0',
    note: 'Temel Bileşenler Analizinde Lagrange türevi gösterimi.'
  },
  {
    location: 'Sayfa 165 — Örnek 1 / Çözüm',
    wrongLatex: '\\text{Varimax Döndür Sonuçları}',
    rightLatex: '\\text{Varimax Döndürme Sonuçları}',
    note: 'Tablo başlığı yazım düzeltmesi.'
  },
  {
    location: 'Sayfa 194 — Örnek 2 / Çözüm',
    wrongLatex: '\\chi^2_b = \\dots \\ln(0.0795)',
    rightLatex: '\\chi^2_b = \\dots \\log(0.0795)',
    note: 'Logaritma gösterim düzeltmesi.'
  },
  {
    location: 'Sayfa 295 — Satır 9',
    wrongLatex: 'N_n(0,\\; \\sigma^2 H)',
    rightLatex: 'N_p(0,\\; \\sigma^2 H)',
    note: 'Çok değişkenli normal dağılım boyut indisi n yerine p olmalıdır.'
  },
  {
    location: 'Sayfa 316 — Ek 8',
    wrongLatex: '\\text{extree value}',
    rightLatex: '\\text{extreme value & lojistik regresyon}',
    note: 'Ek 8 kavram dizini düzeltmesi.'
  }
];

export const IST401_TOPICS = [
  // 1. MATRİS TEMELLERİ VE ÇARPMA
  {
    id: 'konu-1-matris-temelleri',
    group: 'Bölüm 1: Matrisler',
    shortTitle: '1. Matris Nedir? Toplama, Çarpma ve Devrik',
    title: '1. Matris Temelleri: Toplama, Çarpma, Devrik ve İz',
    pdfId: 'bolum1',
    pdfPage: 1,
    importance: 'Temel',
    summary: 'PDF\'e girmeden önce matrisin ne olduğu, satır×sütun çarpımının nasıl yapıldığı, devrik (transpoz) alma, matrisin izi ve PDF Bölüm 1.1–1.2.1 özeti.',
    basics: {
      title: 'Sıfırdan Temel Anlatım: Matris İşlemleri Nasıl Yapılır?',
      steps: [
        {
          heading: '1) Matris ve Boyut Kavramı (n × p)',
          text: 'Matris, sayıların satır ve sütunlar halinde tablo gibi yazılmasıdır. Yatay olanlara SATIR, dikey olanlara SÜTUN denir. Örneğin 3 satır ve 2 sütundan oluşan bir matris 3×2 boyutludur. Sadece tek bir sütundan oluşan matrise "sütun vektörü" (x), tek satırdan oluşana "satır vektörü" (x\') denir.',
          latex: 'A_{2\\times 3} = \\begin{bmatrix} 2 & 5 & 1 \\\\ 4 & 0 & -3 \\end{bmatrix}, \\quad x_{2\\times 1} = \\begin{bmatrix} 3 \\\\ 7 \\end{bmatrix}, \\quad I_2 = \\begin{bmatrix} 1 & 0 \\\\ 0 & 1 \\end{bmatrix}'
        },
        {
          heading: '2) Matrisin Devriği (Transpozu — A\')',
          text: 'Bir matrisin satırlarını sütun, sütunlarını satır yapmaya "devrik (transpoz) alma" denir ve A\' veya A^T ile gösterilir. Çarpımın devriği alınırken sıra TERS döner: (AB)\' = B\'A\'.',
          latex: 'A = \\begin{bmatrix} 1 & 4 & 2 \\\\ 3 & 0 & 5 \\end{bmatrix}_{2\\times 3} \\implies A\' = \\begin{bmatrix} 1 & 3 \\\\ 4 & 0 \\\\ 2 & 5 \\end{bmatrix}_{3\\times 2}'
        },
        {
          heading: '3) Matris Çarpımı Nasıl Yapılır? (Satır × Sütun Kuralı)',
          text: 'İki matrisin çarpılabilmesi için 1. matrisin SÜTUN sayısı ile 2. matrisin SATIR sayısı eşit olmalıdır: A_(m×k) ile B_(k×n) çarpılırsa sonuç C_(m×n) olur. Çarparken sol matrisin satırı ile sağ matrisin sütunu eleman elemana çarpılıp toplanır. DİKKAT: Matris çarpımında sıra önemlidir, genellikle AB ≠ BA!',
          latex: '\\begin{bmatrix} 1 & 2 \\\\ 3 & 4 \\end{bmatrix} \\begin{bmatrix} 5 & 6 \\\\ 0 & 1 \\end{bmatrix} = \\begin{bmatrix} 1(5)+2(0) & 1(6)+2(1) \\\\ 3(5)+4(0) & 3(6)+4(1) \\end{bmatrix} = \\begin{bmatrix} 5 & 8 \\\\ 15 & 22 \\end{bmatrix}'
        },
        {
          heading: '4) İki Vektörün İç Çarpımı (x\'y) ve Dış Çarpımı (xy\')',
          text: 'Çok değişkenli istatistikte bu ikisi sürekli karşımıza çıkar! p×1 boyutlu iki sütun vektöründe: 1) x\'y (1×p ile p×1 çarpımı) tek bir SAYI (skaler) verir (kareler toplamı gibi). 2) xy\' (p×1 ile 1×p çarpımı) ise p×p boyutlu bir KARE MATRİS verir (kovaryans hesabındaki x̄x̄\' gibi!).',
          latex: 'x = \\begin{bmatrix} 2 \\\\ 3 \\end{bmatrix} \\implies x\'x = \\begin{bmatrix} 2 & 3 \\end{bmatrix}\\begin{bmatrix} 2 \\\\ 3 \\end{bmatrix} = 4+9 = 13, \\qquad xx\' = \\begin{bmatrix} 2 \\\\ 3 \\end{bmatrix}\\begin{bmatrix} 2 & 3 \\end{bmatrix} = \\begin{bmatrix} 4 & 6 \\\\ 6 & 9 \\end{bmatrix}'
        },
        {
          heading: '5) Matrisin İzi (Trace — İz(A))',
          text: 'Sadece kare matrislerde (p×p) tanımlıdır: Sol üstten sağ alta inen ana köşegen üzerindeki sayıların toplamıdır. Çok önemli özellik: İz(AB) = İz(BA) ve İz(A) = özdeğerlerin toplamıdır.',
          latex: 'A = \\begin{bmatrix} 5 & -2 \\\\ 3 & 8 \\end{bmatrix} \\implies \\text{İz}(A) = 5 + 8 = 13'
        }
      ]
    },
    keyPoints: [
      'PDF Bölüm 1.1 — Çok Değişkenli Analizin 5 Amacı: 1) Boyut İndirgeme (PCA, Faktör), 2) Sınıflandırma/Kümeleme, 3) Değişkenler arası bağımlılık yapısını inceleme, 4) Hipotez testleri (Hotelling T², MANOVA), 5) Sıralama ve Ölçekleme.',
      'PDF Bölüm 1.2.1 — Kovaryans Matrisi (Σ) ve Korelasyon Matrisi (R): Değişkenlerin kendi varyansları ana köşegende (σ_ii), birbirleriyle olan kovaryansları köşegen dışında (σ_ij) yer alır.',
      'Simetrik Matris: A = A\' (yani a_ij = a_ji) olan matristir. Tüm kovaryans ve korelasyon matrisleri simetriktir.',
      'Köşegen Matris: Köşegen dışı tüm elemanları 0 olan matristir: Köş(λ_1, ..., λ_p). Bağımsız değişkenlerin kovaryans matrisi köşegen matristir.'
    ],
    formulas: [
      {
        id: 'f-k1-mult-trace',
        label: 'Devrik ve İz (Trace) Kuralları',
        latex: '(AB)\' = B\'A\', \\quad \\text{İz}(A) = \\sum_{j=1}^{p} a_{jj} = \\sum_{j=1}^{p} \\lambda_j, \\quad \\text{İz}(AB) = \\text{İz}(BA)',
        note: 'Çarpımın devriğinde sıra ters döner. Matrisin izi ana köşegen elemanlarının (ve aynı zamanda özdeğerlerin) toplamıdır.'
      },
      {
        id: 'f-b1-cov',
        label: 'Kitle Kovaryans (Σ) ve Korelasyon (ρ_ij) Tanımı',
        latex: '\\sigma_{ij} = E(x_i - Ex_i)(x_j - Ex_j), \\quad \\Sigma = E(x - Ex)(x - Ex)\', \\quad \\rho_{ij} = \\frac{\\sigma_{ij}}{\\sqrt{\\sigma_{ii}\\sigma_{jj}}}',
        note: 'Kovaryans matrisinin köşegen elemanları varyansları (σ_ii = σ_i²), köşegen dışı elemanları kovaryansları verir.'
      }
    ],
    examples: [
      {
        title: 'Vektör Dış Çarpımı ve Matris Çarpımı Alıştırması',
        problem: 'x̄\' = [3, 2, 4] ortalama vektörü ve n = 4 verildiğinde, kovaryans formülünde geçen n x̄ x̄\' matrisini adım adım hesaplayınız.',
        steps: [
          'x̄ sütun vektörü 3×1, x̄\' satır vektörü 1×3 boyutludur. Çarpımları 3×3 kare matris verir.',
          '1. satır: 3 × [3, 2, 4] = [9, 6, 12].',
          '2. satır: 2 × [3, 2, 4] = [6, 4, 8].',
          '3. satır: 4 × [3, 2, 4] = [12, 8, 16].',
          'Şimdi her elemanı n = 4 ile çarpalım: 4 × [[9, 6, 12], [6, 4, 8], [12, 8, 16]] = [[36, 24, 48], [24, 16, 32], [48, 32, 64]].'
        ],
        resultLatex: 'n\\bar{x}\\bar{x}\' = 4\\begin{bmatrix} 3 \\\\ 2 \\\\ 4 \\end{bmatrix}\\begin{bmatrix} 3 & 2 & 4 \\end{bmatrix} = 4\\begin{bmatrix} 9 & 6 & 12 \\\\ 6 & 4 & 8 \\\\ 12 & 8 & 16 \\end{bmatrix} = \\begin{bmatrix} 36 & 24 & 48 \\\\ 24 & 16 & 32 \\\\ 48 & 32 & 64 \\end{bmatrix}'
      }
    ]
  },

  // 2. DETERMİNANT VE MATRİS TERSİ ALMA
  {
    id: 'konu-2-determinant-ve-ters-alma',
    group: 'Bölüm 1: Matrisler',
    shortTitle: '2. Determinant ve Matris Tersi Alma',
    title: '2. Determinant Hesaplama ve Matris Tersi (A⁻¹) Alma Yöntemleri',
    pdfId: 'bolum1',
    pdfPage: 5,
    importance: 'Çok Kritik',
    summary: '2×2 ve 3×3 matrislerde determinant nasıl alınır, 2×2 pratik ters formülü, 3×3 kofaktör yöntemiyle ters alma ve PDF\'teki özel determinant/ters kuralları.',
    basics: {
      title: 'Sıfırdan Temel Anlatım: Determinant ve Matris Tersi (A⁻¹) Nasıl Alınır?',
      steps: [
        {
          heading: '1) 2×2 Matrisin Determinantı ve Saniyelik Ters Alma Kuralı',
          text: 'Sınavda en çok 2×2 matris tersi alacaksın! A = [[a, b], [c, d]] matrisinde:\n• Determinant: |A| = a·d - b·c (Ana köşegen çarpımı eksi yedek köşegen çarpımı).\n• Tersi (A⁻¹): Ana köşegendeki a ile d\'nin YERİNİ DEĞİŞTİR, diğer köşegendeki b ile c\'nin İŞARETİNİ DEĞİŞTİR ve her şeyi determinanta böl!',
          latex: 'A = \\begin{bmatrix} a & b \\\\ c & d \\end{bmatrix} \\implies |A| = ad - bc, \\qquad A^{-1} = \\frac{1}{ad - bc}\\begin{bmatrix} d & -b \\\\ -c & a \\end{bmatrix}'
        },
        {
          heading: '2) Sayısal 2×2 Ters Alma Örneği',
          text: 'Örneğin Σ = [[5, -3], [-3, 2]] matrisinin tersini bulalım:\n1) Determinant: |Σ| = (5)(2) - (-3)(-3) = 10 - 9 = 1.\n2) 5 ile 2\'nin yerini değiştir, -3\'lerin işaretini +3 yap: Σ⁻¹ = (1/1) [[2, 3], [3, 5]] = [[2, 3], [3, 5]].',
          latex: '\\Sigma = \\begin{bmatrix} 5 & -3 \\\\ -3 & 2 \\end{bmatrix} \\implies |\\Sigma| = 10 - 9 = 1 \\implies \\Sigma^{-1} = \\begin{bmatrix} 2 & 3 \\\\ 3 & 5 \\end{bmatrix}'
        },
        {
          heading: '3) 3×3 Determinant ve Kofaktör İle Ters Alma Nasıl Yapılır?',
          text: 'Bir a_ij elemanının bulunduğu i. satır ve j. sütunu kapattığında kalan 2×2 determinantına MİNÖR (M_ij) denir. Başına (-1)^(i+j) işareti (+ - + / - + - / + - +) koyduğunda KOFAKTÖR (A_ij) olur.\n• Determinant: Herhangi bir satır (veya sütun) seçilir, elemanlar kendi kofaktörleriyle çarpılıp toplanır (Sıfırı bol olan satırı seçmek işlemi çok kısaltır!).\n• Ters Matris: Tüm kofaktörleri bulup devriğini (transpozunu) alır ve |A|\'ya bölersin: A⁻¹ = (1/|A|) [A_ij]\'.',
          latex: '\\text{İşaret Tablosu: } \\begin{bmatrix} + & - & + \\\\ - & + & - \\\\ + & - & + \\end{bmatrix}, \\quad A_{ij} = (-1)^{i+j}M_{ij}, \\quad A^{-1} = \\frac{1}{|A|}\\text{Ek}(A)'
        },
        {
          heading: '4) Köşegen Matrisin Tersi ve Determinantı (Çok Kolay!)',
          text: 'Köşegen bir matrisin determinantı köşegen elemanlarının çarpımıdır. Tersi ise sadece köşegen elemanlarının 1/λ_j şeklinde ters çevrilmesidir (diğer elemanlar yine 0 kalır).',
          latex: 'D = \\begin{bmatrix} 4 & 0 \\\\ 0 & 5 \\end{bmatrix} \\implies |D| = 4\\times 5 = 20, \\quad D^{-1} = \\begin{bmatrix} 1/4 & 0 \\\\ 0 & 1/5 \\end{bmatrix}'
        }
      ]
    },
    keyPoints: [
      'PDF Bölüm 1.2.3 — Determinantı 0 olan matrise TEKİL (singüler) matris denir ve normal tersi alınamaz (|A| = 0 ⇒ A⁻¹ yoktur).',
      'Sabit Sayı Kuralı: p×p boyutlu bir A matrisi α sayısıyla çarpılırsa determinant α^p katına çıkar: |αA| = α^p |A|.',
      'Çarpımın Tersi: (AB)⁻¹ = B⁻¹ A⁻¹ (Sıra ters döner!). Tersin determinantı: |A⁻¹| = 1 / |A|.',
      'PDF Bölüm 1.2.5 — Moore-Penrose Genelleştirilmiş Tersi (A⁺): Tekil matrislerde (|A|=0) AA*A = A koşulunu sağlayan matrise genelleştirilmiş ters denir.'
    ],
    formulas: [
      {
        id: 'f-b1-det-props',
        label: 'PDF\'teki Kritik Determinant Özellikleri',
        latex: '|\\alpha A_{p\\times p}| = \\alpha^p |A|, \\quad |AB| = |A|\\cdot |B|, \\quad |A\'\\Sigma A| = |A|^2 |\\Sigma|, \\quad |I_p + ab\'| = 1 + b\'a',
        note: 'Özellikle |I_p + ab\'| = 1 + b\'a özdeşliği Hotelling T²\'nin kısa yoldan hesabında kullanılır.'
      },
      {
        id: 'f-b1-intraclass',
        label: 'Sınıflı İlişki Matrisi (Intraclass) ve Determinantı',
        latex: 'A = \\begin{bmatrix} a & b & \\cdots & b \\\\ b & a & \\cdots & b \\\\ \\vdots & \\vdots & \\ddots & \\vdots \\\\ b & b & \\cdots & a \\end{bmatrix}_{p\\times p} \\implies |A| = (a-b)^{p-1}\\left[a + b(p-1)\\right]',
        note: 'Köşegenleri ortak a, köşegen dışıları ortak b olan simetrik matrisin determinant formülü (PDF s. 16 ve s. 20).'
      },
      {
        id: 'f-b1-moore',
        label: 'Moore-Penrose Genelleştirilmiş Tersi (A⁺) 4 Koşulu',
        latex: '1)\\; AA^+A = A \\quad 2)\\; A^+AA^+ = A^+ \\quad 3)\\; (AA^+)\' = AA^+ \\quad 4)\\; (A^+A)\' = A^+A',
        note: '|A| = 0 olduğunda normal ters yerine kullanılır.'
      }
    ],
    examples: [
      {
        title: '3×3 Blok Köşegenimsi Matrisin Tersini Alma (PDF Bölüm 3 s. 55 Örnek 2)',
        problem: 'Σ = [[1, 0, 0], [0, 1, 1], [0, 1, 4]] matrisinin determinantını ve Σ⁻¹ tersini bulunuz.',
        steps: [
          '1. satırda sadece ilk eleman 1, diğerleri 0 olduğu için 1. satıra göre determinant açılımı yapalım: |Σ| = 1 × det([[1, 1], [1, 4]]) = 1 × (4 - 1) = 3.',
          'Üst sol 1×1 blok [1] ve alt sağ 2×2 blok [[1, 1], [1, 4]] birbirinden bağımsız (köşegen dışı sıfır) olduğu için her bloğun tersini ayrı alabiliriz!',
          '[1] bloğunun tersi [1]\'dir.',
          'Alt sağdaki [[1, 1], [1, 4]] bloğunun tersi: 2×2 kuralıyla (1/3) [[4, -1], [-1, 1]] = [[4/3, -1/3], [-1/3, 1/3]].',
          'Birleştirirsek Σ⁻¹ = [[1, 0, 0], [0, 4/3, -1/3], [0, -1/3, 1/3]] bulunur.'
        ],
        resultLatex: '|\\Sigma| = 3, \\qquad \\Sigma^{-1} = \\begin{bmatrix} 1 & 0 & 0 \\\\ 0 & 4/3 & -1/3 \\\\ 0 & -1/3 & 1/3 \\end{bmatrix}'
      }
    ]
  },

  // 3. ÖZEL MATRİSLER VE BLOK MATRİS PARÇALANMASI
  {
    id: 'konu-3-ozel-ve-blok-matrisler',
    group: 'Bölüm 1: Matrisler',
    shortTitle: '3. Özel Matrisler ve Blok Matrisler',
    title: '3. Ortogonal (Dik) Matris, İdempotent Matris ve Blok Matris Parçalanması',
    pdfId: 'bolum1',
    pdfPage: 8,
    importance: 'Çok Kritik',
    summary: 'Dik (ortogonal) matris, Helmert matrisi, idempotent matris ve sınavda koşullu dağılımların temeli olan Parçalanmış (Blok) Matris Tersi & Determinantı.',
    basics: {
      title: 'Sıfırdan Temel Anlatım: Dik Matris ve Blok Parçalanma Ne İşe Yarar?',
      steps: [
        {
          heading: '1) Ortogonal (Dik) Matris (T) Nedir?',
          text: 'Sütunları birbirine dik (iç çarpımları 0) ve her bir sütununun uzunluğu (kareleri toplamının karekökü) 1 olan kare matrise DİK (ORTOGONAL) matris denir. En güzel özelliği: Tersi doğrudan devriğine eşittir (T⁻¹ = T\'), yani uzun uzun ters alma işlemi yapmazsın!',
          latex: 'T\'T = TT\' = I_p \\iff T^{-1} = T\', \\quad |T| = \\pm 1'
        },
        {
          heading: '2) İdempotent Matris (A² = A) Nedir?',
          text: 'Kendisiyle çarpıldığında yine kendisini veren matristir (A·A = A). İstatistikte regresyon ve varyans analizindeki izdüşüm matrisleri idempotenttir. Özdeğerleri sadece 0 veya 1 olabilir ve Rank(A) = İz(A)\'dır.',
          latex: 'A^2 = A \\implies \\lambda_j \\in \\{0, 1\\}, \\quad \\text{Rank}(A) = \\text{İz}(A)'
        },
        {
          heading: '3) Matrisi 4 Bloğa Ayırmak (Parçalanmış Matris)',
          text: 'Büyük bir matrisi (örneğin 3×3 veya 4×4 bir kovaryans matrisini) çizgilerle 4 alt parçaya (A_11, A_12, A_21, A_22) bölmeye "matris parçalanması" denir. Örneğin ilk 2 değişkeni 1. grup (A_11: 2×2), 3. değişkeni 2. grup (A_22: 1×1) yaparsak 3×3 matrisin tersini almak yerine sadece sayı ve 2×2 işlemlerle sonuca ulaşırız!',
          latex: 'A = \\begin{bmatrix} A_{11} & A_{12} \\\\ A_{21} & A_{22} \\end{bmatrix}, \\qquad A_{11.2} = A_{11} - A_{12}A_{22}^{-1}A_{21}'
        }
      ]
    },
    keyPoints: [
      'PDF Bölüm 1.2.2 — Helmert Matrisi: İlk sütununun elemanları 1/√p olan, diğer sütunlarının elemanları toplamı 0 olan özel bir dik matristir.',
      'PDF Bölüm 1.2.6 — Schur Tümleyeni (A_{11.2} = A_11 - A_12 A_22⁻¹ A_21): Bu ifadeyi adın gibi bil! Bölüm 3\'teki koşullu kovaryans matrisi Σ_{11.2} tam olarak bu formüldür.',
      'PDF Bölüm 1.2.10 — Doğrudan Çarpım (Kronecker A ⊗ B): A matrisinin her bir a_ij elemanının B matrisiyle çarpılmasıyla oluşan pn × pn boyutlu blok matristir.'
    ],
    formulas: [
      {
        id: 'f-b1-block-det',
        label: 'Parçalanmış (Blok) Matris Determinantı',
        latex: 'A = \\begin{bmatrix} A_{11} & A_{12} \\\\ A_{21} & A_{22} \\end{bmatrix} \\implies |A| = |A_{22}|\\cdot |A_{11} - A_{12}A_{22}^{-1}A_{21}| = |A_{11}|\\cdot |A_{22} - A_{21}A_{11}^{-1}A_{12}|',
        note: 'Büyük bir matrisin determinantını alt blokları yardımıyla bulmayı sağlar.'
      },
      {
        id: 'f-b1-block-inv',
        label: 'Parçalanmış (Blok) Matris Tersi',
        latex: 'B = A^{-1} = \\begin{bmatrix} B_{11} & B_{12} \\\\ B_{21} & B_{22} \\end{bmatrix}, \\quad B_{11} = A_{11.2}^{-1} = (A_{11} - A_{12}A_{22}^{-1}A_{21})^{-1}, \\quad B_{12} = -A_{11}^{-1}A_{12}A_{22.1}^{-1}',
        note: 'B_11 bloğu, A_{11.2} matrisinin tersine eşittir.'
      },
      {
        id: 'f-b1-kronecker',
        label: 'Kronecker Çarpımı (A ⊗ B) Özellikleri',
        latex: 'C = A \\otimes B = (a_{ij}B), \\quad (A\\otimes B)^{-1} = A^{-1}\\otimes B^{-1}, \\quad |A_{p}\\otimes B_{n}| = |A|^n |B|^p, \\quad \\text{İz}(A\\otimes B) = \\text{İz}(A)\\text{İz}(B)',
        note: 'PDF Bölüm 1.2.10.'
      }
    ],
    examples: [
      {
        title: 'Blok Matris Parçalanması ile A_{11.2} Hesabı (PDF s. 65 & s. 74 Örnek 2)',
        problem: 'Σ = [[1, 2, 1], [2, 9, 3], [1, 3, 4]] matrisini 1. değişken (Σ_11: 1×1) ve son iki değişken (Σ_22: 2×2) olarak parçalayıp Σ_{11.2} = Σ_11 - Σ_12 Σ_22⁻¹ Σ_21 değerini bulunuz.',
        steps: [
          'Blokları yazalım: Σ_11 = [1], Σ_12 = [2, 1], Σ_21 = [2, 1]\' ve Σ_22 = [[9, 3], [3, 4]].',
          'Önce 2×2 olan Σ_22 matrisinin tersini alalım: |Σ_22| = 36 - 9 = 27 ⇒ Σ_22⁻¹ = (1/27) [[4, -3], [-3, 9]].',
          'Şimdi Σ_12 Σ_22⁻¹ Σ_21 çarpımını yapalım: (1/27) [2, 1] [[4, -3], [-3, 9]] [2, 1]\' = (1/27) [5, 3] [2, 1]\' = (10 + 3)/27 = 13/27.',
          'Son adım: Σ_{11.2} = 1 - 13/27 = 14/27.'
        ],
        resultLatex: '\\Sigma_{11.2} = 1 - \\begin{bmatrix} 2 & 1 \\end{bmatrix}\\begin{bmatrix} 4/27 & -3/27 \\\\ -3/27 & 9/27 \\end{bmatrix}\\begin{bmatrix} 2 \\\\ 1 \\end{bmatrix} = 1 - \\frac{13}{27} = \\frac{14}{27}'
      }
    ]
  },

  // 4. ÖZDEĞER, ÖZVEKTÖR, KARESEL FORM VE TÜREV
  {
    id: 'konu-4-ozdeger-karesel-form-turev',
    group: 'Bölüm 1: Matrisler',
    shortTitle: '4. Özdeğer, Karesel Form ve Matris Türevi',
    title: '4. Özdeğer & Özvektör Bulma, Karesel Formlar (x\'Ax), Spektral Ayrışım ve Türev',
    pdfId: 'bolum1',
    pdfPage: 10,
    importance: 'Çok Kritik',
    summary: 'Özdeğer ve özvektör elle nasıl bulunur, karesel form (Q = x\'Ax) nasıl matrise çevrilir ve matristen nasıl polinoma açılır, pozitif tanımlılık ve vektör türevleri.',
    basics: {
      title: 'Sıfırdan Temel Anlatım: Özdeğer Bulma ve Karesel Form Açma',
      steps: [
        {
          heading: '1) Özdeğer (λ) Elle Nasıl Bulunur?',
          text: 'Bir A matrisinin sadece ana köşegen elemanlarından λ çıkarıp determinantını 0\'a eşitlersin: |A - λI| = 0. 2×2 bir matriste bu her zaman çok basit bir 2. derece denklem verir:\nλ² - İz(A)·λ + |A| = 0!\nSağlama kuralı: Bulduğun özdeğerlerin TOPLAMI matrisin izine (köşegen toplamına), ÇARPIMI ise determinantına eşit olmak zorundadır!',
          latex: 'A = \\begin{bmatrix} 2 & 3 \\\\ 3 & 5 \\end{bmatrix} \\implies \\lambda^2 - (2+5)\\lambda + (10-9) = \\lambda^2 - 7\\lambda + 1 = 0 \\implies \\lambda_1 = 6.85,\\; \\lambda_2 = 0.15'
        },
        {
          heading: '2) Özvektör (t) Nasıl Bulunur ve Normalize Edilir?',
          text: 'Bulduğun her λ değerini (A - λI)t = 0 denkleminde yerine koyup t_1 ve t_2 arasındaki oranı bulursun. Sonra vektörün boyu 1 olsun diye elemanları kareleri toplamının kareköküne bölersin (buna birimleştirme / normalleştirme denir).',
          latex: '(A - \\lambda_j I)t_j = 0, \\qquad \\text{Birim Özvektör: } e_j = \\frac{t_j}{\\sqrt{t_j\' t_j}}'
        },
        {
          heading: '3) Karesel Form (Q = x\'Ax) Nedir? Matristen Polinoma ve Polinomdan Matrise Geçiş!',
          text: 'Sınavda %100 karşımıza çıkan işlem! Simetrik bir A matrisi için Q = x\'Ax çarpımı 2. dereceden bir polinom verir:\n• MATRİSTEN POLİNOMA: Köşegen elemanlar (a_ii) doğrudan x_i²\'nin katsayısı olur. Köşegen dışı elemanların (a_ij) İKİ KATI ise x_i x_j çarpım teriminin katsayısı olur!\n• POLİNOMDAN MATRİSE: x_i² katsayılarını doğrudan köşegene yaz; x_i x_j çarpım katsayılarının YARISINI simetrik olarak köşegen dışına (a_ij ve a_ji) yaz!',
          latex: '\\begin{bmatrix} x_1 & x_2 \\end{bmatrix}\\begin{bmatrix} 2 & 3 \\\\ 3 & 5 \\end{bmatrix}\\begin{bmatrix} x_1 \\\\ x_2 \\end{bmatrix} = 2x_1^2 + (3+3)x_1x_2 + 5x_2^2 = 2x_1^2 + 6x_1x_2 + 5x_2^2'
        },
        {
          heading: '4) Pozitif Tanımlılık Nasıl Anlaşılır?',
          text: 'Bir simetrik A matrisinin (veya karesel formunun) Pozitif Tanımlı (A > 0) olması için iki eşdeğer yol vardır:\n1) Tüm özdeğerleri pozitif olmalıdır (λ_j > 0).\n2) Sol üstten büyüyen alt determinantların (öncü asıl minörlerin) hepsi pozitif olmalıdır: a_11 > 0, det(2×2) > 0, det(3×3) > 0.',
          latex: 'A > 0 \\iff \\forall \\lambda_j > 0 \\iff a_{11} > 0,\\; \\begin{vmatrix} a_{11} & a_{12} \\\\ a_{21} & a_{22} \\end{vmatrix} > 0,\\; |A| > 0'
        }
      ]
    },
    keyPoints: [
      'PDF Bölüm 1.2.11 — Hadamard Eşitsizliği: Pozitif tanımlı bir A matrisinin determinantı, köşegen elemanlarının çarpımından küçük veya eşittir: |A| ≤ ∏ a_jj.',
      'PDF Bölüm 1.2.12 — Spektral Ayrışım: Simetrik bir A matrisi, özdeğerleri (D_λ) ve dik özvektörler matrisi (T) cinsinden A = T D_λ T\' olarak çarpanlarına ayrılır.',
      'PDF Bölüm 1.2.14–1.2.15 — Vektör Türevleri ve Jakobiyen: ∂(a\'x)/∂x = a ve ∂(x\'Ax)/∂x = 2Ax. Doğrusal dönüşüm y = Ax için Jakobiyen |A|\'dır.'
    ],
    formulas: [
      {
        id: 'f-b1-eigen',
        label: 'Özdeğer Denklemi, İz ve Determinant Özdeşliği',
        latex: '|A - \\lambda I_p| = 0, \\quad \\text{İz}(A) = \\sum_{j=1}^{p} \\lambda_j, \\quad |A| = \\prod_{j=1}^{p} \\lambda_j',
        note: 'A⁻¹ matrisinin özdeğerleri 1/λ_j\'dir; özvektörleri ise A ile aynıdır.'
      },
      {
        id: 'f-b1-spectral',
        label: 'Spektral Ayrışım (A = T D_λ T\') ve Matris Kuvvetleri',
        latex: 'A = T D_\\lambda T\' = \\sum_{j=1}^{p} \\lambda_j t_j t_j\', \\quad A^n = T D_\\lambda^n T\', \\quad A^{-1} = T D_{1/\\lambda} T\'',
        note: 'T dik özvektörler matrisi (T\'T = I), D_λ özdeğerler köşegen matrisidir.'
      },
      {
        id: 'f-b1-deriv-jacobian',
        label: 'Vektör/Matris Türevleri ve Jakobiyen Kuralları',
        latex: '\\frac{\\partial (a\'x)}{\\partial x} = a, \\quad \\frac{\\partial (x\'Ax)}{\\partial x} = 2Ax, \\quad \\frac{\\partial \\ln|X|}{\\partial X} = X^{-1}, \\quad \\frac{\\partial \\text{İz}(X^{-1}A)}{\\partial X} = -X^{-1}AX^{-1}',
        note: 'MLE kestiricilerinin türetilmesinde ve yoğunluk fonksiyonundan ortalama vektörü bulmada kullanılır.'
      }
    ],
    examples: [
      {
        title: '3×3 Matrisin Özdeğerleri, Dik Özvektörleri ve Spektral Ayrışımı (PDF s. 66–67 Örnek 4)',
        problem: 'Σ⁻¹ = [[1, 2, 1], [2, 9, 3], [1, 3, 4]] matrisinin özdeğerlerini, dik T matrisini ve T\' Σ⁻¹ T = Λ eşitliğini gösteriniz.',
        steps: [
          'Karakteristik denklem |Σ⁻¹ - λI| = 0 açıldığında kökler: λ_1 = 10.909, λ_2 = 2.596, λ_3 = 0.495 bulunur.',
          'Sağlama: λ_1 + λ_2 + λ_3 = 10.909 + 2.596 + 0.495 = 14 = İz(Σ⁻¹) (1 + 9 + 4 = 14).',
          'Her λ_j için (Σ⁻¹ - λ_j I)t_j = 0 çözülüp birim uzunluğa normalize edildiğinde sütun vektörleri: t_1\' = [0.220, 0.883, 0.415], t_2\' = [0.026, -0.431, 0.902], t_3\' = [0.975, -0.188, -0.117].',
          'T = [t_1, t_2, t_3] matrisi diktir (T\'T = I_3) ve T\' Σ⁻¹ T = Köş(10.909, 2.596, 0.495) = Λ olur.'
        ],
        resultLatex: '\\Lambda = T\'\\Sigma^{-1}T = \\begin{bmatrix} 10.909 & 0 & 0 \\\\ 0 & 2.596 & 0 \\\\ 0 & 0 & 0.495 \\end{bmatrix}, \\quad \\text{İz}(\\Sigma^{-1}) = 14, \\quad |\\Sigma^{-1}| = 14'
      }
    ]
  },

  // 5. VERİ MATRİSİ, ORTALAMA, KOVARYANS (S) VE KORELASYON (R)
  {
    id: 'konu-5-ortalama-kovaryans-korelasyon',
    group: 'Bölüm 2: Çok Değişkenli Dağılımlar',
    shortTitle: '5. Ortalama (x̄), Kovaryans (S) ve Korelasyon (R)',
    title: '5. Veri Matrisi, Ortalama Vektörü (x̄), Kovaryans (S) ve Korelasyon (R) Hesabı',
    pdfId: 'bolum2',
    pdfPage: 1,
    importance: 'Çok Kritik',
    summary: 'Ham veri tablosundan ortalama vektörü x̄, örneklem kovaryans matrisi S (hocanın düzeltme listesindeki n çarpanıyla!) ve korelasyon matrisi R nasıl hesaplanır?',
    basics: {
      title: 'Sıfırdan Temel Anlatım: S ve R Matrisleri Adım Adım Nasıl Hesaplanır?',
      steps: [
        {
          heading: '1) Kovaryans (S) ve Korelasyon (R) Aslında Neyi Ölçer?',
          text: '• Varyans (s_ii): Bir değişkenin kendi ortalaması etrafındaki yayılımıdır (her zaman pozitiftir ve S matrisinin ana köşegeninde durur).\n• Kovaryans (s_ij): İki değişkenin birlikte nasıl değiştiğini ölçer (+ ise birlikte artarlar, - ise biri artarken diğeri azalır).\n• Korelasyon (r_ij): Kovaryansın birimden arındırılıp -1 ile +1 arasına sıkıştırılmış halidir: r_ij = s_ij / √(s_ii · s_jj).',
          latex: 'S = \\begin{bmatrix} s_{11} & s_{12} \\\\ s_{21} & s_{22} \\end{bmatrix} \\xrightarrow{r_{ij} = \\frac{s_{ij}}{\\sqrt{s_{ii}s_{jj}}}} R = \\begin{bmatrix} 1 & r_{12} \\\\ r_{21} & 1 \\end{bmatrix}'
        },
        {
          heading: '2) Ham Veriden S Kovaryans Matrisi Bulmanın 4 Adımı (Sınav Kalıbı!)',
          text: 'Elinde p değişkenli ve n gözlemli bir veri tablosu olduğunda:\nAdım 1: Her değişkenin aritmetik ortalamasını bulup x̄ vektörünü yaz.\nAdım 2: Kareler ve çapraz çarpımlar matrisi XX\' (veya X\'X) matrisini hesapla.\nAdım 3: Ortalamaların dış çarpımını gözlem sayısı n ile çarp: n·x̄·x̄\'. (HOCANIN DÜZELTME LİSTESİ: Kitapta n unutulmuş, sen ASLA unutma!).\nAdım 4: Farkı alıp (n-1)\'e böl: S = [1/(n-1)] (XX\' - n·x̄·x̄\').',
          latex: 'A = XX\' - n\\bar{x}\\bar{x}\', \\qquad S = \\frac{1}{n-1}A'
        },
        {
          heading: '3) S Matrisinden R Korelasyon Matrisine Geçiş (R = D⁻¹ S D⁻¹)',
          text: 'S matrisinin köşegenindeki varyansların karekökünü (yani standart sapmaları √s_ii) köşegene yazarak D matrisini kurarsın. D⁻¹ ise köşegende 1/√s_ii olan matristir. R = D⁻¹ S D⁻¹ çarpımı aslında her s_ij elemanını √(s_ii · s_jj)\'ye bölmek demektir!',
          latex: 'D = \\text{Köş}(\\sqrt{s_{11}}, \\dots, \\sqrt{s_{pp}}), \\quad D^{-1} = \\text{Köş}(1/\\sqrt{s_{11}}, \\dots, 1/\\sqrt{s_{pp}}), \\quad R = D^{-1}SD^{-1}'
        }
      ]
    },
    keyPoints: [
      'PDF s. 37–39: Tatlıdil kitabında X veri matrisi p×n boyutlu (satırlar p değişken, sütunlar n gözlem) tanımlandığı için XX\' (p×p) yazılır. Eğer X matrisini n×p (satırlar gözlem, sütunlar değişken) yazarsan formül X\'X - n x̄ x̄\' olur; ikisi de birebir aynı p×p matrisi verir.',
      'Hoca\'nın Yanlış Düzeltme Listesi (s. 39, 40, 41, 49): Kitaptaki S = [1/(n-1)](XX\' - x̄x̄\') formülü YANLIŞTIR; doğrusu S = [1/(n-1)](XX\' - n x̄x̄\') dir.',
      'R matrisinin köşegen elemanları her zaman 1\'dir, dolayısıyla İz(R) = p (değişken sayısı) olur.'
    ],
    formulas: [
      {
        id: 'f-errata-s',
        label: 'Düzeltilmiş Örneklem Kovaryans Matrisi (S)',
        latex: 'S = \\frac{1}{n-1}\\sum_{i=1}^{n}(x_i - \\bar{x})(x_i - \\bar{x})\' = \\frac{1}{n-1}\\left[XX\' - n\\bar{x}\\bar{x}\'\\right] = \\frac{1}{n-1}A',
        note: 'Sınavda n çarpanını unutmak tüm S ve R matrisini hatalı çıkarır!'
      },
      {
        id: 'f-b2-corr',
        label: 'Örneklem Korelasyon (İlişki) Matrisi (R)',
        latex: 'R = D^{-1}SD^{-1}, \\quad D = \\text{Köş}\\left(\\sqrt{s_{11}}, \\sqrt{s_{22}}, \\dots, \\sqrt{s_{pp}}\\right), \\quad r_{ij} = \\frac{s_{ij}}{\\sqrt{s_{ii}s_{jj}}}',
        note: 'Eğer R ve D biliniyorsa kovaryans matrisi S = D R D formülüyle geri elde edilir.'
      }
    ],
    examples: [
      {
        title: 'PDF s. 40 Örnek 1 (Hoca\'nın Düzeltme Listesindeki Tam Çözüm)',
        problem: 'p = 3 değişken ve n = 4 birim için X_(3×4) = [[3, 2, 4, 3], [2, 1, 3, 2], [4, 4, 3, 5]] veri matrisi verilmiştir. x̄, S, D⁻¹ ve R matrislerini doğru formülle bulunuz.',
        steps: [
          'Satır ortalamaları: x̄_1 = (3+2+4+3)/4 = 3, x̄_2 = (2+1+3+2)/4 = 2, x̄_3 = (4+4+3+5)/4 = 4 ⇒ x̄\' = [3, 2, 4].',
          'XX\' çarpımı: [[38, 25, 47], [25, 18, 31], [47, 31, 66]].',
          'n x̄ x̄\' = 4 × [3, 2, 4]\'[3, 2, 4] = 4 × [[9, 6, 12], [6, 4, 8], [12, 8, 16]] = [[36, 24, 48], [24, 16, 32], [48, 32, 64]].',
          'A = XX\' - 4 x̄ x̄\' = [[2, 1, -1], [1, 2, -1], [-1, -1, 2]] ⇒ S = (1/3) A = [[0.66, 0.33, -0.33], [0.33, 0.66, -0.33], [-0.33, -0.33, 0.66]].',
          'D = Köş(√0.66, √0.66, √0.66) = Köş(0.81, 0.81, 0.81) ve D⁻¹ = Köş(1.23, 1.23, 1.23).',
          'R = D⁻¹ S D⁻¹: r_12 = 0.33 / 0.66 = 0.50, r_13 = -0.33 / 0.66 = -0.50, r_23 = -0.50.'
        ],
        resultLatex: 'S = \\begin{bmatrix} 0.66 & 0.33 & -0.33 \\\\ 0.33 & 0.66 & -0.33 \\\\ -0.33 & -0.33 & 0.66 \\end{bmatrix}, \\qquad R = \\begin{bmatrix} 1.00 & 0.50 & -0.50 \\\\ 0.50 & 1.00 & -0.50 \\\\ -0.50 & -0.50 & 1.00 \\end{bmatrix}'
      }
    ]
  },

  // 6. ÇOK DEĞİŞKENLİ DAĞILIMLAR VE JAKOBİYEN
  {
    id: 'konu-6-dagilimlar-ve-jakobiyen',
    group: 'Bölüm 2: Çok Değişkenli Dağılımlar',
    shortTitle: '6. Bileşik/Koşullu Dağılım ve Jakobiyen',
    title: '6. Bileşik, Marjinal, Koşullu Yoğunluk Fonksiyonları ve Jakobiyen Dönüşümü',
    pdfId: 'bolum2',
    pdfPage: 5,
    importance: 'Yüksek',
    summary: 'PDF Bölüm 2.3: Bileşik yoğunluk f(x_1, x_2), marjinal yoğunluk bulma, koşullu yoğunluk f(x_1 | x_2), bağımsızlık kontrolü ve değişken değiştirmede Jakobiyen.',
    basics: {
      title: 'Sıfırdan Temel Anlatım: Marjinal, Koşullu Yoğunluk ve Jakobiyen',
      steps: [
        {
          heading: '1) Bileşik Yoğunluktan Marjinal Yoğunluk Nasıl Bulunur?',
          text: 'İki değişkenli f(x_1, x_2) yoğunluk fonksiyonundan sadece x_1\'in marjinal yoğunluğu f_1(x_1) istenirse, İSTENMEYEN değişken olan x_2\'ye göre (tanım sınırları boyunca) integral alırsın!',
          latex: 'f_1(x_1) = \\int_{-\\infty}^{\\infty} f(x_1, x_2)\\,dx_2, \\qquad f_2(x_2) = \\int_{-\\infty}^{\\infty} f(x_1, x_2)\\,dx_1'
        },
        {
          heading: '2) Koşullu Yoğunluk ve Bağımsızlık Nasıl Kontrol Edilir?',
          text: '• Koşullu yoğunluk: f(x_1 | x_2) = f(x_1, x_2) / f_2(x_2) (Bileşik yoğunluğu, bilinen değişkenin marjinaline böl!).\n• Bağımsızlık: Eğer f(x_1, x_2) = f_1(x_1) · f_2(x_2) eşitliği sağlanıyorsa değişkenler istatistiksel olarak bağımsızdır.',
          latex: 'f(x_1 \\mid x_2) = \\frac{f(x_1, x_2)}{f_2(x_2)}, \\qquad \\text{Bağımsızlık: } f(x_1, x_2) = f_1(x_1)f_2(x_2)'
        },
        {
          heading: '3) Değişken Değiştirmede Jakobiyen (|J|) Nasıl Hesaplanır?',
          text: '(x_1, x_2) değişkenlerinden yeni (y_1, y_2) değişkenlerine geçerken:\n1) Önce eski değişkenleri yeniler cinsinden yalnız bırak: x_1(y_1, y_2) ve x_2(y_1, y_2).\n2) Kısmi türevlerin determinantı olan Jakobiyen J = det(∂x_i / ∂y_j) değerini bul.\n3) Yeni yoğunluk: g(y_1, y_2) = f(x_1(y), x_2(y)) · |J|.',
          latex: 'J = \\begin{vmatrix} \\frac{\\partial x_1}{\\partial y_1} & \\frac{\\partial x_1}{\\partial y_2} \\\\ \\frac{\\partial x_2}{\\partial y_1} & \\frac{\\partial x_2}{\\partial y_2} \\end{vmatrix}, \\qquad g(y_1, y_2) = f\\left(x_1(y), x_2(y)\\right)\\cdot |J|'
        }
      ]
    },
    keyPoints: [
      'PDF s. 44–46: Bileşik yoğunluk fonksiyonunun tüm tanım aralığı üzerindeki katlı integrali 1\'e eşittir (bu özellik f(x) içindeki bilinmeyen k sabitini bulmak için kullanılır).',
      'PDF s. 49 Soru 4 Düzeltmesi: W(z) = 4z - z² - 3.',
      'PDF s. 50 Soru 7 Düzeltmesi: Kutupsal koordinat dönüşümünde y_2 = arctan(x_2 / x_1).'
    ],
    formulas: [
      {
        id: 'f-b2-pdf-cdf',
        label: 'Marjinal, Koşullu Yoğunluk ve Bağımsızlık',
        latex: 'f_1(x_1) = \\int f(x_1, x_2)\\,dx_2, \\quad f(x_1 \\mid x_2) = \\frac{f(x_1, x_2)}{f_2(x_2)}, \\quad f(x_1, x_2) = f_1(x_1)f_2(x_2) \\iff \\text{Bağımsız}',
        note: 'Bağımsız değişkenlerin kovaryansı 0\'dır: E(x_1 x_2) = E(x_1)E(x_2) ⇒ Kov(x_1, x_2) = 0.'
      },
      {
        id: 'f-b2-jacobian',
        label: 'Çok Değişkenli Jakobiyen Dönüşümü',
        latex: 'g(y_1, \\dots, y_p) = f\\left(x_1(y), \\dots, x_p(y)\\right)\\cdot |J|, \\quad J = \\left|\\frac{\\partial(x_1, \\dots, x_p)}{\\partial(y_1, \\dots, y_p)}\\right|',
        note: 'Doğrusal dönüşüm y = Ax için x = A⁻¹y olduğundan |J| = |A|⁻¹ olur.'
      }
    ],
    examples: [
      {
        title: 'PDF s. 50 Soru 7: Kutupsal Dönüşüm ve Jakobiyen Çözümü (Hoca Düzeltmeli)',
        problem: 'f(x_1, x_2) = (1/2π) exp(-(x_1² + x_2²)/2) yoğunluk fonksiyonunda x_1 = y_1 cos(y_2) ve x_2 = y_1 sin(y_2) dönüşümü ile g(y_1, y_2) yoğunluğunu bulunuz.',
        steps: [
          'Ters dönüşüm: x_1² + x_2² = y_1²(cos²y_2 + sin²y_2) = y_1² ⇒ y_1 = √(x_1² + x_2²) ve y_2 = arctan(x_2 / x_1).',
          'Jakobiyen determinantı: J = det([[cos y_2, -y_1 sin y_2], [sin y_2, y_1 cos y_2]]) = y_1 cos²y_2 + y_1 sin²y_2 = y_1.',
          'Fonksiyonda yerine koyarsak: g(y_1, y_2) = (1/2π) y_1 exp(-y_1² / 2), (0 < y_1 < ∞, 0 < y_2 < 2π).'
        ],
        resultLatex: '|J| = y_1, \\qquad g(y_1, y_2) = \\frac{y_1}{2\\pi}e^{-y_1^2/2}, \\qquad y_2 = \\arctan\\left(\\frac{x_2}{x_1}\\right)'
      }
    ]
  },

  // 7. ÇOK DEĞİŞKENLİ NORMAL DAĞILIM VE MLE
  {
    id: 'konu-7-normal-dagilim-ve-mle',
    group: 'Bölüm 3: Çok Değişkenli Normal Dağılım',
    shortTitle: '7. Çok Değişkenli Normal Dağılım & MLE',
    title: '7. Çok Değişkenli Normal Dağılım N_p(μ, Σ), Moment Türeten Fonksiyon ve MLE',
    pdfId: 'bolum3',
    pdfPage: 1,
    importance: 'Çok Kritik',
    summary: 'Tek değişkenli normal dağılımdan çok değişkenli normal dağılıma geçiş, yoğunluk fonksiyonu yazma, moment türeten fonksiyon ve MLE kestiricileri.',
    basics: {
      title: 'Sıfırdan Temel Anlatım: Tek Değişkenliden Çok Değişkenli Normal Dağılıma Geçiş',
      steps: [
        {
          heading: '1) Formülü Ezberlemeden Mantığını Kurma',
          text: 'Tek değişkenli normal dağılımda: (x - μ)² / σ² = (x - μ)(σ²)⁻¹(x - μ) vardı. Çok değişkenlide:\n• x ve μ birer p×1 vektör olur.\n• σ² varyansının yerini p×p boyutlu Σ kovaryans matrisi alır.\n• Katsayıdaki √(2π)σ yerine (2π)^(p/2) |Σ|^(1/2) gelir.\n• Üstel kısımdaki (x - μ)² / σ² yerine Q = (x - μ)\' Σ⁻¹ (x - μ) karesel formu (Mahalanobis uzaklığı karesi) gelir!',
          latex: 'f(x) = \\frac{1}{(2\\pi)^{p/2}|\\Sigma|^{1/2}} \\exp\\left[-\\frac{1}{2}(x-\\mu)\'\\Sigma^{-1}(x-\\mu)\\right]'
        },
        {
          heading: '2) Normal Dağılımda Kovaryans = 0 ise Tam Bağımsızlık Vardır!',
          text: 'Normalde iki değişkenin kovaryansının 0 olması bağımsız olduklarını kanıtlamaz. AMA değişkenler çok değişkenli normal dağılıyorsa: σ_ij = 0 ⇔ x_i ve x_j TAMAMEN BAĞIMSIZDIR!',
          latex: 'x \\sim N_p(\\mu, \\Sigma) \\text{ için } \\sigma_{ij} = 0 \\iff x_i \\text{ ve } x_j \\text{ bağımsızdır}'
        },
        {
          heading: '3) Parametre Sayısı Neden p(p+3)/2\'dir?',
          text: 'p değişkenli normal dağılımda: p tane ortalama (μ_i), p tane varyans (σ_ii) ve simetrik olduğu için köşegenin üst tarafında p(p-1)/2 tane kovaryans (σ_ij) vardır. Hepsini toplarsak: p + p + p(p-1)/2 = p(p+3)/2 tane parametre vardır.',
          latex: '\\text{Parametre Sayısı} = p + p + \\frac{p(p-1)}{2} = \\frac{p(p+3)}{2}'
        }
      ]
    },
    keyPoints: [
      'PDF Bölüm 3.1–3.2: Karakteristik fonksiyon φ(t) = exp(it\'μ - (1/2)t\'Σt) ve Moment Türeten Fonksiyon M_x(t) = exp(t\'μ + (1/2)t\'Σt).',
      'M_x(t) fonksiyonunun t\'ye göre 1. türevinde t=0 konulursa E(x) = μ; 2. türevinde t=0 konulursa E(xx\') = Σ + μμ\' ⇒ Var(x) = Σ elde edilir.',
      'PDF Bölüm 3.3 — En Çok Olabilirlik Kestiricileri (MLE): μ̂ = x̄ (yansızdır), Σ̂ = (1/n)∑(x_i-x̄)(x_i-x̄)\' (yanlıdır). Yansız kovaryans kestiricisi S = [n/(n-1)]Σ̂ olur.'
    ],
    formulas: [
      {
        id: 'f-b3-pdf',
        label: 'Çok Değişkenli Normal Dağılım O.Y.F.',
        latex: 'f(x) = \\frac{1}{(2\\pi)^{p/2}|\\Sigma|^{1/2}} \\exp\\left[-\\frac{1}{2}(x-\\mu)\'\\Sigma^{-1}(x-\\mu)\\right]',
        note: 'p = 2 için |Σ| = σ_1² σ_2² (1 - ρ²) olur.'
      },
      {
        id: 'f-b3-mgf',
        label: 'Moment Türeten Fonksiyon M_x(t) ve Karakteristik Fonksiyon φ(t)',
        latex: 'M_x(t) = \\exp\\left(t\'\\mu + \\frac{1}{2}t\'\\Sigma t\\right), \\qquad \\phi(t) = \\exp\\left(it\'\\mu - \\frac{1}{2}t\'\\Sigma t\\right)',
        note: 't=0 noktasında ∂M_x(t)/∂t = μ ve ∂²M_x(t)/(∂t∂t\') - μμ\' = Σ.'
      },
      {
        id: 'f-b3-mle',
        label: 'MLE Kestiricileri (μ̂ ve Σ̂)',
        latex: '\\hat{\\mu} = \\bar{x} = \\frac{1}{n}\\sum_{i=1}^{n}x_i, \\qquad \\hat{\\Sigma} = \\frac{1}{n}\\sum_{i=1}^{n}(x_i-\\bar{x})(x_i-\\bar{x})\' = \\frac{n-1}{n}S',
        note: 'Σ̂ yanlı, S ise yansız kestiricidir: S = [n/(n-1)] Σ̂.'
      }
    ],
    examples: [
      {
        title: 'PDF s. 66 Örnek 3: μ ve Σ Verildiğinde Yoğunluk Fonksiyonunu Yazma',
        problem: 'x\' = (x_1, x_2) için μ\' = [1, 3] ve Σ = [[2, -3], [-3, 5]] verilmiştir. f(x_1, x_2) yoğunluk fonksiyonunu açık polinom halinde bulunuz.',
        steps: [
          'Önce determinant ve ters: |Σ| = 10 - 9 = 1 ve Σ⁻¹ = [[5, 3], [3, 2]].',
          'Karesel form Q = [x_1 - 1, x_2 - 3] [[5, 3], [3, 2]] [x_1 - 1, x_2 - 3]\'.',
          'Karesel form kuralıyla açalım: Q = 5(x_1 - 1)² + 2(3)(x_1 - 1)(x_2 - 3) + 2(x_2 - 3)² = 5x_1² + 2x_2² + 6x_1 x_2 - 28x_1 - 18x_2 + 41.',
          'Katsayı: 1 / [(2π)^(2/2) √1] = 1 / (2π).',
          'Sonuç: f(x) = [1/(2π)] exp[-(5x_1² + 2x_2² + 6x_1 x_2 - 28x_1 - 18x_2 + 41)/2].'
        ],
        resultLatex: 'f(x_1, x_2) = \\frac{1}{2\\pi}\\exp\\left[-\\frac{1}{2}\\left(5x_1^2 + 2x_2^2 + 6x_1x_2 - 28x_1 - 18x_2 + 41\\right)\\right]'
      }
    ]
  },

  // 8. MARJİNAL VE KOŞULLU NORMAL DAĞILIM
  {
    id: 'konu-8-marjinal-ve-kosullu-normal',
    group: 'Bölüm 3: Çok Değişkenli Normal Dağılım',
    shortTitle: '8. Marjinal ve Koşullu Normal Dağılım',
    title: '8. Marjinal Normal Dağılım ve Koşullu Normal Dağılım (x_1 | x_2 = a)',
    pdfId: 'bolum3',
    pdfPage: 11,
    importance: 'Çok Kritik',
    summary: 'Sınavda kesin çıkan konu: Alt vektörlerin marjinal dağılımı ve x_2 = a verildiğinde x_1\'in koşullu ortalama vektörü (θ) ile koşullu kovaryans matrisi (Σ_{11.2}).',
    basics: {
      title: 'Sıfırdan Temel Anlatım: Marjinal ve Koşullu Dağılım Nasıl Bulunur?',
      steps: [
        {
          heading: '1) Marjinal Normal Dağılım (İntegral Almadan Doğrudan Seç!)',
          text: 'Çok değişkenli normal dağılımın en harika özelliği: Alt değişkenlerin marjinal dağılımını bulmak için integral almana GEREK YOKTUR! Sadece ilgilendiğin değişkenlerin kendi ortalamalarını (μ_1) ve kendi kovaryans bloğunu (Σ_11) çekip alırsın: x_1 ~ N_q(μ_1, Σ_11).',
          latex: 'x = \\begin{bmatrix} x_1 \\\\ x_2 \\end{bmatrix} \\sim N_p\\left(\\begin{bmatrix} \\mu_1 \\\\ \\mu_2 \\end{bmatrix}, \\begin{bmatrix} \\Sigma_{11} & \\Sigma_{12} \\\\ \\Sigma_{21} & \\Sigma_{22} \\end{bmatrix}\\right) \\implies x_1 \\sim N_q(\\mu_1, \\Sigma_{11})'
        },
        {
          heading: '2) Koşullu Normal Dağılım (x_1 | x_2 = a) Nasıl Hesaplanır?',
          text: 'x_2 alt vektörünün a gibi bilinen bir sayısal değere eşit olduğu söylendiğinde (örneğin x_3 = -1 iken), x_1\'in dağılımı yine normaldir ama ortalaması ve kovaryansı güncellenir:\n• Koşullu Ortalama (θ): μ_1 + Σ_12 Σ_22⁻¹ (a - μ_2).\n• Koşullu Kovaryans (Σ_{11.2}): Σ_11 - Σ_12 Σ_22⁻¹ Σ_21.',
          latex: '\\theta = \\mu_1 + \\Sigma_{12}\\Sigma_{22}^{-1}(a - \\mu_2), \\qquad \\Sigma_{11.2} = \\Sigma_{11} - \\Sigma_{12}\\Sigma_{22}^{-1}\\Sigma_{21}'
        },
        {
          heading: '3) Çok Önemli Sınav Kısayolu: Σ⁻¹ Verilmişse Ne Yapılır?',
          text: 'Bazı sorularda (PDF s. 66–73 Örnek 4 gibi) hem Σ hem Σ⁻¹ verilir:\n• Koşullu yoğunluk fonksiyonunun üstel kısmında (Σ_{11.2})⁻¹ gerekir. Uzun uzun Σ_{11.2}\'nin tersini alma! Çünkü (Σ_{11.2})⁻¹ doğrudan Σ⁻¹ matrisinin üst sol bloğu olan Σ^{11} matrisine eşittir!\n• Marjinal yoğunlukta ise Σ_11⁻¹ = Σ^{11} - Σ^{12}(Σ^{22})⁻¹Σ^{21} kullanılır.',
          latex: '\\Sigma_{11.2}^{-1} = \\Sigma^{11}, \\qquad \\Sigma_{11}^{-1} = \\Sigma^{11} - \\Sigma^{12}(\\Sigma^{22})^{-1}\\Sigma^{21}'
        }
      ]
    },
    keyPoints: [
      'PDF Bölüm 3.5: θ = μ_1 + Σ_12 Σ_22⁻¹ (a - μ_2) ifadesindeki B = Σ_12 Σ_22⁻¹ matrisine REGRESYON KATSAYILARI MATRİSİ denir.',
      'Σ_{11.2} matrisine KISMİ VARYANS-KOVARYANS MATRİSİ denir ve verilen x_2 = a değerinden tamamen bağımsızdır.',
      'Eğer x_1 ve x_2 bağımsızsa (Σ_12 = 0), koşullu ortalama θ = μ_1 ve koşullu kovaryans Σ_{11.2} = Σ_11 olur (yani koşullu dağılım marjinal dağılıma eşit olur).'
    ],
    formulas: [
      {
        id: 'f-b3-cond-dist',
        label: 'Koşullu Normal Dağılım (x_1 | x_2 = a)',
        latex: 'x_1 \\mid x_2 = a \\sim N_q(\\theta,\\; \\Sigma_{11.2}), \\quad \\theta = \\mu_1 + \\Sigma_{12}\\Sigma_{22}^{-1}(a - \\mu_2), \\quad \\Sigma_{11.2} = \\Sigma_{11} - \\Sigma_{12}\\Sigma_{22}^{-1}\\Sigma_{21}',
        note: 'Koşullu yoğunlukta üstel kısımdaki ters matris: (Σ_{11.2})⁻¹ = Σ^{11}.'
      }
    ],
    examples: [
      {
        title: 'PDF s. 72–73 Örnek 4: x_3 = -1 Verildiğinde (x_1, x_2) Koşullu Yoğunluğu',
        problem: 'μ\' = [1, 0, -2], Σ = [[1.929, -0.357, -0.214], [-0.357, 0.214, -0.071], [-0.214, -0.071, 0.357]] ve Σ⁻¹ = [[1, 2, 1], [2, 9, 3], [1, 3, 4]] iken x_3 = -1 koşulu altında (x_1, x_2)\'nin koşullu yoğunluk fonksiyonunu bulunuz.',
        steps: [
          'Alt bloklar: μ_1 = [1, 0]\', μ_2 = -2, a = -1, Σ_12 = [-0.214, -0.071]\' ve Σ_22 = 0.357.',
          'Koşullu ortalama: θ = [1, 0]\' + [-0.214, -0.071]\' (1/0.357)(-1 - (-2)) = [1 - 0.600, 0 - 0.199]\' = [0.400, -0.199]\'.',
          'Koşullu kovaryans Σ_{11.2} = [[1.929, -0.357], [-0.357, 0.214]] - (1/0.357)[-0.214, -0.071]\'[-0.214, -0.071] = [[1.81, -0.40], [-0.40, 0.20]] ve |Σ_{11.2}| = 0.202.',
          'Üstel kısımdaki ters matris Σ_{11.2}⁻¹ doğrudan Σ⁻¹\'in üst sol 2×2 bloğu olan Σ^{11} = [[1, 2], [2, 9]] matrisidir.',
          'Yerine yazılırsa f(x_1, x_2 | x_3 = -1) = (1 / 0.9π) exp[-(1/2)(x_1² + 9x_2² + 4x_1 x_2 + 2x_2 + 0.2)] elde edilir.'
        ],
        resultLatex: '\\theta = \\begin{bmatrix} 0.400 \\\\ -0.199 \\end{bmatrix}, \\quad \\Sigma_{11.2} = \\begin{bmatrix} 1.81 & -0.40 \\\\ -0.40 & 0.20 \\end{bmatrix}, \\quad \\Sigma_{11.2}^{-1} = \\Sigma^{11} = \\begin{bmatrix} 1 & 2 \\\\ 2 & 9 \\end{bmatrix}'
      }
    ]
  },

  // 9. KISMİ VE ÇOKLU KORELASYON
  {
    id: 'konu-9-kismi-ve-coklu-korelasyon',
    group: 'Bölüm 3: Çok Değişkenli Normal Dağılım',
    shortTitle: '9. Kısmi ve Çoklu Korelasyon',
    title: '9. Kısmi Korelasyon Matrisi (R_{11.2}) ve Çoklu Belirtme Katsayısı (R²)',
    pdfId: 'bolum3',
    pdfPage: 18,
    importance: 'Çok Kritik',
    summary: 'Üçüncü bir değişken sabit tutulduğunda kısmi korelasyon (ρ_{12.3}) nasıl bulunur, bir değişken ile diğer değişkenler kümesi arasındaki çoklu korelasyon (ρ_{y.x2}) nasıl hesaplanır?',
    basics: {
      title: 'Sıfırdan Temel Anlatım: Kısmi Korelasyon vs. Çoklu Korelasyon Farkı',
      steps: [
        {
          heading: '1) Kısmi Korelasyon (R_{11.2}) Nedir ve Nasıl Bulunur?',
          text: 'x_2 değişkenlerinin etkisi SABİT TUTULDUĞUNDA (ortadan kaldırıldığında), x_1 grubundaki değişkenlerin kendi aralarındaki net korelasyona "kısmi korelasyon" denir.\nNasıl bulunur? Bir önceki konuda bulduğun Σ_{11.2} kısmi kovaryans matrisini tıpkı normal korelasyon matrisi bulur gibi standartlaştırırsın: Her elemanı köşegenlerin karekök çarpımına bölersin (R_{11.2} = K^{-1/2} Σ_{11.2} K^{-1/2}).',
          latex: 'R_{11.2} = K^{-1/2}\\Sigma_{11.2}K^{-1/2}, \\qquad \\rho_{12.3} = \\frac{\\rho_{12} - \\rho_{13}\\rho_{23}}{\\sqrt{(1-\\rho_{13}^2)(1-\\rho_{23}^2)}}'
        },
        {
          heading: '2) Çoklu Korelasyon (ρ_{y.x2}) ve Çoklu Belirtme Katsayısı (ρ²_{y.x2}) Nedir?',
          text: 'Tek bir bağımlı değişken y (yani x_1) ile diğer tüm açıklayıcı değişkenler vektörü x_2 arasındaki ilişkinin gücünü gösterir.\n• Σ_12 Σ_22⁻¹ Σ_21 skaler sayısı, regresyonun açıkladığı varyanstır.\n• Bunu y\'nin toplam varyansı σ_11\'e bölersen ÇOKLU BELİRTME KATSAYISI (R² = ρ²_{y.x2}) çıkar!\n• Karekökünü alırsan ÇOKLU KORELASYON KATSAYISI (ρ_{y.x2}) çıkar.',
          latex: '\\rho_{y.x_2}^2 = \\frac{\\Sigma_{12}\\Sigma_{22}^{-1}\\Sigma_{21}}{\\sigma_{11}}, \\qquad \\sigma_{11.2} = \\sigma_{11}\\left(1 - \\rho_{y.x_2}^2\\right)'
        }
      ]
    },
    keyPoints: [
      'Koşullu varyans σ_{11.2} = σ_11 - Σ_12 Σ_22⁻¹ Σ_21 = σ_11(1 - ρ²_{y.x2}) olduğu için her zaman marjinal varyans σ_11\'den küçük veya eşittir.',
      '0 ≤ ρ²_{y.x2} ≤ 1 aralığındadır; 1\'e yaklaştıkça x_2 değişkenlerinin y\'yi açıklama gücü artar.'
    ],
    formulas: [
      {
        id: 'f-b3-partial-corr',
        label: 'Kısmi Korelasyon Matrisi ve Katsayısı',
        latex: 'R_{11.2} = K^{-1/2}\\Sigma_{11.2}K^{-1/2}, \\qquad \\rho_{12.3} = \\frac{\\rho_{12} - \\rho_{13}\\rho_{23}}{\\sqrt{(1-\\rho_{13}^2)(1-\\rho_{23}^2)}}',
        note: 'K matrisi, Σ_{11.2} kısmi kovaryans matrisinin yalnızca köşegen elemanlarından oluşan köşegen matristir.'
      },
      {
        id: 'f-b3-mult-corr',
        label: 'Çoklu Korelasyon ve Çoklu Belirtme Katsayısı',
        latex: '\\rho_{y.x_2} = \\frac{\\left(\\Sigma_{12}\\Sigma_{22}^{-1}\\Sigma_{21}\\right)^{1/2}}{\\sigma_{11}^{1/2}}, \\qquad \\rho_{y.x_2}^2 = \\frac{\\Sigma_{12}\\Sigma_{22}^{-1}\\Sigma_{21}}{\\sigma_{11}}, \\qquad \\sigma_{11.2} = \\sigma_{11}\\left(1 - \\rho_{y.x_2}^2\\right)',
        note: 'PDF Bölüm 3.6 (s. 74–76).'
      }
    ],
    examples: [
      {
        title: 'PDF s. 74–76 Örnek 2: Çoklu Korelasyon ve Koşullu Varyans Hesabı',
        problem: 'x_1 = (x_1), x_2\' = (x_2, x_3) ve Σ = [[1, 2, 1], [2, 9, 3], [1, 3, 4]] verildiğinde σ_{11.2}, ρ_{x1.x2} ve ρ²_{x1.x2} değerlerini bulunuz.',
        steps: [
          'σ_11 = 1, Σ_12 = [2, 1], Σ_22 = [[9, 3], [3, 4]] ve Σ_22⁻¹ = (1/27)[[4, -3], [-3, 9]].',
          'Açıklanan varyans: Σ_12 Σ_22⁻¹ Σ_21 = [2, 1] [[4/27, -3/27], [-3/27, 9/27]] [2, 1]\' = 13/27.',
          'Koşullu varyans: σ_{11.2} = 1 - 13/27 = 14/27.',
          'Çoklu belirtme katsayısı: ρ²_{x1.x2} = (13/27) / 1 = 13/27.',
          'Çoklu korelasyon katsayısı: ρ_{x1.x2} = √(13/27).'
        ],
        resultLatex: '\\sigma_{11.2} = \\frac{14}{27}, \\qquad \\rho_{x_1\\cdot x_2}^2 = \\frac{13}{27}, \\qquad \\rho_{x_1\\cdot x_2} = \\sqrt{\\frac{13}{27}}'
      }
    ]
  },

  // 10. DOĞRUSAL BAĞINTILAR, PARAMETRE BULMA VE GÜVEN ELİPSOİDİ
  {
    id: 'konu-10-parametre-bulma-ve-elipsoid',
    group: 'Bölüm 3: Çok Değişkenli Normal Dağılım',
    shortTitle: '10. O.Y.F.\'den μ, Σ Bulma & Güven Elipsoidi',
    title: '10. Doğrusal Bağıntılar (y = H\'x), Yoğunluktan μ ve Σ Bulma ve Güven Elipsoidi',
    pdfId: 'bolum3',
    pdfPage: 26,
    importance: 'Çok Kritik',
    summary: 'Doğrusal dönüşümlerin dağılımı, açık verilmiş f(x) = k exp(-Q/2) fonksiyonundan türev alarak μ ve Σ bulma ve bir noktanın güven elipsoidi içinde olup olmadığını test etme.',
    basics: {
      title: 'Sıfırdan Temel Anlatım: Açık Denklemden μ ve Σ Nasıl Çıkarılır?',
      steps: [
        {
          heading: '1) Doğrusal Kombinasyonların Dağılımı (y = H\'x)',
          text: 'Normal dağılan değişkenlerin herhangi bir doğrusal toplamı veya dönüşümü de NORMAL dağılır! Eğer x ~ N_p(μ, Σ) ise y = H\'x dönüşümünün:\n• Yeni ortalaması: E(y) = H\'μ\n• Yeni kovaryansı: Var(y) = H\' Σ H (Dikkat: Sağdan H ile, soldan H\' ile çarpılır!).',
          latex: 'x \\sim N_p(\\mu, \\Sigma) \\implies y = H\'x \\sim N_k(H\'\\mu,\\; H\'\\Sigma H)'
        },
        {
          heading: '2) Yoğunluk Fonksiyonu f(x) = k exp(-Q/2) Verildiğinde μ ve Σ Bulma (3 Adım)',
          text: 'Sınavda e^(-Q/2) içindeki Q polinomu açık olarak verilir (örneğin Q = 2x_1² + 6x_1x_2 + 5x_2² + 4x_1 + 2x_2 + 10) ve μ ile Σ istenir:\n• Adım 1 (Σ⁻¹ Bulma): x_i² katsayılarını köşegene, x_i x_j çarpım katsayılarının YARISINI köşegen dışına yazarak Σ⁻¹ matrisini kur!\n• Adım 2 (Σ Bulma): Kurduğun Σ⁻¹ matrisinin tersini al ⇒ Σ = (Σ⁻¹)⁻¹.\n• Adım 3 (μ Bulma): Q polinomunun her bir x_i\'ye göre kısmi türevini alıp 0\'a eşitle (∂Q/∂x_i = 0). Çıkan denklem sistemini çözdüğünde bulduğun (x_1, x_2) değerleri doğrudan μ ortalama vektörüdür!',
          latex: '\\sigma^{ii} = \\text{Katsayı}(x_i^2), \\quad \\sigma^{ij} = \\frac{1}{2}\\text{Katsayı}(x_i x_j), \\quad \\frac{\\partial Q}{\\partial x_i} = 0 \\implies x = \\mu'
        },
        {
          heading: '3) Güven Elipsoidi Testi Nasıl Yapılır?',
          text: 'Q = (x - μ)\' Σ⁻¹ (x - μ) karesel formu p serbestlik dereceli Ki-Kare (χ²_p) dağılır. Verilen bir x* noktasını Q formülünde yerine koyarsın:\n• Q ≤ χ²_{p; α} ise nokta güven elipsoidinin İÇİNDEDİR.\n• Q > χ²_{p; α} ise nokta güven elipsoidinin DIŞINDADIR.',
          latex: 'Q = (x^* - \\mu)\'\\Sigma^{-1}(x^* - \\mu) \\sim \\chi^2_p'
        }
      ]
    },
    keyPoints: [
      'PDF Bölüm 3.7 (s. 77–81): x vektöründeki her değişken tek başına normal dağılsa bile bileşik dağılım çok değişkenli normal olmayabilir; ancak x çok değişkenli normalse her doğrusal bileşimi kesinlikle normaldir.',
      'PDF Bölüm 3.9 (s. 83–84): ∂²f(x)/∂x² ikinci türev matrisi x = μ noktasında negatif tanımlı (-k Σ⁻¹) olduğundan x = μ noktası yoğunluk fonksiyonunu maksimum yapan tepe noktasıdır.',
      'PDF Bölüm 3.10 (s. 85–87): Güven elipsoidinin merkezi μ noktasındadır, eksenlerinin yönü Σ⁻¹\'in özvektörleri doğrultusunda, eksen uzunlukları ise özdeğerleri ile orantılıdır.'
    ],
    formulas: [
      {
        id: 'f-b3-linear-comb',
        label: 'Doğrusal Bağıntıların Dağılımı (y = H\'x)',
        latex: 'x \\sim N_p(\\mu, \\Sigma) \\implies y = H\'x \\sim N_k\\left(H\'\\mu,\\; H\'\\Sigma H\\right)',
        note: 'Skaler özel durum: a\'x ~ N(a\'μ, a\'Σa).'
      },
      {
        id: 'f-b3-find-params',
        label: 'Açık Karesel Form Q\'dan Σ⁻¹ ve μ Bulunuşu',
        latex: '\\sigma^{ii} = \\text{Katsayı}(x_i^2), \\quad \\sigma^{ij} = \\frac{1}{2}\\text{Katsayı}(x_i x_j), \\quad \\frac{\\partial Q}{\\partial x} = 2\\Sigma^{-1}(x-\\mu) = 0 \\implies x = \\mu',
        note: 'PDF Bölüm 3.9 (s. 83–84).'
      },
      {
        id: 'f-b3-ellipsoid',
        label: 'Karesel Formun Dağılımı ve Güven Elipsoidi',
        latex: 'Q = (x - \\mu)\'\\Sigma^{-1}(x - \\mu) \\sim \\chi^2_p, \\qquad P\\left\\{(x-\\mu)\'\\Sigma^{-1}(x-\\mu) \\le \\chi^2_{p;\\,\\alpha}\\right\\} = 1 - \\alpha',
        note: 'Örneklem ortalaması için: n(x̄ - μ)\'Σ⁻¹(x̄ - μ) ~ χ²_p.'
      }
    ],
    examples: [
      {
        title: 'PDF s. 84 Örnek: Karesel Formdan p, μ, Σ ve ρ Bulma',
        problem: 'Q = 2x_1² + 6x_1 x_2 + 5x_2² + 4x_1 + 2x_2 + 10 olarak verildiğine göre p, μ, Σ ve ρ değerlerini bulunuz.',
        steps: [
          'p = 2 değişken vardır. x_1² katsayısı σ^{11} = 2, x_2² katsayısı σ^{22} = 5, x_1 x_2 katsayısının yarısı σ^{12} = 6/2 = 3 ⇒ Σ⁻¹ = [[2, 3], [3, 5]].',
          '|Σ⁻¹| = 10 - 9 = 1 olduğundan 2×2 ters kuralıyla Σ = [[5, -3], [-3, 2]].',
          'Kısmi türevler: ∂Q/∂x_1 = 4x_1 + 6x_2 + 4 = 0 ve ∂Q/∂x_2 = 6x_1 + 10x_2 + 2 = 0.',
          'Birinci denklemi -5 ile, ikinciyi 3 ile çarpıp toplarsak: -2x_1 - 14 = 0 ⇒ x_1 = -7 ve x_2 = 4 ⇒ μ\' = [-7, 4].',
          'Korelasyon: ρ = σ_12 / √(σ_11 σ_22) = -3 / √(5 × 2) = -3 / √10 ≈ -0.90.'
        ],
        resultLatex: '\\Sigma^{-1} = \\begin{bmatrix} 2 & 3 \\\\ 3 & 5 \\end{bmatrix}, \\quad \\Sigma = \\begin{bmatrix} 5 & -3 \\\\ -3 & 2 \\end{bmatrix}, \\quad \\mu = \\begin{bmatrix} -7 \\\\ 4 \\end{bmatrix}, \\quad \\rho = -0.90'
      },
      {
        title: 'PDF s. 28 Örnek 2: Doğrusal Kombinasyon Dağılımı',
        problem: 'x ~ N_3(μ, Σ) için μ\' = [4, 1, 3], Σ = [[9, -2, 5], [-2, 1, 1], [5, 1, 4]] ve H\' = [2, 5, 1] verildiğinde y = H\'x değişkeninin dağılımını bulunuz.',
        steps: [
          'Ortalama: E(H\'x) = H\'μ = [2, 5, 1] [4, 1, 3]\' = 8 + 5 + 3 = 16.',
          'Varyans: Var(H\'x) = H\' Σ H = [2, 5, 1] [[9, -2, 5], [-2, 1, 1], [5, 1, 4]] [2, 5, 1]\' = [13, 2, 19] [2, 5, 1]\' = 26 + 10 + 19 = 55.',
          'Böylece y = 2x_1 + 5x_2 + x_3 ~ N(16, 55) bulunur.'
        ],
        resultLatex: 'y = 2x_1 + 5x_2 + x_3 \\sim N(16,\\; 55)'
      }
    ]
  },

  // 11. TEK VE İKİ ÖRNEKLEM HOTELLING T² TESTİ
  {
    id: 'konu-11-hotelling-t2-testleri',
    group: 'Bölüm 4: Hipotez Testleri & MANOVA',
    shortTitle: '11. Tek ve İki Örneklem Hotelling T²',
    title: '11. Tek Örneklem ve İki Örneklem Hotelling T² Testleri & Eşanlı Güven Aralıkları',
    pdfId: 'bolum4',
    pdfPage: 1,
    importance: 'Çok Kritik',
    summary: 'Tek değişkenli t-testinin çok değişkenli karşılığı olan Hotelling T² testi, F dağılımına dönüşümü, determinantla S⁻¹ almadan T² bulma kısayolu ve eşanlı güven sınırları.',
    basics: {
      title: 'Sıfırdan Temel Anlatım: Hotelling T² Mantığı ve Hesaplama Adımları',
      steps: [
        {
          heading: '1) Neden Ayrı Ayrı t-Testi Yapmıyoruz?',
          text: 'p tane değişken için ayrı ayrı t-testi yaparsan hem değişkenler arasındaki korelasyonu yok saymış olursun hem de toplam 1. tip hata oranı 1 - (1 - α)^p formülüyle fırlar (örneğin α=0.05 ve p=4 için hata %18.5 olur!). Bu yüzden tüm ortalama vektörünü tek seferde Hotelling T² ile test ederiz.',
          latex: '\\alpha_{\\text{toplam}} = 1 - (1 - \\alpha)^p'
        },
        {
          heading: '2) Tek Örneklem Hotelling T² ve F Dönüşümü (H_0: μ = μ_0)',
          text: 'Anakütle kovaryansı Σ bilinmediğinde örneklem kovaryansı S kullanılır:\n1) Fark vektörü d = x̄ - μ_0 bulunur.\n2) T² = n · d\' · S⁻¹ · d hesaplanır.\n3) Bulunan T² değeri [(n - p) / (p(n - 1))] kesriyle çarpılarak F_hesap değerine dönüştürülür ve F_{p, n-p; α} tablo değeriyle karşılaştırılır!',
          latex: 'T^2 = n(\\bar{x}-\\mu_0)\'S^{-1}(\\bar{x}-\\mu_0), \\qquad F_{\\text{hesap}} = \\frac{n-p}{p(n-1)}T^2 \\sim F_{p,\\,n-p;\\,\\alpha}'
        },
        {
          heading: '3) S⁻¹ Tersi Almadan Determinantla T² Bulma Kısayolu (PDF s. 105)',
          text: 'Özellikle 3×3 matrislerde S⁻¹ almak yerine şu harika determinant formülünü kullanabilirsin:\nT² = [ |S + n(x̄ - μ_0)(x̄ - μ_0)\'| / |S| ] - 1.',
          latex: 'T^2 = \\frac{\\left|S + n(\\bar{x}-\\mu_0)(\\bar{x}-\\mu_0)\'\\right|}{|S|} - 1'
        },
        {
          heading: '4) İki Bağımsız Örneklem Hotelling T² Testi (H_0: μ_1 = μ_2)',
          text: 'İki grubun kovaryans matrisleri birleştirilerek ortak S = (A_1 + A_2) / (n_1 + n_2 - 2) bulunur. Ardından T² hesaplanıp F_{p, n_1+n_2-p-1} dağılımına dönüştürülür.',
          latex: 'T^2 = \\frac{n_1 n_2}{n_1+n_2}(\\bar{x}_1-\\bar{x}_2)\'S^{-1}(\\bar{x}_1-\\bar{x}_2), \\quad F = \\frac{n_1+n_2-p-1}{p(n_1+n_2-2)}T^2 \\sim F_{p,\\,n_1+n_2-p-1}'
        }
      ]
    },
    keyPoints: [
      'PDF Bölüm 4.2: Olabilirlik Oran Testi (OOT: λ = L_0/L_1, -2 ln λ ~ χ²) ve Bileşim-Kesişim Testi (BKT / Roy) tek ve iki örneklem ortalama testlerinde aynı Hotelling T² istatistiğini verir.',
      'BKT yönteminin en büyük üstünlüğü: H_0 reddedildiğinde Eşanlı Güven Aralıkları kurarak farkın hangi değişkenden kaynaklandığını göstermesidir (Güven aralığı 0\'ı içermeyen değişkenler farkın kaynağıdır!).',
      'Hotelling T² istatistiği y = Cx + d doğrusal dönüşümü altında DEĞİŞMEZDİR (invariant).'
    ],
    formulas: [
      {
        id: 'f-b4-one-sample-t2',
        label: 'Tek Örneklem Hotelling T² ve F Dönüşümü',
        latex: 'T^2 = n(\\bar{x} - \\mu_0)\'S^{-1}(\\bar{x} - \\mu_0), \\qquad F = \\frac{n - p}{p(n - 1)}T^2 \\sim F_{p,\\, n-p;\\, \\alpha}',
        note: 'Σ biliniyorsa S yerine Σ konur ve doğrudan χ²_p tablosu ile karşılaştırılır.'
      },
      {
        id: 'f-b4-one-sample-ci',
        label: 'Tek Örneklem Eşanlı Güven Sınırları',
        latex: 'a\'\\bar{x} \\mp \\sqrt{\\frac{1}{n}a\'Sa \\cdot T^2_{p,\\,n-p;\\,\\alpha}}, \\qquad T^2_{p,\\,n-p;\\,\\alpha} = \\frac{p(n-1)}{n-p}F_{p,\\,n-p;\\,\\alpha}',
        note: 'j. değişken için: x̄_j ∓ √[(s_jj / n) · T²_{p, n-p; α}].'
      },
      {
        id: 'f-b4-two-sample-t2',
        label: 'İki Örneklem Hotelling T² ve Birleştirilmiş Kovaryans (S)',
        latex: 'S = \\frac{A_1 + A_2}{n_1 + n_2 - 2}, \\quad T^2 = \\frac{n_1 n_2}{n_1 + n_2}(\\bar{x}_1 - \\bar{x}_2)\'S^{-1}(\\bar{x}_1 - \\bar{x}_2), \\quad F = \\frac{n_1+n_2-p-1}{p(n_1+n_2-2)}T^2',
        note: 'Kritik tablo değeri: F_{p, n_1 + n_2 - p - 1; α}.'
      },
      {
        id: 'f-b4-two-sample-ci',
        label: 'İki Örneklem Eşanlı Güven Sınırları',
        latex: 'a\'(\\bar{x}_1 - \\bar{x}_2) \\mp \\sqrt{\\frac{n_1 + n_2}{n_1 n_2}a\'Sa \\cdot \\frac{p(n_1 + n_2 - 2)}{n_1 + n_2 - p - 1}F_{p,\\, n_1+n_2-p-1;\\, \\alpha}}',
        note: 'Alt ve üst sınırları aynı işaretli olan (0\'ı kapsamayan) değişkenler farkı yaratan değişkenlerdir.'
      }
    ],
    examples: [
      {
        title: 'Tek Örneklem Hotelling T² Sayısal Çözümü',
        problem: 'n = 20, p = 2 için x̄\' = [8, 5], S = [[4, 1], [1, 2]] verilmiştir. H_0: μ\' = [7, 4] hipotezini α = 0.05 düzeyinde test ediniz (F_{2, 18; 0.05} = 3.55).',
        steps: [
          'Fark vektörü: d = x̄ - μ_0 = [8-7, 5-4]\' = [1, 1]\'.',
          '|S| = 8 - 1 = 7 ⇒ S⁻¹ = (1/7)[[2, -1], [-1, 4]].',
          'T² = 20 × [1, 1] (1/7)[[2, -1], [-1, 4]] [1, 1]\' = (20/7) × 4 = 80/7 = 11.43.',
          'F dönüşümü: F_hesap = [(20 - 2) / (2 × 19)] × 11.43 = (18 / 38) × 11.43 = 5.41.',
          '5.41 > F_{2, 18; 0.05} = 3.55 olduğundan H_0 reddedilir.'
        ],
        resultLatex: 'T^2 = 11.43, \\qquad F_{\\text{hesap}} = \\frac{18}{38}(11.43) = 5.41 > 3.55 \\implies H_0\\;\\text{Red}'
      }
    ]
  },

  // 12. MANOVA VE KOVARYANS TESTLERİ
  {
    id: 'konu-12-manova-ve-kovaryans-testleri',
    group: 'Bölüm 4: Hipotez Testleri & MANOVA',
    shortTitle: '12. MANOVA ve Kovaryans Testleri',
    title: '12. Çok Örneklem MANOVA (Wilks Λ, Roy θ, Hotelling-Lawley) ve Kovaryans Testleri',
    pdfId: 'bolum4',
    pdfPage: 6,
    importance: 'Çok Kritik',
    summary: 'İkiden fazla grubun ortalama vektörlerinin karşılaştırılması (MANOVA: T = B + W), Wilks Lambda, Roy en büyük kök, Hotelling-Lawley izi, kovaryans homojenlik testi ve Behrens-Fisher.',
    basics: {
      title: 'Sıfırdan Temel Anlatım: Tek Yönlü ANOVA\'dan MANOVA\'ya Geçiş',
      steps: [
        {
          heading: '1) ANOVA\'daki Kareler Toplamı MANOVA\'da Matrise Dönüşür (T = B + W)',
          text: 'Tek değişkenli ANOVA\'da Genel Kareler Toplamı = Gruplar Arası (SS_B) + Gruplar İçi Hata (SS_W) idi. MANOVA\'da ise p tane değişken olduğu için bunlar p×p boyutlu birer MATRİS olur:\n• B (Between): Gruplar arası kareler ve çapraz çarpımlar matrisi (sd = k - 1).\n• W (Within): Gruplar içi (hata) kareler ve çapraz çarpımlar matrisi (sd = n - k).\n• T = B + W: Genel kareler ve çapraz çarpımlar matrisi (sd = n - 1).',
          latex: 'T_{p\\times p} = B_{p\\times p} + W_{p\\times p}'
        },
        {
          heading: '2) MANOVA\'da 3 Temel Test İstatistiği',
          text: 'Gruplar arası farkı test etmek için B ve W matrislerinden 3 farklı test istatistiği üretilir:\n1) Wilks Lambda (Λ): Λ = |W| / |W + B| (Determinant oranı; 0\'a yaklaştıkça fark büyür ve H_0 reddedilir).\n2) Roy\'un En Büyük Kökü (θ): BW⁻¹ matrisinin en büyük özdeğeri λ_max bulunur, θ = λ_max / (1 + λ_max) hesaplanır.\n3) Hotelling-Lawley İzi (T_0²): T_0² = İz(BW⁻¹) = ∑ λ_r (BW⁻¹ matrisinin izi).',
          latex: '\\Lambda = \\frac{|W|}{|W+B|}, \\qquad \\theta = \\frac{\\lambda_{\\max}}{1+\\lambda_{\\max}}, \\qquad T_0^2 = \\text{İz}(BW^{-1})'
        }
      ]
    },
    keyPoints: [
      'PDF Bölüm 4.3b — Tek Örneklem Varyans-Kovaryans Testi (H_0: Σ = Σ_0): Σ_0⁻¹S matrisinin özdeğerlerinin aritmetik ortalaması a = İz(Σ_0⁻¹S)/p ve geometrik ortalaması g = |Σ_0⁻¹S|^(1/p) ile -2 ln λ = np(a - ln g - 1) ~ χ²_{p(p+1)/2}.',
      'PDF Bölüm 4.5 — Kovaryans Homojenliği Testi (H_0: Σ_1 = ... = Σ_k): MANOVA yapmadan önce grup kovaryanslarının eşitliği -2 ln λ = n ln|S| - ∑ n_j ln|S_j| ~ χ²_{(1/2)p(p+1)(k-1)} ile test edilir.',
      'PDF Bölüm 4.6 — Behrens-Fisher Problemi: İki grubun kovaryans matrisleri eşit değilken (Σ_1 ≠ Σ_2) H_0: μ_1 = μ_2 hipotezinin test edilmesidir.'
    ],
    formulas: [
      {
        id: 'f-b4-cov-test',
        label: 'Tek Örneklem Kovaryans Matrisi Testi (H_0: Σ = Σ_0)',
        latex: '-2\\ln\\lambda = np(a - \\ln g - 1) \\sim \\chi^2_{p(p+1)/2}, \\quad a = \\frac{\\text{İz}(\\Sigma_0^{-1}S)}{p}, \\quad g = |\\Sigma_0^{-1}S|^{1/p}',
        note: 'PDF Bölüm 4.3b (s. 106–107).'
      },
      {
        id: 'f-b4-manova-wilks',
        label: 'MANOVA: Wilks Λ ve Bartlett Ki-Kare Yaklaşımı',
        latex: '\\Lambda = \\frac{|W|}{|W + B|} = \\frac{|W|}{|T|}, \\qquad L = -\\left[n - 1 - \\frac{p+k}{2}\\right]\\ln\\Lambda \\sim \\chi^2_{p(k-1);\\,\\alpha}',
        note: 'L > χ²_{p(k-1); α} ise H_0: μ_1 = ... = μ_k reddedilir.'
      },
      {
        id: 'f-b4-manova-roy-hl',
        label: 'MANOVA: Roy En Büyük Kök (θ) ve Hotelling-Lawley İz (T_0²)',
        latex: '|BW^{-1} - \\lambda I| = 0 \\implies \\theta = \\frac{\\lambda_{\\max}}{1 + \\lambda_{\\max}}, \\qquad T_0^2 = \\text{İz}(BW^{-1}),\\;\\; HL = nT_0^2 \\sim \\chi^2_{p(k-1)}',
        note: 'Heck grafik parametreleri: s = min(k-1, p), m = (|k-p-1|-1)/2, ñ = (n-k-p-1)/2.'
      },
      {
        id: 'f-b4-cov-homog',
        label: 'Kovaryans Matrislerinin Homojenliği Testi (H_0: Σ_1 = ... = Σ_k)',
        latex: '-2\\ln\\lambda = n\\ln|S| - \\sum_{j=1}^{k} n_j\\ln|S_j| \\sim \\chi^2_{\\frac{1}{2}p(p+1)(k-1)}',
        note: 'Ortalama ve kovaryans tam homojenlik testinde sd = (1/2)p(k-1)(p+3) olur.'
      }
    ],
    examples: [
      {
        title: 'MANOVA Wilks Λ ve Bartlett Testi Sayısal Örneği',
        problem: 'k = 3 grup, p = 2 değişken ve toplam n = 30 gözlem için B = [[10, 4], [4, 8]] ve W = [[20, 2], [2, 10]] verilmiştir. H_0: μ_1 = μ_2 = μ_3 hipotezini Wilks Λ ile test ediniz.',
        steps: [
          'Toplam matris: T = B + W = [[30, 6], [6, 18]].',
          'Determinantlar: |W| = 200 - 4 = 196 ve |T| = 540 - 36 = 504.',
          'Wilks Lambda: Λ = 196 / 504 = 0.3889.',
          'Bartlett istatistiği: L = -[30 - 1 - (2+3)/2] ln(0.3889) = -26.5 × (-0.9445) = 25.03.',
          'Serbestlik derecesi p(k-1) = 2×2 = 4. χ²_{4; 0.05} = 9.49 olduğundan 25.03 > 9.49 ⇒ H_0 reddedilir.'
        ],
        resultLatex: '\\Lambda = \\frac{196}{504} = 0.3889, \\qquad L = 25.03 > \\chi^2_{4;\\,0.05} = 9.49 \\implies H_0\\;\\text{Red}'
      }
    ]
  },

  // 13. HAFTA 6–14 MÜFREDAT KONULARI
  {
    id: 'konu-13-pca-faktor-diskriminant',
    group: 'Hafta 6–14: İleri Yöntemler',
    shortTitle: '13. PCA, Faktör, Diskriminant & Kümeleme',
    title: '13. Temel Bileşenler (PCA), Faktör Analizi, Diskriminant, Lojistik ve Kümeleme',
    pdfId: 'tanitim',
    pdfPage: 2,
    importance: 'Yüksek',
    summary: 'Müfredatın 6–14. haftalarındaki boyut indirgeme ve sınıflandırma yöntemlerinin temel mantığı, formülleri ve hocanın düzeltme listesindeki notları.',
    basics: {
      title: 'Sıfırdan Temel Anlatım: Hangi Yöntem Ne Zaman Kullanılır?',
      steps: [
        {
          heading: '1) Temel Bileşenler Analizi (PCA) vs. Faktör Analizi',
          text: '• PCA: Birbiriyle ilişkili p tane değişkeni, varyansı maksimum düzeyde koruyan daha az sayıda (k < p) DİK (bağımsız) doğrusal bileşene indirger. j. temel bileşenin varyansı j. özdeğere (λ_j) eşittir!\n• Faktör Analizi: Gözlenen değişkenlerin arkasındaki gizli (latent) yapıları bulur; yorumlamayı kolaylaştırmak için Varimax döndürmesi yapılır.',
          latex: 'y_j = t_j\'x, \\qquad \\text{Var}(y_j) = \\lambda_j, \\qquad \\text{Açıklanan Oran} = \\frac{\\lambda_j}{\\sum_{i=1}^{p}\\lambda_i}'
        },
        {
          heading: '2) Diskriminant (Ayırma) Analizi vs. Kümeleme Analizi',
          text: '• Diskriminant Analizi: Gruplar ÖNCEDEN BİLİNİYORKEN (örneğin sağlam vs. hasta), yeni gelen bir gözlemin hangi gruba atanacağını belirleyen ayırma fonksiyonunu kurar.\n• Kümeleme Analizi: Gruplar önceden BİLİNMİYORKEN, birimleri birbirine olan uzaklıklarına (Öklid, Mahalanobis) göre gruplara ayırır.',
          latex: 'Y = (\\bar{x}_1 - \\bar{x}_2)\'S_{\\text{pl}}^{-1}x'
        }
      ]
    },
    keyPoints: [
      'Hoca\'nın Düzeltme Listesi s. 124 Eşitlik (5.9): PCA\'da Lagrange türevi ∂L_1/∂t_1 = 0 ⇒ (R - λ_1 I)t_1 = 0.',
      'Hoca\'nın Düzeltme Listesi s. 165: Faktör analizinde "Varimax Döndürme Sonuçları".',
      'Hoca\'nın Düzeltme Listesi s. 194 & s. 316: Diskriminant/Lojistik regresyon log(0.0795) ve Ek-8 "extreme value & lojistik regresyon".'
    ],
    formulas: [
      {
        id: 'f-b5-pca',
        label: 'PCA Temel Bileşen Varyansı ve Açıklama Oranı',
        latex: '(R - \\lambda_j I)t_j = 0, \\quad \\text{Var}(y_j) = \\lambda_j, \\quad \\text{Açıklanan Varyans Oranı} = \\frac{\\lambda_j}{\\text{İz}(R)} = \\frac{\\lambda_j}{p}',
        note: 'Korelasyon matrisi R kullanıldığında toplam varyans İz(R) = p olur.'
      },
      {
        id: 'f-b5-disc',
        label: 'Fisher Doğrusal Diskriminant (Ayırma) Fonksiyonu',
        latex: 'Y = (\\bar{x}_1 - \\bar{x}_2)\' S_{\\text{pl}}^{-1} x, \\qquad m = \\frac{1}{2}(\\bar{x}_1 - \\bar{x}_2)\' S_{\\text{pl}}^{-1} (\\bar{x}_1 + \\bar{x}_2)',
        note: 'Yeni birim için Y ≥ m ise 1. gruba, Y < m ise 2. gruba atanır.'
      }
    ],
    examples: [
      {
        title: 'PCA Özdeğerlerden Açıklanan Varyans Hesabı',
        problem: '4 değişkenli bir korelasyon matrisinin özdeğerleri λ_1 = 2.6, λ_2 = 0.8, λ_3 = 0.4, λ_4 = 0.2 ise ilk iki temel bileşen toplam varyansın yüzde kaçını açıklar?',
        steps: [
          'Toplam varyans = 2.6 + 0.8 + 0.4 + 0.2 = 4.',
          'İlk iki bileşenin varyans toplamı = 2.6 + 0.8 = 3.4.',
          'Açıklanan varyans oranı = 3.4 / 4 = 0.85 (%85).'
        ],
        resultLatex: '\\frac{\\lambda_1 + \\lambda_2}{p} = \\frac{2.6 + 0.8}{4} = 0.85 \\;(\\%85)'
      }
    ]
  }
];

// Sınav Not Kağıdı (Cheatsheet) için hazır paketler
export const CHEATSHEET_PRESETS = [
  {
    id: 'ist401-vize-full',
    name: 'İST401 Vize Paketi (Bölüm 1–4 + Hoca Düzeltmeleri)',
    description: 'Matris kuramı, S ve R hesabı (n düzeltmeli), Çok değişkenli normal dağılım, Marjinal/Koşullu dağılım, Kısmi/Çoklu korelasyon, Hotelling T² ve MANOVA.',
    formulaIds: [
      'f-k1-mult-trace',
      'f-b1-intraclass',
      'f-b1-det-props',
      'f-b1-block-det',
      'f-b1-block-inv',
      'f-b1-eigen',
      'f-b1-spectral',
      'f-b1-deriv-jacobian',
      'f-errata-s',
      'f-b2-corr',
      'f-b2-jacobian',
      'f-b3-pdf',
      'f-b3-mgf',
      'f-b3-mle',
      'f-b3-cond-dist',
      'f-b3-partial-corr',
      'f-b3-mult-corr',
      'f-b3-linear-comb',
      'f-b3-find-params',
      'f-b3-ellipsoid',
      'f-b4-one-sample-t2',
      'f-b4-one-sample-ci',
      'f-b4-two-sample-t2',
      'f-b4-cov-test',
      'f-b4-manova-wilks',
      'f-b4-manova-roy-hl',
      'f-b4-cov-homog',
      'f-b5-pca'
    ]
  },
  {
    id: 'ist401-dagilim-ve-testler',
    name: 'İST401 Koşullu Normal Dağılım & Hotelling T² & MANOVA Özeti',
    description: 'Sadece Bölüm 3 ve Bölüm 4\'teki sınavda en çok çıkan hesaplama formülleri.',
    formulaIds: [
      'f-errata-s',
      'f-b3-pdf',
      'f-b3-cond-dist',
      'f-b3-partial-corr',
      'f-b3-mult-corr',
      'f-b3-find-params',
      'f-b3-ellipsoid',
      'f-b4-one-sample-t2',
      'f-b4-one-sample-ci',
      'f-b4-two-sample-t2',
      'f-b4-two-sample-ci',
      'f-b4-manova-wilks',
      'f-b4-manova-roy-hl'
    ]
  }
];
