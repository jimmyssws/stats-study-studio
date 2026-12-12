/**
 * Smart Note Processor Engine
 * Ham ders notunu analiz eder, yapılandırır, formül ve kodları ayırır,
 * aktif hatırlama flashcard'ları ve vize/final tarzı sınav soruları üretir.
 */

function cleanLines(text) {
  return text.split('\n').map(l => l.trim()).filter(Boolean);
}

// LaTeX ve istatistik terimleri tespiti
function detectFormulasAndTerms(text, courseId) {
  const formulas = [];
  const lines = text.split('\n');

  // Metin içi $...$ veya $$...$$ formülleri
  const mathRegex = /\$\$([\s\S]*?)\$\$|\$([^\$\n]+)\$/g;
  let match;
  while ((match = mathRegex.exec(text)) !== null) {
    const rawFormula = (match[1] || match[2]).trim();
    if (rawFormula && !formulas.some(f => f.formula === rawFormula)) {
      formulas.push({
        title: "Ders İçi Matematiksel İfade",
        formula: rawFormula,
        explanation: "Ders notundan çıkarılan formül / gösterim"
      });
    }
  }

  // Ders özelinde beklenen temel formül ve parametre eşleştirmeleri
  if (courseId === 'IST401') {
    if (text.toLowerCase().includes('kovaryans') || text.toLowerCase().includes('varyans') || text.toLowerCase().includes('sigma')) {
      formulas.push({
        title: "Örneklem Kovaryans Matrisi (S)",
        formula: "S = \\frac{1}{n-1} \\sum_{i=1}^n (X_i - \\bar{X})(X_i - \\bar{X})'",
        explanation: "p değişkenli n birimlik veri setinde değişkenler arası kovaryansı ölçer."
      });
    }
    if (text.toLowerCase().includes('hotelling') || text.toLowerCase().includes('t2') || text.toLowerCase().includes('t kare')) {
      formulas.push({
        title: "Hotelling T² Test İstatistiği",
        formula: "T^2 = n (\\bar{X} - \\mu_0)' S^{-1} (\\bar{X} - \\mu_0)",
        explanation: "Çok değişkenli tek örneklem ortalama vektörü hipotez testi."
      });
    }
    if (text.toLowerCase().includes('pca') || text.toLowerCase().includes('temel bileşen') || text.toLowerCase().includes('özdeğer')) {
      formulas.push({
        title: "Özdeğer - Özvektör Karakteristik Denklemi",
        formula: "\\det(\\Sigma - \\lambda I) = 0 \\quad \\text{ve} \\quad (\\Sigma - \\lambda_j I) e_j = 0",
        explanation: "Boyut indirgemede temel bileşen varyanslarını belirler."
      });
    }
  } else if (courseId === 'IST301') {
    if (text.toLowerCase().includes('basit') || text.toLowerCase().includes('brö') || text.toLowerCase().includes('varyans')) {
      formulas.push({
        title: "BRÖ Örneklem Ortalamasının Varyansı (Yerine Koymadan)",
        formula: "V(\\bar{y}) = \\frac{S^2}{n} \\left(1 - \\frac{n}{N}\\right) = \\frac{S^2}{n} (1 - f)",
        explanation: "1-f terimi sonlu ana kütle düzeltme katsayısıdır."
      });
    }
    if (text.toLowerCase().includes('tabakalı') || text.toLowerCase().includes('neyman')) {
      formulas.push({
        title: "Neyman Optimal Örneklem Dağıtımı",
        formula: "n_h = n \\cdot \\frac{N_h S_h}{\\sum_{k=1}^L N_k S_k}",
        explanation: "Varyansı minimum kılacak tabaka örneklem büyüklüğü."
      });
    }
  } else if (courseId === 'IST403') {
    if (text.toLowerCase().includes('anova') || text.toLowerCase().includes('f testi') || text.toLowerCase().includes('f istatistiği')) {
      formulas.push({
        title: "Tek Faktörlü ANOVA F Testi",
        formula: "F = \\frac{MS_{Muamele}}{MS_{Hata}} = \\frac{SS_{Muamele} / (k - 1)}{SS_{Hata} / (N - k)}",
        explanation: "Gruplar arası varyans ile grup içi varyans oranını test eder."
      });
    }
  } else if (courseId === 'IST333') {
    if (text.toLowerCase().includes('ki-kare') || text.toLowerCase().includes('kikare') || text.toLowerCase().includes('chi')) {
      formulas.push({
        title: "Pearson Ki-Kare Test İstatistiği",
        formula: "\\chi^2 = \\sum_{i=1}^r \\sum_{j=1}^c \\frac{(O_{ij} - E_{ij})^2}{E_{ij}}, \\quad E_{ij} = \\frac{R_i C_j}{N}",
        explanation: "Kontenjans tablosunda satır ve sütun değişkenlerinin bağımsızlığını test eder."
      });
    }
    if (text.toLowerCase().includes('odds') || text.toLowerCase().includes('risk')) {
      formulas.push({
        title: "Odds Oranı (Cross-Product Ratio)",
        formula: "\\theta = \\frac{p_1 / (1 - p_1)}{p_2 / (1 - p_2)} = \\frac{a \\cdot d}{b \\cdot c}",
        explanation: "2x2 tablolarda maruz kalma ve sonuç arasındaki ilişki gücü."
      });
    }
  }

  return formulas;
}

