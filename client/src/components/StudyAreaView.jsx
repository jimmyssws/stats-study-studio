import React, { useState, useEffect } from 'react';
import katex from 'katex';
import {
  BookOpen, CheckCircle2, Circle, FileText, AlertTriangle,
  Plus, Check, ExternalLink, ChevronRight, ChevronLeft,
  Sparkles, Search, Layers, Eye, EyeOff, PenTool, Copy, Lightbulb
} from 'lucide-react';
import { IST401_PDF_FILES, IST401_ERRATA, IST401_TOPICS } from '../data/ist401StudyData';
import { IST403_PDF_FILES, IST403_TOPICS } from '../data/ist403StudyData';
import RichMathText from './RichMathText';

/* ─── KaTeX Renderer ─── */
function M({ t, b = false }) {
  try {
    const html = katex.renderToString(t, { displayMode: b, throwOnError: false });
    return <span dangerouslySetInnerHTML={{ __html: html }} />;
  } catch {
    return <code className="font-mono text-xs">{t}</code>;
  }
}

export default function StudyAreaView({
  cheatsheetItems = [],
  onToggleCheatsheetItem,
  onAddMultipleToCheatsheet,
  onGoToCheatsheet,
  onStartNote
}) {
  const [courseTab, setCourseTab] = useState('IST401'); // 'IST401' | 'IST403'
  const [subView, setSubView] = useState('topics'); // 'topics' | 'pdfs' | 'errata'
  const [selectedTopicId, setSelectedTopicId] = useState(IST401_TOPICS[0].id);
  const [searchQuery, setSearchQuery] = useState('');
  const [showInlinePdf, setShowInlinePdf] = useState(false);
  const [activePdfDoc, setActivePdfDoc] = useState(IST401_PDF_FILES[2]);
  const [copiedId, setCopiedId] = useState(null);

  const courseTopics = courseTab === 'IST401' ? IST401_TOPICS : IST403_TOPICS;
  const coursePdfs = courseTab === 'IST401' ? IST401_PDF_FILES : IST403_PDF_FILES;

  const handleCourseChange = (nextCourse) => {
    setCourseTab(nextCourse);
    setSearchQuery('');
    setShowInlinePdf(false);
    if (nextCourse === 'IST401') {
      setSelectedTopicId(IST401_TOPICS[0].id);
      setActivePdfDoc(IST401_PDF_FILES[2]);
    } else {
      setSelectedTopicId(IST403_TOPICS[0].id);
      setActivePdfDoc(IST403_PDF_FILES[0]);
      if (subView === 'errata') setSubView('topics');
    }
  };

  const [completedTopics, setCompletedTopics] = useState(() => {
    try {
      const saved = localStorage.getItem('ist401_completed_topics');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('ist401_completed_topics', JSON.stringify(completedTopics));
    } catch {}
  }, [completedTopics]);

  const toggleCompleted = (topicId) => {
    setCompletedTopics(prev =>
      prev.includes(topicId) ? prev.filter(id => id !== topicId) : [...prev, topicId]
    );
  };

  const handleCopy = (id, text) => {
    navigator.clipboard.writeText(text).then(() => {
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1500);
    });
  };

  const filteredTopics = courseTopics.filter(t => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return (
      t.shortTitle.toLowerCase().includes(q) ||
      t.title.toLowerCase().includes(q) ||
      t.group.toLowerCase().includes(q) ||
      t.summary.toLowerCase().includes(q) ||
      t.keyPoints.some(kp => kp.toLowerCase().includes(q)) ||
      t.formulas.some(f => f.label.toLowerCase().includes(q) || f.note.toLowerCase().includes(q))
    );
  });

  // Group topics by chapter group for clean sidebar display
  const groupedTopics = [];
  filteredTopics.forEach(t => {
    let grp = groupedTopics.find(g => g.group === t.group);
    if (!grp) {
      grp = { group: t.group, items: [] };
      groupedTopics.push(grp);
    }
    grp.items.push(t);
  });

  const activeTopic = courseTopics.find(t => t.id === selectedTopicId) || courseTopics[0];
  const activeTopicIndex = courseTopics.findIndex(t => t.id === activeTopic.id);
  const linkedPdf = coursePdfs.find(p => p.id === activeTopic.pdfId) || coursePdfs[0];

  const isFormulaInSheet = (formulaId) =>
    cheatsheetItems.some(item => item.id === formulaId);

  const completedCount = courseTopics.filter(t => completedTopics.includes(t.id)).length;
  const totalCount = courseTopics.length;
  const progressPct = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  return (
    <div className="space-y-5 animate-fadeIn">

      {/* ── Course Switcher & Banner ── */}
      <div className="card p-4 sm:p-5">
        <div className="flex flex-wrap items-center gap-2 pb-3.5 mb-3.5 border-b border-[#f0f0ed]">
          <button
            onClick={() => handleCourseChange('IST401')}
            className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition-all flex items-center gap-2 ${
              courseTab === 'IST401'
                ? 'bg-[#191919] text-white border-[#191919] shadow-sm'
                : 'bg-[#fbfbfa] text-[#191919] border-[#e8e8e5] hover:bg-[#f0f0ed]'
            }`}
          >
            <span className="font-mono font-bold">IST401</span>
            <span>Çok Değişkenli İstatistik ({IST401_TOPICS.length} Başlık)</span>
          </button>

          <button
            onClick={() => handleCourseChange('IST403')}
            className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition-all flex items-center gap-2 ${
              courseTab === 'IST403'
                ? 'bg-[#191919] text-white border-[#191919] shadow-sm'
                : 'bg-[#fbfbfa] text-[#191919] border-[#e8e8e5] hover:bg-[#f0f0ed]'
            }`}
          >
            <span className="font-mono font-bold">IST403</span>
            <span>İstatistiksel Deney Tasarımı ({IST403_TOPICS.length} Başlık)</span>
          </button>
        </div>

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className={`pill font-mono font-bold text-xs border ${
                courseTab === 'IST401'
                  ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                  : 'bg-purple-50 text-purple-800 border-purple-200'
              }`}>
                {courseTab}
              </span>
              <span className="pill bg-[#f0f0ed] text-[#191919] text-[11px]">
                {courseTab === 'IST401' ? 'Department Faculty' : 'Department Faculty'}
              </span>
              <span className="pill bg-[#f0f0ed] text-[#737373] text-[11px]">
                {courseTab === 'IST401' ? 'Vize %25 · Proje %45 · Final %30' : 'Not I (42 sf) + Not II (27 sf)'}
              </span>
            </div>
            <h1 className="font-semibold text-base sm:text-lg text-[#191919] pt-0.5">
              {courseTab === 'IST401'
                ? 'Çok Değişkenli İstatistik — Adım Adım Konu Çalışma Alanı'
                : 'İstatistiksel Deney Tasarımı — Adım Adım Konu Çalışma Alanı'}
            </h1>
            <p className="text-xs text-[#737373]">
              {courseTab === 'IST401'
                ? "Önce sıfırdan temel mantık (matris çarpma, ters alma vb.), ardından PDF'teki konu anlatımı ve çözümlü örnekler."
                : "Önce sıfırdan tasarım sezgisi (blok, BKO kuralı, Yates), ardından 42 ve 27 sayfalık ders notlarındaki formüller ve çözümlü sınav örnekleri."}
            </p>
          </div>

          {/* Progress & Quick Actions */}
          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <div className="bg-[#fbfbfa] border border-[#e8e8e5] rounded-xl px-3.5 py-2 min-w-[160px]">
              <div className="flex items-center justify-between text-[11px] mb-1">
                <span className="text-[#737373] font-medium">İlerleme ({courseTab})</span>
                <span className="font-bold text-emerald-700">{completedCount}/{totalCount} (%{progressPct})</span>
              </div>
              <div className="w-full h-1.5 bg-[#e8e8e5] rounded-full overflow-hidden">
                <div
                  className="h-full bg-emerald-600 transition-all duration-300"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
            </div>

            <button
              onClick={onGoToCheatsheet}
              className="btn-primary py-2.5 px-3.5"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Sınav Not Kağıdı ({cheatsheetItems.length})</span>
            </button>
          </div>
        </div>

        {/* Sub-view Switcher */}
        <div className="flex flex-wrap items-center justify-between gap-2 mt-4 pt-3.5 border-t border-[#f0f0ed]">
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              onClick={() => setSubView('topics')}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all flex items-center gap-1.5 ${
                subView === 'topics'
                  ? 'bg-[#191919] text-white shadow-sm'
                  : 'bg-[#f5f5f2] text-[#737373] hover:text-[#191919]'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>Konular ({courseTopics.length} Başlık)</span>
            </button>

            {courseTab === 'IST401' && (
              <button
                onClick={() => setSubView('errata')}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all flex items-center gap-1.5 ${
                  subView === 'errata'
                    ? 'bg-amber-600 text-white shadow-sm'
                    : 'bg-amber-50 text-amber-900 border border-amber-200 hover:bg-amber-100'
                }`}
              >
                <AlertTriangle className="w-3.5 h-3.5" />
                <span>Kitap Yanlış Düzeltme Listesi ({IST401_ERRATA.length})</span>
              </button>
            )}

            <button
              onClick={() => setSubView('pdfs')}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all flex items-center gap-1.5 ${
                subView === 'pdfs'
                  ? 'bg-[#191919] text-white shadow-sm'
                  : 'bg-[#f5f5f2] text-[#737373] hover:text-[#191919]'
              }`}
            >
              <FileText className="w-3.5 h-3.5" />
              <span>PDF Dosyaları ({coursePdfs.length})</span>
            </button>
          </div>

          {onStartNote && (
            <button
              onClick={() => onStartNote(courseTab)}
              className="btn-ghost text-xs py-1.5"
            >
              <PenTool className="w-3.5 h-3.5" />
              <span>Not Al ({courseTab})</span>
            </button>
          )}
        </div>
      </div>

      {/* ══════════════════════════════════════════════════
          1) KONU KONU ÇALIŞMA MODU (SADE BAŞLIKLAR + TEMELDEN ANLATIM)
      ══════════════════════════════════════════════════ */}
      {subView === 'topics' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">

          {/* Left Sidebar: Clean Grouped Topic List */}
          <div className="lg:col-span-4 card p-3.5 space-y-3 lg:sticky lg:top-20">
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-[#737373] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Konu ara (örn: ters alma, kovaryans)..."
                className="input pl-8 py-1.5 text-xs"
              />
            </div>

            <div className="space-y-3.5 max-h-[70vh] overflow-y-auto pr-0.5">
              {groupedTopics.map((grp) => (
                <div key={grp.group} className="space-y-1">
                  <div className="px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-[#737373]">
                    {grp.group}
                  </div>
                  {grp.items.map((topic) => {
                    const isSelected = topic.id === activeTopic.id;
                    const isDone = completedTopics.includes(topic.id);
                    return (
                      <div
                        key={topic.id}
                        onClick={() => setSelectedTopicId(topic.id)}
                        className={`px-3 py-2.5 rounded-xl border text-left cursor-pointer transition-all flex items-center justify-between gap-2 ${
                          isSelected
                            ? 'bg-[#191919] text-white border-[#191919] shadow-sm'
                            : 'bg-[#fbfbfa] hover:bg-[#f0f0ed] border-[#e8e8e5] text-[#191919]'
                        }`}
                      >
                        <span className={`font-medium text-xs leading-snug ${
                          isSelected ? 'text-white' : 'text-[#191919]'
                        }`}>
                          {topic.shortTitle}
                        </span>

                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleCompleted(topic.id);
                          }}
                          title={isDone ? 'Çalışıldı işareti kaldır' : 'Çalışıldı olarak işaretle'}
                          className="shrink-0"
                        >
                          {isDone ? (
                            <CheckCircle2 className={`w-4 h-4 ${isSelected ? 'text-emerald-400' : 'text-emerald-600'}`} />
                          ) : (
                            <Circle className={`w-4 h-4 ${isSelected ? 'text-white/40' : 'text-[#ccc]'}`} />
                          )}
                        </button>
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>

          {/* Right Content: Step 1 (Basics) -> Step 2 (PDF Content & Formulas) -> Step 3 (PDF Examples) */}
          <div className="lg:col-span-8 space-y-5">

            {/* Topic Header Card */}
            <div className="card p-5 sm:p-6 space-y-3.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="pill bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-semibold">
                    {activeTopic.group}
                  </span>
                  <span className="pill bg-[#f0f0ed] text-[#737373] text-xs">
                    PDF: {linkedPdf.fileName} (s. {activeTopic.pdfPage})
                  </span>
                </div>

                <button
                  onClick={() => toggleCompleted(activeTopic.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all flex items-center gap-1.5 ${
                    completedTopics.includes(activeTopic.id)
                      ? 'bg-emerald-50 border-emerald-300 text-emerald-800'
                      : 'bg-white border-[#e8e8e5] text-[#191919] hover:bg-[#f5f5f2]'
                  }`}
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>{completedTopics.includes(activeTopic.id) ? 'Çalışıldı ✓' : 'Çalışıldı İşaretle'}</span>
                </button>
              </div>

              <div>
                <h2 className="text-lg sm:text-xl font-bold text-[#191919] leading-snug">
                  {activeTopic.title}
                </h2>
                <p className="text-xs sm:text-sm text-[#555] mt-1 leading-relaxed">
                  {activeTopic.summary}
                </p>
              </div>

              {/* Action bar for PDF & Cheatsheet */}
              <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-[#f0f0ed]">
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    onClick={() => setShowInlinePdf(v => !v)}
                    className="btn-ghost text-xs"
                  >
                    {showInlinePdf ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                    <span>{showInlinePdf ? 'PDF\'i Gizle' : `PDF Sayfasını Aç (s.${activeTopic.pdfPage})`}</span>
                  </button>

                  <a
                    href={`${linkedPdf.url}#page=${activeTopic.pdfPage}`}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-ghost text-xs"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>Yeni Sekmede PDF</span>
                  </a>
                </div>

                <button
                  onClick={() => {
                    if (onAddMultipleToCheatsheet) {
                      onAddMultipleToCheatsheet(
                        activeTopic.formulas.map(f => ({
                          id: f.id,
                          topicTitle: activeTopic.group,
                          label: f.label,
                          latex: f.latex,
                          note: f.note
                        }))
                      );
                    }
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold transition-all"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Konu Formüllerini Sınav Kağıdına Ekle</span>
                </button>
              </div>

              {/* Optional Inline PDF Viewer */}
              {showInlinePdf && (
                <div className="pt-3 border-t border-[#e8e8e5] space-y-2">
                  <div className="flex items-center justify-between text-xs text-[#737373]">
                    <span className="font-medium text-[#191919]">
                      📄 {linkedPdf.title} — Sayfa {activeTopic.pdfPage}
                    </span>
                    <button
                      onClick={() => setShowInlinePdf(false)}
                      className="text-xs underline hover:text-[#191919]"
                    >
                      Kapat
                    </button>
                  </div>
                  <div className="w-full h-[520px] rounded-xl overflow-hidden border border-[#e8e8e5] bg-[#f5f5f2]">
                    <iframe
                      src={`${linkedPdf.url}#page=${activeTopic.pdfPage}`}
                      title={linkedPdf.title}
                      className="w-full h-full"
                    />
                  </div>
                </div>
              )}
            </div>

            {/* ── ADIM 1: SIFIRDAN TEMEL ANLATIM (ÖNCE KONUYU ANLA) ── */}
            {activeTopic.basics && (
              <div className="card p-5 sm:p-6 space-y-4 border-l-4 border-l-emerald-600">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="section-heading text-sm text-emerald-950">
                    <Lightbulb className="w-4 h-4 text-emerald-600" />
                    <span>Adım 1 — {activeTopic.basics.title}</span>
                  </h3>
                  <span className="pill bg-emerald-50 text-emerald-800 text-[10px]">
                    Temel Mantık & Pratik İşlemler
                  </span>
                </div>

                <div className="space-y-3.5">
                  {activeTopic.basics.steps.map((st, idx) => (
                    <div
                      key={idx}
                      className="p-4 rounded-xl bg-[#fbfbfa] border border-[#e8e8e5] space-y-2.5"
                    >
                      <h4 className="font-bold text-xs sm:text-sm text-[#191919]">
                        {st.heading}
                      </h4>
                      <RichMathText text={st.text} />
                      {st.latex && (
                        <div className="formula-block bg-white overflow-x-auto py-2.5">
                          <M t={st.latex} b={true} />
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* ── ADIM 2: PDF'TEKİ ANLATIM, NOTLAR VE FORMÜLLER ── */}
            <div className="card p-5 sm:p-6 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <h3 className="section-heading text-sm">
                  <BookOpen className="w-4 h-4 text-amber-600" />
                  <span>Adım 2 — PDF'teki Konu Anlatımı ve Formüller</span>
                </h3>
                <span className="pill bg-[#f0f0ed] text-[#737373] text-[10px]">
                  Kitap Özeti & Sınav Formülleri
                </span>
              </div>

              {/* PDF Key Points */}
              <ul className="space-y-2">
                {activeTopic.keyPoints.map((point, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-xs sm:text-sm text-[#191919] leading-relaxed bg-[#fbfbfa] p-3 rounded-xl border border-[#f0f0ed]"
                  >
                    <span className="w-5 h-5 rounded-full bg-[#191919] text-white font-mono font-bold text-[10px] flex items-center justify-center shrink-0 mt-0.5">
                      {idx + 1}
                    </span>
                    <span className="flex-1">{point}</span>
                  </li>
                ))}
              </ul>

              {/* Formulas */}
              <div className="space-y-3 pt-2">
                {activeTopic.formulas.map((f) => {
                  const inSheet = isFormulaInSheet(f.id);
                  return (
                    <div
                      key={f.id}
                      className="p-4 rounded-xl border border-[#e8e8e5] bg-[#fbfbfa] space-y-2.5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-semibold text-xs sm:text-sm text-[#191919]">
                          {f.label}
                        </span>
                        <div className="flex items-center gap-1.5">
                          <button
                            onClick={() => handleCopy(f.id, f.latex)}
                            className="px-2 py-1 rounded-md border border-[#e8e8e5] bg-white hover:bg-[#f0f0ed] text-[11px] text-[#737373] hover:text-[#191919] flex items-center gap-1 transition-all"
                          >
                            {copiedId === f.id ? (
                              <>
                                <Check className="w-3 h-3 text-emerald-600" />
                                <span>Kopyalandı</span>
                              </>
                            ) : (
                              <>
                                <Copy className="w-3 h-3" />
                                <span>LaTeX</span>
                              </>
                            )}
                          </button>

                          <button
                            onClick={() =>
                              onToggleCheatsheetItem &&
                              onToggleCheatsheetItem({
                                id: f.id,
                                topicTitle: activeTopic.group,
                                label: f.label,
                                latex: f.latex,
                                note: f.note
                              })
                            }
                            className={`px-2.5 py-1 rounded-md text-[11px] font-semibold flex items-center gap-1 transition-all ${
                              inSheet
                                ? 'bg-emerald-100 text-emerald-900 border border-emerald-300'
                                : 'bg-[#191919] text-white hover:bg-[#333]'
                            }`}
                          >
                            {inSheet ? (
                              <>
                                <Check className="w-3 h-3" />
                                <span>Sınav Kağıdında</span>
                              </>
                            ) : (
                              <>
                                <Plus className="w-3 h-3" />
                                <span>Sınav Kağıdına Ekle</span>
                              </>
                            )}
                          </button>
                        </div>
                      </div>

                      <div className="formula-block bg-white overflow-x-auto py-3">
                        <M t={f.latex} b={true} />
                      </div>

                      {f.note && (
                        <p className="text-xs text-[#555] leading-relaxed border-l-2 border-amber-500 pl-2.5">
                          {f.note}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* ── ADIM 3: PDF'TEKİ ÇÖZÜLMÜŞ SAYISAL ÖRNEKLER ── */}
            {activeTopic.examples && activeTopic.examples.length > 0 && (
              <div className="card p-5 sm:p-6 space-y-4">
                <h3 className="section-heading text-sm">
                  <FileText className="w-4 h-4 text-blue-600" />
                  <span>Adım 3 — PDF'teki Çözülmüş Örnekler ({activeTopic.examples.length})</span>
                </h3>

                <div className="space-y-4">
                  {activeTopic.examples.map((ex, i) => (
                    <div
                      key={i}
                      className="rounded-xl border border-[#e8e8e5] overflow-hidden bg-white"
                    >
                      <div className="px-4 py-3 bg-[#f5f5f2] border-b border-[#e8e8e5] flex items-center justify-between">
                        <span className="font-semibold text-xs sm:text-sm text-[#191919]">
                          📌 {ex.title}
                        </span>
                        <span className="pill bg-white border border-[#e8e8e5] text-[10px] text-[#737373]">
                          Adım Adım Çözüm
                        </span>
                      </div>

                      <div className="p-4 space-y-3">
                        <div className="text-xs sm:text-sm text-[#191919] font-medium bg-[#fbfbfa] p-3 rounded-lg border border-[#f0f0ed]">
                          <span className="font-bold text-emerald-800">Soru: </span>
                          {ex.problem}
                        </div>

                        <div className="space-y-2">
                          <div className="text-[11px] font-bold uppercase tracking-wider text-[#737373]">
                            Çözüm Adımları:
                          </div>
                          {ex.steps.map((step, sIdx) => (
                            <div key={sIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#3d3d3d] leading-relaxed">
                              <span className="font-mono font-bold text-emerald-700 shrink-0">
                                {sIdx + 1}.
                              </span>
                              <span>{step}</span>
                            </div>
                          ))}
                        </div>

                        {ex.resultLatex && (
                          <div className="pt-2">
                            <div className="text-[11px] font-semibold text-emerald-800 mb-1">
                              Sonuç:
                            </div>
                            <div className="formula-block bg-emerald-50/40 border-emerald-200">
                              <M t={ex.resultLatex} b={true} />
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Bottom Prev / Next Topic Navigation */}
            <div className="flex items-center justify-between pt-2">
              <button
                disabled={activeTopicIndex <= 0}
                onClick={() => {
                  if (activeTopicIndex > 0) {
                    setSelectedTopicId(courseTopics[activeTopicIndex - 1].id);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }
                }}
                className={`btn-ghost ${activeTopicIndex <= 0 ? 'opacity-40 cursor-not-allowed' : ''}`}
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Önceki Konu</span>
              </button>

              <button
                disabled={activeTopicIndex >= courseTopics.length - 1}
                onClick={() => {
                  if (activeTopicIndex < courseTopics.length - 1) {
                    setSelectedTopicId(courseTopics[activeTopicIndex + 1].id);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }
                }}
                className={`btn-primary ${
                  activeTopicIndex >= courseTopics.length - 1 ? 'opacity-40 cursor-not-allowed' : ''
                }`}
              >
                <span>Sonraki Konu</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

          </div>
        </div>
      )}

      {/* ══════════════════════════════════════════════════
          2) HOCA'NIN YANLIŞ DÜZELTME LİSTESİ (ERRATA)
      ══════════════════════════════════════════════════ */}
      {subView === 'errata' && (
        <div className="space-y-4 animate-fadeIn">
          <div className="card p-5 border-l-4 border-l-amber-500 bg-amber-50/40">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h2 className="font-bold text-sm sm:text-base text-amber-950 flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 text-amber-600" />
                  <span>Uygulamalı Çok Değişkenli İstatistiksel Analiz — Yanlış Düzeltme Listesi</span>
                </h2>
                <p className="text-xs text-amber-900 mt-1">
                  The course instructor's paylaştığı resmi düzeltme listesidir. Özellikle sayfa 39–41'deki S kovaryans matrisinde <strong>n çarpanı</strong> sınavda en çok dikkat edilen noktadır!
                </p>
              </div>
              <a
                href="/pdfs/ist401/notlar-yanlis-duzeltme-listesi.pdf"
                target="_blank"
                rel="noreferrer"
                className="btn-primary shrink-0"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>Orijinal Düzeltme PDF'ini Aç</span>
              </a>
            </div>
          </div>

          <div className="space-y-3">
            {IST401_ERRATA.map((item, idx) => (
              <div key={idx} className="card p-5 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="pill bg-amber-100 text-amber-900 font-mono font-bold text-xs">
                    #{idx + 1} · {item.location}
                  </span>
                  <span className="text-xs text-[#737373]">{item.note}</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div className="p-3.5 rounded-xl bg-rose-50/60 border border-rose-200 space-y-1.5">
                    <div className="text-[11px] font-bold text-rose-800 uppercase tracking-wider">
                      ❌ Kitaptaki Yanlış Baskı
                    </div>
                    <div className="overflow-x-auto py-1">
                      <M t={item.wrongLatex} b={false} />
                    </div>
                  </div>

                  <div className="p-3.5 rounded-xl bg-emerald-50/60 border border-emerald-200 space-y-1.5">
                    <div className="text-[11px] font-bold text-emerald-800 uppercase tracking-wider">
                      ✅ Doğru İfade / Çözüm
                    </div>
                    <div className="overflow-x-auto py-1">
                      <M t={item.rightLatex} b={false} />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ══════════════════════════════════════════════════
          3) ORİJİNAL PDF KÜTÜPHANESİ & GÖMÜLÜ OKUYUCU
      ══════════════════════════════════════════════════ */}
      {subView === 'pdfs' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start animate-fadeIn">
          <div className="lg:col-span-4 space-y-2.5">
            {coursePdfs.map((pdf) => {
              const isSelected = activePdfDoc.id === pdf.id;
              return (
                <div
                  key={pdf.id}
                  onClick={() => setActivePdfDoc(pdf)}
                  className={`card p-4 cursor-pointer transition-all ${
                    isSelected ? 'ring-2 ring-[#191919] bg-[#fbfbfa]' : ''
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="pill bg-emerald-50 text-emerald-800 border border-emerald-200 text-[10px] font-semibold">
                      {pdf.badge}
                    </span>
                    <span className="text-[11px] font-mono text-[#737373]">
                      {pdf.pages} sayfa ({pdf.bookPages})
                    </span>
                  </div>
                  <h3 className="font-semibold text-xs sm:text-sm text-[#191919] mt-1.5">
                    {pdf.title}
                  </h3>
                  <p className="text-[11px] text-[#737373] mt-1 leading-relaxed">
                    {pdf.description}
                  </p>
                  <div className="mt-2.5 pt-2 border-t border-[#f0f0ed] flex items-center justify-between text-[11px]">
                    <span className="font-mono text-[#737373] truncate">{pdf.fileName}</span>
                    <a
                      href={pdf.url}
                      target="_blank"
                      rel="noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="text-[#191919] font-semibold hover:underline flex items-center gap-1 shrink-0"
                    >
                      <span>Tam Ekran</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="lg:col-span-8 card overflow-hidden">
            <div className="px-5 py-3.5 border-b border-[#e8e8e5] flex items-center justify-between bg-[#fbfbfa]">
              <div>
                <h3 className="font-semibold text-sm text-[#191919]">{activePdfDoc.title}</h3>
                <p className="text-[11px] text-[#737373]">
                  {activePdfDoc.fileName} · {activePdfDoc.pages} Sayfa
                </p>
              </div>
              <a
                href={activePdfDoc.url}
                target="_blank"
                rel="noreferrer"
                className="btn-primary text-xs"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>Yeni Sekmede Aç / İndir</span>
              </a>
            </div>
            <div className="w-full h-[75vh] bg-[#f5f5f2]">
              <iframe
                src={activePdfDoc.url}
                title={activePdfDoc.title}
                className="w-full h-full"
              />
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
