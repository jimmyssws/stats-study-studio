// IST403 — İstatistiksel Deney Tasarımı
// Department Faculty (ve arşiv notları)
// Çevrimdışı PDF Dosyaları: /materials/ist403/notlar/...

export const IST403_PDF_FILES = [
  {
    id: 'dt_not1',
    title: 'İstatistiksel Deney Tasarımı — Ders Notları I (42 Sayfa)',
    fileName: 'istatistiksel-deney-tasarimi.pdf',
    url: '/materials/ist403/notlar/istatistiksel-deney-tasarimi.pdf',
    pages: 42,
    bookPages: 's. 1–42',
    badge: 'Ana Not I',
    description: 'Tek/çok yönlü ANOVA, ortogonal doğrusal karşılaştırmalar, BKO kuralları, RCBD, BIBD, Latin/Greko-Latin/Youden kareleri, 2^k ve 3^2 faktöriyel + etki karışımı.'
  },
  {
    id: 'dt_not2',
    title: 'İstatistiksel Deney Tasarımı — Ders Notları II (27 Sayfa)',
    fileName: 'ist-deney-tasarimi-2.pdf',
    url: '/materials/ist403/notlar/ist-deney-tasarimi-2.pdf',
    pages: 27,
    bookPages: 's. 1–27',
    badge: 'Ana Not II',
    description: 'İki/üç faktörlü karma ve rastgele modeller, Pseudo-F (Satterthwaite), İç İçe (Nested) tasarımlar, Bölünmüş Parseller (Split-Plot) ve uygulamalar.'
  }
];

