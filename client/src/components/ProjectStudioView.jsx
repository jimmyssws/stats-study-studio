import React, { useState } from 'react';
import {
  FolderKanban,
  FileCode2,
  Database,
  Sparkles,
  Download,
  ExternalLink,
  Eye,
  EyeOff,
  Check,
  Copy,
  Save,
  BookOpen,
  Layers,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import {
  PROJECT_LAB_FILES,
  SAMPLE_REPORTS,
  PROJECT_SEVEN_STEPS,
  MANOVA_R_STEPS,
  CURATED_REAL_DATASETS,
  PREFLIGHT_R_SCRIPT
} from '../data/ist401ProjectData';

function CopyButton({ text, label = 'Kopyala' }) {
  const [copied, setCopied] = useState(false);
  const handleCopy = () => {
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    });
  };
  return (
    <button
      type="button"
      onClick={handleCopy}
      className="px-2.5 py-1 rounded-lg border border-[#e8e8e5] bg-white hover:bg-[#f0f0ed] text-[11px] font-medium text-[#191919] inline-flex items-center gap-1 transition-all"
    >
      {copied ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
      <span>{copied ? 'Kopyalandı' : label}</span>
    </button>
  );
}

export default function ProjectStudioView() {
  const [subView, setSubView] = useState('reports'); // 'reports' | 'manova-lab' | 'datasets' | 'generator'
  const [previewPdfUrl, setPreviewPdfUrl] = useState(null);
  const [activeRStepId, setActiveRStepId] = useState(MANOVA_R_STEPS[0].id);

  // Proje Taslak & Kod Üreteci State
  const [projName, setProjName] = useState('Kalp Hastalığı Klinik Göstergeleri Analizi');
  const [csvFile, setCsvFile] = useState('heart_disease.csv');
  const [factorA, setFactorA] = useState('cp');
  const [factorB, setFactorB] = useState('slope');
  const [contVars, setContVars] = useState('age, trestbps, chol, thalach, oldpeak');
  const [binaryVar, setBinaryVar] = useState('target');
  const [outputTab, setOutputTab] = useState('r-code'); // 'r-code' | 'report-md'
  const [obsidianStatus, setObsidianStatus] = useState(null);

  const activeRStep = MANOVA_R_STEPS.find(s => s.id === activeRStepId) || MANOVA_R_STEPS[0];

  const parsedVars = contVars
    .split(',')
    .map(v => v.trim())
    .filter(Boolean);
  const varsCsv = parsedVars.join(', ');
  const varsVectorR = parsedVars.map(v => `"${v}"`).join(', ');
  const firstTwoVars = parsedVars.slice(0, 2).join(', ') || 'var1, var2';
  const sumPlusExpr = parsedVars.join(' + ') || 'var1 + var2';

  const generatedRCode = `# =========================================================================
# IST401 DÖNEM SONU PROJESİ: ${projName}
# MSGSÜ Çok Değişkenli İstatistiksel Yöntemler (Department Faculty)
# =========================================================================
library(tidyverse); library(rstatix); library(car); library(heplots)
library(psych); library(MASS); library(ResourceSelection); library(emmeans); library(sandwich)

# 0. VERİ YÜKLEME, EKSİK VERİ VE FAKTÖR DÜZENLEME
df_raw <- read.csv("${csvFile}")
colSums(is.na(df_raw))
df <- df_raw %>%
  drop_na(${factorA}, ${factorB}, ${binaryVar}, ${varsCsv}) %>%
  mutate(
    ${factorA} = as.factor(${factorA}),
    ${factorB} = as.factor(${factorB}),
    ${binaryVar}_fac = as.factor(${binaryVar}),
    sira = row_number(),
    goze = interaction(${factorA}, ${factorB}, sep = " / ")
  )

# Hücre büyüklüklerini kontrol et (Her hücre > p = ${parsedVars.length} olmalı!)
table(df$${factorA}, df$${factorB})
# Dengesiz büyük veride alt örneklem (opsiyonel):
# df_m <- df %>% group_by(${factorA}, ${factorB}) %>% slice_sample(n = 20) %>% ungroup()
df_m <- df

# 1. İKİ YÖNLÜ MANOVA (two_way_manova.R şablonuna uygun)
bagimli <- c(${varsVectorR})
print(cor_mat(df_m, ${varsCsv})) # r > 0.90 çoklu doğrusallık kontrolü
df_m %>% group_by(goze) %>% filter(n() > length(bagimli) + 1) %>%
  mahalanobis_distance(${varsCsv}) %>% filter(is.outlier == TRUE)

boxM(df_m[, bagimli], df_m$goze) # p < 0.001 ise kovaryans homojen değil!
model_manova <- lm(cbind(${varsCsv}) ~ ${factorA} * ${factorB}, data = df_m,
                   contrasts = list(${factorA} = contr.sum, ${factorB} = contr.sum))
# Varsayımlar bozuk veya hücreler dengesizse Pillai's Trace tercih et:
Manova(model_manova, type = 3, test.statistic = "Pillai")
etasq(model_manova, test.statistic = "Pillai", type = 3)

# Bonferroni düzeltmeli tek yönlü ANOVA (alpha = 0.05 / ${parsedVars.length}) + Levene
df_m %>% pivot_longer(cols = all_of(bagimli), names_to = "degisken", values_to = "deger") %>%
  group_by(degisken) %>% levene_test(deger ~ ${factorA} * ${factorB}, center = mean)

# 2 & 3. PCA & AÇIKLAYICI FAKTÖR ANALİZİ (KMO, Bartlett, Varimax)
R_mat <- cor(df[, bagimli])
KMO(R_mat)                          # > 0.50-0.60 olmalı
cortest.bartlett(R_mat, n = nrow(df)) # p < 0.05 olmalı
pca_fit <- prcomp(df[, bagimli], scale. = TRUE)
summary(pca_fit)                    # Özdeğer > 1 ve kümülatif varyans
# Faktör sayısı k = 2 (scree plot / özdeğere göre güncelleyebilirsin):
fa_varimax <- principal(df[, bagimli], nfactors = 2, rotate = "varimax")
print(fa_varimax, cut = 0.30)       # Communalities (h2 < 0.50 olan varsa çıkar!)
# PCA 1. bileşenden bileşik İndeks skoru:
df$pca_indeks <- pca_fit$x[, 1]

# 4. AYRIMSAMA (DİSKRİMİNANT) ANALİZİ (${factorA} çok gruplu + ${binaryVar} 2 gruplu)
lda_multi <- lda(${factorA} ~ ${sumPlusExpr}, data = df)
pred_multi <- predict(lda_multi)
tab_multi <- table(Gercek = df$${factorA}, Tahmin = pred_multi$class)
print(tab_multi)
sum(diag(tab_multi)) / sum(tab_multi) # Nıspi Şans Kriteri sum(p_i^2) ile kıyasla!

# 5. İKİLİ LOJİSTİK REGRESYON (${binaryVar} ~ sürekli değişkenler)
log_model <- glm(${binaryVar}_fac ~ ${sumPlusExpr}, data = df, family = binomial)
summary(log_model)
exp(coef(log_model))                # Exp(B) Odds oranları
y_bin <- if (is.numeric(df$${binaryVar})) df$${binaryVar} else (as.numeric(df$${binaryVar}_fac) - 1)
hoslem.test(y_bin, fitted(log_model), g = 10) # Hedef: p > 0.05 (iyi uyum!)

# 6. KÜMELEME ANALİZİ (Z-Skoru + Ward Dendrogram + K-Means)
set.seed(401)
df_clust <- df %>% slice_sample(n = min(60, nrow(df))) # Okunaklı dendrogram için
Z_data <- scale(df_clust[, bagimli])
hc_ward <- hclust(dist(Z_data, method = "euclidean"), method = "ward.D2")
plot(hc_ward, main = "Ward Hiyerarsik Kumeleme Dendrogrami")
km_fit <- kmeans(scale(df[, bagimli]), centers = 3, nstart = 25)
aggregate(df[, bagimli], by = list(Kume = km_fit$cluster), mean)
`;

  const generatedReportMd = `# İST401 Çok Değişkenli İstatistiksel Yöntemler Dönem Projesi
> **Proje Konusu:** ${projName}
> **Veri Seti:** \`${csvFile}\`
> **Ders Sorumlusu:** Department Faculty (MSGSÜ İstatistik Bölümü)

## 1. Veri Seti Tanıtımı ve Değişken Rolleri
- **Sürekli Bağımlı Değişkenler ($p = ${parsedVars.length}$):** \`${varsCsv}\`
- **Kategorik Faktör 1 (MANOVA & Çok Gruplu Diskriminant):** \`${factorA}\`
- **Kategorik Faktör 2 (İki Yönlü MANOVA):** \`${factorB}\`
- **İkili Kategorik Sonuç (0/1 Lojistik Regresyon & 2-Gruplu DSA):** \`${binaryVar}\`

## 2. Veri Ön İşleme & Keşifçi Analiz
- Eksik gözlemlerin tespiti (\`VIM::aggr\` / tablo) ve ayıklanması.
- Değişkenler arası saçılım matrisi, kutu grafikleri ve Mahalanobis $\\chi^2(p, 0.001)$ aykırı değer analizi.
- Normallik (Shapiro-Wilk / Kolmogorov-Smirnov / \`mshapiro_test\`).

## 3. Tek ve İki Yönlü MANOVA (${factorA} × ${factorB})
- Hücre boyutları ($n_{ij} > p$) ve gerekirse dengeli alt örneklem kontrolü.
- Box's M kovaryans matrisi homojenliği -> ihlal/dengesizlikte **Pillai's Trace** ($F$ ve kısmi $\\eta_p^2$).
- Bonferroni düzeltmeli ($\alpha = 0.05 / ${parsedVars.length}$) tek yönlü ANOVA + Levene testi.
- Etkileşim (Profile Plot) ve HC3 sağlam standart hatalı Tukey post-hoc.

## 4. Temel Bileşenler Analizi (PCA) & Bileşik İndeks
- Korelasyon matrisinin özdeğerleri ($\\lambda > 1$), Scree Plot ve açıklanan kümülatif varyans yüzdesi.
- 1. temel bileşen ağırlıklarıyla yeni bir \`pca_indeks\` skoru oluşturma ve yorumlama.

## 5. Açıklayıcı Faktör Analizi (Varimax)
- Örneklem yeterliliği: **KMO > 0.60** ve **Bartlett Küresellik** ($p < 0.05$).
- Anti-Image MSA ($> 0.50$) ve Ortak Varyans / Communalities ($h^2 > 0.50$) elemesi.
- Varimax döndürülmüş bileşen matrisi ile gizil faktör isimlendirmesi.

## 6. Ayrımsama (Diskriminant) Analizi
- **Çok Gruplu (\`${factorA}\`):** Wilks' $\\Lambda$, kanonik korelasyonlar, Yapı Matrisi, Stepwise değişken seçimi ve **Doğru Sınıflandırma Oranı > Nıspi Şans Kriteri ($\\sum p_i^2$)** kontrolü.
- **2 Gruplu (\`${binaryVar}\`):** Tek kanonik fonksiyon yükleri ve çapraz doğrulama (LOOCV) sınıflandırma başarısı.

## 7. İkili Lojistik Regresyon (\`${binaryVar}\`)
- Omnibus model ki-kare testi ($p < 0.05$), Cox & Snell / Nagelkerke $R^2$.
- **Hosmer-Lemeshow** uyum iyiliği testi ($p > 0.05$ hedeflenir).
- $\\mathrm{Exp}(B)$ Odds oranlarının katsayı bazında yorumlanması (${firstTwoVars} vb.).

## 8. Kümeleme Analizi
- Z-skoru standardizasyonu sonrasında okunaklı alt örneklem ($n \\approx 40\\text{--}75$) ile **Ward Hiyerarşik Kümeleme** ve dendrogram kesimi ($k$).
- Tüm veri üzerinde **K-Means** çalıştırılarak küme merkezlerinin (profîllerinin) yorumlanması.
`;

  const handleSaveToObsidian = async () => {
    setObsidianStatus('saving');
    try {
      const res = await fetch('/api/obsidian/save', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          courseId: 'IST401',
          title: `Donem_Projesi_Taslagi_${projName.replace(/[^a-zA-Z0-9ğüşöçıİĞÜŞÖÇ]+/g, '_')}`,
          markdownContent: `${generatedReportMd}\n\n---\n\n## Hazır R Script\n\`\`\`r\n${generatedRCode}\n\`\`\``
        })
      });
      const data = await res.json();
      setObsidianStatus(data.success ? 'saved' : 'error');
      setTimeout(() => setObsidianStatus(null), 3500);
    } catch {
      setObsidianStatus('error');
    }
  };

  return (
    <div className="space-y-5 animate-fadeIn">

      {/* ── Top Header & Sub-View Navigation ── */}
      <div className="card p-4 sm:p-5 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="pill bg-emerald-50 text-emerald-800 border border-emerald-200 font-mono font-bold text-xs">
                IST401 · %45 Puan
              </span>
              <span className="pill bg-[#f0f0ed] text-[#191919] text-[11px]">
                Dönem Sonu Uygulama Projesi & R/SPSS Lab
              </span>
            </div>
            <h1 className="font-semibold text-base sm:text-lg text-[#191919]">
              Çok Değişkenli İstatistik — Proje Atölyesi & Two-Way MANOVA Lab
            </h1>
            <p className="text-xs text-[#737373]">
              3 tam not almış MSGSÜ proje raporu + hocanın Two-Way MANOVA R/Excel/SPSS laboratuvarı + gerçek veri seti bulma rehberi + hazır R kod üreteci.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 pt-3 border-t border-[#f0f0ed]">
          <button
            onClick={() => setSubView('reports')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1.5 transition-all ${
              subView === 'reports' ? 'bg-[#191919] text-white' : 'bg-[#f5f5f2] text-[#737373] hover:text-[#191919]'
            }`}
          >
            <FolderKanban className="w-3.5 h-3.5" />
            <span>Proje Anatomisi & 3 Örnek Rapor</span>
          </button>

          <button
            onClick={() => setSubView('manova-lab')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1.5 transition-all ${
              subView === 'manova-lab' ? 'bg-[#191919] text-white' : 'bg-[#f5f5f2] text-[#737373] hover:text-[#191919]'
            }`}
          >
            <FileCode2 className="w-3.5 h-3.5" />
            <span>Two-Way MANOVA R & SPSS Lab</span>
          </button>

          <button
            onClick={() => setSubView('datasets')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1.5 transition-all ${
              subView === 'datasets' ? 'bg-[#191919] text-white' : 'bg-[#f5f5f2] text-[#737373] hover:text-[#191919]'
            }`}
          >
            <Database className="w-3.5 h-3.5" />
            <span>Gerçek Veri Seti Bulma Rehberi</span>
          </button>

          <button
            onClick={() => setSubView('generator')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1.5 transition-all ${
              subView === 'generator' ? 'bg-[#191919] text-white' : 'bg-[#f5f5f2] text-[#737373] hover:text-[#191919]'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Proje Taslak & R Kod Üreteci</span>
          </button>
        </div>
      </div>

      {/* ══════════════════════════════════════════════════
          1) PROJE ANATOMİSİ & 3 ÖRNEK RAPOR
      ══════════════════════════════════════════════════ */}
      {subView === 'reports' && (
        <div className="space-y-5 animate-fadeIn">
          {/* 7-Adım Rapor Omurgası */}
          <div className="card p-5 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-semibold text-sm sm:text-base text-[#191919] flex items-center gap-2">
                <Layers className="w-4 h-4 text-emerald-700" />
                <span>Hocanın Beklediği 7 Adımlı Proje Omurgası (Tek Veri Seti, Tüm Yöntemler)</span>
              </h2>
              <span className="pill bg-emerald-50 text-emerald-800 border border-emerald-200 text-[10px]">
                3 Raporun Ortak Sırrı
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {PROJECT_SEVEN_STEPS.map((st, idx) => (
                <div key={idx} className="p-3.5 rounded-xl border border-[#e8e8e5] bg-[#fbfbfa] space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-bold text-xs text-[#191919]">{st.step}</span>
                    <span className="font-mono text-[10px] px-2 py-0.5 bg-white border border-[#e8e8e5] rounded text-[#737373]">
                      {st.tools}
                    </span>
                  </div>
                  <p className="text-xs text-[#3d3d3d] leading-relaxed">{st.mustHave}</p>
                </div>
              ))}
            </div>
          </div>

          {/* 3 Örnek Proje Raporu PDF Kartları */}
          <div className="space-y-3">
            <h2 className="font-semibold text-sm text-[#191919] px-1">
              MSGSÜ Öğrenci Örnek Proje Raporları (Çevrimdışı PDF Arşivi)
            </h2>

            {SAMPLE_REPORTS.map((rep) => {
              const isOpen = previewPdfUrl === rep.pdfUrl;
              return (
                <div key={rep.id} className="card p-5 space-y-3">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-semibold text-sm text-[#191919]">{rep.student}</span>
                        <span className="pill bg-blue-50 text-blue-800 border border-blue-200 text-[10px]">
                          {rep.year}
                        </span>
                      </div>
                      <p className="text-xs text-[#737373]">
                        <strong>Veri Seti:</strong> {rep.dataset} · <strong>Danışman:</strong> {rep.advisor}
                      </p>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => setPreviewPdfUrl(isOpen ? null : rep.pdfUrl)}
                        className="btn-ghost text-xs"
                      >
                        {isOpen ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                        <span>{isOpen ? 'PDF Önizlemeyi Kapat' : 'Uygulama İçinde Oku'}</span>
                      </button>

                      <a
                        href={rep.pdfUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="btn-primary text-xs"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        <span>Tam Ekran / İndir</span>
                      </a>
                    </div>
                  </div>

                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                    {rep.highlights.map((h, i) => (
                      <li key={i} className="flex items-start gap-2 text-xs text-[#3d3d3d] bg-[#fbfbfa] p-2.5 rounded-lg border border-[#f0f0ed]">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>

                  {isOpen && (
                    <div className="pt-2 border-t border-[#e8e8e5]">
                      <div className="w-full h-[560px] rounded-xl overflow-hidden border border-[#e8e8e5] bg-[#f5f5f2]">
                        <iframe src={rep.pdfUrl} title={rep.student} className="w-full h-full" />
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ══════════════════════════════════════════════════
          2) TWO-WAY MANOVA R & SPSS LAB
      ══════════════════════════════════════════════════ */}
      {subView === 'manova-lab' && (
        <div className="space-y-5 animate-fadeIn">
          {/* Lab Files Download Row */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {PROJECT_LAB_FILES.map((file) => (
              <div key={file.id} className="card p-4 flex flex-col justify-between gap-3">
                <div className="space-y-1.5">
                  <span className="pill bg-emerald-50 text-emerald-800 border border-emerald-200 text-[10px] font-mono">
                    {file.type}
                  </span>
                  <h3 className="font-semibold text-xs sm:text-sm text-[#191919]">{file.title}</h3>
                  <p className="text-[11px] text-[#737373] leading-relaxed">{file.description}</p>
                </div>
                <div className="flex items-center justify-between pt-2 border-t border-[#f0f0ed]">
                  <code className="text-[10px] text-[#737373] truncate">{file.fileName}</code>
                  <a
                    href={file.url}
                    download={file.fileName}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#191919] hover:bg-[#333] text-white text-[11px] font-medium shrink-0"
                  >
                    <Download className="w-3 h-3" />
                    <span>İndir</span>
                  </a>
                </div>
              </div>
            ))}
          </div>

          {/* Interactive R Walkthrough */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
            <div className="lg:col-span-4 card p-3.5 space-y-2">
              <div className="text-[11px] font-bold uppercase tracking-wider text-[#737373] px-1">
                two_way_manova.R · Adım Adım İnceleme
              </div>
              {MANOVA_R_STEPS.map((st) => {
                const active = st.id === activeRStep.id;
                return (
                  <button
                    key={st.id}
                    type="button"
                    onClick={() => setActiveRStepId(st.id)}
                    className={`w-full text-left p-3 rounded-xl border transition-all space-y-1 ${
                      active
                        ? 'bg-[#191919] text-white border-[#191919]'
                        : 'bg-[#fbfbfa] text-[#191919] border-[#e8e8e5] hover:bg-[#f0f0ed]'
                    }`}
                  >
                    <span className={`text-[10px] font-mono uppercase ${active ? 'text-emerald-300' : 'text-[#737373]'}`}>
                      {st.badge}
                    </span>
                    <div className="font-semibold text-xs leading-snug">{st.title}</div>
                  </button>
                );
              })}

              {/* Mevki Departman SPSS Quick Card */}
              <div className="p-3 rounded-xl bg-blue-50/70 border border-blue-200 space-y-1 mt-2">
                <div className="text-[11px] font-bold text-blue-900">
                  📊 mevki_departman.sav Özeti (125 × 5)
                </div>
                <p className="text-[11px] text-blue-950 leading-relaxed">
                  <strong>Faktörler:</strong> Mevki (işçi 39, şef 44, yönetici 42) × Departman (Üretim 25, Stok 26, Muhasebe 24, Pazarlama 26, AR-GE 24 — hücreler 7–9 arası neredeyse tam dengeli!).<br/>
                  <strong>Bağımlılar (1–10):</strong> <code>tatmin</code> (ort. 5.77), <code>sahiplenme</code> (ort. 6.24), <code>kalicilik</code> (ort. 5.70).
                </p>
              </div>
            </div>

            <div className="lg:col-span-8 card p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="pill bg-emerald-50 text-emerald-800 border border-emerald-200 text-[10px] font-mono">
                    {activeRStep.badge}
                  </span>
                  <h3 className="font-bold text-sm sm:text-base text-[#191919] mt-1">
                    {activeRStep.title}
                  </h3>
                </div>
                <CopyButton text={activeRStep.code} label="R Kodunu Kopyala" />
              </div>

              <pre className="p-4 rounded-xl bg-[#191919] text-[#f5f5f2] text-xs font-mono overflow-x-auto leading-relaxed">
                <code>{activeRStep.code}</code>
              </pre>

              <div className="p-4 rounded-xl bg-[#fbfbfa] border border-[#e8e8e5] space-y-1.5">
                <div className="text-xs font-bold text-[#191919] flex items-center gap-1.5">
                  <BookOpen className="w-3.5 h-3.5 text-emerald-700" />
                  <span>İstatistiksel Yorum & Hoca Beklentisi</span>
                </div>
                <p className="text-xs sm:text-sm text-[#3d3d3d] leading-relaxed">
                  {activeRStep.explanation}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ══════════════════════════════════════════════════
          3) GERÇEK VERİ SETİ BULMA REHBERİ
      ══════════════════════════════════════════════════ */}
      {subView === 'datasets' && (
        <div className="space-y-5 animate-fadeIn">
          {/* Altın Seçim Kriterleri */}
          <div className="card p-5 border-l-4 border-l-emerald-600 space-y-3">
            <h2 className="font-bold text-sm sm:text-base text-[#191919] flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-emerald-700" />
              <span>Tek Veri Setiyle 6 Tekniğin Hepsini Çalıştırmanın Altın Şartları</span>
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
              <div className="p-3 rounded-xl bg-[#fbfbfa] border border-[#e8e8e5]">
                <strong className="block text-[#191919] mb-1">1. Örneklem Hacmi (N ≥ 150)</strong>
                Çok küçük (N &lt; 80) veri seçersen iki yönlü MANOVA hücrelerinde gözlem sayısı p'den küçük kalır. Çok büyükse (N &gt; 500) MANOVA/Kümeleme için dengeli alt örneklem çek!
              </div>
              <div className="p-3 rounded-xl bg-[#fbfbfa] border border-[#e8e8e5]">
                <strong className="block text-[#191919] mb-1">2. 5–10 İlişkili Sürekli Sütun</strong>
                Sürekli değişkenler birbirinden tamamen bağımsız olmamalı — yoksa Bartlett p &gt; 0.05 çıkar ve PCA/Faktör Analizi anlamsızlaşır!
              </div>
              <div className="p-3 rounded-xl bg-[#fbfbfa] border border-[#e8e8e5]">
                <strong className="block text-[#191919] mb-1">3. 2+ Kategorik Faktör</strong>
                Biri 2 düzeyli, diğeri 3+ düzeyli en az 2 grup faktörü olmalı (Hem 1-way/2-way MANOVA hem Çok Gruplu Diskriminant için).
              </div>
              <div className="p-3 rounded-xl bg-[#fbfbfa] border border-[#e8e8e5]">
                <strong className="block text-[#191919] mb-1">4. 1 İkili (0/1) Hedef</strong>
                Lojistik Regresyon ve 2-Gruplu Diskriminant için dengeli (en az %15 pozitif) bir Evet/Hayır veya 0/1 sütunu mutlaka bulunmalı.
              </div>
            </div>
          </div>

          {/* Curated Real Dataset Picks */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {CURATED_REAL_DATASETS.map((ds) => (
              <div key={ds.id} className="card p-5 space-y-3 flex flex-col justify-between">
                <div className="space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="pill bg-emerald-50 text-emerald-800 border border-emerald-200 text-[10px] font-semibold">
                      {ds.fitScore}
                    </span>
                    <span className="font-mono text-[11px] text-[#737373]">{ds.size}</span>
                  </div>

                  <div>
                    <h3 className="font-bold text-sm text-[#191919]">{ds.name}</h3>
                    <p className="text-[11px] text-[#737373]">Kaynak: {ds.source}</p>
                  </div>

                  <div className="space-y-1.5 text-xs bg-[#fbfbfa] p-3 rounded-xl border border-[#f0f0ed]">
                    <div><strong className="text-[#191919]">MANOVA Faktörleri:</strong> <span className="text-[#3d3d3d]">{ds.factors}</span></div>
                    <div><strong className="text-[#191919]">Sürekli (PCA / FA / Küme):</strong> <span className="text-[#3d3d3d]">{ds.continuous}</span></div>
                    <div><strong className="text-[#191919]">İkili (Lojistik / DSA):</strong> <span className="text-[#3d3d3d]">{ds.binary}</span></div>
                  </div>
                </div>

                <p className="text-[11px] text-emerald-900 bg-emerald-50/50 border border-emerald-200/70 rounded-lg p-2.5 leading-relaxed">
                  <strong>💡 İpucu:</strong> {ds.tip}
                </p>
              </div>
            ))}
          </div>

          {/* Pre-flight Check R Script */}
          <div className="card p-5 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div>
                <h3 className="font-semibold text-sm text-[#191919]">
                  10 Saniyelik R Ön Kontrol Kodu (İndirdiğin CSV Projeye Uygun mu?)
                </h3>
                <p className="text-xs text-[#737373]">
                  Veri setini indirdikten hemen sonra rapor yazmaya başlamadan RStudio'da bu 15 satırı çalıştır; KMO &gt; 0.60 ve Bartlett p &lt; 0.05 gelirse veri onaylanmıştır!
                </p>
              </div>
              <CopyButton text={PREFLIGHT_R_SCRIPT} label="Ön Testi Kopyala" />
            </div>
            <pre className="p-4 rounded-xl bg-[#191919] text-[#f5f5f2] text-xs font-mono overflow-x-auto leading-relaxed">
              <code>{PREFLIGHT_R_SCRIPT}</code>
            </pre>
          </div>
        </div>
      )}

      {/* ══════════════════════════════════════════════════
          4) PROJE TASLAK & R KOD ÜRETECİ
      ══════════════════════════════════════════════════ */}
      {subView === 'generator' && (
        <div className="space-y-5 animate-fadeIn">
          <div className="card p-5 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#f0f0ed] pb-3">
              <div>
                <h2 className="font-semibold text-sm sm:text-base text-[#191919]">
                  Kendi Verin İçin Uçtan Uca Proje Şablonu Oluşturucu
                </h2>
                <p className="text-xs text-[#737373]">
                  Seçtiğin veri setinin sütun adlarını yaz; hem 6 yöntemi çalıştıran R scripti hem de Obsidian proje raporu taslağı anında oluşsun.
                </p>
              </div>

              <button
                type="button"
                onClick={handleSaveToObsidian}
                className="btn-primary text-xs shrink-0"
              >
                <Save className="w-3.5 h-3.5" />
                <span>
                  {obsidianStatus === 'saving'
                    ? 'Kaydediliyor...'
                    : obsidianStatus === 'saved'
                    ? 'Obsidian Kasasına Kaydedildi ✓'
                    : "Taslağı Obsidian'a Kaydet"}
                </span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              <div>
                <label className="block text-[11px] font-semibold text-[#737373] mb-1">Proje Adı</label>
                <input
                  type="text"
                  value={projName}
                  onChange={e => setProjName(e.target.value)}
                  className="input py-1.5 text-xs"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-[#737373] mb-1">Veri Dosyası (.csv)</label>
                <input
                  type="text"
                  value={csvFile}
                  onChange={e => setCsvFile(e.target.value)}
                  className="input py-1.5 text-xs font-mono"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-[#737373] mb-1">İkili Hedef (0/1 Lojistik)</label>
                <input
                  type="text"
                  value={binaryVar}
                  onChange={e => setBinaryVar(e.target.value)}
                  className="input py-1.5 text-xs font-mono"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-[#737373] mb-1">Kategorik Faktör A (MANOVA / DSA)</label>
                <input
                  type="text"
                  value={factorA}
                  onChange={e => setFactorA(e.target.value)}
                  className="input py-1.5 text-xs font-mono"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-[#737373] mb-1">Kategorik Faktör B (2-Yönlü MANOVA)</label>
                <input
                  type="text"
                  value={factorB}
                  onChange={e => setFactorB(e.target.value)}
                  className="input py-1.5 text-xs font-mono"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-[#737373] mb-1">Sürekli Değişkenler (virgülle)</label>
                <input
                  type="text"
                  value={contVars}
                  onChange={e => setContVars(e.target.value)}
                  className="input py-1.5 text-xs font-mono"
                />
              </div>
            </div>
          </div>

          {/* Generated Output Panel */}
          <div className="card p-5 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setOutputTab('r-code')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                    outputTab === 'r-code' ? 'bg-[#191919] text-white' : 'bg-[#f5f5f2] text-[#737373]'
                  }`}
                >
                  Hazır 6-Yöntem R Scripti (.R)
                </button>
                <button
                  type="button"
                  onClick={() => setOutputTab('report-md')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                    outputTab === 'report-md' ? 'bg-[#191919] text-white' : 'bg-[#f5f5f2] text-[#737373]'
                  }`}
                >
                  Rapor Taslağı (Markdown)
                </button>
              </div>

              <CopyButton
                text={outputTab === 'r-code' ? generatedRCode : generatedReportMd}
                label={outputTab === 'r-code' ? 'R Scriptini Kopyala' : 'Rapor Taslağını Kopyala'}
              />
            </div>

            <pre className="p-4 rounded-xl bg-[#191919] text-[#f5f5f2] text-xs font-mono overflow-x-auto max-h-[540px] leading-relaxed">
              <code>{outputTab === 'r-code' ? generatedRCode : generatedReportMd}</code>
            </pre>
          </div>
        </div>
      )}

    </div>
  );
}
