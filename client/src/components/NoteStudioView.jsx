import React, { useState, useEffect, useRef } from 'react';
import { COURSES } from '../data/courses';
import { 
  PenTool, 
  Image as ImageIcon, 
  Upload, 
  Sparkles, 
  FolderDown, 
  Copy, 
  Check, 
  BookOpen, 
  HelpCircle, 
  Calculator, 
  FileText, 
  RefreshCw, 
  AlertCircle,
  X
} from 'lucide-react';
import katex from 'katex';

// KaTeX LaTeX Math Component
function LatexMath({ math, block = false }) {
  try {
    const html = katex.renderToString(math, {
      displayMode: block,
      throwOnError: false
    });
    return <span dangerouslySetInnerHTML={{ __html: html }} />;
  } catch (e) {
    return <code className="font-mono text-xs">{math}</code>;
  }
}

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
Farkın hangi gruplardan kaynaklandığını bulmak için Tukey HSD testi uygulanır.`,

  IST333: `Kategorik Veri Analizi: 2x2 Kontenjans Tabloları ve Odds Oranı
İki kategorik değişken arasındaki ilişkiyi inceliyoruz.
Pearson Ki-Kare Test İstatistiği:
chi^2 = sum((O_ij - E_ij)^2 / E_ij)
Beklenen değerler: E_ij = (Satır Toplamı * Sütun Toplamı) / Genel Toplam
Odds Oranı (OR):
OR = (a * d) / (b * c)
Eğer OR = 1 ise iki faktör arasında ilişki yoktur (bağımsızdır).
OR > 1 ise pozitif risk ilişkisi vardır.
Vizede güven aralığı sorusu bekleniyor:
ln(OR) standart hatası: SE = sqrt(1/a + 1/b + 1/c + 1/d)
%95 GA: exp(ln(OR) +- 1.96 * SE). Eğer GA 1'i kapsıyorsa sonuç istatistiksel olarak anlamsızdır.`
};

