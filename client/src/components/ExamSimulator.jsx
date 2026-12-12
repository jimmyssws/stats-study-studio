import React, { useState } from 'react';
import { BookCheck, CheckCircle2, XCircle, Award, RotateCcw, ChevronRight } from 'lucide-react';
import confetti from 'canvas-confetti';
import { COURSES } from '../data/courses';

const EXAM_QUESTION_BANK = [
  {
    courseCode: 'IST401',
    courseName: 'Çok Değişkenli İstatistik',
    question: 'n birimlik ve p değişkenli bir örneklemde, tek örneklem ortalama vektörü hipotezi için kullanılan Hotelling T² istatistiği F dağılımına hangi formülle dönüştürülür?',
    options: [
      '[(n - p) / ((n - 1) * p)] * T² ~ F(p, n - p)',
      '[(n - 1) / p] * T² ~ F(n, p)',
      '[p / (n - p)] * T² ~ F(p, n)',
      'T² / n ~ F(p, n - 1)'
    ],
    correctAnswer: 0,
    explanation: 'Hotelling T² dağılımı, katsayısı [(n - p) / ((n - 1)p)] ile çarpılarak F dağılımına dönüştürülür. Pay serbestlik derecesi p, payda ise (n - p) olur.'
  },
  {
    courseCode: 'IST401',
    courseName: 'Çok Değişkenli İstatistik',
    question: 'Örneklem kovaryans matrisi S hesaplanırken düzeltilmiş çapraz çarpımlar matrisi A aşağıdakilerden hangisidir?',
    options: [
      'A = X\'X - n * x̄ * x̄\'',
      'A = X\'X - x̄ * x̄\'',
      'A = X\'X - (1/n) * x̄',
      'A = (X - x̄)\' * (X - x̄) / n'
    ],
    correctAnswer: 0,
    explanation: 'Hocanın ders notu düzeltme listesinde özellikle belirttiği gibi n katsayısı unutulmamalıdır: A = X\'X - n * x̄ * x̄\'. Buradan S = A / (n - 1) bulunur.'
  },
  {
    courseCode: 'IST401',
    courseName: 'Çok Değişkenli İstatistik',
    question: 'Temel Bileşenler Analizinde (PCA), birinci temel bileşenin açıkladığı varyans oranı aşağıdakilerden hangisidir?',
    options: [
      'λ₁ / ∑ λᵢ (Birinci özdeğerin tüm özdeğerler toplamına oranı)',
      '∑ λᵢ / λ₁',
      'det(Σ) / Tr(Σ)',
      '1 / p'
    ],
    correctAnswer: 0,
    explanation: 'Kovaryans veya korelasyon matrisinin en büyük özdeğeri (λ₁) birinci temel bileşenin varyansına eşittir ve toplam varyans Tr(Σ) = ∑λᵢ olduğundan açıkladığı varyans oranı λ₁ / ∑λᵢ olur.'
  },
  {
    courseCode: 'IST401',
    courseName: 'Çok Değişkenli İstatistik',
    question: 'X ~ N_p(μ, Σ) çok değişkenli normal dağılımı için (X - μ)\' Σ⁻¹ (X - μ) karesel formunun dağılımı nedir?',
    options: [
      'p serbestlik dereceli Ki-Kare dağılımı: χ²(p)',
      'n serbestlik dereceli t dağılımı: t(n)',
      'Standart normal dağılım: N(0, 1)',
      '(p, n-p) serbestlik dereceli F dağılımı: F(p, n-p)'
    ],
    correctAnswer: 0,
    explanation: 'Çok değişkenli normal dağılım teoremine göre Mahalanobis uzaklığı karesi p serbestlik dereceli ki-kare dağılımına uyar.'
  },
  {
    courseCode: 'IST301',
    courseName: 'Örnekleme Kuramı',
    question: 'Neyman optimal dağıtımında tabaka örneklem büyüklüğü (n_h) hangi iki büyüklükle doğru orantılıdır?',
    options: [
      'Tabaka büyüklüğü (N_h) ve tabaka standart sapması (S_h)',
      'Yalnızca tabaka ortalaması ile',
      'Tabaka varyansı ve birim maliyetin karesi ile',
      'Toplam örneklem hacmi n ile ters orantılıdır'
    ],
    correctAnswer: 0,
    explanation: 'Neyman dağıtımında maliyetler tabakalar arasında eşit kabul edilir; bu nedenle n_h ∝ N_h * S_h olur (varyansı yüksek ve kalabalık tabakalardan daha çok birim seçilir).'
  },
  {
    courseCode: 'IST403',
    courseName: 'Deney Tasarımı',
    question: 'Tek yönlü ANOVA modelinde H0 hipotezinin reddedilmesi durumunda, grup ortalamaları arasındaki ikili farkları kontrol etmek için en yaygın kullanılan çoklu karşılaştırma testi hangisidir?',
    options: [
      'Tukey HSD Testi',
      'Kolmogorov-Smirnov Testi',
      'Shapiro-Wilk Testi',
      'Durbin-Watson Testi'
    ],
    correctAnswer: 0,
    explanation: 'Tukey HSD (Honestly Significant Difference), eşit örneklem hacimli gruplar arasında Tip I hatayı kontrol altında tutarak ikili ortalama farklarını test eder.'
  },
  {
    courseCode: 'IST333',
    courseName: 'Kategorik Veri Analizi',
    question: '2x2 Kontenjans tablosunda Odds Oranı (OR) = 1 bulunması neyi gösterir?',
    options: [
      'İki değişken arasında hiçbir ilişki olmadığını (bağımsızlık)',
      'Kusursuz pozitif bir ilişki olduğunu',
      'Kusursuz negatif bir ilişki olduğunu',
      'Tablodaki gözlem sayısının yetersiz olduğunu'
    ],
    correctAnswer: 0,
    explanation: 'Odds Oranı (OR) 1 olduğunda değişkenler bağımsızdır. OR > 1 pozitif ilişkiyi, OR < 1 ise koruyucu veya negatif ilişkiyi gösterir.'
  },
  {
    courseCode: 'IST401',
    courseName: 'Çok Değişkenli İstatistik',
    question: 'İki yönlü MANOVA uygulamasında Box M homojenlik testi bozulduğunda (p < .001), hücre boyutları dengesiz olduğunda ve çok değişkenli normallik bazı hücrelerde sağlanmadığında hangi test istatistiği en güvenilirdir?',
    options: [
      "Pillai's Trace (Pillai İz İstatistiği)",
      "Roy's Largest Root",
      'Klasik F testi',
      'Kruskal-Wallis H testi'
    ],
    correctAnswer: 0,
    explanation: "The course instructor's R Lab scriptinde (two_way_manova.R) özellikle vurgulandığı üzere Pillai's Trace varsayım ihlallerine ve dengesiz hücrelere karşı en dayanıklı (robust) MANOVA istatistiğidir."
  },
  {
    courseCode: 'IST401',
    courseName: 'Çok Değişkenli İstatistik',
    question: 'Faktör Analizi / PCA öncesinde örneklemin yeterli olup olmadığını ve korelasyon matrisinin birim matristen farklı olup olmadığını sırasıyla hangi iki test ölçer?',
    options: [
      'KMO (> 0.50) ve Bartlett Küresellik Testi (p < 0.05)',
      'Levene Testi ve Box M Testi',
      'Shapiro-Wilk Testi ve Mahalanobis Uzaklığı',
      'Hosmer-Lemeshow ve Wald Testi'
    ],
    correctAnswer: 0,
    explanation: 'KMO (Kaiser-Meyer-Olkin) en az 0.50 (tercihen >0.60) olmalı, Bartlett Küresellik testi ise p < 0.05 ile korelasyon matrisinin birim matris olmadığını (değişkenlerin ilişkili olduğunu) kanıtlamalıdır.'
  },
  {
    courseCode: 'IST403',
    courseName: 'Deney Tasarımı',
    question: 'Her bir makinede farklı rastgele seçilmiş 3 operatörün çalıştığı 2 aşamalı İç İçe (Nested) Rastgele Etki deneyinde, Makine (A) etkisini test etmek için F istatistiğinin paydasına ne yazılır?',
    options: [
      'KO_{Operatör(Makine)} yani KO_{B(A)}',
      'KO_{Hata} (Artık Ortalama Kare)',
      'KO_{Makine × Operatör}',
      'KO_{Blok}'
    ],
    correctAnswer: 0,
    explanation: 'İç içe rastgele modelde E(KO_A) = σ_e² + n·σ²_{B(A)} + b·n·σ²_A olduğundan A etkisini yalıtmak için BKO kuralı gereği paydaya mutlaka KO_{B(A)} yazılır (08.01.2020 Final S2 çıkmış sorusu!).'
  },
  {
    courseCode: 'IST403',
    courseName: 'Deney Tasarımı',
    question: 'Tek tekrarlı bir 2³ faktöriyel deneyinde ABC etkileşimi 2 bloka karıştırılmak istenirse hangi doğrusal birleşimle çift/tek ayrımı yapılır?',
    options: [
      'L = x₁ + x₂ + x₃ (mod 2)',
      'L = x₁ + x₂ (mod 2)',
      'L = x₂ + x₃ (mod 2)',
      'L = x₁ - x₂ (mod 3)'
    ],
    correctAnswer: 0,
    explanation: 'ABC etkileşiminde A, B ve C harflerinin üçünün de üssü 1 olduğu için L = x₁ + x₂ + x₃ (mod 2) hesaplanır: çift çıkanlar {(1), ab, ac, bc} 1. bloka, tek çıkanlar {a, b, c, abc} 2. bloka ayrılır.'
  }
];

