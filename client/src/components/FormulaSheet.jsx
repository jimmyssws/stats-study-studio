import React, { useState } from 'react';
import {
  BookOpen, ChevronDown, ChevronUp, Copy, Check, Plus, Trash2,
  Printer, Save, Sparkles, Sliders, FileText, ArrowUp, ArrowDown
} from 'lucide-react';
import katex from 'katex';
import { IST401_TOPICS, CHEATSHEET_PRESETS } from '../data/ist401StudyData';
import { IST403_TOPICS, IST403_CHEATSHEET_PRESETS } from '../data/ist403StudyData';

const ALL_STUDIO_TOPICS = [...IST401_TOPICS, ...IST403_TOPICS];
const ALL_PRESETS = [...CHEATSHEET_PRESETS, ...IST403_CHEATSHEET_PRESETS];

/* ─── KaTeX helper ─── */
function M({ t, b = false }) {
  try {
    const html = katex.renderToString(t, { displayMode: b, throwOnError: false });
    return <span dangerouslySetInnerHTML={{ __html: html }} />;
  } catch {
    return <code className="font-mono text-xs">{t}</code>;
  }
}

/* ─── CopyButton ─── */
function CopyBtn({ text }) {
  const [copied, setCopied] = useState(false);
  const handle = () => {
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    });
  };
  return (
    <button
      onClick={handle}
      className="p-1 rounded text-[#737373] hover:text-[#191919] hover:bg-[#f0f0ed] transition-all no-print"
      title="Kopyala"
    >
      {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
    </button>
  );
}

/* ─── Accordion Section ─── */
function Section({ title, badge, color, children, defaultOpen = false }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="card overflow-hidden">
      <button
        onClick={() => setOpen(o => !o)}
        className="w-full flex items-center justify-between px-5 py-4 text-left group"
      >
        <div className="flex items-center gap-3">
          <span
            className="w-2 h-2 rounded-full shrink-0"
            style={{ backgroundColor: color }}
          />
          <span className="font-semibold text-sm text-[#191919]">{title}</span>
          {badge && (
            <span className="pill bg-[#f0f0ed] text-[#737373] text-[10px]">{badge}</span>
          )}
        </div>
        <span className="text-[#737373] group-hover:text-[#191919] transition-colors">
          {open ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </span>
      </button>
      {open && (
        <div className="border-t border-[#f0f0ed] animate-slideDown">
          <div className="px-5 py-4 space-y-4">
            {children}
          </div>
        </div>
      )}
    </div>
  );
}

/* ─── Formula Row ─── */
function F({ label, formula, note, latex }) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-start gap-2 sm:gap-4 py-2 border-b border-[#f8f7f4] last:border-0">
      <div className="sm:w-44 shrink-0">
        <span className="text-xs font-medium text-[#191919]">{label}</span>
      </div>
      <div className="flex-1 space-y-1">
        <div className="formula-block flex items-center justify-between gap-3">
          <span className="flex-1">
            {formula ? <M t={formula} b={false} /> : <code className="text-xs text-[#191919]">{latex}</code>}
          </span>
          {(formula || latex) && <CopyBtn text={formula || latex} />}
        </div>
        {note && <p className="text-[11px] text-[#737373] leading-relaxed">{note}</p>}
      </div>
    </div>
  );
}

