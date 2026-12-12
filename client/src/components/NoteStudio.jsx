import React, { useState } from 'react';
import { COURSES } from '../data/courses';
import { PenTool, FolderDown, Copy, Check, BookOpen, Layers, BookCheck, RefreshCw, Terminal, ArrowRight } from 'lucide-react';
import confetti from 'canvas-confetti';

const SAMPLE_NOTES = {
  IST401: `Bugünkü derste Kovaryans Matrisi ve Çok Değişkenli Normal Dağılım işlendi.
Hoca p boyutlu değişken vektöründe X = (X1, X2, ..., Xp)' tanımını yaptı.
Önemli tanım: Örneklem Kovaryans Matrisi S: değişkenler arasındaki ilişkiyi ölçen simetrik pozitif yarı-tanımlı matristir.
Kovaryans formülü: S = 1/(n-1) * sum((Xi - Xbar)(Xi - Xbar)')
Eğer değişkenler standartlaştırılırsa kovaryans matrisi Korelasyon matrisine (R) dönüşür.
Özdeğer ve Özvektörler: det(Sigma - lambda*I) = 0 denklemiyle bulunur.
PCA (Temel Bileşenler Analizi) bu özdeğerleri büyükten küçüğe sıralayarak boyut indirger.
Hotelling T2 testi: Tek örneklemde kitle ortalama vektörü mu0'a eşit mi hipotezini test eder.
Formül: T2 = n * (Xbar - mu0)' * S^-1 * (Xbar - mu0)
Hoca vizede Hotelling T2 serbestlik derecesi dönüşümünü kesin sorarım dedi! F dönüşümü: (n-p)/((n-1)p) * T2 ~ F(p, n-p).`,
  
  IST301: `Örnekleme Kuramı: Basit Rasgele Örnekleme (BRÖ)
Hedef: N birimlik kitle içinden n birimlik örneklem seçmek.
Yerine koymadan seçimde her olası n'li grubun seçilme olasılığı 1 / C(N, n) dir.
Kitle ortalaması Ybar tahmini ybar ile yapılır.
ybar yansız bir tahmin edicidir: E(ybar) = Ybar.
Örneklem ortalamasının varyansı:
V(ybar) = (S^2 / n) * (1 - n/N)
Buradaki (1 - n/N) ifadesine "Sonlu Kitle Düzeltme Faktörü" (fpc) denir. f = n/N örnekleme oranıdır.
Eğer N çok büyükse (n/N < 0.05) düzeltme katsayısı 1 alınabilir.
Neyman Optimal Dağıtımı: Tabakalı örneklemede maliyetler eşitken tabaka büyüklüğü ve varyansla orantılı dağıtım yapılır. Formül: nh = n * (Nh*Sh) / sum(Nk*Sk).`,

  IST403: `Deney Tasarımı: Tek Faktörlü Varyans Analizi (One-Way ANOVA)
Deney tasarımının 3 ana ilkesi:
1. Rastgeleleştirme (Randomization): Sistematik hatayı önler.
2. Tekrarlama (Replication): Deneysel hatayı tahmin etmeyi sağlar.
3. Bloklama (Local Control): İstenmeyen değişkenlerin etkisini izole eder.
ANOVA Modeli: Yij = mu + tau_i + epsilon_ij
H0: tau1 = tau2 = ... = tauk = 0 (Muamele etkileri önemsizdir)
H1: En az bir tau_i farklıdır.
Test İstatistiği: F = MS_muamele / MS_hata
Eğer F > F_tablo ise H0 reddedilir, gruplar arasında anlamlı fark vardır.
Farkın hangi gruplardan kaynaklandığını bulmak için Tukey HSD testi uygulanır.`
};