// Kod blokları tespiti (R, Python, SQL)
function extractCodeBlocks(text) {
  const blocks = [];
  const codeRegex = /```([a-zA-Z0-9]*)\n([\s\S]*?)```/g;
  let match;
  while ((match = codeRegex.exec(text)) !== null) {
    blocks.push({
      language: match[1] || 'r',
      code: match[2].trim()
    });
  }
  return blocks;
}

// Akıllı Flashcard üretici (Active Recall)
function generateFlashcards(text, title, course, formulas) {
  const cards = [];
  const lines = text.split('\n').filter(l => l.trim().length > 10);

  // Tanım veya açıklama satırlarını yakala
  lines.forEach((line) => {
    // "Kavram: Açıklama" veya "Kavram - Açıklama" veya "Kavram = Açıklama"
    const defMatch = line.match(/^[-*•]?\s*([^:\-—=]{3,40})\s*[:\-—=]\s*(.+)$/);
    if (defMatch) {
      const term = defMatch[1].trim();
      const def = defMatch[2].trim();
      if (term.length > 2 && def.length > 5 && !term.toLowerCase().startsWith('http')) {
        cards.push({
          id: `fc_${Date.now()}_${Math.random().toString(36).substr(2, 5)}`,
          question: `${term} nedir / nasıl tanımlanır?`,
          answer: def,
          topic: title || course.name,
          difficulty: "Orta"
        });
      }
    }
  });

  // Formüllerden soru üret
  formulas.forEach(f => {
    cards.push({
      id: `fc_f_${Date.now()}_${Math.random().toString(36).substr(2, 5)}`,
      question: `${f.title} formülü nedir ve ne zaman kullanılır?`,
      answer: `Formül: $$${f.formula}$$\n\nAçıklama: ${f.explanation}`,
      topic: course.name,
      difficulty: "Zor"
    });
  });

  // Eğer kart sayısı azsa metinden anahtar sorular çıkar
  if (cards.length < 3) {
    cards.push({
      id: `fc_gen_1`,
      question: `${title || course.name} dersinde ele alınan temel problem nedir?`,
      answer: text.slice(0, 200) + '...',
      topic: course.name,
      difficulty: "Kolay"
    });
    cards.push({
      id: `fc_gen_2`,
      question: `Bu derste dikkat edilmesi gereken en önemli varsayım veya kural nedir?`,
      answer: `Metin içeriğinde belirtilen yöntemlerin geçerlilik koşulları ve veri varsayımları kontrol edilmelidir.`,
      topic: course.name,
      difficulty: "Orta"
    });
  }

  return cards;
}

