import React, { useState, useEffect } from 'react';
import { Layers, RotateCw, Check, X, Sparkles, BookOpen } from 'lucide-react';
import confetti from 'canvas-confetti';

const DEFAULT_CARDS = [
  {
    id: 'c1',
    question: 'Kovaryans Matrisi (S) ile Korelasyon Matrisi (R) arasındaki temel fark nedir?',
    answer: 'Kovaryans matrisi değişkenlerin orijinal ölçü birimlerine bağlıdır. Değişkenler Z-skoru ile standartlaştırıldığında kovaryans matrisi Korelasyon matrisine (R) dönüşür ve tüm köşegen elemanları 1 olur.',
    topic: 'IST401 - Çok Değişkenli İstatistik',
    difficulty: 'Orta'
  },
  {
    id: 'c2',
    question: 'Örneklem Kovaryans Matrisi (S) hesaplanırken hocanın düzelttiği doğru formül nedir?',
    answer: 'S = (1 / (n - 1)) * [X\'X - n * x̄ * x̄\']\n\nKitaptaki baskı hatasında n çarpanı eksikti. Toplam düzeltilmiş kareler ve çapraz çarpımlar matrisi A = X\'X - n*x̄*x̄\' olarak alınmalıdır.',
    topic: 'IST401 - Çok Değişkenli İstatistik',
    difficulty: 'Kritik Sınav Sorusu'
  },
  {
    id: 'c3',
    question: 'Hotelling T² istatistiği F dağılımına nasıl dönüştürülür ve serbestlik dereceleri nelerdir?',
    answer: 'F = [(n - p) / (p * (n - 1))] * T² ~ F(p, n - p)\n\nPay serbestlik derecesi değişken sayısı p, payda serbestlik derecesi ise (n - p) dir.',
    topic: 'IST401 - Çok Değişkenli İstatistik',
    difficulty: 'Çok Sık Çıkar'
  },
  {
    id: 'c4',
    question: 'Çok değişkenli normal dağılımda iki değişken arasında kovaryansın 0 olması ne anlama gelir?',
    answer: 'Normal dağılımın özel teoremine göre: Cov(Xi, Xj) = 0 olması, iki değişkenin istatistiksel olarak TAMAMEN BAĞIMSIZ olduğu anlamına gelir (Genel dağılımlarda kovaryans 0 olsa bile bağımsızlık garantilenmez).',
    topic: 'IST401 - Çok Değişkenli İstatistik',
    difficulty: 'Temel Teori'
  },
  {
    id: 'c5',
    question: 'Mahalanobis İstatistiksel Uzaklık Karesi (X - μ)\' Σ⁻¹ (X - μ) hangi teorik dağılıma uyar?',
    answer: 'p serbestlik dereceli Ki-Kare dağılımına uyar: (X - μ)\' Σ⁻¹ (X - μ) ~ χ²(p).\nAykırı değer testlerinde ve güven elipsoidlerinde bu dağılım kullanılır.',
    topic: 'IST401 - Çok Değişkenli İstatistik',
    difficulty: 'Teori'
  },
  {
    id: 'c6',
    question: 'Basit Rasgele Örneklemede Sonlu Kitle Düzeltme Katsayısı (fpc) nedir ve ne zaman ihmal edilir?',
    answer: '(1 - n/N) ifadesidir. Eğer örnekleme oranı f = n/N < 0.05 (yani kitle örneklemin 20 katından büyükse) bu katsayı 1 kabul edilip ihmal edilir.',
    topic: 'IST301 - Örnekleme Kuramı',
    difficulty: 'Kolay'
  },
  {
    id: 'c7',
    question: 'Deney Tasarımının 3 temel ilkesi nelerdir ve amaçları nedir?',
    answer: '1. Rastgeleleştirme: Sistematik yanlılığı önler.\n2. Tekrarlama: Deneysel hatayı tahmin etmeyi sağlar.\n3. Bloklama (Yerel Kontrol): İstenmeyen dış etkenlerin gürültüsünü izole eder.',
    topic: 'IST403 - Deney Tasarımı',
    difficulty: 'Orta'
  },
  {
    id: 'c8',
    question: '2x2 Kontenjans tablosunda Odds Oranı (OR) = 1 çıkarsa ne anlama gelir?',
    answer: 'İncelenen iki değişken arasında hiçbir ilişki olmadığını (tam bağımsızlık durumunu) gösterir. OR > 1 pozitif ilişkiyi, OR < 1 negatif ilişkiyi ifade eder.',
    topic: 'IST333 - Kategorik Veri Analizi',
    difficulty: 'Orta'
  },
  {
    id: 'c9',
    question: "İki Yönlü MANOVA'da Box's M testi anlamlı (p < .001) ve hücreler dengesiz ise neden Pillai's Trace seçilir?",
    answer: "Pillai's Trace, kovaryans homojenliği ihlaline, dengesiz hücre sayılarına ve çok değişkenli normallikten hafif sapmalara karşı en dayanıklı (robust) test istatistiğidir.",
    topic: 'IST401 - Proje & R Lab',
    difficulty: 'Proje & R Lab'
  },
  {
    id: 'c10',
    question: 'İç İçe (Nested) Tasarımda neden B × A etkileşimi bulunmaz ve B(A) rastgele ise F_A nasıl hesaplanır?',
    answer: "Alt faktör B'nin düzeyleri A'nın her düzeyinde farklı birimler olduğu için çapraz eşleşme yoktur (AB etkileşimi yok). E(KO_A) içinde σ²_{B(A)} bulunduğu için F_A = KO_A / KO_{B(A)} ile test edilir.",
    topic: 'IST403 - Deney Tasarımı',
    difficulty: 'Çıkmış Sınav Tuzağı'
  },
  {
    id: 'c11',
    question: 'BIBD (Dengeli Tamamlanmamış Blok) tasarımında denge şartı λ nasıl bulunur ve Q_{.j} ne işe yarar?',
    answer: 'λ = r(k - 1) / (t - 1) tam sayı olmalıdır. Her blok her denemeyi içermediği için Q_{.j} = T_{.j} - (1/k)∑_{i∋j} B_i ile blok farkları denemelerden arındırılır (Kontrol: ∑ Q_{.j} = 0).',
    topic: 'IST403 - Deney Tasarımı',
    difficulty: 'Kritik Sınav Sorusu'
  },
  {
    id: 'c12',
    question: "MSGSÜ IST401 Dönem Sonu Projesi'nde 100 üzerinden yüksek not almak için seçilen gerçek veri setinde hangi değişken türleri mutlaka bulunmalıdır?",
    answer: "1) En az 2 kategorik faktör (MANOVA + 2 Gruplu/Çok Gruplu Diskriminant için),\n2) En az 4-5 korelasyonlu sürekli değişken (MANOVA, PCA, Faktör Analizi ve Kümeleme için),\n3) Bir ikili (0/1) kategorik sonuç değişkeni (Lojistik Regresyon için). Ayrıca n >= 150-200 olması veya alt grupların dengelenmesi önerilir.",
    topic: 'IST401 - Dönem Projesi',
    difficulty: 'Proje Rehberi'
  }
];