export default function NoteStudio({ initialCourseId = 'IST401', onExportSuccess }) {
  const [selectedCourseId, setSelectedCourseId] = useState(initialCourseId);
  const [title, setTitle] = useState('');
  const [rawText, setRawText] = useState('');
  const [loading, setLoading] = useState(false);
  const [processedResult, setProcessedResult] = useState(null);
  const [activeTab, setActiveTab] = useState('summary');
  const [savedSuccess, setSavedSuccess] = useState(false);
  const [copied, setCopied] = useState(false);

  const selectedCourse = COURSES.find(c => c.id === selectedCourseId) || COURSES[0];

  const handleLoadSample = () => {
    const sample = SAMPLE_NOTES[selectedCourseId] || SAMPLE_NOTES.IST401;
    setRawText(sample);
    if (!title) {
      setTitle(`${selectedCourse.code} Temel Kavramlar ve Formüller`);
    }
  };

  const handleProcessNote = async () => {
    if (!rawText.trim()) return;

    setLoading(true);
    setSavedSuccess(false);

    try {
      const response = await fetch('/api/notes/process', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          courseId: selectedCourseId,
          title: title || `${selectedCourse.code} Çalışma Notu`,
          rawText
        })
      });

      const data = await response.json();
      if (data.success) {
        setProcessedResult(data);
        setActiveTab('summary');
        confetti({
          particleCount: 50,
          spread: 60,
          origin: { y: 0.8 }
        });
      }
    } catch (error) {
      console.error('Note process failed:', error);
      alert('Not işlenirken bir hata oluştu.');
    } finally {
      setLoading(false);
    }
  };

  const handleSaveToObsidian = async () => {
    if (!processedResult) return;

    try {
      const response = await fetch('/api/obsidian/save', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          courseId: selectedCourseId,
          title: title || processedResult.title,
          markdownContent: processedResult.markdown
        })
      });

      const data = await response.json();
      if (data.success) {
        setSavedSuccess(true);
        confetti({
          particleCount: 80,
          spread: 80,
          origin: { y: 0.7 }
        });
        if (onExportSuccess) onExportSuccess();
        setTimeout(() => setSavedSuccess(false), 5000);
      } else {
        alert('Kaydetme hatası: ' + data.error);
      }
    } catch (e) {
      console.error('Obsidian save failed:', e);
      alert('Obsidian kasasına kaydedilemedi.');
    }
  };

  const handleCopyMarkdown = () => {
    if (!processedResult) return;
    navigator.clipboard.writeText(processedResult.markdown);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#262c36] pb-3">
        <div>
          <h1 className="font-mono text-base font-bold text-[#f0f3f6] flex items-center space-x-2">
            <span className="text-[#10b981]">&gt;</span>
            <span>NOT İŞLEME VE DÖNÜŞTÜRME KONSOLU</span>
          </h1>
          <p className="text-xs font-mono text-[#8b949e] mt-0.5">
            Ders içi ham notları yapıştır; özet, formüller, flashcard ve sınav soruları otomatik üretilsin.
          </p>
        </div>

        <button
          onClick={handleLoadSample}
          className="self-start sm:self-auto text-xs font-mono text-[#10b981] bg-[#161b22] hover:bg-[#1c2128] px-3 py-1.5 rounded-lg border border-[#30363d] transition-all flex items-center space-x-1.5"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Örnek Doldur</span>
        </button>
      </div>

      {/* Main Grid: Input Column & Output Column */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
        
        {/* Left Column: Raw Note Input */}
        <div className="bg-[#11141a] rounded-xl p-5 border border-[#262c36] space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            
            {/* Course Selector */}
            <div>
              <label className="block text-[11px] font-mono uppercase tracking-wider text-[#8b949e] mb-1">
                DERS SEÇİMİ
              </label>
              <select
                value={selectedCourseId}
                onChange={(e) => setSelectedCourseId(e.target.value)}
                className="w-full text-xs font-mono bg-[#161b22] border border-[#262c36] rounded-lg px-3 py-2 text-[#f0f3f6] focus:outline-none focus:border-[#10b981]"
              >
                {COURSES.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.code} — {c.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Note Title */}
            <div>
              <label className="block text-[11px] font-mono uppercase tracking-wider text-[#8b949e] mb-1">
                KONU BAŞLIĞI
              </label>
              <input
                type="text"
                placeholder="Örn: Kovaryans Matrisi ve PCA"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full text-xs font-mono bg-[#161b22] border border-[#262c36] rounded-lg px-3 py-2 text-[#f0f3f6] placeholder:text-[#484f58] focus:outline-none focus:border-[#10b981]"
              />
            </div>

          </div>

          {/* Raw Textarea */}
          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="text-[11px] font-mono uppercase tracking-wider text-[#8b949e]">
                HAM DERS NOTLARI VEYA KARALAMALAR
              </label>
              <span className="text-[10px] font-mono text-[#8b949e]">
                {rawText.length} karakter
              </span>
            </div>
            <textarea
              rows={13}
              placeholder="Derste tahtadan aldığın notlar, formül tanımları, soru örnekleri veya maddeler..."
              value={rawText}
              onChange={(e) => setRawText(e.target.value)}
              className="w-full text-xs font-mono leading-relaxed bg-[#161b22] border border-[#262c36] rounded-lg p-3 text-[#f0f3f6] placeholder:text-[#484f58] focus:outline-none focus:border-[#10b981] resize-none"
            />
          </div>

          {/* Process Action Button */}
          <button
            onClick={handleProcessNote}
            disabled={loading || !rawText.trim()}
            className={`w-full flex items-center justify-center space-x-2 py-2.5 px-4 rounded-lg font-mono text-xs font-semibold transition-all ${
              loading || !rawText.trim()
                ? 'bg-[#1c2128] text-[#484f58] cursor-not-allowed border border-[#262c36]'
                : 'bg-[#10b981] hover:bg-[#059669] text-[#0a0c10] shadow-sm active:scale-98'
            }`}
          >
            {loading ? (
              <>
                <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                <span>Analiz Ediliyor...</span>
              </>
            ) : (
              <>
                <Terminal className="w-3.5 h-3.5" />
                <span>Notu Yapılandır & Sınav Kartları Üret</span>
              </>
            )}
          </button>
        </div>

        {/* Right Column: Structured Output */}
        <div className="bg-[#11141a] rounded-xl p-5 border border-[#262c36] flex flex-col h-full min-h-[480px]">
          
          {processedResult ? (
            <div className="space-y-4 flex-1 flex flex-col">
              
              {/* Output Tabs & Action Buttons */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#262c36] pb-3">
                <div className="flex items-center space-x-1 bg-[#161b22] p-1 rounded-lg border border-[#262c36]">
                  <button
                    onClick={() => setActiveTab('summary')}
                    className={`px-2.5 py-1 rounded text-xs font-mono transition-all ${
                      activeTab === 'summary' ? 'bg-[#1c2128] text-[#10b981] font-semibold border border-[#30363d]' : 'text-[#8b949e]'
                    }`}
                  >
                    Özet
                  </button>
                  <button
                    onClick={() => setActiveTab('formulas')}
                    className={`px-2.5 py-1 rounded text-xs font-mono transition-all ${
                      activeTab === 'formulas' ? 'bg-[#1c2128] text-[#10b981] font-semibold border border-[#30363d]' : 'text-[#8b949e]'
                    }`}
                  >
                    Formüller ({processedResult.formulas.length})
                  </button>
                  <button
                    onClick={() => setActiveTab('flashcards')}
                    className={`px-2.5 py-1 rounded text-xs font-mono transition-all ${
                      activeTab === 'flashcards' ? 'bg-[#1c2128] text-[#10b981] font-semibold border border-[#30363d]' : 'text-[#8b949e]'
                    }`}
                  >
                    Kartlar ({processedResult.flashcards.length})
                  </button>
                  <button
                    onClick={() => setActiveTab('quiz')}
                    className={`px-2.5 py-1 rounded text-xs font-mono transition-all ${
                      activeTab === 'quiz' ? 'bg-[#1c2128] text-[#10b981] font-semibold border border-[#30363d]' : 'text-[#8b949e]'
                    }`}
                  >
                    Sınav ({processedResult.quizQuestions.length})
                  </button>
                </div>

                <div className="flex items-center space-x-2">
                  <button
                    onClick={handleCopyMarkdown}
                    className="p-1.5 rounded-lg border border-[#262c36] bg-[#161b22] hover:bg-[#1c2128] text-[#8b949e] hover:text-[#f0f3f6] text-xs font-mono flex items-center space-x-1"
                    title="Markdown Kopyala"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-[#10b981]" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>

                  <button
                    onClick={handleSaveToObsidian}
                    className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-[#10b981] hover:bg-[#059669] text-[#0a0c10] text-xs font-mono font-semibold transition-all"
                  >
                    <FolderDown className="w-3.5 h-3.5" />
                    <span>Obsidian'a Kaydet</span>
                  </button>
                </div>
              </div>

              {/* Toast for Saved */}
              {savedSuccess && (
                <div className="bg-[#161b22] border border-[#10b981]/50 text-[#10b981] text-xs font-mono px-3.5 py-2.5 rounded-lg flex items-center space-x-2 animate-fadeIn">
                  <Check className="w-4 h-4 text-[#10b981] shrink-0" />
                  <span>Not Obsidian kasana arşivlendi: <strong>{selectedCourse.obsidianFolder}/Notlar/</strong></span>
                </div>
              )}

              {/* Tab Contents */}
              <div className="flex-1 overflow-y-auto max-h-[440px] pr-1 space-y-3 font-mono">
                
                {/* 1. Summary Tab */}
                {activeTab === 'summary' && (
                  <div className="space-y-3 text-xs">
                    <div className="bg-[#161b22] p-3 rounded-lg border border-[#262c36]">
                      <div className="text-[10px] text-[#10b981] font-bold uppercase">
                        {processedResult.course.code} • {processedResult.title}
                      </div>
                      <div className="text-[#8b949e] text-[11px] mt-0.5">
                        {processedResult.course.instructor} • {processedResult.date}
                      </div>
                    </div>

                    <div className="bg-[#0a0c10] p-4 rounded-lg border border-[#262c36] text-[#f0f3f6] leading-relaxed whitespace-pre-wrap font-sans text-xs">
                      {processedResult.rawText}
                    </div>
                  </div>
                )}

                {/* 2. Formulas Tab */}
                {activeTab === 'formulas' && (
                  <div className="space-y-3">
                    {processedResult.formulas.length === 0 ? (
                      <div className="text-center py-10 text-[#8b949e] text-xs font-mono">
                        Otomatik formül tespit edilmedi.
                      </div>
                    ) : (
                      processedResult.formulas.map((f, idx) => (
                        <div key={idx} className="bg-[#161b22] p-3.5 rounded-lg border border-[#262c36] space-y-2">
                          <div className="font-semibold text-xs text-[#10b981]">{f.title}</div>
                          <div className="bg-[#0a0c10] p-3 rounded border border-[#262c36] text-xs font-mono text-center text-[#f0f3f6] overflow-x-auto">
                            $${f.formula}$$
                          </div>
                          <p className="text-[11px] text-[#8b949e] font-sans">{f.explanation}</p>
                        </div>
                      ))
                    )}
                  </div>
                )}

                {/* 3. Flashcards Tab */}
                {activeTab === 'flashcards' && (
                  <div className="space-y-2.5">
                    {processedResult.flashcards.map((card, idx) => (
                      <div key={idx} className="bg-[#161b22] p-3 rounded-lg border border-[#262c36] space-y-1.5">
                        <div className="flex items-center justify-between text-[10px]">
                          <span className="font-bold text-[#10b981]">KART #{idx + 1}</span>
                          <span className="text-[#8b949e]">{card.difficulty}</span>
                        </div>
                        <div className="text-xs text-[#f0f3f6] font-medium font-sans">{card.question}</div>
                        <div className="text-xs text-[#8b949e] bg-[#0a0c10] p-2 rounded border border-[#262c36] font-sans whitespace-pre-wrap">
                          {card.answer}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* 4. Quiz Tab */}
                {activeTab === 'quiz' && (
                  <div className="space-y-3">
                    {processedResult.quizQuestions.map((q, idx) => (
                      <div key={idx} className="bg-[#161b22] p-3.5 rounded-lg border border-[#262c36] space-y-2">
                        <div className="text-[10px] font-bold text-[#10b981]">
                          SORU #{idx + 1} ({q.type === 'multiple-choice' ? 'Çoktan Seçmeli' : 'Klasik Sınav Sorusu'})
                        </div>
                        <div className="text-xs font-medium text-[#f0f3f6] font-sans">{q.question}</div>
                        
                        {q.options && q.options.length > 0 && (
                          <div className="space-y-1">
                            {q.options.map((opt, oIdx) => (
                              <div
                                key={oIdx}
                                className={`p-2 rounded text-xs border ${
                                  oIdx === q.correctAnswer
                                    ? 'bg-[#10b981]/10 border-[#10b981]/50 text-[#10b981]'
                                    : 'bg-[#0a0c10] border-[#262c36] text-[#8b949e]'
                                }`}
                              >
                                {String.fromCharCode(65 + oIdx)}) {opt}
                              </div>
                            ))}
                          </div>
                        )}

                        <div className="bg-[#0a0c10] p-2 rounded border border-[#262c36] text-[11px] text-[#8b949e] font-sans">
                          <strong className="text-[#f0f3f6]">Açıklama:</strong> {q.explanation}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

              </div>

            </div>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center text-center p-8 space-y-2">
              <div className="w-10 h-10 rounded-xl bg-[#161b22] border border-[#262c36] text-[#8b949e] flex items-center justify-center">
                <BookOpen className="w-5 h-5" />
              </div>
              <h3 className="font-mono text-xs font-bold text-[#f0f3f6]">İşlenmiş Not Bekleniyor</h3>
              <p className="text-[11px] font-mono text-[#8b949e] max-w-xs">
                Sol tarafa ham notunu yapıştırıp analizi başlattığında özet ve kartlar burada listelenecek.
              </p>
            </div>
          )}

        </div>

      </div>

    </div>
  );
}