// Vize / Final Sınav Soruları Üretici
function generateQuizQuestions(text, title, course, formulas) {
  const questions = [];

  if (formulas.length > 0) {
    const f = formulas[0];
    questions.push({
      id: `q_1`,
      type: "multiple-choice",
      question: `Aşağıdakilerden hangisi "${f.title}" için doğru formülasyondur?`,
      options: [
        f.formula,
        f.formula.replace('n-1', 'n').replace('+', '-'),
        `\\sqrt{${f.formula.slice(0, 15)}}`,
        `\\frac{1}{N} \\sum X_i`
      ],
      correctAnswer: 0,
      explanation: f.explanation
    });
  }

  questions.push({
    id: `q_2`,
    type: "multiple-choice",
    question: `${course.code} kapsamında "${title || 'bu konu'}" incelenirken en temel amaç aşağıdakilerden hangisidir?`,
    options: [
      "Verideki temel eğilimleri, dağılım yapısını ve parametreleri doğru yöntemle modellemek",
      "Gereksiz değişkenleri artırarak hata payını yükseltmek",
      "Tüm parametreleri doğrudan 0 kabul ederek analizi sonlandırmak",
      "Yalnızca tek bir birim üzerinden genelleme yapmak"
    ],
    correctAnswer: 0,
    explanation: "İstatistikte amaç kitle parametrelerini en düşük varyans ve yansızlıkla tahmin etmektir."
  });

  questions.push({
    id: `q_3`,
    type: "open-ended",
    question: `Klasik Sınav Sorusu: "${title || course.name}" konusundaki temel varsayımları ve uygulama adımlarını kısaca açıklayınız.`,
    options: [],
    correctAnswer: 0,
    explanation: `Beklenen Cevap: Konunun teorik dayanağı, test istatistiği ve serbestlik derecesi gibi kriterler adım adım belirtilmelidir.\nİlgili ders: ${course.name} (${course.instructor})`
  });

  return questions;
}

// Yapılandırılmış Markdown Hazırlayıcı (Obsidian Dostu)
function buildStructuredMarkdown(params) {
  const { course, title, date, rawText, formulas, codeBlocks, flashcards, quizQuestions } = params;

  let md = `---
ders: "${course.code} - ${course.name}"
hoca: "${course.instructor}"
tarih: ${date}
konu: "${title}"
etiketler:
  - ders-notu
  - ${course.code.toLowerCase()}
  - istatistik
---

# 📚 ${course.code}: ${title}

> [!abstract] Ders Künyesi
> - **Ders:** [[${course.obsidianFolder}/00_Ders_Plani|${course.code} - ${course.name}]]
> - **Öğretim Görevlisi:** ${course.instructor}
> - **Tarih:** ${date}

---

## 📌 Konu Özeti & Ana Fikir
`;

  // Ham metni temizle ve alt başlıklara böl
  const paragraphs = rawText.split('\n\n').filter(p => p.trim());
  paragraphs.forEach(p => {
    md += `${p.trim()}\n\n`;
  });

  // Formüller Varsa Ekle
  if (formulas.length > 0) {
    md += `---

## 🧮 Matematiksel Formüller ve Test İstatistikleri
`;
    formulas.forEach(f => {
      md += `> [!tip] ${f.title}
> $$${f.formula}$$
> *${f.explanation}*

`;
    });
  }

  // Kod Blokları Varsa Ekle
  if (codeBlocks.length > 0) {
    md += `---

## 💻 Uygulama ve Kod Blokları
`;
    codeBlocks.forEach(b => {
      md += `\`\`\`${b.language}
${b.code}
\`\`\`

`;
    });
  }

  // Flashcards (Aktif Hatırlama)
  if (flashcards.length > 0) {
    md += `---

## 🃏 Aktif Hatırlama (Flashcards)
`;
    flashcards.forEach((card, idx) => {
      md += `### Kart ${idx + 1}: ${card.question}
?
${card.answer}

`;
    });
  }

  // Vize / Final Soruları
  if (quizQuestions.length > 0) {
    md += `---

## 🎯 Vize / Final Çıkabilecek Sorular
`;
    quizQuestions.forEach((q, idx) => {
      md += `> [!example] Soru ${idx + 1}: ${q.question}
`;
      if (q.options && q.options.length > 0) {
        q.options.forEach((opt, oIdx) => {
          const letter = String.fromCharCode(65 + oIdx);
          md += `> - **${letter})** ${opt}\n`;
        });
      }
      md += `> 
> **Çözüm / İpucu:** ${q.explanation}

`;
    });
  }

  md += `---
*Bu not [[Ders Çalışma Uygulaması]] Study Studio tarafından otomatik organize edilmiştir.*
`;

  return md;
}