export default function NoteStudioView({ initialCourseId = 'IST401', onExportSuccess }) {
  const [selectedCourseId, setSelectedCourseId] = useState(initialCourseId);
  const [title, setTitle] = useState('');
  const [rawText, setRawText] = useState('');
  
  // OCR & Image state
  const [inputTab, setInputTab] = useState('text'); // 'text' | 'image'
  const [imagePreview, setImagePreview] = useState(null);
  const [imageBase64, setImageBase64] = useState('');
  const [imageMimeType, setImageMimeType] = useState('image/jpeg');
  const [isOcrLoading, setIsOcrLoading] = useState(false);
  const [ocrSuccessMsg, setOcrSuccessMsg] = useState('');
  const [ocrErrorMsg, setOcrErrorMsg] = useState('');

  // Processing state
  const [isProcessing, setIsProcessing] = useState(false);
  const [processedResult, setProcessedResult] = useState(null);
  const [outputTab, setOutputTab] = useState('summary'); // 'summary' | 'formulas' | 'archetypes' | 'quiz' | 'markdown'
  const [isSavingObsidian, setIsSavingObsidian] = useState(false);
  const [saveSuccessMsg, setSaveSuccessMsg] = useState('');
  const [copied, setCopied] = useState(false);

  const fileInputRef = useRef(null);
  const dropzoneRef = useRef(null);

  // Sync if initialCourseId changes from parent
  useEffect(() => {
    if (initialCourseId) {
      setSelectedCourseId(initialCourseId);
    }
  }, [initialCourseId]);

  const selectedCourse = COURSES.find(c => c.id === selectedCourseId) || COURSES[0];

  // Clipboard Paste (Ctrl+V / Cmd+V) Listener for images
  useEffect(() => {
    const handlePaste = (e) => {
      const items = e.clipboardData?.items;
      if (!items) return;

      for (let i = 0; i < items.length; i++) {
        if (items[i].type.indexOf('image') !== -1) {
          const file = items[i].getAsFile();
          if (file) {
            handleImageFile(file);
            setInputTab('image');
            break;
          }
        }
      }
    };

    window.addEventListener('paste', handlePaste);
    return () => window.removeEventListener('paste', handlePaste);
  }, []);

  const handleImageFile = (file) => {
    if (!file || !file.type.startsWith('image/')) {
      setOcrErrorMsg('Lütfen geçerli bir görsel dosyası seçin (PNG, JPG, WebP).');
      return;
    }

    setOcrErrorMsg('');
    setOcrSuccessMsg('');
    setImageMimeType(file.type);

    const reader = new FileReader();
    reader.onload = (e) => {
      const dataUrl = e.target.result;
      setImagePreview(dataUrl);
      setImageBase64(dataUrl);
    };
    reader.readAsDataURL(file);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleImageFile(e.dataTransfer.files[0]);
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleRunOcr = async () => {
    if (!imageBase64) return;
    setIsOcrLoading(true);
    setOcrErrorMsg('');
    setOcrSuccessMsg('');

    try {
      const res = await fetch('/api/notes/ocr', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          imageBase64,
          mimeType: imageMimeType
        })
      });

      const data = await res.json();
      if (data.success && data.text) {
        setOcrSuccessMsg('Görseldeki el yazısı ve matematiksel formüller başarıyla okundu!');
        setRawText(prev => prev ? `${prev}\n\n${data.text}` : data.text);
        if (!title) {
          setTitle(`${selectedCourse.code} Tahta / El Yazısı Notu`);
        }
        setInputTab('text');
      } else {
        setOcrErrorMsg(data.error || 'Görsel çözümlenemedi. Lütfen daha net bir fotoğraf deneyin.');
      }
    } catch (err) {
      console.error('OCR Error:', err);
      setOcrErrorMsg('Bağlantı hatası: OCR servisine ulaşılamadı.');
    } finally {
      setIsOcrLoading(false);
    }
  };

  const handleLoadSample = () => {
    const sample = SAMPLE_NOTES[selectedCourseId] || SAMPLE_NOTES.IST401;
    setRawText(sample);
    setTitle(`${selectedCourse.code} Önemli Notlar & Formüller`);
  };

  const handleProcessNote = async () => {
    if (!rawText.trim()) return;

    setIsProcessing(true);
    setSaveSuccessMsg('');

    try {
      const response = await fetch('/api/notes/process', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          courseId: selectedCourseId,
          title: title || `${selectedCourse.code} Ders Notu`,
          rawText
        })
      });

      const data = await response.json();
      if (data.success) {
        setProcessedResult(data);
        setOutputTab('summary');
      } else {
        alert(data.error || 'Not işlenirken bir sorun oluştu.');
      }
    } catch (error) {
      console.error('Note process failed:', error);
      alert('Sunucuyla bağlantı kurulamadı.');
    } finally {
      setIsProcessing(false);
    }
  };

  const handleSaveToObsidian = async () => {
    if (!processedResult) return;
    setIsSavingObsidian(true);
    setSaveSuccessMsg('');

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
        setSaveSuccessMsg(`✓ Obsidian'a kaydedildi: ${data.fileName}`);
        if (onExportSuccess) onExportSuccess();
        setTimeout(() => setSaveSuccessMsg(''), 6000);
      } else {
        alert('Kaydetme hatası: ' + data.error);
      }
    } catch (e) {
      console.error('Obsidian save failed:', e);
      alert('Obsidian kasasına kaydedilemedi.');
    } finally {
      setIsSavingObsidian(false);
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
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#e8e8e5] pb-3">
        <div>
          <h1 className="text-base font-semibold text-[#191919] flex items-center space-x-2">
            <span>Ders Notu Hazırlama & El Yazısı OCR</span>
          </h1>
          <p className="text-xs text-[#737373] mt-0.5">
            Ders içi notları metin veya fotoğraf (el yazısı, tahta) olarak ekle; formüller, soru tipleri ve Obsidian notu otomatik hazırlansın.
          </p>
        </div>

        <button
          onClick={handleLoadSample}
          className="self-start sm:self-auto text-xs font-medium text-[#191919] bg-white hover:bg-[#f0f0ed] px-3 py-1.5 rounded-lg border border-[#e8e8e5] transition-all flex items-center space-x-1.5"
        >
          <RefreshCw className="w-3.5 h-3.5 text-[#737373]" />
          <span>Örnek Not Yükle ({selectedCourse.code})</span>
        </button>
      </div>

      {/* Main Two-Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
        
        {/* Left Column: Input Card */}
        <div className="bg-white rounded-xl p-5 border border-[#e8e8e5] space-y-4 shadow-sm">
          
          {/* Course and Title Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] font-semibold text-[#737373] uppercase tracking-wider mb-1">
                Ders
              </label>
              <select
                value={selectedCourseId}
                onChange={(e) => setSelectedCourseId(e.target.value)}
                className="w-full text-xs bg-[#fbfbfa] border border-[#e8e8e5] rounded-lg px-3 py-2 text-[#191919] focus:outline-none focus:border-[#191919]"
              >
                {COURSES.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.code} — {c.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-[#737373] uppercase tracking-wider mb-1">
                Konu Başlığı
              </label>
              <input
                type="text"
                placeholder="Örn: Hotelling T² ve Özdeğerler"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full text-xs bg-[#fbfbfa] border border-[#e8e8e5] rounded-lg px-3 py-2 text-[#191919] placeholder:text-[#a0a09c] focus:outline-none focus:border-[#191919]"
              />
            </div>
          </div>

          {/* Input Method Switcher Tabs */}
          <div className="flex items-center space-x-2 border-b border-[#f0f0ed] pb-2">
            <button
              onClick={() => setInputTab('text')}
              className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                inputTab === 'text'
                  ? 'bg-[#191919] text-white'
                  : 'text-[#737373] hover:text-[#191919] hover:bg-[#fbfbfa]'
              }`}
            >
              <PenTool className="w-3.5 h-3.5" />
              <span>Metin / Not Girişi</span>
            </button>

            <button
              onClick={() => setInputTab('image')}
              className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                inputTab === 'image'
                  ? 'bg-[#191919] text-white'
                  : 'text-[#737373] hover:text-[#191919] hover:bg-[#fbfbfa]'
              }`}
            >
              <ImageIcon className="w-3.5 h-3.5" />
              <span>El Yazısı / Tahta Fotoğrafı (OCR)</span>
            </button>
          </div>

          {/* Tab 1: Text Mode */}
          {inputTab === 'text' && (
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[11px] text-[#737373]">
                  Ham ders notu, özet veya formüller:
                </span>
                <span className="text-[11px] text-[#a0a09c]">
                  {rawText.length} karakter
                </span>
              </div>
              <textarea
                rows={13}
                placeholder="Derste aldığın notları yapıştır veya yaz... (Ekran görüntüsü kopyaladıysan doğrudan Ctrl+V ile yapıştırabilirsin)"
                value={rawText}
                onChange={(e) => setRawText(e.target.value)}
                className="w-full text-xs font-sans leading-relaxed bg-[#fbfbfa] border border-[#e8e8e5] rounded-lg p-3 text-[#191919] placeholder:text-[#a0a09c] focus:outline-none focus:border-[#191919] resize-none"
              />
            </div>
          )}

          {/* Tab 2: Image / Handwritten OCR Mode */}
          {inputTab === 'image' && (
            <div className="space-y-3">
              <div
                ref={dropzoneRef}
                onDrop={handleDrop}
                onDragOver={handleDragOver}
                onClick={() => fileInputRef.current?.click()}
                className={`border-2 border-dashed rounded-xl p-6 text-center cursor-pointer transition-all ${
                  imagePreview
                    ? 'border-[#191919] bg-[#fbfbfa]'
                    : 'border-[#e8e8e5] hover:border-[#191919] bg-[#fbfbfa]'
                }`}
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleImageFile(e.target.files?.[0])}
                  className="hidden"
                />

                {imagePreview ? (
                  <div className="space-y-3">
                    <div className="relative inline-block max-h-56 overflow-hidden rounded-lg border border-[#e8e8e5]">
                      <img
                        src={imagePreview}
                        alt="Yüklenen Görsel"
                        className="max-h-56 object-contain mx-auto"
                      />
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setImagePreview(null);
                          setImageBase64('');
                        }}
                        className="absolute top-2 right-2 bg-[#191919]/80 hover:bg-[#191919] text-white p-1 rounded-full transition-all"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <p className="text-xs text-[#737373]">
                      Farklı görsel seçmek için tıklayın veya sürükleyin.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-2 py-4">
                    <Upload className="w-8 h-8 text-[#737373] mx-auto stroke-1" />
                    <div>
                      <p className="text-xs font-medium text-[#191919]">
                        Fotoğraf seç veya buraya sürükle
                      </p>
                      <p className="text-[11px] text-[#737373] mt-0.5">
                        İpucu: Ekran görüntüsü aldıysan doğrudan <kbd className="px-1.5 py-0.5 bg-[#f0f0ed] rounded border border-[#e8e8e5] font-mono text-[10px]">Ctrl+V</kbd> ile yapıştırabilirsin.
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {ocrErrorMsg && (
                <div className="p-3 bg-red-50 border border-red-200 text-red-700 text-xs rounded-lg flex items-center space-x-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{ocrErrorMsg}</span>
                </div>
              )}

              {ocrSuccessMsg && (
                <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs rounded-lg flex items-center space-x-2">
                  <Check className="w-4 h-4 shrink-0" />
                  <span>{ocrSuccessMsg}</span>
                </div>
              )}

              <button
                type="button"
                onClick={handleRunOcr}
                disabled={!imageBase64 || isOcrLoading}
                className={`w-full flex items-center justify-center space-x-2 py-2.5 px-4 rounded-lg text-xs font-medium transition-all ${
                  !imageBase64 || isOcrLoading
                    ? 'bg-[#f0f0ed] text-[#a0a09c] cursor-not-allowed'
                    : 'bg-[#191919] hover:bg-[#333333] text-white'
                }`}
              >
                {isOcrLoading ? (
                  <>
                    <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                    <span>El Yazısı & Formüller Okunuyor...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Görseli Metne & Formüle Dönüştür (Llama 3.2 Vision)</span>
                  </>
                )}
              </button>
            </div>
          )}

          {/* Primary Action Button: Process Note */}
          <div className="pt-2">
            <button
              onClick={handleProcessNote}
              disabled={isProcessing || !rawText.trim()}
              className={`w-full flex items-center justify-center space-x-2 py-2.5 px-4 rounded-lg text-xs font-semibold transition-all ${
                isProcessing || !rawText.trim()
                  ? 'bg-[#f0f0ed] text-[#a0a09c] cursor-not-allowed'
                  : 'bg-[#191919] hover:bg-[#333333] text-white active:scale-98'
              }`}
            >
              {isProcessing ? (
                <>
                  <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                  <span>Not Analiz Ediliyor...</span>
                </>
              ) : (
                <>
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>Notu İncele ve Yapılandır</span>
                </>
              )}
            </button>
          </div>

        </div>

        {/* Right Column: Output Card */}
        <div className="bg-white rounded-xl p-5 border border-[#e8e8e5] flex flex-col min-h-[520px] shadow-sm">
          
          {processedResult ? (
            <div className="space-y-4 flex-1 flex flex-col">
              
              {/* Output Sub-Tabs */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#f0f0ed] pb-3">
                <div className="flex items-center space-x-1">
                  <button
                    onClick={() => setOutputTab('summary')}
                    className={`px-2.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
                      outputTab === 'summary' ? 'bg-[#f0f0ed] text-[#191919]' : 'text-[#737373] hover:text-[#191919]'
                    }`}
                  >
                    Özet
                  </button>

                  <button
                    onClick={() => setOutputTab('formulas')}
                    className={`px-2.5 py-1.5 rounded-lg text-xs font-medium transition-all flex items-center space-x-1 ${
                      outputTab === 'formulas' ? 'bg-[#f0f0ed] text-[#191919]' : 'text-[#737373] hover:text-[#191919]'
                    }`}
                  >
                    <span>Formüller</span>
                    <span className="text-[10px] bg-white border border-[#e8e8e5] px-1.5 py-0.2 rounded-full">
                      {processedResult.formulas?.length || 0}
                    </span>
                  </button>

                  <button
                    onClick={() => setOutputTab('archetypes')}
                    className={`px-2.5 py-1.5 rounded-lg text-xs font-medium transition-all flex items-center space-x-1 ${
                      outputTab === 'archetypes' ? 'bg-[#f0f0ed] text-[#191919]' : 'text-[#737373] hover:text-[#191919]'
                    }`}
                  >
                    <span>Soru Tipleri</span>
                    <span className="text-[10px] bg-white border border-[#e8e8e5] px-1.5 py-0.2 rounded-full font-bold">
                      {processedResult.questionArchetypes?.length || 0}
                    </span>
                  </button>

                  <button
                    onClick={() => setOutputTab('quiz')}
                    className={`px-2.5 py-1.5 rounded-lg text-xs font-medium transition-all flex items-center space-x-1 ${
                      outputTab === 'quiz' ? 'bg-[#f0f0ed] text-[#191919]' : 'text-[#737373] hover:text-[#191919]'
                    }`}
                  >
                    <span>Sınav Soruları</span>
                    <span className="text-[10px] bg-white border border-[#e8e8e5] px-1.5 py-0.2 rounded-full">
                      {processedResult.quizQuestions?.length || 0}
                    </span>
                  </button>

                  <button
                    onClick={() => setOutputTab('markdown')}
                    className={`px-2.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
                      outputTab === 'markdown' ? 'bg-[#f0f0ed] text-[#191919]' : 'text-[#737373] hover:text-[#191919]'
                    }`}
                  >
                    Markdown
                  </button>
                </div>

                <div className="flex items-center space-x-1.5">
                  <button
                    onClick={handleCopyMarkdown}
                    className="p-1.5 text-[#737373] hover:text-[#191919] hover:bg-[#f0f0ed] rounded-md transition-all text-xs flex items-center space-x-1"
                    title="Markdown Kopyala"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                    <span className="hidden sm:inline">{copied ? 'Kopyalandı' : 'Kopyala'}</span>
                  </button>
                </div>
              </div>

              {/* Obsidian Save Feedback Alert */}
              {saveSuccessMsg && (
                <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs rounded-lg flex items-center space-x-2">
                  <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>{saveSuccessMsg}</span>
                </div>
              )}

              {/* Sub-Tab 1: Summary */}
              {outputTab === 'summary' && (
                <div className="space-y-3 flex-1 overflow-y-auto max-h-[420px] pr-1 text-xs">
                  <div className="p-3.5 bg-[#fbfbfa] rounded-lg border border-[#e8e8e5] space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-[#191919]">{processedResult.title}</span>
                      <span className="text-[11px] text-[#737373]">{processedResult.course?.code}</span>
                    </div>
                    <p className="text-[#191919] leading-relaxed whitespace-pre-line">
                      {rawText}
                    </p>
                  </div>

                  {processedResult.formulas?.length > 0 && (
                    <div className="space-y-1.5">
                      <h4 className="font-semibold text-[#191919] text-xs">Öne Çıkan Formüller</h4>
                      <div className="space-y-1.5">
                        {processedResult.formulas.slice(0, 2).map((f, i) => (
                          <div key={i} className="p-2.5 bg-[#fbfbfa] rounded-lg border border-[#e8e8e5]">
                            <div className="font-medium text-[#191919]">{f.title}</div>
                            <div className="my-1.5 py-1 text-center font-mono">
                              <LatexMath math={f.formula} block={true} />
                            </div>
                            <div className="text-[11px] text-[#737373]">{f.explanation}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Sub-Tab 2: Formulas */}
              {outputTab === 'formulas' && (
                <div className="space-y-3 flex-1 overflow-y-auto max-h-[420px] pr-1">
                  {processedResult.formulas?.length > 0 ? (
                    processedResult.formulas.map((f, idx) => (
                      <div key={idx} className="p-3.5 bg-[#fbfbfa] rounded-lg border border-[#e8e8e5] space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="font-medium text-xs text-[#191919]">{f.title}</span>
                          <span className="text-[10px] font-mono text-[#737373] px-1.5 py-0.5 bg-white border border-[#e8e8e5] rounded">
                            Formül {idx + 1}
                          </span>
                        </div>
                        <div className="p-3 bg-white rounded border border-[#e8e8e5] text-center overflow-x-auto">
                          <LatexMath math={f.formula} block={true} />
                        </div>
                        <p className="text-xs text-[#737373]">{f.explanation}</p>
                      </div>
                    ))
                  ) : (
                    <div className="text-center py-12 text-[#737373] text-xs">
                      Bu notta tespit edilen matematiksel formül bulunamadı.
                    </div>
                  )}
                </div>
              )}

              {/* Sub-Tab 3: Question Archetypes (Soru Tipleri & Çözüm Şablonları) */}
              {outputTab === 'archetypes' && (
                <div className="space-y-3 flex-1 overflow-y-auto max-h-[420px] pr-1">
                  {processedResult.questionArchetypes?.length > 0 ? (
                    processedResult.questionArchetypes.map((arch, idx) => (
                      <div key={idx} className="p-4 bg-[#fbfbfa] rounded-lg border border-[#e8e8e5] space-y-3">
                        <div className="flex items-start justify-between gap-2">
                          <span className="font-semibold text-xs text-[#191919]">{arch.type}</span>
                          <span className="text-[10px] px-2 py-0.5 rounded bg-blue-50 text-blue-800 border border-blue-200 shrink-0 font-medium">
                            Sınav Kalıbı
                          </span>
                        </div>

                        <div className="p-2.5 bg-white rounded border border-[#e8e8e5] text-xs text-[#191919]">
                          <span className="font-semibold text-[#737373] block mb-1">Tipik Sınav Sorusu:</span>
                          {arch.pattern}
                        </div>

                        {arch.solutionSteps && (
                          <div className="space-y-1.5">
                            <span className="text-[11px] font-semibold text-[#737373] uppercase tracking-wider block">
                              Adım Adım Çözüm Şablonu:
                            </span>
                            <div className="space-y-1">
                              {arch.solutionSteps.map((step, sIdx) => (
                                <div key={sIdx} className="text-xs text-[#191919] flex items-start space-x-1.5">
                                  <span>{step}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                        {arch.tips && (
                          <div className="p-2.5 bg-amber-50/60 rounded border border-amber-200/80 text-xs text-amber-900">
                            <span className="font-semibold">⚠️ Püf Nokta / Sınav Tuzağı: </span>
                            <span>{arch.tips}</span>
                          </div>
                        )}
                      </div>
                    ))
                  ) : (
                    <div className="text-center py-12 text-[#737373] text-xs">
                      Bu konu için soru tipi şablonu oluşturulamadı.
                    </div>
                  )}
                </div>
              )}

              {/* Sub-Tab 4: Quiz Questions */}
              {outputTab === 'quiz' && (
                <div className="space-y-3 flex-1 overflow-y-auto max-h-[420px] pr-1">
                  {processedResult.quizQuestions?.length > 0 ? (
                    processedResult.quizQuestions.map((q, idx) => (
                      <div key={idx} className="p-3.5 bg-[#fbfbfa] rounded-lg border border-[#e8e8e5] space-y-2 text-xs">
                        <div className="font-medium text-[#191919]">{q.question}</div>
                        {q.options && q.options.length > 0 && (
                          <div className="space-y-1 pl-2">
                            {q.options.map((opt, oIdx) => (
                              <div key={oIdx} className="text-[#737373] flex items-start space-x-2">
                                <span className="font-mono font-medium">{String.fromCharCode(65 + oIdx)})</span>
                                <span>{opt}</span>
                              </div>
                            ))}
                          </div>
                        )}
                        <div className="pt-2 border-t border-[#e8e8e5] text-[11px] text-[#737373]">
                          <span className="font-semibold text-[#191919]">Açıklama: </span>
                          <span>{q.explanation}</span>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="text-center py-12 text-[#737373] text-xs">
                      Soru üretilmedi.
                    </div>
                  )}
                </div>
              )}

              {/* Sub-Tab 5: Markdown */}
              {outputTab === 'markdown' && (
                <div className="flex-1 flex flex-col">
                  <textarea
                    rows={14}
                    readOnly
                    value={processedResult.markdown}
                    className="w-full flex-1 text-xs font-mono bg-[#fbfbfa] border border-[#e8e8e5] rounded-lg p-3 text-[#191919] resize-none focus:outline-none"
                  />
                </div>
              )}

              {/* Action: Save to Obsidian */}
              <div className="pt-3 border-t border-[#f0f0ed] flex items-center justify-between">
                <span className="text-xs text-[#737373]">
                  Obsidian Klasörü: <code className="text-[#191919]">{selectedCourse.code}/Notlar</code>
                </span>

                <button
                  onClick={handleSaveToObsidian}
                  disabled={isSavingObsidian}
                  className="inline-flex items-center space-x-1.5 px-4 py-2 rounded-lg bg-[#191919] hover:bg-[#333333] text-white text-xs font-medium transition-all"
                >
                  <FolderDown className="w-3.5 h-3.5" />
                  <span>{isSavingObsidian ? 'Kaydediliyor...' : 'Obsidian Kasasına Kaydet'}</span>
                </button>
              </div>

            </div>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center text-center p-8 space-y-3">
              <div className="w-12 h-12 rounded-full bg-[#f0f0ed] flex items-center justify-center text-[#737373]">
                <FileText className="w-6 h-6 stroke-1" />
              </div>
              <div>
                <h3 className="text-xs font-semibold text-[#191919]">Çıktı Alanı Boş</h3>
                <p className="text-xs text-[#737373] mt-1 max-w-xs">
                  Sol taraftan ham notunu girip veya fotoğraf yükleyip "Notu İncele ve Yapılandır" butonuna bas.
                </p>
              </div>
            </div>
          )}

        </div>

      </div>

    </div>
  );
}