export default function FlashcardArena({ onCardReviewed }) {
  const [decks, setDecks] = useState([]);
  const [selectedDeckId, setSelectedDeckId] = useState('all');
  const [cards, setCards] = useState(DEFAULT_CARDS);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [knownCount, setKnownCount] = useState(0);
  const [reviewCount, setReviewCount] = useState(0);

  useEffect(() => {
    fetch('/api/vault/decks')
      .then(res => res.json())
      .then(data => {
        if (data.success && data.decks.length > 0) {
          setDecks(data.decks);
        }
      })
      .catch(e => console.error('Decks fetch error:', e));
  }, []);

  const handleDeckChange = (deckId) => {
    setSelectedDeckId(deckId);
    setCurrentIndex(0);
    setIsFlipped(false);

    if (deckId === 'all') {
      setCards(DEFAULT_CARDS);
    } else {
      const targetDeck = decks.find(d => d.id === deckId);
      if (targetDeck && targetDeck.cards.length > 0) {
        setCards(targetDeck.cards);
      }
    }
  };

  const handleFlip = () => {
    setIsFlipped(!isFlipped);
  };

  const handleNext = (known) => {
    if (known) {
      setKnownCount(prev => prev + 1);
    } else {
      setReviewCount(prev => prev + 1);
    }

    if (onCardReviewed) onCardReviewed();

    if (currentIndex < cards.length - 1) {
      setIsFlipped(false);
      setCurrentIndex(prev => prev + 1);
    } else {
      confetti({
        particleCount: 90,
        spread: 70,
        origin: { y: 0.6 }
      });
      setCurrentIndex(cards.length);
    }
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setIsFlipped(false);
    setKnownCount(0);
    setReviewCount(0);
  };

  const currentCard = cards[currentIndex];
  const progressPercent = cards.length > 0 ? Math.round((currentIndex / cards.length) * 100) : 0;

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#e8e8e5] pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-600"></span>
            <h1 className="font-semibold text-lg text-[#191919]">
              Kart Tekrarı (Aktif Hatırlama)
            </h1>
          </div>
          <p className="text-xs text-[#737373] mt-1">
            İstatistik derslerinin kritik formül ve kavramlarını kart çevirerek tekrar et.
          </p>
        </div>

        {/* Deck Filter */}
        <select
          value={selectedDeckId}
          onChange={(e) => handleDeckChange(e.target.value)}
          className="text-xs bg-white border border-[#e8e8e5] rounded-lg px-3 py-2 text-[#191919] font-medium shadow-sm focus:outline-none focus:border-[#191919]"
        >
          <option value="all">Tüm İstatistik Kartları ({DEFAULT_CARDS.length} Kart)</option>
          {decks.map(d => (
            <option key={d.id} value={d.id}>
              {d.name} ({d.count} Kart)
            </option>
          ))}
        </select>
      </div>

      {/* Progress Bar */}
      <div className="space-y-1.5">
        <div className="flex justify-between text-xs text-[#737373]">
          <span className="font-medium">
            Kart {Math.min(currentIndex + 1, cards.length)} / {cards.length}
          </span>
          <span className="font-semibold text-emerald-700">{progressPercent}%</span>
        </div>
        <div className="w-full h-2 rounded-full bg-[#e8e8e5] overflow-hidden">
          <div
            className="h-full bg-emerald-600 transition-all duration-300 rounded-full"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      {/* Flashcard Area */}
      {currentIndex < cards.length ? (
        <div className="space-y-5">
          
          {/* Card Container */}
          <div
            onClick={handleFlip}
            className="cursor-pointer select-none transition-all"
          >
            <div className={`w-full min-h-[300px] sm:min-h-[330px] rounded-2xl border p-7 sm:p-9 flex flex-col justify-between shadow-sm transition-all hover:shadow-md ${
              isFlipped 
                ? 'bg-[#f6fbf8] border-emerald-300' 
                : 'bg-white border-[#e8e8e5]'
            }`}>
              
              {/* Card Top Meta */}
              <div className="flex items-center justify-between gap-2">
                <span className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${
                  isFlipped 
                    ? 'bg-emerald-100 text-emerald-900 border-emerald-300' 
                    : 'bg-gray-100 text-[#191919] border-gray-200'
                }`}>
                  {currentCard.topic}
                </span>
                
                <span className="text-xs text-[#737373] flex items-center gap-1 font-medium hover:text-[#191919]">
                  <RotateCw className="w-3.5 h-3.5" />
                  <span>{isFlipped ? 'Soruya dön' : 'Cevabı gör'}</span>
                </span>
              </div>

              {/* Card Body */}
              <div className="my-auto py-6 text-center">
                <div className={`text-[11px] font-bold tracking-widest uppercase mb-3 ${
                  isFlipped ? 'text-emerald-700' : 'text-[#737373]'
                }`}>
                  {isFlipped ? 'CEVAP & AÇIKLAMA' : 'SORU'}
                </div>
                
                {isFlipped ? (
                  <div className="text-base sm:text-lg font-medium text-[#191919] leading-relaxed whitespace-pre-wrap max-w-xl mx-auto">
                    {currentCard.answer}
                  </div>
                ) : (
                  <h2 className="text-lg sm:text-xl font-semibold text-[#191919] leading-relaxed max-w-xl mx-auto">
                    {currentCard.question}
                  </h2>
                )}
              </div>

              {/* Card Bottom Meta */}
              <div className="text-center text-xs text-[#9e9e9e] border-t border-[#e8e8e5]/60 pt-3">
                {isFlipped 
                  ? 'Görüşünü test etmek için alttaki butonlardan birini seç' 
                  : 'Cevabı düşün, ardından kartın herhangi bir yerine tıkla'}
              </div>

            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center justify-center gap-4 pt-1">
            <button
              onClick={() => handleNext(false)}
              className="flex-1 sm:flex-initial sm:w-48 flex items-center justify-center gap-2 py-3 px-5 rounded-xl bg-rose-50 hover:bg-rose-100 border border-rose-200 text-rose-700 font-semibold text-xs shadow-sm transition-all active:scale-95"
            >
              <X className="w-4 h-4" />
              <span>Tekrar Et (Unuttum)</span>
            </button>

            <button
              onClick={() => handleNext(true)}
              className="flex-1 sm:flex-initial sm:w-48 flex items-center justify-center gap-2 py-3 px-5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs shadow-sm transition-all active:scale-95"
            >
              <Check className="w-4 h-4" />
              <span>Biliyorum (Tamam)</span>
            </button>
          </div>

        </div>
      ) : (
        /* Completion Screen */
        <div className="bg-white rounded-2xl p-8 border border-[#e8e8e5] text-center space-y-4 shadow-sm">
          <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-200 flex items-center justify-center mx-auto">
            <Sparkles className="w-6 h-6" />
          </div>
          
          <h2 className="font-bold text-lg text-[#191919]">Tüm Kartları Tamamladın!</h2>
          <p className="text-xs text-[#737373] max-w-sm mx-auto">
            Seçtiğin tüm kartları gözden geçirdin. Aralıklı tekrar yaparak hafızanı taze tutabilirsin.
          </p>

          <div className="flex justify-center gap-10 py-4 border-y border-[#e8e8e5] max-w-xs mx-auto">
            <div>
              <div className="text-2xl font-bold text-emerald-700">{knownCount}</div>
              <div className="text-[11px] text-[#737373] font-medium">Biliyorum</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-rose-600">{reviewCount}</div>
              <div className="text-[11px] text-[#737373] font-medium">Tekrar Edilecek</div>
            </div>
          </div>

          <button
            onClick={handleRestart}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#191919] hover:bg-[#333] text-white text-xs font-semibold shadow-sm transition-all active:scale-95"
          >
            <RotateCw className="w-3.5 h-3.5" />
            <span>Desteyi Yeniden Başlat</span>
          </button>
        </div>
      )}

    </div>
  );
}