export const IST403_TOPICS = [
  {
    id: 'dt-temel-anova',
    group: '1. Temel İlkeler & Tek Yönlü ANOVA',
    shortTitle: '1. Temel İlkeler & Tek Yönlü ANOVA',
    title: 'Deney Tasarımı 3 Temel İlkesi ve Tek Yönlü Varyans Analizi (CRD)',
    summary: 'İstatistiksel deneyin üç ayağını (Rastgeleleştirme, Tekrarlama, Bloklama) ve toplam değişimi "gruplar arası sinyal" ile "grup içi gürültü"ye ayırmayı sıfırdan öğren.',
    pdfId: 'dt_not1',
    pdfPage: 1,
    basics: {
      title: 'Sıfırdan Mantık: Sinyal mi, Gürültü mü?',
      steps: [
        {
          heading: '1. Deney Tasarımının 3 Altın İlkesi',
          text: `• Rastgeleleştirme (Randomization): Birimlerin denemelere şans eseri atanmasıdır; bilinmeyen sistematik yanlılıkları (örneğin sabahtan akşama makine ısınması) eşit dağıtır.\n• Tekrarlama (Replication): Aynı işlemin birden fazla bağımsız birime uygulanmasıdır; **deneysel hata ($KO_{Hata}$)** ancak tekrarlarla tahmin edilir.\n• Bloklama (Yerel Kontrol): Deney birimleri baştan heterojense (farklı makineler, farklı vardiya) aynı blok içindeki homojen birimleri gruplayıp gürültüyü hatadan çekip çıkarırız.`
        },
        {
          heading: '2. ANOVA Nasıl Karar Verir?',
          text: `Tüm veri noktalarının genel ortalamadan uzaklık karesini ($KT_{Toplam}$) iki parçaya ayırırız: Grup ortalamaları arasındaki farklar ($KT_{Deneme}$) ve aynı grup içindeki rastgele dalgalanmalar ($KT_{Hata}$).\nEğer gruplar arası ortalama kare ($KO_{Deneme}$) grup içi hatadan ($KO_{Hata}$) yeterince büyükse $F = KO_{Deneme}/KO_{Hata}$ büyür ve $H_0$ reddedilir.`
        }
      ]
    },
    keyPoints: [
      'Tek yönlü Tam Rastgele Tasarım (CRD) modeli: y_{ij} = μ + τ_i + ε_{ij} (i = 1..k grup, j = 1..n_i tekrar).',
      'Düzeltme faktörü CF = T_{..}² / N üzerinden tüm kareler toplamları pratik olarak hesaplanır.',
      'Varsayımlar: Hatalar bağımsız, normal dağılımlı N(0, σ²) ve grup varyansları homojen (Levene / Bartlett) olmalıdır.'
    ],
    formulas: [
      {
        id: 'f-dt-anova-ss',
        label: 'Tek Yönlü ANOVA Kareler Toplamı',
        latex: 'CF = \\frac{T_{\\cdot\\cdot}^2}{N}, \\quad KT_{\\text{Top}} = \\sum_{i,j} y_{ij}^2 - CF, \\quad KT_D = \\sum_{i=1}^k \\frac{T_{i\\cdot}^2}{n_i} - CF, \\quad KT_H = KT_{\\text{Top}} - KT_D',
        note: 'Serbestlik dereceleri: Deneme (k-1), Hata (N-k), Toplam (N-1).'
      },
      {
        id: 'f-dt-anova-f',
        label: 'F Test İstatistiği ve Varyans Tahmini',
        latex: 'F_{\\text{hesap}} = \\frac{KO_D}{KO_H} = \\frac{KT_D/(k-1)}{KT_H/(N-k)} \\sim F_{k-1,\\; N-k}',
        note: 'F_hesap > F_tablo ise en az bir grup ortalaması diğerlerinden anlamlı farklıdır.'
      }
    ],
    examples: [
      {
        title: 'ANOVA Tablosu Tamamlama (Klasik Sınav Sorusu)',
        problem: 'k = 4 öğretim yöntemi, her grupta n = 6 öğrenci (N = 24). KT_Top = 380, KT_Deneme = 240 ise α = 0.05 için test ediniz (F_{3,20;0.05} = 3.10).',
        steps: [
          's.d._D = 4 - 1 = 3, s.d._H = 24 - 4 = 20, s.d._Top = 23.',
          'KT_Hata = 380 - 240 = 140.',
          'KO_D = 240 / 3 = 80.0 ve KO_H = 140 / 20 = 7.0.',
          'F = 80.0 / 7.0 = 11.43 > 3.10 olduğundan H0 RED edilir.'
        ],
        resultLatex: 'F_{\\text{hesap}} = 11.43 > F_{3,20;0.05} = 3.10 \\implies H_0\\; \\text{RED}'
      }
    ]
  },
  {
    id: 'dt-ortogonal-karsilastirma',
    group: '2. Ortogonal Karşılaştırmalar & Çoklu Testler',
    shortTitle: '2. Ortogonal Karşılaştırma & Tukey/Scheffe',
    title: 'Dik (Ortogonal) Doğrusal Karşılaştırmalar ve İkili Testler (Post-Hoc)',
    summary: 'ANOVA F testi "fark var" dedikten sonra hangi grup veya grup bileşimlerinin farklı olduğunu Tukey HSD, Scheffe, Dunnett ve dik (ortogonal) kontrastlarla keşfet.',
    pdfId: 'dt_not1',
    pdfPage: 8,
    basics: {
      title: 'Sıfırdan Mantık: Ortogonal (Dik) Karşılaştırma Nedir?',
      steps: [
        {
          heading: '1. Karşılaştırma (Kontrast) Katsayıları Toplamı 0 Olmalı',
          text: `Örneğin Kontrol (Grup 1) ile iki yeni ilacın (Grup 2 ve 3) ortalamasını kıyaslamak için katsayılar c = (-2, +1, +1) seçilir. Dikkat et: -2 + 1 + 1 = 0! İki kontrastın katsayılarının iç çarpımı ∑ c_i d_i = 0 ise bunlar **birbirine dik (ortogonal)** ve bağımsızdır.`
        },
        {
          heading: '2. Hangi Post-Hoc Testi Ne Zaman Kullanılır?',
          text: `• Tüm ikili farklar eşit n ile: **Tukey HSD** (en sık kullanılan güçlü ikili test).\n• Grup dışı karmaşık karşılaştırmalar + eşit olmayan n: **Scheffe** (en muhafazakar, her türlü kontrastı korur).\n• Sadece bir Kontrol grubuna karşı diğerlerini kıyaslama: **Dunnett**.\n• Adım adım aralık karşılaştırması: **Duncan / Newman-Keuls (SNK)**.`
        }
      ],
      latex: '\\sum_{i=1}^k c_i = 0 \\quad \\text{ve} \\quad \\sum_{i=1}^k c_i d_i = 0 \\;(\\text{Diklik Koşulu})'
    },
    keyPoints: [
      'k düzeyli bir deneyde en fazla k - 1 tane birbirine dik doğrusal karşılaştırma yazılabilir ve bunların KT toplamı KT_Deneme ye tam eşittir!',
      'Her tek serbestlik dereceli kontrastın karesi eşit n durumunda n * sum(c_i²) ile bölünür.',
      'Fisher LSD (EAF) aile bazlı Tip I hatayı korumadığı için yalnızca F testi anlamlıysa ve az sayıda ikili kıyas varsa önerilir.'
    ],
    formulas: [
      {
        id: 'f-dt-contrast',
        label: 'Doğrusal Karşılaştırma Kareler Toplamı (s.d. = 1)',
        latex: 'C = \\sum_{i=1}^k c_i T_{i\\cdot}, \\qquad KT_C = \\frac{C^2}{n\\sum_{i=1}^k c_i^2} \\quad \\text{(eşit değilse: } \\frac{C^2}{\\sum c_i^2/n_i}\\text{)}',
        note: 'F_C = KT_C / KO_H ~ F(1, s.d._Hata) ile sınanır.'
      },
      {
        id: 'f-dt-tukey-scheffe',
        label: 'Tukey HSD ve Scheffe Kritik Farkları',
        latex: 'HSD = q_{\\alpha}(k,\\; s.d._H)\\sqrt{\\frac{KO_H}{n}}, \\qquad S = \\sqrt{(k-1)F_{\\alpha;\\, k-1,\\, s.d._H}} \\cdot \\sqrt{KO_H \\sum \\frac{c_i^2}{n_i}}',
        note: 'İkili fark |x̄_i - x̄_j| > HSD ise o iki grup anlamlı farklıdır.'
      }
    ],
    examples: [
      {
        title: 'Ortogonal Kontrast Kontrolü (k = 3, n = 4)',
        problem: 'T1 = 40, T2 = 52, T3 = 60 toplamları için C1: 1. grubu (2 ve 3) ortalamasıyla, C2: 2. grubu 3. grupla kıyaslayın ve ortogonalliği doğrulayın.',
        steps: [
          'C1 katsayıları c = (-2, +1, +1) -> toplam = 0; C2 katsayıları d = (0, -1, +1) -> toplam = 0.',
          'İç çarpım: (-2)(0) + (1)(-1) + (1)(1) = 0 -> İki kontrast ORTOGONALDİR.',
          'C1 = -2(40) + 52 + 60 = 32 -> KT_C1 = 32² / [4 * (4+1+1)] = 1024 / 24 = 42.67.',
          'C2 = -52 + 60 = 8 -> KT_C2 = 8² / [4 * (0+1+1)] = 64 / 8 = 8.00. (42.67 + 8.00 = 50.67 = KT_Deneme!)'
        ],
        resultLatex: 'KT_{C_1} + KT_{C_2} = 42.67 + 8.00 = 50.67 = KT_{\\text{Deneme}}'
      }
    ]
  },
  {
    id: 'dt-iki-cok-faktor-bko',
    group: '3. Çok Faktörlü ANOVA & BKO Kuralları',
    shortTitle: '3. BKO Kuralları & Sabit/Rastgele/Karma',
    title: 'Beklenen Kareler Ortalaması (BKO), Rastgele & Karma Modeller, Pseudo-F',
    summary: 'Sınavların vazgeçilmezi BKO sütununu ezberlemeden 6 adımlı algoritma ile kurmayı ve hangi etkinin KO_Hata yerine etkileşime bölüneceğini öğren.',
    pdfId: 'dt_not2',
    pdfPage: 1,
    basics: {
      title: 'Sıfırdan Mantık: Neden Her F Testinde Paydaya KO_Hata Yazılmaz?',
      steps: [
        {
          heading: '1. Sabit (Fixed) vs Rastgele (Random) Etken Ayrımı',
          text: `• İlgilendiğimiz tüm düzeyler deneyde varsa (örn. 3 özel gübre markası) **Sabit (Özel Seçimli)** etkendir ve karesi $\\kappa_A^2$ (veya $\\sum \\alpha_i^2/(a-1)$) yazılır.\n• Çok büyük bir evrenden rastgele seçilmişse (örn. 100 operatörden rastgele 4 kişi) **Rastgele (Şansa Bağlı)** etkendir ve varyans bileşeni $\\sigma_A^2$ ile gösterilir.`
        },
        {
          heading: '2. BKO Tablosu 6 Adımlı Altın Kuralı (Ezbersiz!)',
          text: `1) Modeldeki her terimi (hata $\\varepsilon$ dahil) ve indislerini sütun başlığına yaz, altında o indisin düzey sayısını ve Türünü (Ö=Sabit, R=Rastgele) belirt.\n2) Satır hangi etkiye aitse, **yalnızca o etkinin tüm indislerini taşıyan** terimler BKO satırında yaşar (hata $\\sigma_\\varepsilon^2$ her zaman vardır!).\n3) Parantez dışındaki indisleri kapat; **kalan indislerden BİRİ satır etkeninin kendi harfi ve SABİT ise katsayısı 0**, diğer tüm durumlarda satırın kendi terimi hariç **RASTGELE indis 1**, kendi terimi dışındaki sabit/rastgele düzey sayıları çarpılır!`
        }
      ]
    },
    keyPoints: [
      'İki yönlü RASTGELE modelde (A ve B rastgele): Hem F_A = KO_A / KO_AB hem de F_B = KO_B / KO_AB paydaya etkileşim (KO_AB) yazar!',
      'KARMA modelde (A sabit, B rastgele): F_A = KO_A / KO_AB iken rastgele olan F_B = KO_B / KO_Hata dır! (Dikkat: Sabit etken etkileşime, rastgele etken hataya bölünür!)',
      'Üç yönlü karma modelde tek bir payda KO terimi yoksa (A sabit, B ve C rastgele) Satterthwaite yaklaşık F\' = (KO_A + KO_ABC) / (KO_AB + KO_AC) kurulur.'
    ],
    formulas: [
      {
        id: 'f-dt-bko-2way',
        label: 'İki Faktörlü Karma Model BKO (A Sabit, B Rastgele)',
        latex: '\\begin{aligned} E(KO_A) &= \\sigma^2 + n\\sigma_{AB}^2 + bn\\kappa_A^2 &\\implies F_A &= KO_A / KO_{AB} \\\\ E(KO_B) &= \\sigma^2 + an\\sigma_B^2 &\\implies F_B &= KO_B / KO_{\\varepsilon} \\\\ E(KO_{AB}) &= \\sigma^2 + n\\sigma_{AB}^2 &\\implies F_{AB} &= KO_{AB} / KO_{\\varepsilon} \\end{aligned}',
        note: 'Sabit etkenin toplamı 0 olduğundan A satırında AB yaşar ama B satırında AB teriminin A indisi sabit ve satır dışı olduğu için katsayısı 0 olur ve düşer!'
      },
      {
        id: 'f-dt-satterthwaite',
        label: 'Satterthwaite Yaklaşık F (Pseudo-F)',
        latex: "F' = \\frac{KO_A + KO_{ABC}}{KO_{AB} + KO_{AC}}, \\qquad p' = \\frac{(KO_A + KO_{ABC})^2}{\\frac{KO_A^2}{s.d._A} + \\frac{KO_{ABC}^2}{s.d._{ABC}}}",
        note: '3 faktörlü (A sabit, B ve C rastgele) modelde tam bir F paydası bulunmadığında kullanılır.'
      }
    ],
    examples: [
      {
        title: 'Çıkmış BKO Sorusu (det-20d2-60042.pdf: A ve B Rastgele 3 Düzey, C Sabit 4 Düzey, n=5)',
        problem: 'A(R, a=3), B(R, b=3), C(Ö, c=4) ve n=5 için A, B, C ve etkileşimlerin F paydalarını bulunuz.',
        steps: [
          'C sabit olduğu için içinde C geçen hiçbir terim rastgele etkenlerin (A, B, AB) BKO suna girmez.',
          'E(KO_A) = σ² + n c σ²_{AB} + b c n σ²_A -> F_A = KO_A / KO_{AB}.',
          'E(KO_B) = σ² + n c σ²_{AB} + a c n σ²_B -> F_B = KO_B / KO_{AB}.',
          'E(KO_C) içinde hem AC hem BC yaşar (C sabiti satır harfi değil; A ve B rastgele olduğu için düşmez, fakat AC+BC ile σ² + n σ²_{ABC} dengelenir): C testi için Pseudo-F: F\'_C = (KO_C + KO_{ABC}) / (KO_{AC} + KO_{BC})!'
        ],
        resultLatex: 'F_A = \\frac{KO_A}{KO_{AB}},\\quad F_B = \\frac{KO_B}{KO_{AB}},\\quad F\'_C = \\frac{KO_C + KO_{ABC}}{KO_{AC} + KO_{BC}}'
      }
    ]
  },
  {
    id: 'dt-blok-rcbd-bibd',
    group: '4. Blok Tasarımları: RCBD & BIBD',
    shortTitle: '4. Blok Tasarımı (RCBD & BIBD)',
    title: 'Rasgele Tamamlanmış Blok (RCBD) ve Dengeli Tamamlanmamış Blok (BIBD)',
    summary: 'Tek bir dış etkeni kontrol eden RCBD ve bir blok bütün muameleleri alamadığında devreye giren, her ara sınavda çıkan Q düzeltmeli BIBD çözümünü kavra.',
    pdfId: 'dt_not1',
    pdfPage: 26,
    basics: {
      title: 'Sıfırdan Mantık: Blok İçinde Yer Yetmezse Ne Olur?',
      steps: [
        {
          heading: '1. Tamamlanmış Blok (RCBD)',
          text: `t adet ilacı test edeceğiz ve elimizde b = 4 hastane (blok) var. Her hastanede her t ilaçtan 1 kez uygulanabiliyorsa bloklar "tamamlanmıştır". RCBD de etkileşim varsayılmaz ($E = Hata$); blok varyansı hatadan düşülür.`
        },
        {
          heading: '2. Tamamlanmamış Blok (BIBD) ve Düzeltilmiş Q_j',
          text: `Bir otomobilin aynı anda sadece $k = 3$ tekerlek pozisyonu var ama biz $t = 4$ marka lastik test etmek istiyoruz! Her blok yalnızca $k < t$ deneme alabildiği için deneme ortalamaları doğrudan kıyaslanamaz (bazı lastikler daha iyi arabalara denk gelmiş olabilir).\n**Çözüm:** Her çifti eşit $\\lambda$ kez yan yana getiren dengeli plan kurulur ve her denemenin toplamından içinde bulunduğu blokların ortalaması düşülür: **$Q_{\\cdot j} = T_{\\cdot j} - \\frac{1}{k}\\sum_{i \\ni j} B_i$**.`
        }
      ]
    },
    keyPoints: [
      'BIBD denge şartları: N = b·k = t·r ve λ(t - 1) = r(k - 1) (λ mutlaka tam sayı olmalıdır!).',
      'BIBD çözümünde "Düzeltilmiş Deneme" hesaplanırken KT_Blok düzeltilmemiş alınır; eğer Blok etkisinin kendi F testi istenirse bu kez KT_Deneme düzeltilmemiş + KT_Düzeltilmiş Blok hesaplanır!',
      'Her iki yaklaşımda da KT_Hata ve KO_Hata birebir aynı çıkar (Sağlama!).'
    ],
    formulas: [
      {
        id: 'f-dt-bibd-params',
        label: 'BIBD Denge Koşulu ve Düzeltilmiş Deneme (Q_{.j})',
        latex: '\\lambda = \\frac{r(k-1)}{t-1}, \\qquad Q_{\\cdot j} = T_{\\cdot j} - \\frac{1}{k}\\sum_{i \\ni j} B_i, \\qquad KT_{\\text{Düz. Deneme}} = \\frac{k\\sum_{j=1}^t Q_{\\cdot j}^2}{\\lambda t}',
        note: 'Kontrol kuralı: ∑ Q_{.j} = 0 olmalıdır! Hata s.d. = N - b - t + 1.'
      },
      {
        id: 'f-dt-bibd-blok',
        label: 'Düzeltilmiş Blok Formülü',
        latex: 'Q_{i\\cdot} = r B_i - \\sum_{j \\in i} T_{\\cdot j} \\;(\\text{veya } B_i - \\tfrac{1}{r}\\sum T_{\\cdot j}), \\qquad KT_{\\text{Düz. Blok}} = \\frac{\\sum_{i=1}^b Q_{i\\cdot}^2}{r \\lambda b \\text{ (notasyon: } k\\text{ yerine } r\\text{ ölçeği)}}',
        note: 'Notlarda iki eşdeğer yazım vardır: Q_{i.} = r B_i - ∑_{j∈i} T_{.j} alındığında payda r·λ·t değil, ∑ Q_{i.}² / (r · λ · b)? Dikkat: λ(t-1)=r(k-1) gereği Q_i. = B_i - (1/r)∑_{j∈i} T_{.j} için r·∑Q²/(λ·b)! Pratikte KT_Düz.Blok = KT_Top - KT_Deneme(ham) - KT_Hata ile her zaman hatasız kontrol edebilirsin!'
      }
    ],
    examples: [
      {
        title: 'Vize Çıkmış BIBD: 4×4 Matris (deney-vizee.pdf)',
        problem: 'B1=(1,-,10,6), B2=(-,4,6,4), B3=(2,6,8,-), B4=(0,2,-,8). F_tablo = 3 için çözümleyiniz.',
        steps: [
          'b=4, t=4, k=3, r=3, N=12, λ = 3(2)/3 = 2. B toplamları: (17, 14, 16, 10), T toplamları: (3, 12, 24, 18), Genel Toplam = 57.',
          'CF = 57²/12 = 270.75, KT_Top = 377 - 270.75 = 106.25, KT_Blok(ham) = (17²+14²+16²+10²)/3 - 270.75 = 9.583.',
          'Q_1 = 3 - (17+16+10)/3 = -11.333; Q_2 = 12 - (14+16+10)/3 = -1.333; Q_3 = 24 - 47/3 = +8.333; Q_4 = 18 - 41/3 = +4.333.',
          'KT_Düz.Deneme = 3 * [(-11.333)² + (-1.333)² + 8.333² + 4.333²] / (2*4) = 81.917.',
          'KT_Hata = 106.25 - 9.583 - 81.917 = 14.750 (s.d.=5, KO_Hata = 2.95) -> F_Deneme = 27.306 / 2.95 = 9.26 > 3 (RED!).'
        ],
        resultLatex: 'KT_{\\text{Düz. Deneme}} = 81.92,\\quad F_{\\text{Deneme}} = 9.26 > 3 \\implies H_0\\; \\text{RED}'
      }
    ]
  },
  {
    id: 'dt-kare-latin-youden',
    group: '5. Kare Düzenler: Latin, Greko & Youden',
    shortTitle: '5. Latin Kare, Greko-Latin & Youden',
    title: 'Latin Kare, Greko-Latin Kare ve Tamamlanmamış Latin (Youden) Karesi',
    summary: 'İki (veya üç) yönden gelen gürültü faktörünü aynı anda yok eden Sudoku benzeri Kare Tasarımlarını öğren.',
    pdfId: 'dt_not1',
    pdfPage: 34,
    basics: {
      title: 'Sıfırdan Mantık: İki Yönlü Bloklama = Sudoku',
      steps: [
        {
          heading: '1. Latin Kare (p × p)',
          text: `4 yakıt katkısını ($A,B,C,D$) test ediyoruz ama hem **Sürücü** (satır) hem de **Araba** (sütun) sonucu etkiliyor. $4\\times 4$ tabloda her harf her satırda ve her sütunda **tam 1 kez** yer alacak şekilde dizilirse hem sürücü hem araba gürültüsünü hatadan ayırırız — üstelik $4^3 = 64$ deney yerine sadece $16$ deneyle!`
        },
        {
          heading: '2. Greko-Latin & Youden Karesi',
          text: `• Üçüncü bir gürültü kaynağı daha varsa (örneğin Gün = $\\alpha, \\beta, \\gamma, \\delta$), Latin harflerinin yanına her çifti tam 1 kez eşleyen Yunan harfleri konur (**Greko-Latin Karesi**, $p \\neq 6$).\n• Latin kareden simetrik olarak 1 satır veya sütun çıkarılırsa **Youden Karesi** (tamamlanmamış Latin kare) olur; BIBD mantığıyla çözülür.`
        }
      ]
    },
    keyPoints: [
      'Latin Karede tüm faktörlerin düzey sayısı birbirine eşit (p = satır = sütun = harf) olmalıdır.',
      'Serbestlik dereceleri: Satır (p-1), Sütun (p-1), Deneme (p-1), Hata (p-1)(p-2), Toplam (p² - 1). (p=2 için hata s.d. = 0 olur, Latin kare kurulamaz!)',
      'Latin Karede etkileşimlerin sıfır olduğu varsayılır; varsa hata karesine karışır.'
    ],
    formulas: [
      {
        id: 'f-dt-latin',
        label: 'p×p Latin Kare ANOVA Ayrışımı',
        latex: 'y_{ijk} = \\mu + R_i + C_j + D_k + \\varepsilon_{ijk}, \\quad s.d._{\\text{Hata}} = (p-1)(p-2), \\quad KT_D = \\sum_{k=1}^p \\frac{T_{\\cdot\\cdot k}^2}{p} - CF',
        note: 'Satır KT_R ve Sütun KT_C aynı şekilde satır/sütun toplamlarının p ye bölünüp CF çıkarılmasıyla bulunur.'
      },
      {
        id: 'f-dt-greko',
        label: 'Greko-Latin Karesi Modeli',
        latex: 'y_{ijkl} = \\mu + R_i + C_j + D_k + G_l + \\varepsilon_{ijkl}, \\qquad s.d._{\\text{Hata}} = (p-1)(p-3)',
        note: 'p ≥ 4 için anlamlı hata s.d. üretir; p = 3 te hata s.d. = 0 çıkar!'
      }
    ],
    examples: [
      {
        title: '08.01.2020 Final S1: 4×4 Benzin Katkısı Latin Karesi',
        problem: '4 sürücü × 4 araba üzerinde A,B,C,D yakıt katkıları deneniyor (N=16, T=323, CF=6520.56).',
        steps: [
          'Harf toplamları: A=75, B=88, C=84, D=76 -> KT_Katkı = (75²+88²+84²+76²)/4 - 6520.56 = 29.69 (KO = 9.90).',
          'Sürücü toplamları: (95,96,60,72) -> KT_Sürücü = 235.69 (KO = 78.56).',
          'Araba toplamları: (79,80,76,88) -> KT_Araba = 19.69 (KO = 6.56).',
          'KT_Hata = 310.44 - (29.69 + 235.69 + 19.69) = 25.38 (s.d. = 6, KO_Hata = 4.23).',
          'F_Katkı = 9.90 / 4.23 = 2.34 < 4.76 (Kabul); F_Sürücü = 18.58 > 4.76 (Sürücü farkı çok anlamlı!).'
        ],
        resultLatex: 'F_{\\text{Katkı}} = 2.34\\;(\\text{Anlamsız}), \\qquad F_{\\text{Sürücü}} = 18.58\\;(\\text{Anlamlı})'
      }
    ]
  },
  {
    id: 'dt-ic-ice-nested',
    group: '6. İç İçe (Nested / Hiyerarşik) Tasarımlar',
    shortTitle: '6. İç İçe (Nested) Tasarımlar',
    title: 'İç İçe (Hiyerarşik) Deney Tasarımları ve Varyans Bileşenleri',
    summary: 'İki faktör ne zaman çapraz (AxB) değil de B(A) iç içedir? Sınavda en çok puan kaybettiren "F_A hangi MS e bölünür?" tuzağını kesinleştir.',
    pdfId: 'dt_not2',
    pdfPage: 9,
    basics: {
      title: 'Sıfırdan Mantık: Çapraz mı İç İçe mi Nasıl Anlaşılır?',
      steps: [
        {
          heading: '1. Alt Etkenin Düzeyleri Üst Etkenler Arasında Ortak mı?',
          text: `• **Çapraz (Faktöriyel):** Aynı 3 operatör Makine 1, 2 ve 3 ün HEPSİNİ sırayla kullanıyorsa A ve B çaprazdır; A×B etkileşimi vardır.\n• **İç İçe (Nested):** Farklı fabrikalardaki/makinelerdeki operatörler farklı kişilerse Makine 1 in "Operatör 1"i ile Makine 2 nin "Operatör 1"i aynı kişi DEĞİLDİR! Dolayısıyla $B$, $A$ nın içindedir: **$B(A)$**. Etkileşim $AB$ terimi ASLA yoktur!`
        },
        {
          heading: '2. Kritik Tuzak: Rastgele B(A) Varsa F_A Paydası KO_B(A) Olur!',
          text: `Çünkü Makine $A$'nın ortalaması o makineye düşen özel operatör grubunun ($B(A)$) rastgele etkisini de sırtında taşır! BKO sütunu yazdığımızda $E(KO_A) = \\sigma_\\varepsilon^2 + n\\sigma_{B(A)}^2 + bn\\sigma_A^2$ çıkar; bu yüzden $F_A = KO_A / KO_{B(A)}$ bölünür, $KO_{Hata}$'ya bölünmez!`
        }
      ]
    },
    keyPoints: [
      'Model (2 aşamalı): y_{ijk} = μ + A_i + B_{j(i)} + ε_{k(ij)}. Serbestlik dereceleri: A için (a-1), B(A) için a(b-1), Hata için ab(n-1).',
      'İç İçe tasarımda hiçbir indiste parantez dışı alt simge alt faktör olarak serbest gezmez; B_j değil B_{j(i)} yazılır.',
      'A ve B sabit, C rastgele ve C ⊂ B ⊂ A olan 3 aşamalı tasarımda hem F_A hem de F_{B(A)} paydasına KO_{C(AB)} gelir!'
    ],
    formulas: [
      {
        id: 'f-dt-nested-ss',
        label: '2 Aşamalı İç İçe (Nested) Kareler Toplamları',
        latex: 'KT_A = \\sum_{i=1}^a \\frac{T_{i\\cdot\\cdot}^2}{bn} - CF, \\qquad KT_{B(A)} = \\sum_{i=1}^a \\sum_{j=1}^b \\frac{T_{ij\\cdot}^2}{n} - \\sum_{i=1}^a \\frac{T_{i\\cdot\\cdot}^2}{bn}',
        note: 'Pratik formül: KT_{B(A)} aslında KT_B + KT_{AB} toplamına cebirsel olarak eşittir (etkileşim olmadığı için hepsi yuva içine toplanır!).'
      },
      {
        id: 'f-dt-nested-bko',
        label: 'Rastgele İç İçe BKO & Varyans Bileşenleri',
        latex: 'E(KO_A) = \\sigma_e^2 + n\\sigma_{B}^2 + bn\\sigma_A^2 \\implies \\hat{\\sigma}_A^2 = \\frac{KO_A - KO_{B(A)}}{bn}, \\qquad \\hat{\\sigma}_{B(A)}^2 = \\frac{KO_{B(A)} - KO_e}{n}',
        note: 'A sabit B rastgele olsa bile BKO da σ_B² yaşadığı için F_A = KO_A / KO_{B(A)} değişmez!'
      }
    ],
    examples: [
      {
        title: '08.01.2020 Final S2: 4 Makine × 3 Operatör (n=2)',
        problem: 'KO_Makine = 1205.89 (sd=3), KO_Op(Mak) = 352.21 (sd=8), KO_Hata = 84.50 (sd=12).',
        steps: [
          'Her makinedeki operatörler farklı ve rastgele seçilmiş -> İç İçe (Nested) Rastgele Model.',
          'F_Makine = 1205.89 / 352.21 = 3.424 < F_{3,8;0.05} = 4.066 -> Makine etkisi ANLAMLI DEĞİL! (Dikkat: 84.50 ye bölenler 14.27 bulup yanılır!)',
          'F_Op(Mak) = 352.21 / 84.50 = 4.168 > F_{8,12;0.05} = 2.849 -> Operatör farkı anlamlı.',
          'Varyans payları: σ_e² = 84.50 (%23.4), σ_B² = (352.21-84.50)/2 = 133.85 (%37.1), σ_A² = (1205.89-352.21)/6 = 142.28 (%39.5).'
        ],
        resultLatex: 'F_A = \\frac{1205.89}{352.21} = 3.424,\\qquad F_{B(A)} = \\frac{352.21}{84.50} = 4.168'
      }
    ]
  },
  {
    id: 'dt-bolunmus-parseller',
    group: '7. Bölünmüş Parseller (Split-Plot)',
    shortTitle: '7. Bölünmüş Parseller (Split-Plot)',
    title: 'Bölünmüş Parseller (Split-Plot) Tasarımı ve İki Hata Terimi',
    summary: 'Faktörlerden birini değiştirmek zorsa (büyük fırın sıcaklığı, sulama alanı) neden iki ayrı hata (Ana Parsel Hatası ve Alt Parsel Hatası) kullanıldığını öğren.',
    pdfId: 'dt_not2',
    pdfPage: 18,
    basics: {
      title: 'Sıfırdan Mantık: İki Katmanlı Rastgeleleştirme',
      steps: [
        {
          heading: '1. Ana Parsel (Whole-Plot) vs Alt Parsel (Sub-Plot)',
          text: `Bir fırın düşünün: Sıcaklığı (Faktör A) 200°C den 400°C ye çıkarmak çok zahmetli ve yavaş ama aynı anda fırının içine 3 farklı kaplamalı (Faktör B) metal parça koyabiliyorsunuz!\n• Sıcaklık her blokta (günde) **Ana Parsel** olur ve kendi rastgele hatasını taşır: **Hata (a) = Tekrar × A**.\n• Kaplama ise her fırın çalışması içinde **Alt Parsel**lere dağıtılır; daha hassas karşılaştırıldığı için kendi küçük hatasına bölünür: **Hata (b)**.`
        },
        {
          heading: '2. İç İçe (Nested) ile Farkı Nedir? (Sınav Klasik Sorusu!)',
          text: `• İç İçe tasarımda $A$ ve $B$ arasında **etkileşim $AB$ yoktur** çünkü alt düzeyler ortak değildir.\n• Bölünmüş Parsellerde **her iki faktör de aynı deney biriminde çapraz bulunur ($AB$ etkileşimi VARDIR ve test edilir!)**; tek fark iki aşamalı kısıtlı rastgeleleştirme nedeniyle hatanın Hata(a) ve Hata(b) diye ikiye ayrılmasıdır.`
        }
      ]
    },
    keyPoints: [
      'Model: y_{ijk} = μ + R_i + A_j + (RA)_{ij} [Hata(a)] + B_k + (AB)_{jk} + ε_{ijk} [Hata(b)].',
      'Ana faktör A, kendi büyük hatası olan KO_{Hata(a)} = KO_{RA} ile test edilir: F_A = KO_A / KO_{RA}.',
      'Alt faktör B ve etkileşim AB ise çok daha hassas (küçük) olan KO_{Hata(b)} ile test edilir!'
    ],
    formulas: [
      {
        id: 'f-dt-splitplot',
        label: 'Bölünmüş Parsel Modeli ve Hata Terimleri',
        latex: 'y_{ijk} = \\mu + R_i + A_j + \\underbrace{\\delta_{ij}}_{\\text{Hata }(a)} + B_k + (AB)_{jk} + \\underbrace{\\varepsilon_{ijk}}_{\\text{Hata }(b)}',
        note: 's.d._Tekrar = r-1, s.d._A = a-1, s.d._Hata(a) = (r-1)(a-1); s.d._B = b-1, s.d._AB = (a-1)(b-1), s.d._Hata(b) = a(r-1)(b-1).'
      }
    ],
    examples: [
      {
        title: '03.02.2022 Final S1 Karşılaştırması: A(2), B(2), C(3), n=2',
        problem: 'Aynı faktör yapısı için Bölünmüş Parsel ve İç İçe modellerinin temel farkını özetleyiniz.',
        steps: [
          'Bölünmüş Parsel: Tekrar (n=2) bloktır; Ana parsel A (sd=1), Hata(a)=Tekrar×A (sd=1), Alt parselde B, C ve tüm ikili/üçlü etkileşimler Hata(b) ile sınanır.',
          'İç İçe Tasarım: Tekrarlar blok değil doğrudan hücre içi replikasyondur; B ⊂ A ve C ⊂ B olduğu için AB, AC, BC etkileşimleri sıfırdır ve hata tek terimdir (sd = a·b·c·(n-1) = 12).'
        ],
        resultLatex: '\\text{Split-Plot: } \\text{AB etkileşimi VAR, Hata iki parça } (a,b) \\quad|\\quad \\text{Nested: Etkileşim YOK, Tek Hata}'
      }
    ]
  },
  {
    id: 'dt-2k-3k-yates-karisimi',
    group: '8. 2^k ve 3^2 Faktöriyel, Yates & Etki Karışımı',
    shortTitle: '8. 2^k, 3^2 Faktöriyel, Yates & Karışım',
    title: '2^k Faktöriyel, Yates Algoritması, Etki Karışımı (Confounding) & Nicel 3^2',
    summary: 'Final ve Büt sınavlarının %50-%70 puanını getiren Yates tablosunu, L mod 2 ile bloklara ayırmayı ve 3^2 doğrusal/karesel (AD, ADBK) hesaplarını hatasız çöz.',
    pdfId: 'dt_not1',
    pdfPage: 36,
    basics: {
      title: 'Sıfırdan Mantık: Yates Algoritması & Etki Karışımı',
      steps: [
        {
          heading: '1. Yates Tablosunun 3 Saniyelik Kuralı (Standart Sıra!)',
          text: `Gözlemleri **mutlaka standart sırada** yaz: 2³ için \`(1), a, b, ab, c, ac, bc, abc\` (yeni harfi al sırayla öncekilerle çarp!).\nSonra 1. Sütun için: İlk 4 satır = ikili çiftlerin **toplamı** ($y_1+y_2, y_3+y_4,\\dots$); Son 4 satır = ikili çiftlerin **ikinciden birincisi çıkarılmış farkı** ($y_2-y_1, y_4-y_3,\\dots$). Aynı işlemi $k$ kez tekrarla; $k$. sütundaki kareler toplamı doğrudan $KT = Y_k^2 / (r \\cdot 2^k)$ verir!`
        },
        {
          heading: '2. Etki Karışımı (Confounding) — Blok Küçükse En Yüksek Etkileşimi Feda Et!',
          text: `2³ deneyinde 8 işlem var ama fırın tek seferde en fazla 4 parça alıyor! O halde deneyi 4 erlik 2 bloka bölmeliyiz; ancak blok farkı denemedeki bir etkiyle üst üste biner. Kim feda edilir? En önemsiz üçlü etkileşim **$ABC$**!\nKural: $L = a_1 x_1 + a_2 x_2 + a_3 x_3 \\pmod 2$. ABC için $L = x_1+x_2+x_3$. Çift çıkanlar ($0, 2 \\implies (1), ab, ac, bc$) Blok 1 e; tek çıkanlar ($1, 3 \\implies a, b, c, abc$) Blok 2 ye konur!`
        },
        {
          heading: '3. Kısmi Etki Karışımı (Birden Fazla Tekrar)',
          text: `I. tekrarda $AB$, II. tekrarda $BC$, III. tekrarda $ABC$ karıştırılırsa hiçbir etki tamamen kaybedilmez! Karıştırılan bir etkinin $KT$'si hesaplanırken **yalnızca karıştırılmadığı tekrarlar** toplanır ve payda $r_{\\text{etkin}} \\cdot 2^k$ olur (3 tekrardan 1'inde karıştıysa payda $2\\cdot 8 = 16$).`
        }
      ]
    },
    keyPoints: [
      'Yates çıktısındaki ilk satır her zaman Genel Toplamdır; sonraki satırlar standart sırayla aynı sıradaki etkilere karşılık gelir: T, A, B, AB, C, AC, BC, ABC.',
      'Nicel eşit aralıklı 3² tasarımda ortogonal polinom katsayıları: Doğrusal (D) = (-1, 0, +1) [kare toplamı 2], Karesel (K) = (+1, -2, +1) [kare toplamı 6].',
      'İki bileşenli etkileşim KT_{A_D B_K} için ağırlıklar w_{ij} = c_{A_D}(j)·c_{B_K}(i) çarpılır ve payda n · ∑w_{ij}² = n · (∑c_A²)·(∑c_B²) olur!'
    ],
    formulas: [
      {
        id: 'f-dt-yates',
        label: 'Yates Kareler Toplamı ve Etki Büyüklüğü',
        latex: 'KT_{\\text{etki}} = \\frac{(Y_k)^2}{r \\cdot 2^k}, \\qquad \\text{Etki} = \\frac{Y_k}{r \\cdot 2^{k-1}}, \\qquad L = \\sum_{i=1}^k a_i x_i \\pmod 2',
        note: 'r: tekrar sayısı. Kısmi karışımda o etki kaç tekrarda karıştırılmadıysa r yerine o sayı (etkin tekrar) yazılır.'
      },
      {
        id: 'f-dt-3k-ortho',
        label: 'Nicel 3² Doğrusal (D) ve Karesel (K) Kontrastlar',
        latex: 'c_D = (-1,\\; 0,\\; +1), \\quad c_K = (+1,\\; -2,\\; +1), \\qquad KT_{A_D} = \\frac{(-A_0 + A_2)^2}{n\\cdot 3\\cdot 2}, \\qquad KT_{A_D B_K} = \\frac{\\left(\\sum_{i,j} c_{B_K,i} c_{A_D,j} T_{ij}\\right)^2}{n\\cdot 2 \\cdot 6}',
        note: 'T_{ij} yerine ham hücre toplamları (n tekrarın toplamı) konursa payda n·12 = 2·12 = 24 olur.'
      }
    ],
    examples: [
      {
        title: '09.01.2025 Final Ön & Arka Yüz (2³ ABC Karışımı + 3² AD ve ADBK)',
        problem: 'Ön: (1)=30, a=57, b=35, ab=60, c=65, ac=75, bc=66, abc=80 (ABC karışık). Arka: 3² (n=2) A_top=(16,21,26).',
        steps: [
          'Ön (L = x1+x2+x3 mod 2): Blok 1 (çift) = {(1)=30, ab=60, ac=75, bc=66} (Top=231); Blok 2 (tek) = {a=57, b=35, c=65, abc=80} (Top=237).',
          'Yates Sütun 3 -> Y_3 = [468, 76, 14, 2, 104, -28, -2, 6]; bölünerek KT: A=722, B=24.5, AB=0.5, C=1352, AC=98, BC=0.5, ABC(=Blok)=4.5.',
          'Arka (3²): L_{AD} = -1(16) + 0(21) + 1(26) = 10 -> KT_{AD} = 10² / (2·3·2) = 100/12 = 8.333.',
          'KT_{AD BK}: Hücre toplamları matrisi [[-3,-6,1],[4,8,7],[15,19,18]] ile W_BK×AD çaprazından L = 1 -> KT_{AD BK} = 1² / 24 = 0.0417.'
        ],
        resultLatex: 'KT_A = 722,\\; KT_C = 1352,\\; KT_{\\text{Blok}} = 4.5 \\quad|\\quad KT_{A_D} = 8.333,\\; KT_{A_D B_K} = 0.0417'
      }
    ]
  }
];

export const IST403_CHEATSHEET_PRESETS = [
  {
    id: 'ist403-tum-sinav',
    name: 'İST403 Deney Tasarımı Tam Sınav Paketi (Vize + Final)',
    description: 'ANOVA, Ortogonal Kontrastlar, Tukey/Scheffe, BKO Karma/Rastgele, Pseudo-F, BIBD, Latin/Greko-Latin, İç İçe, Split-Plot, Yates & 3² Doğrusal/Karesel.',
    formulaIds: [
      'f-dt-anova-ss',
      'f-dt-anova-f',
      'f-dt-contrast',
      'f-dt-tukey-scheffe',
      'f-dt-bko-2way',
      'f-dt-satterthwaite',
      'f-dt-bibd-params',
      'f-dt-bibd-blok',
      'f-dt-latin',
      'f-dt-greko',
      'f-dt-nested-ss',
      'f-dt-nested-bko',
      'f-dt-splitplot',
      'f-dt-yates',
      'f-dt-3k-ortho'
    ]
  }
];