// Konuya göre çıkabilecek sınav soru tipleri ve çözüm şablonları
function extractQuestionArchetypes(text, courseId, title) {
  const archetypes = [];
  const lower = (text + ' ' + (title || '')).toLowerCase();

  if (courseId === 'IST401') {
    if (lower.includes('hotelling') || lower.includes('t2') || lower.includes('vektör') || lower.includes('ortalama') || lower.includes('hipotez')) {
      archetypes.push({
        type: "Soru Tipi: Tek / İki Örneklem Ortalama Vektörü Testi (Hotelling T²)",
        pattern: "Verilen p değişkenli n birimlik veri setinde H0: μ = μ0 hipotezini test ediniz ve kararınızı açıklayınız.",
        solutionSteps: [
          "1. Örneklem ortalama vektörü (X̄) ve kovaryans matrisi (S) hesaplanır.",
          "2. Ters kovaryans matrisi (S⁻¹) bulunur.",
          "3. T² = n(X̄ - μ0)' S⁻¹ (X̄ - μ0) formülüyle test istatistiği hesaplanır.",
          "4. F = [(n - p) / ((n - 1)p)] * T² dönüşümü yapılarak F tablosuyla (p, n-p serbestlik derecesi) karşılaştırılır.",
          "5. H0 kabul veya ret kararı verilir."
        ],
        tips: "En kritik tuzak: Serbestlik derecesi dönüşüm katsayısını unutmamak ve S matrisinin tersini alırken determinantın 0 olmadığından emin olmak."
      });
    }
    if (lower.includes('pca') || lower.includes('temel bileşen') || lower.includes('özdeğer') || lower.includes('özvektör')) {
      archetypes.push({
        type: "Soru Tipi: Temel Bileşenler Analizi (PCA) ve Boyut İndirgeme",
        pattern: "Verilen kovaryans (Σ) veya korelasyon (R) matrisinin temel bileşenlerini bulunuz ve toplam varyansın % kaçını açıkladığını hesaplayınız.",
        solutionSteps: [
          "1. |Σ - λI| = 0 karakteristik denkleminden özdeğerler (λ1 ≥ λ2 ≥ ... ≥ λp) çözülür.",
          "2. Her bir özdeğer için (Σ - λi I) e_i = 0 ve ||e_i|| = 1 olacak şekilde normalize edilmiş özvektörler (e_i) bulunur.",
          "3. Y1 = e11*X1 + ... + e1p*Xp şeklinde temel bileşen denklemleri yazılır.",
          "4. Açıklanan varyans oranı = λi / Tr(Σ) olarak bulunur."
        ],
        tips: "Özvektörlerin mutlaka birim uzunluğa normalize edilmesi (e'e = 1) gerekir."
      });
    }
  } else if (courseId === 'IST301') {
    if (lower.includes('brö') || lower.includes('basit') || lower.includes('yerine koymadan') || lower.includes('kitle') || lower.includes('örneklem')) {
      archetypes.push({
        type: "Soru Tipi: BRÖ Tahmin Edicileri ve Örneklem Büyüklüğü (n) Tayini",
        pattern: "d hata payı ve 1-α güven düzeyi ile ana kütle ortalamasını tahmin etmek için gereken minimum örneklem büyüklüğü n nedir?",
        solutionSteps: [
          "1. n0 = (z² * S²) / d² ön formülüyle başlangıç boyutu hesaplanır.",
          "2. Eğer N biliniyorsa sonlu kitle düzeltmesi uygulanır: n = n0 / (1 + n0 / N).",
          "3. Bulunan n değeri her zaman yukarıya en yakın tam sayıya yuvarlanır."
        ],
        tips: "n/N > 0.05 ise sonlu kitle düzeltmesi yapılmazsa sınavda puan kırılır."
      });
    }
    if (lower.includes('tabakalı') || lower.includes('neyman') || lower.includes('optimal')) {
      archetypes.push({
        type: "Soru Tipi: Tabakalı Örneklemede Neyman Dağıtımı",
        pattern: "L tabakalı bir kitlede toplam n büyüklüğündeki örneklemi tabakalara Neyman yöntemine göre dağıtınız.",
        solutionSteps: [
          "1. Her tabaka için Nh * Sh çarpımı hesaplanır ve toplamı ∑(Nh*Sh) bulunur.",
          "2. nh = n * (Nh*Sh) / ∑(Nh*Sh) formülüyle her tabakanın payı bulunur.",
          "3. Toplam nh'lerin n'e eşit olduğu doğrulanır."
        ],
        tips: "Standart sapması (varyansı) yüksek olan tabakadan daha çok örneklem çekildiğini mantıksal olarak teyit edin."
      });
    }
  } else if (courseId === 'IST403') {
    if (lower.includes('anova') || lower.includes('varyans') || lower.includes('f testi') || lower.includes('blok')) {
      archetypes.push({
        type: "Soru Tipi: ANOVA Tablosu Doldurma ve Hipotez Testi",
        pattern: "Verilen deney verileri için ANOVA tablosunu oluşturup muameleler arasında anlamlı fark olup olmadığını α = 0.05 düzeyinde test ediniz.",
        solutionSteps: [
          "1. Düzeltme terimi C = Y..² / N hesaplanır.",
          "2. Toplam Kareler Toplamı (SST) ve Muamele Kareler Toplamı (SSTr) bulunur.",
          "3. Hata Kareler Toplamı SSE = SST - SSTr farkından elde edilir.",
          "4. Serbestlik derecelerine bölünerek MSTr ve MSE (Kareler Ortalaması) bulunur.",
          "5. F = MSTr / MSE hesaplanır ve F_tablo(k-1, N-k) ile karşılaştırılır."
        ],
        tips: "Tablodaki serbestlik dereceleri toplamının (df_tr + df_e = N - 1) sağlandığını her zaman kontrol edin."
      });
    }
  } else if (courseId === 'IST333') {
    if (lower.includes('odds') || lower.includes('ki-kare') || lower.includes('tablo') || lower.includes('risk')) {
      archetypes.push({
        type: "Soru Tipi: 2x2 Tabloda Odds Oranı ve Güven Aralığı Hesabı",
        pattern: "Verilen 2x2 tablosunda odds oranını (OR) hesaplayınız ve %95 güven aralığını belirleyip yorumlayınız.",
        solutionSteps: [
          "1. OR = (a * d) / (b * c) formülüyle nokta tahmin yapılır.",
          "2. ln(OR) hesaplanır.",
          "3. Standart hata SE(ln OR) = √(1/a + 1/b + 1/c + 1/d) bulunur.",
          "4. Güven aralığı exp[ln(OR) ± 1.96 * SE(ln OR)] formülüyle hesaplanır.",
          "5. 1 değeri güven aralığı içindeyse iki faktör arasında anlamlı ilişki olmadığı yorumu yapılır."
        ],
        tips: "Güven aralığı 1'i içeriyorsa sonuç istatistiksel olarak anlamsızdır (p > 0.05)."
      });
    }
  }

  if (archetypes.length === 0) {
    archetypes.push({
      type: `Soru Tipi: ${title || 'Ders Konusu'} Standart Sınav Kalıbı`,
      pattern: `Hocanın bu konudan sorabileceği temel problem: "${title || 'Konu'}" teorik varsayımlarını açıklayarak formülasyonu uygulayınız.`,
      solutionSteps: [
        "1. Değişkenleri, parametreleri ve hipotezleri (H0 / H1) formüle et.",
        "2. Konuya ait temel test istatistiği / model formülünü yaz.",
        "3. Sayısal değerleri yerine koyup kritik tablo değeri ile karşılaştır.",
        "4. Karar kuralına göre kabul/ret kararı ver ve sözel yorumunu yaz."
      ],
      tips: "Hocalar genelde serbestlik derecesi, varsayım kontrolleri ve birim yorumlarına ek puan verir."
    });
  }

  return archetypes;
}