export default function ExamSimulator() {
  const [selectedCourse, setSelectedCourse] = useState('ALL');
  const [currentQIndex, setCurrentQIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const filteredQuestions = selectedCourse === 'ALL'
    ? EXAM_QUESTION_BANK
    : EXAM_QUESTION_BANK.filter(q => q.courseCode === selectedCourse);

  const q = filteredQuestions[currentQIndex] || filteredQuestions[0];

  const handleSelectOption = (idx) => {
    if (submitted) return;
    setSelectedAnswers(prev => ({
      ...prev,
      [currentQIndex]: idx
    }));
  };

  const handleNext = () => {
    if (currentQIndex < filteredQuestions.length - 1) {
      setCurrentQIndex(prev => prev + 1);
    } else {
      setSubmitted(true);
      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.6 }
      });
    }
  };

  const handleRestart = () => {
    setSelectedAnswers({});
    setCurrentQIndex(0);
    setSubmitted(false);
  };

  let score = 0;
  filteredQuestions.forEach((item, idx) => {
    if (selectedAnswers[idx] === item.correctAnswer) score++;
  });

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#e8e8e5] pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-blue-600"></span>
            <h1 className="font-semibold text-lg text-[#191919]">
              Sınav Simülatörü & Quiz
            </h1>
          </div>
          <p className="text-xs text-[#737373] mt-1">
            İstatistik derslerinin çıkabilecek tipik soru formatlarıyla deneme sınavı çöz.
          </p>
        </div>

        <select
          value={selectedCourse}
          onChange={(e) => {
            setSelectedCourse(e.target.value);
            handleRestart();
          }}
          className="text-xs bg-white border border-[#e8e8e5] rounded-lg px-3 py-2 text-[#191919] font-medium shadow-sm focus:outline-none focus:border-[#191919]"
        >
          <option value="ALL">Tüm Derslerden Deneme ({EXAM_QUESTION_BANK.length} Soru)</option>
          {COURSES.map(c => (
            <option key={c.id} value={c.code}>{c.code} — {c.name}</option>
          ))}
        </select>
      </div>

      {!submitted ? (
        <div className="bg-white rounded-2xl p-6 sm:p-7 border border-[#e8e8e5] shadow-sm space-y-6">
          
          {/* Question Meta */}
          <div className="flex items-center justify-between text-xs">
            <span className="font-semibold px-2.5 py-1 rounded-full bg-gray-100 border border-gray-200 text-[#191919]">
              {q.courseCode} • {q.courseName}
            </span>
            <span className="text-[#737373] font-medium">
              Soru {currentQIndex + 1} / {filteredQuestions.length}
            </span>
          </div>

          {/* Question Text */}
          <div>
            <h2 className="font-semibold text-base sm:text-lg text-[#191919] leading-relaxed">
              {q.question}
            </h2>
          </div>

          {/* Options */}
          <div className="space-y-2.5">
            {q.options.map((opt, idx) => {
              const isSelected = selectedAnswers[currentQIndex] === idx;
              const letter = String.fromCharCode(65 + idx);

              return (
                <div
                  key={idx}
                  onClick={() => handleSelectOption(idx)}
                  className={`p-3.5 rounded-xl border text-sm cursor-pointer transition-all flex items-start gap-3 ${
                    isSelected
                      ? 'bg-emerald-50 border-emerald-500 text-emerald-950 font-medium ring-1 ring-emerald-500 shadow-sm'
                      : 'bg-[#fbfbfa] hover:bg-[#f2f2ef] border-[#e8e8e5] text-[#191919]'
                  }`}
                >
                  <span className={`w-6 h-6 rounded-lg flex items-center justify-center text-xs font-bold shrink-0 ${
                    isSelected 
                      ? 'bg-emerald-600 text-white' 
                      : 'bg-white border border-[#d4d0ca] text-[#737373]'
                  }`}>
                    {letter}
                  </span>
                  <span className="mt-0.5 leading-relaxed">{opt}</span>
                </div>
              );
            })}
          </div>

          {/* Action Footer */}
          <div className="flex items-center justify-between pt-4 border-t border-[#e8e8e5]">
            <button
              onClick={() => setCurrentQIndex(Math.max(0, currentQIndex - 1))}
              disabled={currentQIndex === 0}
              className={`text-xs font-semibold px-4 py-2 rounded-xl border border-[#e8e8e5] transition-all ${
                currentQIndex === 0 
                  ? 'text-[#bbb] border-[#eee] cursor-not-allowed bg-gray-50' 
                  : 'text-[#191919] hover:bg-gray-100'
              }`}
            >
              Önceki
            </button>

            <button
              onClick={handleNext}
              disabled={selectedAnswers[currentQIndex] === undefined}
              className={`text-xs font-semibold px-5 py-2.5 rounded-xl shadow-sm transition-all flex items-center gap-1.5 ${
                selectedAnswers[currentQIndex] === undefined
                  ? 'bg-gray-100 text-[#aaa] cursor-not-allowed'
                  : 'bg-emerald-600 hover:bg-emerald-700 text-white active:scale-95'
              }`}
            >
              <span>{currentQIndex === filteredQuestions.length - 1 ? 'Sınavı Bitir' : 'Sonraki Soru'}</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

        </div>
      ) : (
        /* Results Screen */
        <div className="space-y-5">
          
          <div className="bg-white rounded-2xl p-7 border border-[#e8e8e5] text-center space-y-3 shadow-sm">
            <div className="w-12 h-12 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 flex items-center justify-center mx-auto">
              <Award className="w-6 h-6" />
            </div>
            
            <h2 className="font-bold text-lg text-[#191919]">Sınav Tamamlandı</h2>
            
            <div className="text-3xl font-extrabold text-emerald-700">
              {score} / {filteredQuestions.length}
            </div>
            
            <p className="text-xs text-[#737373] font-medium">
              Başarı Oranı: %{Math.round((score / filteredQuestions.length) * 100)}
            </p>

            <button
              onClick={handleRestart}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#191919] hover:bg-[#333] text-white text-xs font-semibold shadow-sm transition-all active:scale-95 mt-2"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Yeniden Çöz</span>
            </button>
          </div>

          <div className="space-y-3">
            <h3 className="text-xs font-bold text-[#737373] uppercase tracking-wider px-1">
              Detaylı Soru Çözümleri & Açıklamalar
            </h3>
            
            {filteredQuestions.map((item, idx) => {
              const isCorrect = selectedAnswers[idx] === item.correctAnswer;
              return (
                <div key={idx} className="bg-white rounded-2xl p-5 border border-[#e8e8e5] space-y-3 shadow-sm">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-[#191919]">
                      Soru #{idx + 1} ({item.courseCode})
                    </span>
                    <span className={`font-semibold flex items-center gap-1 ${
                      isCorrect ? 'text-emerald-700' : 'text-rose-600'
                    }`}>
                      {isCorrect ? <CheckCircle2 className="w-4 h-4" /> : <XCircle className="w-4 h-4" />}
                      <span>{isCorrect ? 'Doğru' : 'Yanlış'}</span>
                    </span>
                  </div>

                  <p className="text-sm text-[#191919] font-medium leading-relaxed">
                    {item.question}
                  </p>

                  <div className="bg-[#fbfbfa] p-3.5 rounded-xl border border-[#e8e8e5] text-xs space-y-1.5">
                    <div className="text-emerald-800 font-semibold">
                      Doğru Cevap: {String.fromCharCode(65 + item.correctAnswer)}) {item.options[item.correctAnswer]}
                    </div>
                    <div className="text-[#555] leading-relaxed pt-1 border-t border-[#eee]">
                      {item.explanation}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      )}

    </div>
  );
}
