import React, { useState, useEffect, useRef } from 'react';
import { COURSES } from '../data/courses';
import { REAL_PAST_EXAMS } from '../data/pastExamsData';
import RichMathText from './RichMathText';
import { 
  PlusCircle, 
  Search, 
  ChevronDown, 
  ChevronUp, 
  Check, 
  Upload, 
  Image as ImageIcon,
  Sparkles,
  RefreshCw,
  FolderDown,
  X,
  FileText,
  Eye,
  ExternalLink,
  Paperclip
} from 'lucide-react';

export default function PastExamsView() {
  const [selectedCourseFilter, setSelectedCourseFilter] = useState('ALL');
  const [searchTerm, setSearchTerm] = useState('');
  const [exams, setExams] = useState(REAL_PAST_EXAMS);
  const [expandedId, setExpandedId] = useState(REAL_PAST_EXAMS[0].id);
  const [activeAttachmentUrl, setActiveAttachmentUrl] = useState({});
  const [showAddForm, setShowAddForm] = useState(false);

  // Add form fields
  const [formCourseId, setFormCourseId] = useState('IST401');
  const [formYear, setFormYear] = useState('2025');
  const [formTerm, setFormTerm] = useState('Vize');
  const [formQuestionType, setFormQuestionType] = useState('');
  const [formContent, setFormContent] = useState('');
  const [formSolution, setFormSolution] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [saveSuccessMsg, setSaveSuccessMsg] = useState('');

  // Form OCR
  const [ocrImage, setOcrImage] = useState(null);
  const [isOcrLoading, setIsOcrLoading] = useState(false);
  const fileInputRef = useRef(null);

  // Load existing exams from server
  const loadExams = async () => {
    try {
      const res = await fetch('/api/exams/list');
      const data = await res.json();
      if (data.success && data.exams && data.exams.length > 0) {
        // Parse markdown content from saved files
        const loaded = data.exams.map((item, idx) => {
          const lines = item.content.split('\n');
          let qContent = '';
          let sContent = '';
          let mode = '';

          lines.forEach(l => {
            if (l.includes('## ❓ Çıkmış Soru Metni')) mode = 'question';
            else if (l.includes('## 💡 Çözüm Adımları')) mode = 'solution';
            else if (l.startsWith('---') || l.startsWith('# ')) {}
            else {
              if (mode === 'question') qContent += l + '\n';
              else if (mode === 'solution') sContent += l + '\n';
            }
          });

          return {
            id: `server_${idx}`,
            courseCode: item.courseCode,
            courseName: item.courseName,
            year: item.fileName.split('_')[0] || '2025',
            term: item.fileName.split('_')[1] || 'Vize',
            questionType: item.fileName.replace('.md', '').split('_').slice(2).join(' ') || 'Genel',
            content: qContent.trim() || item.content.slice(0, 300),
            solution: sContent.trim()
          };
        });

        // Combine loaded with curated (avoiding duplicates)
        setExams([...loaded, ...REAL_PAST_EXAMS]);
      }
    } catch (e) {
      console.log('Past exams list fetch fallback to default:', e);
    }
  };

  useEffect(() => {
    loadExams();
  }, []);

  const handleImageUpload = (file) => {
    if (!file || !file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      setOcrImage(e.target.result);
    };
    reader.readAsDataURL(file);
  };

  const handleRunOcrOnQuestion = async () => {
    if (!ocrImage) return;
    setIsOcrLoading(true);

    try {
      const res = await fetch('/api/notes/ocr', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          imageBase64: ocrImage,
          mimeType: 'image/jpeg'
        })
      });

      const data = await res.json();
      if (data.success && data.text) {
        setFormContent(prev => prev ? `${prev}\n\n${data.text}` : data.text);
        setOcrImage(null);
      } else {
        alert(data.error || 'Soru görseli okunamadı.');
      }
    } catch (err) {
      console.error('OCR error on exam:', err);
      alert('OCR servisiyle bağlantı kurulamadı.');
    } finally {
      setIsOcrLoading(false);
    }
  };

  const handleSaveExam = async (e) => {
    e.preventDefault();
    if (!formContent.trim()) {
      alert('Lütfen çıkmış soru metnini girin.');
      return;
    }

    setIsSaving(true);
    setSaveSuccessMsg('');

    try {
      const selectedCourse = COURSES.find(c => c.id === formCourseId) || COURSES[0];
      const res = await fetch('/api/exams/save', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          courseId: formCourseId,
          examYear: formYear,
          term: formTerm,
          questionType: formQuestionType || 'Genel Soru Tipi',
          content: formContent,
          solution: formSolution
        })
      });

      const data = await res.json();
      if (data.success) {
        const newExam = {
          id: `new_${Date.now()}`,
          courseCode: selectedCourse.code,
          courseName: selectedCourse.name,
          year: formYear,
          term: formTerm,
          questionType: formQuestionType || 'Genel Soru Tipi',
          content: formContent,
          solution: formSolution
        };

        setExams([newExam, ...exams]);
        setExpandedId(newExam.id);
        setSaveSuccessMsg('✓ Çıkmış soru arşive ve Obsidian kasasına kaydedildi!');
        setFormContent('');
        setFormSolution('');
        setFormQuestionType('');
        setShowAddForm(false);
        setTimeout(() => setSaveSuccessMsg(''), 5000);
      } else {
        alert(data.error || 'Kaydetme hatası');
      }
    } catch (err) {
      console.error('Save exam error:', err);
      alert('Kaydedilemedi.');
    } finally {
      setIsSaving(false);
    }
  };

  // Filter exams
  const filteredExams = exams.filter(ex => {
    const matchesCourse = selectedCourseFilter === 'ALL' || ex.courseCode === selectedCourseFilter;
    const matchesSearch = 
      ex.questionType.toLowerCase().includes(searchTerm.toLowerCase()) ||
      ex.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
      ex.courseCode.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCourse && matchesSearch;
  });

  return (
    <div className="space-y-6 animate-fadeIn">
      
      {/* Header & Filter Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#e8e8e5] pb-3">
        <div>
          <h1 className="text-base font-semibold text-[#191919] flex items-center space-x-2">
            <span>Çıkmış Sınav Soruları & Soru Tipleri Arşivi</span>
          </h1>
          <p className="text-xs text-[#737373] mt-0.5">
            Ders bazında geçmiş vize/final soruları, tipik sınav soru kalıpları ve adım adım çözüm yöntemleri.
          </p>
        </div>

        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="self-start sm:self-auto inline-flex items-center space-x-1.5 px-3.5 py-1.5 rounded-lg bg-[#191919] hover:bg-[#333333] text-white text-xs font-medium transition-all"
        >
          {showAddForm ? <X className="w-3.5 h-3.5" /> : <PlusCircle className="w-3.5 h-3.5" />}
          <span>{showAddForm ? 'Formu Kapat' : 'Çıkmış Soru Ekle'}</span>
        </button>
      </div>

      {saveSuccessMsg && (
        <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs rounded-lg flex items-center space-x-2">
          <Check className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>{saveSuccessMsg}</span>
        </div>
      )}

      {/* Add New Exam Form Drawer */}
      {showAddForm && (
        <div className="bg-white rounded-xl p-5 border border-[#e8e8e5] space-y-4 shadow-sm animate-fadeIn">
          <div className="border-b border-[#f0f0ed] pb-2">
            <h3 className="font-semibold text-xs text-[#191919]">Yeni Çıkmış Soru Kaydet</h3>
            <p className="text-[11px] text-[#737373]">
              Soru metnini yazabilir veya telefonla çektiğin sınav kağıdı fotoğrafını yükleyip OCR yapabilirsin.
            </p>
          </div>

          <form onSubmit={handleSaveExam} className="space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
              <div className="sm:col-span-2">
                <label className="block text-[11px] font-semibold text-[#737373] mb-1">Ders</label>
                <select
                  value={formCourseId}
                  onChange={(e) => setFormCourseId(e.target.value)}
                  className="w-full text-xs bg-[#fbfbfa] border border-[#e8e8e5] rounded-lg px-3 py-2 text-[#191919] focus:outline-none focus:border-[#191919]"
                >
                  {COURSES.map(c => (
                    <option key={c.id} value={c.id}>{c.code} — {c.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-[#737373] mb-1">Yıl</label>
                <input
                  type="text"
                  placeholder="2025"
                  value={formYear}
                  onChange={(e) => setFormYear(e.target.value)}
                  className="w-full text-xs bg-[#fbfbfa] border border-[#e8e8e5] rounded-lg px-3 py-2 text-[#191919] focus:outline-none focus:border-[#191919]"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-[#737373] mb-1">Dönem</label>
                <select
                  value={formTerm}
                  onChange={(e) => setFormTerm(e.target.value)}
                  className="w-full text-xs bg-[#fbfbfa] border border-[#e8e8e5] rounded-lg px-3 py-2 text-[#191919] focus:outline-none focus:border-[#191919]"
                >
                  <option value="Vize">Vize</option>
                  <option value="Final">Final</option>
                  <option value="Bütünleme">Bütünleme</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-[#737373] mb-1">
                Soru Tipi / Konu
              </label>
              <input
                type="text"
                placeholder="Örn: Tek Örneklem Hotelling T² Hipotez Testi"
                value={formQuestionType}
                onChange={(e) => setFormQuestionType(e.target.value)}
                className="w-full text-xs bg-[#fbfbfa] border border-[#e8e8e5] rounded-lg px-3 py-2 text-[#191919] focus:outline-none focus:border-[#191919]"
              />
            </div>

            {/* OCR image upload helper */}
            <div className="p-3 bg-[#fbfbfa] border border-[#e8e8e5] rounded-lg space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-medium text-[#191919]">
                  📸 Soru Kağıdı veya Tahta Fotoğrafından Oku (Opsiyonel)
                </span>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleImageUpload(e.target.files?.[0])}
                  className="hidden"
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="text-xs text-[#191919] hover:underline flex items-center space-x-1"
                >
                  <Upload className="w-3 h-3" />
                  <span>Fotoğraf Seç</span>
                </button>
              </div>

              {ocrImage && (
                <div className="flex items-center justify-between pt-2 border-t border-[#e8e8e5]">
                  <span className="text-xs text-[#737373]">Fotoğraf seçildi. OCR başlatılsın mı?</span>
                  <button
                    type="button"
                    onClick={handleRunOcrOnQuestion}
                    disabled={isOcrLoading}
                    className="px-3 py-1 bg-[#191919] hover:bg-[#333333] text-white text-xs rounded-md flex items-center space-x-1"
                  >
                    {isOcrLoading ? <RefreshCw className="w-3 h-3 animate-spin" /> : <Sparkles className="w-3 h-3" />}
                    <span>{isOcrLoading ? 'Okunuyor...' : 'Görseli Metne Dönüştür'}</span>
                  </button>
                </div>
              )}
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-[#737373] mb-1">
                Çıkmış Soru Metni
              </label>
              <textarea
                rows={4}
                placeholder="Sorunun tam metni, verilen matrisler, katsayılar veya hipotezler..."
                value={formContent}
                onChange={(e) => setFormContent(e.target.value)}
                className="w-full text-xs bg-[#fbfbfa] border border-[#e8e8e5] rounded-lg p-3 text-[#191919] focus:outline-none focus:border-[#191919]"
                required
              />
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-[#737373] mb-1">
                Çözüm Adımları & Püf Noktaları
              </label>
              <textarea
                rows={4}
                placeholder="1. Test istatistiği formülü... 2. Kritik değer... 3. Karar kuralı..."
                value={formSolution}
                onChange={(e) => setFormSolution(e.target.value)}
                className="w-full text-xs bg-[#fbfbfa] border border-[#e8e8e5] rounded-lg p-3 text-[#191919] focus:outline-none focus:border-[#191919]"
              />
            </div>

            <div className="flex justify-end space-x-2 pt-2">
              <button
                type="button"
                onClick={() => setShowAddForm(false)}
                className="px-3 py-1.5 rounded-lg border border-[#e8e8e5] text-xs font-medium text-[#737373] hover:bg-[#f0f0ed]"
              >
                İptal
              </button>
              <button
                type="submit"
                disabled={isSaving}
                className="px-4 py-1.5 rounded-lg bg-[#191919] hover:bg-[#333333] text-white text-xs font-medium flex items-center space-x-1.5"
              >
                <FolderDown className="w-3.5 h-3.5" />
                <span>{isSaving ? 'Kaydediliyor...' : 'Kaydet (Obsidian ve Arşiv)'}</span>
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        {/* Course Filter Pills */}
        <div className="flex items-center space-x-1 overflow-x-auto pb-1 sm:pb-0">
          <button
            onClick={() => setSelectedCourseFilter('ALL')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium shrink-0 transition-all ${
              selectedCourseFilter === 'ALL'
                ? 'bg-[#191919] text-white'
                : 'text-[#737373] hover:bg-[#f0f0ed] hover:text-[#191919]'
            }`}
          >
            Tüm Dersler
          </button>
          {COURSES.map(c => (
            <button
              key={c.id}
              onClick={() => setSelectedCourseFilter(c.code)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium shrink-0 transition-all ${
                selectedCourseFilter === c.code
                  ? 'bg-[#191919] text-white'
                  : 'text-[#737373] hover:bg-[#f0f0ed] hover:text-[#191919]'
              }`}
            >
              {c.code}
            </button>
          ))}
        </div>

        {/* Search Input */}
        <div className="relative sm:w-64 shrink-0">
          <Search className="w-3.5 h-3.5 absolute left-3 top-2.5 text-[#737373]" />
          <input
            type="text"
            placeholder="Soru veya konu ara..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full text-xs bg-white border border-[#e8e8e5] rounded-lg pl-8 pr-3 py-2 text-[#191919] placeholder:text-[#a0a09c] focus:outline-none focus:border-[#191919]"
          />
        </div>
      </div>

      {/* Exam Cards List */}
      <div className="space-y-3">
        {filteredExams.length > 0 ? (
          filteredExams.map((ex) => {
            const isExpanded = expandedId === ex.id;
            return (
              <div 
                key={ex.id}
                className="bg-white rounded-xl border border-[#e8e8e5] transition-all hover:border-[#191919]/60 shadow-sm overflow-hidden"
              >
                {/* Card Header */}
                <div 
                  onClick={() => setExpandedId(isExpanded ? null : ex.id)}
                  className="p-4 cursor-pointer flex items-start sm:items-center justify-between gap-3 hover:bg-[#fbfbfa]"
                >
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono font-bold text-xs px-2 py-0.5 bg-[#f0f0ed] text-[#191919] rounded">
                        {ex.courseCode}
                      </span>
                      <span className="text-xs px-2 py-0.5 bg-blue-50 text-blue-800 rounded font-medium border border-blue-200">
                        {ex.year} {ex.term}
                      </span>
                      {ex.instructor && (
                        <span className="text-[11px] px-2 py-0.5 bg-[#f5f5f2] text-[#737373] rounded border border-[#e8e8e5]">
                          {ex.instructor}
                        </span>
                      )}
                      {ex.attachments && ex.attachments.length > 0 && (
                        <span className="inline-flex items-center gap-1 text-[11px] px-2 py-0.5 bg-emerald-50 text-emerald-800 rounded border border-emerald-200 font-medium">
                          <Paperclip className="w-3 h-3" />
                          <span>{ex.attachments.length} Dosya</span>
                        </span>
                      )}
                    </div>
                    <h3 className="text-xs sm:text-sm font-semibold text-[#191919] pt-0.5">
                      {ex.questionType}
                    </h3>
                  </div>

                  <div className="flex items-center space-x-2 shrink-0">
                    <span className="text-xs text-[#737373] hidden sm:inline">
                      {isExpanded ? 'Detayı Kapat' : 'Çözümü İncele'}
                    </span>
                    {isExpanded ? (
                      <ChevronUp className="w-4 h-4 text-[#191919]" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-[#737373]" />
                    )}
                  </div>
                </div>

                {/* Expanded Details: Attachments, Question & Solution */}
                {isExpanded && (
                  <div className="p-5 border-t border-[#f0f0ed] bg-[#fbfbfa] space-y-4 text-xs animate-fadeIn">

                    {/* Orijinal Sınav Fotoğrafı / Çözümlü PDF Ekleri */}
                    {ex.attachments && ex.attachments.length > 0 && (
                      <div className="space-y-2.5 bg-white p-3.5 rounded-lg border border-[#e8e8e5]">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="font-semibold text-[11px] uppercase tracking-wider text-[#737373] flex items-center gap-1.5">
                            <Paperclip className="w-3.5 h-3.5 text-emerald-700" />
                            <span>Orijinal Sınav Kağıtları & Arşiv Dosyaları (Çevrimdışı)</span>
                          </span>
                        </div>

                        <div className="flex flex-wrap gap-2">
                          {ex.attachments.map((att, aIdx) => {
                            const isPreviewOpen = activeAttachmentUrl[ex.id] === att.url;
                            return (
                              <div key={aIdx} className="inline-flex items-center rounded-lg border border-[#e8e8e5] bg-[#fbfbfa] overflow-hidden">
                                <button
                                  type="button"
                                  onClick={() =>
                                    setActiveAttachmentUrl(prev => ({
                                      ...prev,
                                      [ex.id]: isPreviewOpen ? null : att.url
                                    }))
                                  }
                                  className={`px-2.5 py-1.5 text-[11px] font-medium flex items-center gap-1.5 transition-colors ${
                                    isPreviewOpen
                                      ? 'bg-[#191919] text-white'
                                      : 'text-[#191919] hover:bg-[#f0f0ed]'
                                  }`}
                                >
                                  {att.type === 'image' ? <ImageIcon className="w-3.5 h-3.5" /> : <FileText className="w-3.5 h-3.5" />}
                                  <span>{att.label}</span>
                                  <Eye className="w-3 h-3 opacity-70" />
                                </button>
                                <a
                                  href={att.url}
                                  target="_blank"
                                  rel="noreferrer"
                                  title="Yeni Sekmede Aç"
                                  className="px-2 py-1.5 border-l border-[#e8e8e5] text-[#737373] hover:text-[#191919] hover:bg-[#f0f0ed]"
                                >
                                  <ExternalLink className="w-3 h-3" />
                                </a>
                              </div>
                            );
                          })}
                        </div>

                        {activeAttachmentUrl[ex.id] && (() => {
                          const currentAtt = ex.attachments.find(a => a.url === activeAttachmentUrl[ex.id]);
                          if (!currentAtt) return null;
                          return (
                            <div className="pt-2 border-t border-[#f0f0ed] space-y-2">
                              <div className="flex items-center justify-between text-[11px] text-[#737373]">
                                <span className="font-medium text-[#191919]">{currentAtt.label}</span>
                                <button
                                  type="button"
                                  onClick={() =>
                                    setActiveAttachmentUrl(prev => ({ ...prev, [ex.id]: null }))
                                  }
                                  className="underline hover:text-[#191919]"
                                >
                                  Önizlemeyi Kapat
                                </button>
                              </div>
                              {currentAtt.type === 'image' ? (
                                <div className="rounded-lg border border-[#e8e8e5] bg-[#f5f5f2] p-2 flex justify-center">
                                  <img
                                    src={currentAtt.url}
                                    alt={currentAtt.label}
                                    className="max-h-[600px] w-auto rounded object-contain"
                                  />
                                </div>
                              ) : (
                                <div className="w-full h-[520px] rounded-lg border border-[#e8e8e5] overflow-hidden bg-[#f5f5f2]">
                                  <iframe
                                    src={currentAtt.url}
                                    title={currentAtt.label}
                                    className="w-full h-full"
                                  />
                                </div>
                              )}
                            </div>
                          );
                        })()}
                      </div>
                    )}

                    {/* Question Content */}
                    <div className="space-y-1.5">
                      <h4 className="font-semibold text-xs text-[#191919] uppercase tracking-wider">
                        Soru Metni
                      </h4>
                      <div className="p-4 bg-white rounded-lg border border-[#e8e8e5]">
                        <RichMathText text={ex.content} />
                      </div>
                    </div>

                    {/* Solution Steps */}
                    {ex.solution && (
                      <div className="space-y-1.5">
                        <h4 className="font-semibold text-xs text-emerald-900 uppercase tracking-wider">
                          Doğrulanmış Çözüm Adımları & Karar Kuralı
                        </h4>
                        <div className="p-4 bg-white rounded-lg border border-emerald-200/80">
                          <RichMathText text={ex.solution} />
                        </div>
                      </div>
                    )}

                  </div>
                )}
              </div>
            );
          })
        ) : (
          <div className="text-center py-12 bg-white rounded-xl border border-[#e8e8e5] space-y-2">
            <p className="text-xs font-semibold text-[#191919]">Kayıtlı çıkmış soru bulunamadı.</p>
            <p className="text-xs text-[#737373]">
              Yukarıdaki "Çıkmış Soru Ekle" butonuna basarak ilk sorunu ekleyebilirsin.
            </p>
          </div>
        )}
      </div>

    </div>
  );
}