// Multimodal El Yazısı Okuma (NVIDIA NIM Llama 3.2 Vision)
async function transcribeHandwrittenImage({ base64Data, mimeType = 'image/jpeg' }) {
  const apiKey = process.env.NVIDIA_API_KEY || '';
  const cleanBase64 = base64Data.replace(/^data:image\/[a-z]+;base64,/, '');
  const dataUrl = `data:${mimeType};base64,${cleanBase64}`;

  const prompt = `Sen üniversite düzeyinde uzman bir İstatistik ve Matematik asistanısın.
Kullanıcı sana derste defterine tuttuğu el yazısı ders notunun, tahta fotoğrafının veya sınav sorusunun görselini gönderdi.
Görevin:
1. Görseldeki tüm el yazısı notları, Türkçe ifadeleri, açıklamaları ve tahta notlarını eksiksiz, temiz bir metne dök.
2. Matematiksel formülleri, matrisleri, toplam sembollerini standart LaTeX formatında ($...$ veya $$...$$) yaz.
3. Varsa hocanın "önemli", "vizede çıkar", "dikkat" dediği yerleri belirt.
4. Çıktıyı doğrudan temiz, okunabilir metin olarak ver. Giriş/selamlama konuşması yapma, yalnızca notun içeriğini ver.`;

  try {
    const res = await fetch('https://integrate.api.nvidia.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        model: 'meta/llama-3.2-11b-vision-instruct',
        messages: [
          {
            role: 'user',
            content: [
              { type: 'text', text: prompt },
              { type: 'image_url', image_url: { url: dataUrl } }
            ]
          }
        ],
        max_tokens: 2048,
        temperature: 0.2
      })
    });

    const data = await res.json();
    if (data.choices && data.choices[0] && data.choices[0].message) {
      return { success: true, text: data.choices[0].message.content.trim() };
    }
    return { success: false, error: 'Modelden metin yanıtı alınamadı.' };
  } catch (error) {
    console.error('OCR transcription error:', error);
    return { success: false, error: error.message };
  }
}