export default function FormulaSheet({
  cheatsheetItems = [],
  setCheatsheetItems,
  onToggleCheatsheetItem
}) {
  const [mode, setMode] = useState('builder'); // 'builder' | 'all-courses'
  const [sheetTitle, setSheetTitle] = useState('İST401 Çok Değişkenli İstatistik — Sınav Not Kağıdı');
  const [columns, setColumns] = useState(2); // 1 | 2 | 3
  const [compactMode, setCompactMode] = useState(true);
  const [showNotes, setShowNotes] = useState(true);
  const [showCatalog, setShowCatalog] = useState(false);

  // Custom block form
  const [customTopic, setCustomTopic] = useState('Özel Sınav Notu');
  const [customLabel, setCustomLabel] = useState('');
  const [customLatex, setCustomLatex] = useState('');
  const [customNote, setCustomNote] = useState('');
  const [saveStatus, setSaveStatus] = useState(null);

  const applyPreset = (preset) => {
    const allFormulas = [];
    ALL_STUDIO_TOPICS.forEach(t => {
      t.formulas.forEach(f => {
        if (preset.formulaIds.includes(f.id)) {
          allFormulas.push({
            id: f.id,
            topicTitle: t.group || t.chapter,
            label: f.label,
            latex: f.latex,
            note: f.note
          });
        }
      });
    });
    setCheatsheetItems(allFormulas);
  };

  const handleAddCustom = (e) => {
    e.preventDefault();
    if (!customLabel.trim() && !customLatex.trim() && !customNote.trim()) return;
    const newItem = {
      id: `custom_${Date.now()}`,
      topicTitle: customTopic || 'Özel Not',
      label: customLabel || 'Not',
      latex: customLatex.trim(),
      note: customNote.trim()
    };
    setCheatsheetItems(prev => [...prev, newItem]);
    setCustomLabel('');
    setCustomLatex('');
    setCustomNote('');
  };

  const handleMoveItem = (idx, dir) => {
    const target = idx + dir;
    if (target < 0 || target >= cheatsheetItems.length) return;
    const copy = [...cheatsheetItems];
    const temp = copy[idx];
    copy[idx] = copy[target];
    copy[target] = temp;
    setCheatsheetItems(copy);
  };

  const handleRemoveItem = (id) => {
    setCheatsheetItems(prev => prev.filter(item => item.id !== id));
  };

  const handleSaveToObsidian = async () => {
    setSaveStatus('saving');
    const lines = [
      `# ${sheetTitle}`,
      ``,
      `> **Ders:** IST401 - Çok Değişkenli İstatistiksel Yöntemler (Department Faculty)`,
      `> **Oluşturulma Tarihi:** ${new Date().toISOString().split('T')[0]}`,
      `> **Toplam Formül / Not Sayısı:** ${cheatsheetItems.length}`,
      ``,
      `---`,
      ``
    ];

    cheatsheetItems.forEach((item, i) => {
      lines.push(`### ${i + 1}. ${item.label} _(${item.topicTitle})_`);
      if (item.latex) {
        lines.push(`$$${item.latex}$$`);
      }
      if (item.note) {
        lines.push(`- **Not:** ${item.note}`);
      }
      lines.push(``);
    });

    try {
      const res = await fetch('/api/obsidian/save', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          courseId: 'IST401',
          title: 'Sinav_Not_Kagidi_Cheatsheet',
          markdownContent: lines.join('\n')
        })
      });
      const data = await res.json();
      if (data.success) {
        setSaveStatus('saved');
        setTimeout(() => setSaveStatus(null), 3000);
      } else {
        setSaveStatus('error');
      }
    } catch {
      setSaveStatus('error');
    }
  };

  return (
    <div className="space-y-4 animate-fadeIn">

      {/* ── Top Header & Mode Switcher (Hidden when printing) ── */}
      <div className="card p-4 sm:p-5 no-print">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="section-heading text-base">
              <Sparkles className="w-4 h-4 text-emerald-700" />
              <span>Sınav Not Kağıdı Oluşturucu & Formül Özeti</span>
            </h2>
            <p className="text-xs text-[#737373] mt-0.5">
              Konulardan istediğin formülleri seç, kendi özel notlarını ekle, A4 sınav kağıdı olarak yazdır veya Obsidian'a kaydet.
            </p>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              onClick={() => setMode('builder')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all flex items-center gap-1.5 ${
                mode === 'builder'
                  ? 'bg-[#191919] text-white'
                  : 'bg-[#f5f5f2] text-[#737373] hover:text-[#191919]'
              }`}
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Sınav Kağıdı Hazırla ({cheatsheetItems.length})</span>
            </button>

            <button
              onClick={() => setMode('all-courses')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all flex items-center gap-1.5 ${
                mode === 'all-courses'
                  ? 'bg-[#191919] text-white'
                  : 'bg-[#f5f5f2] text-[#737373] hover:text-[#191919]'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>7 Ders Tüm Formüller</span>
            </button>
          </div>
        </div>
      </div>

      {/* ══════════════════════════════════════════════════
          MOD 1: SINAV NOT KAĞIDI OLUŞTURUCU (BUILDER)
      ══════════════════════════════════════════════════ */}
      {mode === 'builder' && (
        <div className="space-y-4">

          {/* Controls & Presets Card (Hidden in Print) */}
          <div className="card p-5 space-y-4 no-print">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-semibold text-[#191919]">Hazır Paket Yükle:</span>
                {ALL_PRESETS.map(preset => (
                  <button
                    key={preset.id}
                    onClick={() => applyPreset(preset)}
                    className="btn-ghost text-xs py-1 px-2.5 bg-[#fbfbfa]"
                  >
                    <Sparkles className="w-3 h-3 text-emerald-700" />
                    <span>{preset.name}</span>
                  </button>
                ))}
                <button
                  onClick={() => setShowCatalog(v => !v)}
                    className={`px-2.5 py-1 rounded-lg text-xs font-semibold border transition-all flex items-center gap-1 ${
                      showCatalog
                        ? 'bg-emerald-50 border-emerald-300 text-emerald-900'
                        : 'bg-white border-[#e8e8e5] text-[#191919] hover:bg-[#f5f5f2]'
                    }`}
                >
                  <Sliders className="w-3 h-3" />
                  <span>{showCatalog ? 'Konu Kataloğunu Kapat' : 'Konulardan Formül Seç / Çıkar'}</span>
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  onClick={handleSaveToObsidian}
                  className="btn-ghost text-xs"
                >
                  <Save className="w-3.5 h-3.5" />
                  <span>
                    {saveStatus === 'saving'
                      ? 'Kaydediliyor...'
                      : saveStatus === 'saved'
                      ? 'Obsidian\'a Kaydedildi ✓'
                      : 'Obsidian\'a Kaydet'}
                  </span>
                </button>

                <button
                  onClick={() => window.print()}
                  className="btn-primary text-xs"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>A4 Yazdır / PDF Kaydet</span>
                </button>
              </div>
            </div>

            {/* Layout Customization Row */}
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 pt-3 border-t border-[#f0f0ed]">
              <div className="sm:col-span-2">
                <label className="block text-[11px] font-medium text-[#737373] mb-1">
                  Not Kağıdı Başlığı
                </label>
                <input
                  type="text"
                  value={sheetTitle}
                  onChange={e => setSheetTitle(e.target.value)}
                  className="input py-1.5 text-xs"
                />
              </div>

              <div>
                <label className="block text-[11px] font-medium text-[#737373] mb-1">
                  Sayfa Düzeni (Sütun)
                </label>
                <div className="flex rounded-lg border border-[#e8e8e5] overflow-hidden bg-[#fbfbfa]">
                  {[1, 2, 3].map(col => (
                    <button
                      key={col}
                      onClick={() => setColumns(col)}
                      className={`flex-1 py-1.5 text-xs font-semibold transition-all ${
                        columns === col ? 'bg-[#191919] text-white' : 'text-[#737373] hover:text-[#191919]'
                      }`}
                    >
                      {col} Sütun
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-medium text-[#737373] mb-1">
                  Görünüm Seçenekleri
                </label>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setCompactMode(v => !v)}
                    className={`flex-1 py-1.5 px-2 rounded-lg border text-xs font-medium transition-all ${
                      compactMode
                        ? 'bg-emerald-50 border-emerald-300 text-emerald-900'
                        : 'bg-white border-[#e8e8e5] text-[#737373]'
                    }`}
                  >
                    {compactMode ? 'Sıkışık ✓' : 'Normal'}
                  </button>
                  <button
                    onClick={() => setShowNotes(v => !v)}
                    className={`flex-1 py-1.5 px-2 rounded-lg border text-xs font-medium transition-all ${
                      showNotes
                        ? 'bg-emerald-50 border-emerald-300 text-emerald-900'
                        : 'bg-white border-[#e8e8e5] text-[#737373]'
                    }`}
                  >
                    {showNotes ? 'Notlar Açık' : 'Sadece Formül'}
                  </button>
                </div>
              </div>
            </div>

            {/* Interactive Topic Formula Catalog */}
            {showCatalog && (
              <div className="pt-3 border-t border-[#e8e8e5] space-y-3">
                <div className="text-xs font-semibold text-[#191919]">
                  📚 İST401 & İST403 Konularından Formül Seç / Kaldır:
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-h-80 overflow-y-auto pr-1">
                  {ALL_STUDIO_TOPICS.map(topic => (
                    <div key={topic.id} className="p-3 rounded-xl border border-[#e8e8e5] bg-[#fbfbfa] space-y-2">
                      <div className="font-semibold text-xs text-[#191919]">
                        {topic.shortTitle || topic.title}
                      </div>
                      <div className="space-y-1.5">
                        {topic.formulas.map(f => {
                          const checked = cheatsheetItems.some(i => i.id === f.id);
                          return (
                            <label
                              key={f.id}
                              onClick={() =>
                                onToggleCheatsheetItem({
                                  id: f.id,
                                  topicTitle: topic.group || topic.chapter,
                                  label: f.label,
                                  latex: f.latex,
                                  note: f.note
                                })
                              }
                              className="flex items-center gap-2 text-xs cursor-pointer p-1.5 rounded-lg hover:bg-white transition-colors"
                            >
                              <input
                                type="checkbox"
                                checked={checked}
                                onChange={() => {}}
                                className="rounded border-gray-300"
                              />
                              <span className={checked ? 'font-semibold text-emerald-900' : 'text-[#555]'}>
                                {f.label}
                              </span>
                            </label>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Add Custom Formula / Reminder Form */}
            <form onSubmit={handleAddCustom} className="pt-3 border-t border-[#f0f0ed] space-y-2.5">
              <div className="text-xs font-semibold text-[#191919]">
                ➕ Sınav Kağıdına Kendi Özel Formülünü veya Uyarı Notunu Ekle
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-2.5">
                <input
                  type="text"
                  value={customTopic}
                  onChange={e => setCustomTopic(e.target.value)}
                  placeholder="Kategori (Örn: Bölüm 3)"
                  className="input py-1.5 text-xs"
                />
                <input
                  type="text"
                  value={customLabel}
                  onChange={e => setCustomLabel(e.target.value)}
                  placeholder="Başlık (Örn: Koşullu Varyans)"
                  className="input py-1.5 text-xs"
                />
                <input
                  type="text"
                  value={customLatex}
                  onChange={e => setCustomLatex(e.target.value)}
                  placeholder="LaTeX Formül (Örn: \Sigma_{11.2} = ...)"
                  className="input py-1.5 text-xs font-mono sm:col-span-2"
                />
              </div>
              <div className="flex flex-col sm:flex-row gap-2.5">
                <input
                  type="text"
                  value={customNote}
                  onChange={e => setCustomNote(e.target.value)}
                  placeholder="Kısa açıklama veya sınav ipucu..."
                  className="input py-1.5 text-xs flex-1"
                />
                <button type="submit" className="btn-primary text-xs shrink-0">
                  <Plus className="w-3.5 h-3.5" />
                  <span>Kağıda Ekle</span>
                </button>
              </div>
            </form>
          </div>

          {/* ── PRINTABLE A4 EXAM CHEATSHEET CANVAS ── */}
          <div className="printable-cheatsheet bg-white rounded-2xl border border-[#d4d0ca] shadow-sm p-5 sm:p-7 space-y-4">
            {/* Sheet Header */}
            <div className="border-b-2 border-[#191919] pb-3 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
              <div>
                <h1 className="font-bold text-base sm:text-lg text-[#191919] tracking-tight">
                  {sheetTitle}
                </h1>
                <p className="text-[11px] text-[#555]">
                  MSGSÜ İstatistik · Department Faculty · Kaynak: Tatlıdil — Uygulamalı Çok Değişkenli İstatistiksel Analiz
                </p>
              </div>
              <div className="text-[11px] font-mono text-[#737373]">
                {cheatsheetItems.length} Formül & Kural
              </div>
            </div>

            {cheatsheetItems.length === 0 ? (
              <div className="text-center py-12 space-y-3 no-print">
                <p className="text-sm text-[#737373]">
                  Sınav not kağıdın şu an boş. Yukarıdan hazır vize paketini yükleyebilir veya Konu Çalışma alanından istediğin formülleri ekleyebilirsin.
                </p>
                <button
                  onClick={() => applyPreset(CHEATSHEET_PRESETS[0])}
                  className="btn-primary"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>İST401 Vize Paketini Yükle (28 Kritik Formül)</span>
                </button>
              </div>
            ) : (
              <div
                className={`grid gap-3 ${
                  columns === 1
                    ? 'grid-cols-1'
                    : columns === 2
                    ? 'grid-cols-1 md:grid-cols-2 print:grid-cols-2'
                    : 'grid-cols-1 md:grid-cols-3 print:grid-cols-3'
                }`}
              >
                {cheatsheetItems.map((item, idx) => (
                  <div
                    key={item.id}
                    className={`rounded-xl border border-[#e8e8e5] bg-[#fbfbfa] print:bg-white print:border-gray-300 break-inside-avoid flex flex-col justify-between ${
                      compactMode ? 'p-2.5 space-y-1.5' : 'p-4 space-y-2.5'
                    }`}
                  >
                    <div className="space-y-1.5">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <span className="text-[10px] font-mono uppercase tracking-wider text-emerald-800 block">
                            {item.topicTitle}
                          </span>
                          <h4 className="font-bold text-xs text-[#191919] leading-snug">
                            {idx + 1}. {item.label}
                          </h4>
                        </div>

                        <div className="flex items-center gap-0.5 no-print shrink-0">
                          <button
                            onClick={() => handleMoveItem(idx, -1)}
                            className="p-1 rounded hover:bg-[#e8e8e5] text-[#737373]"
                            title="Yukarı Taşı"
                          >
                            <ArrowUp className="w-3 h-3" />
                          </button>
                          <button
                            onClick={() => handleMoveItem(idx, 1)}
                            className="p-1 rounded hover:bg-[#e8e8e5] text-[#737373]"
                            title="Aşağı Taşı"
                          >
                            <ArrowDown className="w-3 h-3" />
                          </button>
                          <button
                            onClick={() => handleRemoveItem(item.id)}
                            className="p-1 rounded hover:bg-rose-100 text-[#737373] hover:text-rose-700"
                            title="Kağıttan Kaldır"
                          >
                            <Trash2 className="w-3 h-3" />
                          </button>
                        </div>
                      </div>

                      {item.latex && (
                        <div className="bg-white border border-[#e8e8e5] rounded-lg px-2.5 py-2 overflow-x-auto text-xs">
                          <M t={item.latex} b={false} />
                        </div>
                      )}

                      {showNotes && item.note && (
                        <p className="text-[11px] text-[#555] leading-snug">
                          {item.note}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* ══════════════════════════════════════════════════
          MOD 2: 7 DERS TÜM FORMÜLLER AKORDEONU
      ══════════════════════════════════════════════════ */}
      {mode === 'all-courses' && (
        <div className="space-y-3">
          {/* ── IST401 Çok Değişkenli ── */}
          <Section title="IST401 · Çok Değişkenli İstatistiksel Yöntemler" badge="Department Faculty" color="#125b48" defaultOpen={true}>
            <F
              label="Örneklem Kov. Matrisi (Düzeltmeli)"
              formula="S = \frac{1}{n-1}\left[XX' - n\bar{x}\bar{x}'\right] = \frac{1}{n-1}A"
              note="Hoca'nın düzeltme listesindeki en kritik formül: n çarpanı unutulmamalıdır! R = D⁻¹ S D⁻¹."
            />
            <F
              label="Sınıflı İlişki Determinantı"
              formula="|A| = (a-b)^{p-1}\left[a + b(p-1)\right]"
              note="Köşegen elemanları a, köşegen dışı elemanları b olan p×p simetrik matrisin determinantı."
            />
            <F
              label="Parçalanmış Matris Tersi & Det"
              formula="|A| = |A_{22}|\cdot |A_{11} - A_{12}A_{22}^{-1}A_{21}|, \quad B_{11} = (A_{11} - A_{12}A_{22}^{-1}A_{21})^{-1}"
              note="Bölüm 3 ve 4'teki koşullu dağılım ve kısmi kovaryans hesaplarının temeli."
            />
            <F
              label="Koşullu Normal Dağılım"
              formula="x_1 \mid x_2 = a \sim N_q\left(\mu_1 + \Sigma_{12}\Sigma_{22}^{-1}(a-\mu_2),\; \Sigma_{11} - \Sigma_{12}\Sigma_{22}^{-1}\Sigma_{21}\right)"
              note="Koşullu kovaryans Σ_{11.2} = (Σ^{11})⁻¹ olup a değerinden bağımsızdır."
            />
            <F
              label="Kısmi & Çoklu Korelasyon"
              formula="R_{11.2} = K^{-1/2}\Sigma_{11.2}K^{-1/2}, \quad \rho_{y.x_2}^2 = \frac{\Sigma_{12}\Sigma_{22}^{-1}\Sigma_{21}}{\sigma_{11}}, \quad \sigma_{11.2} = \sigma_{11}(1-\rho_{y.x_2}^2)"
              note="Üç değişken için kısmi korelasyon: ρ_{12.3} = (ρ_12 - ρ_13 ρ_23) / √[(1-ρ_13²)(1-ρ_23²)]."
            />
            <F
              label="Tek Örneklem Hotelling T²"
              formula="T^2 = n(\bar{x} - \mu_0)' S^{-1} (\bar{x} - \mu_0) = \frac{|S + n(\bar{x}-\mu_0)(\bar{x}-\mu_0)'|}{|S|} - 1"
              note="F dönüşümü: F = [(n-p) / (p(n-1))] T² ~ F(p, n-p)."
            />
            <F
              label="İki Örneklem Hotelling T²"
              formula="T^2 = \frac{n_1 n_2}{n_1+n_2}(\bar{x}_1 - \bar{x}_2)' S^{-1} (\bar{x}_1 - \bar{x}_2), \quad F = \frac{n_1+n_2-p-1}{p(n_1+n_2-2)}T^2 \sim F_{p,\,n_1+n_2-p-1}"
              note="Birleştirilmiş kovaryans: S = (A_1 + A_2) / (n_1 + n_2 - 2)."
            />
            <F
              label="MANOVA (Wilks Λ, Roy θ, HL)"
              formula="\Lambda = \frac{|W|}{|W+B|}, \quad \theta = \frac{\lambda_{\max}}{1+\lambda_{\max}}, \quad T_0^2 = \text{İz}(BW^{-1})"
              note="Bartlett yaklaşımı: L = -[n - 1 - (p+k)/2] ln Λ ~ χ²_{p(k-1)}."
            />
          </Section>

          {/* ── IST301 Örnekleme ── */}
          <Section title="IST301 · Örnekleme Kuramı" badge="Department Faculty" color="#2563eb">
            <F
              label="BRÖ Varyansı"
              formula="\hat{V}(\bar{y}) = \frac{s^2}{n}\left(1 - \frac{n}{N}\right)"
              note="(1 - n/N) = Sonlu Kitle Düzeltmesi (fpc). n/N < 0.05 ise ihmal edilebilir."
            />
            <F
              label="Başlangıç n₀ ve Düzeltmeli n"
              formula="n_0 = \frac{z^2 s^2}{d^2}, \quad n = \frac{n_0}{1 + n_0/N}"
              note="n₀/N > 0.05 olduğunda sonlu kitle düzeltmesi zorunludur."
            />
            <F
              label="Neyman Dağıtımı"
              formula="n_h = n \cdot \frac{N_h S_h}{\sum_{k} N_k S_k}"
              note="Eşit maliyetli tabakalı örneklemede optimal tabaka hacmi."
            />
          </Section>

          {/* ── IST403 Deney Tasarımı ── */}
          <Section title="IST403 · İstatistiksel Deney Tasarımı" badge="Department Faculty" color="#7c3aed" defaultOpen={true}>
            <F
              label="ANOVA F Testi"
              formula="F = \frac{MS_{muamele}}{MS_{hata}} = \frac{SS_A/(a-1)}{SS_E/(N-a)}"
              note="H₀: τ₁ = τ₂ = … = τₐ = 0. F > F_{tablo} ise H₀ reddedilir."
            />
            <F
              label="BIBD Düzeltilmiş Deneme (Q)"
              formula="\lambda = \frac{r(k-1)}{t-1}, \quad Q_{\cdot j} = T_{\cdot j} - \frac{1}{k}\sum_{i\ni j} B_i, \quad KT_{\text{Düz. Deneme}} = \frac{k\sum Q_{\cdot j}^2}{\lambda t}"
              note="Her çiftin blokta beraber görülme sayısı λ tam sayıdır ve ∑ Q_{.j} = 0 kontrolü yapılır."
            />
            <F
              label="Latin & Greko-Latin Hata s.d."
              formula="s.d._{\text{Latin}} = (p-1)(p-2), \qquad s.d._{\text{Greko}} = (p-1)(p-3)"
              note="İki veya üç yönlü bloklama yapar; p×p karede her harf her satır ve sütunda tam 1 kez bulunur."
            />
            <F
              label="İç İçe (Nested) BKO & F"
              formula="E(KO_A) = \sigma_e^2 + n\sigma_{B(A)}^2 + bn\sigma_A^2 \implies F_A = \frac{KO_A}{KO_{B(A)}}"
              note="Rastgele alt kümede A etkisi KO_Hata'ya değil KO_{B(A)}'ya bölünür! Etkileşim AB yoktur."
            />
            <F
              label="Yates 2^k & Nicel 3²"
              formula="KT_{\text{etki}} = \frac{Y_k^2}{r\cdot 2^k}, \quad c_D = (-1, 0, +1), \quad c_K = (+1, -2, +1)"
              note="Etki karışımında ABC için L = x₁+x₂+x₃ (mod 2) kullanılır; kısmi karışımda r yerine karıştırılmayan tekrar sayısı alınır."
            />
            <F
              label="Tukey HSD"
              formula="T = q_{\alpha,a,N-a} \cdot \sqrt{\frac{MS_E}{n}}"
              note="|ȳᵢ. - ȳⱼ.| > T ise gruplar arasında anlamlı fark var."
            />
          </Section>

          {/* ── IST333 Kategorik ── */}
          <Section title="IST333 · Kategorik Veri Analizi" badge="Department Faculty" color="#d97706">
            <F
              label="Pearson Ki-Kare & Odds Oranı"
              formula="\chi^2 = \sum_{i,j} \frac{(O_{ij} - E_{ij})^2}{E_{ij}}, \quad OR = \frac{ad}{bc}"
              note="OR = 1 → bağımsızlık. OR > 1 → pozitif risk. OR < 1 → koruyucu etki."
            />
            <F
              label="OR Güven Aralığı"
              formula="\ln(\widehat{OR}) \pm z_{\alpha/2} \cdot \sqrt{\tfrac{1}{a}+\tfrac{1}{b}+\tfrac{1}{c}+\tfrac{1}{d}}"
              note="GA 1'i kapsıyorsa sonuç istatistiksel olarak anlamsız."
            />
          </Section>
        </div>
      )}

    </div>
  );
}