// Ana işleme fonksiyonu
function processLectureNotes({ courseId, title, rawText, courses }) {
  const course = courses.find(c => c.id === courseId) || courses[0];
  const dateStr = new Date().toISOString().split('T')[0];
  const noteTitle = title || `Ders Notu - ${dateStr}`;

  // 1. Formül ve Terim Analizi
  const formulas = detectFormulasAndTerms(rawText, course.id);

  // 2. Kod Blokları Analizi
  const codeBlocks = extractCodeBlocks(rawText);

  // 3. Flashcards Üretimi
  const flashcards = generateFlashcards(rawText, noteTitle, course, formulas);

  // 4. Sınav Soruları Üretimi
  const quizQuestions = generateQuizQuestions(rawText, noteTitle, course, formulas);

  // 5. Konuya Göre Sınav Soru Tipleri & Çözüm Şablonları
  const questionArchetypes = extractQuestionArchetypes(rawText, course.id, noteTitle);

  // 6. Obsidian Markdown Formatı Oluşturma
  const markdown = buildStructuredMarkdown({
    course,
    title: noteTitle,
    date: dateStr,
    rawText,
    formulas,
    codeBlocks,
    flashcards,
    quizQuestions
  });

  return {
    success: true,
    course,
    title: noteTitle,
    date: dateStr,
    summary: rawText.slice(0, 300) + (rawText.length > 300 ? '...' : ''),
    formulas,
    codeBlocks,
    flashcards,
    quizQuestions,
    questionArchetypes,
    markdown
  };
}

module.exports = {
  processLectureNotes,
  detectFormulasAndTerms,
  extractCodeBlocks,
  generateFlashcards,
  generateQuizQuestions,
  extractQuestionArchetypes,
  transcribeHandwrittenImage,
  buildStructuredMarkdown
};
