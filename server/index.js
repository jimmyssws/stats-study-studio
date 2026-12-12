const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
const courses = require('./courses.json');
const { processLectureNotes, transcribeHandwrittenImage, extractQuestionArchetypes } = require('./processor');

const app = express();
const os = require('os');
const isWin = os.platform() === 'win32';
const PORT = process.env.DERS_PORT || (isWin ? 3333 : (process.env.PORT || 3333));
const VAULT_PATH = process.env.VAULT_PATH || path.join(__dirname, 'sample_vault');
const STATS_FILE = path.join(__dirname, 'stats.json');

app.use(cors());
app.use(express.json({ limit: '10mb' }));

// İstatistikleri yükle veya başlat
function getStats() {
  if (fs.existsSync(STATS_FILE)) {
    try {
      return JSON.parse(fs.readFileSync(STATS_FILE, 'utf-8'));
    } catch (e) {
      console.error('Stats read error:', e);
    }
  }
  return {
    streakDays: 4,
    totalMinutesFocused: 180,
    totalCardsReviewed: 42,
    processedNotesCount: 0,
    lastActiveDate: new Date().toISOString().split('T')[0]
  };
}

function saveStats(stats) {
  try {
    fs.writeFileSync(STATS_FILE, JSON.stringify(stats, null, 2), 'utf-8');
  } catch (e) {
    console.error('Stats save error:', e);
  }
}

// 1. Tüm Dersleri Listele
app.get('/api/courses', (req, res) => {
  res.json({ success: true, courses });
});

// 2. Bugünün Derslerini Getir
app.get('/api/schedule/today', (req, res) => {
  const dayNames = ['Pazar', 'Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi'];
  const todayIndex = new Date().getDay();
  const todayName = dayNames[todayIndex];

  const todayClasses = [];
  courses.forEach(c => {
    c.slots.forEach(slot => {
      if (slot.dayIndex === todayIndex) {
        todayClasses.push({
          courseId: c.id,
          courseCode: c.code,
          courseName: c.name,
          instructor: c.instructor,
          color: c.color,
          bgLight: c.bgLight,
          ...slot
        });
      }
    });
  });

  // Saate göre sırala
  todayClasses.sort((a, b) => a.start.localeCompare(b.start));

  res.json({
    success: true,
    dayName: todayName,
    dayIndex: todayIndex,
    classes: todayClasses
  });
});

// 3. Ham Notu Analiz Et ve Çalışma Materyaline Dönüştür
app.post('/api/notes/process', (req, res) => {
  const { courseId, title, rawText } = req.body;

  if (!rawText || !rawText.trim()) {
    return res.status(400).json({ success: false, error: 'Ders notu metni boş olamaz.' });
  }

  const result = processLectureNotes({ courseId, title, rawText, courses });

  // İstatistik güncelle
  const stats = getStats();
  stats.processedNotesCount = (stats.processedNotesCount || 0) + 1;
  saveStats(stats);

  res.json(result);
});

// 3.1. Multimodal El Yazısı / Tahta Notu OCR
app.post('/api/notes/ocr', async (req, res) => {
  const { imageBase64, mimeType } = req.body;
  if (!imageBase64) {
    return res.status(400).json({ success: false, error: 'Görsel verisi bulunamadı.' });
  }
  const result = await transcribeHandwrittenImage({ base64Data: imageBase64, mimeType });
  res.json(result);
});

// 3.2. Çıkmış Soruları Kaydet
app.post('/api/exams/save', (req, res) => {
  const { courseId, examYear, term, questionType, content, solution } = req.body;
  const course = courses.find(c => c.id === courseId) || courses[0];
  const dateStr = new Date().toISOString().split('T')[0];
  const title = `${examYear || '2025'}_${term || 'Vize'}_${questionType || 'Soru'}`.replace(/[\/\\?%*:|"<>]/g, '_');
  const fileName = `${title}.md`;

  const mdContent = `---
ders: "${course.code} - ${course.name}"
yil: "${examYear || 'Belirtilmedi'}"
donem: "${term || 'Vize'}"
soru_tipi: "${questionType || 'Genel'}"
tarih: ${dateStr}
etiketler:
  - cikmis-soru
  - ${course.code.toLowerCase()}
---

# 🎯 ${course.code}: Çıkmış Soru (${examYear || ''} ${term || ''})

> [!abstract] Soru Künyesi
> - **Ders:** [[${course.obsidianFolder}/00_Ders_Plani|${course.code} - ${course.name}]]
> - **Soru Tipi:** ${questionType || 'Klasik / Sayısal'}
> - **Öğretim Görevlisi:** ${course.instructor}

---

## ❓ Çıkmış Soru Metni
${content}

---

## 💡 Çözüm Adımları & Püf Noktaları
${solution || 'Henüz çözüm girilmedi.'}
`;

  // Local backup
  const localDir = path.join(__dirname, '../saved_exams', course.code);
  try {
    if (!fs.existsSync(localDir)) fs.mkdirSync(localDir, { recursive: true });
    fs.writeFileSync(path.join(localDir, fileName), mdContent, 'utf-8');
  } catch (e) {}

  // Obsidian
  const obsDir = path.join(VAULT_PATH, course.obsidianFolder, 'Cikmis_Sorular');
  try {
    if (!fs.existsSync(obsDir)) fs.mkdirSync(obsDir, { recursive: true });
    fs.writeFileSync(path.join(obsDir, fileName), mdContent, 'utf-8');
  } catch (e) {}

  res.json({ success: true, message: 'Çıkmış soru kaydedildi.', fileName });
});

// 3.3. Çıkmış Soruları Listele
app.get('/api/exams/list', (req, res) => {
  const examList = [];
  courses.forEach(c => {
    const obsDir = path.join(VAULT_PATH, c.obsidianFolder, 'Cikmis_Sorular');
    const localDir = path.join(__dirname, '../saved_exams', c.code);
    const targetDir = fs.existsSync(obsDir) ? obsDir : fs.existsSync(localDir) ? localDir : null;
    if (targetDir) {
      try {
        const files = fs.readdirSync(targetDir).filter(f => f.endsWith('.md'));
        files.forEach(f => {
          const content = fs.readFileSync(path.join(targetDir, f), 'utf-8');
          examList.push({
            courseCode: c.code,
            courseName: c.name,
            fileName: f,
            content
          });
        });
      } catch (e) {}
    }
  });
  res.json({ success: true, exams: examList });
});

// 4. Doğrudan Obsidian Kasasına Kaydet (Çift Yedekli)
app.post('/api/obsidian/save', (req, res) => {
  const { courseId, title, markdownContent } = req.body;

  const course = courses.find(c => c.id === courseId) || courses[0];
  const safeTitle = (title || 'Ders_Notu')
    .replace(/[\/\\?%*:|"<>]/g, '_')
    .trim();
  const dateStr = new Date().toISOString().split('T')[0];
  const fileName = `${dateStr}_${safeTitle}.md`;

  // 1. Proje içi yerel yedekleme
  const localDir = path.join(__dirname, '../saved_notes', course.code);
  let localSaved = false;
  let localPath = '';
  try {
    if (!fs.existsSync(localDir)) {
      fs.mkdirSync(localDir, { recursive: true });
    }
    localPath = path.join(localDir, fileName);
    fs.writeFileSync(localPath, markdownContent, 'utf-8');
    localSaved = true;
  } catch (err) {
    console.error('Local backup save error:', err);
  }

  // 2. Obsidian Kasasına Yazma
  const targetDir = path.join(VAULT_PATH, course.obsidianFolder, 'Notlar');
  try {
    if (!fs.existsSync(targetDir)) {
      fs.mkdirSync(targetDir, { recursive: true });
    }
    const fullPath = path.join(targetDir, fileName);
    fs.writeFileSync(fullPath, markdownContent, 'utf-8');

    return res.json({
      success: true,
      message: 'Not Obsidian kasasına başarıyla kaydedildi!',
      filePath: fullPath,
      localPath,
      fileName
    });
  } catch (error) {
    console.warn('Obsidian direct write warning:', error.message);
    if (localSaved) {
      return res.json({
        success: true,
        message: 'Not proje arşivine kaydedildi (Obsidian yetkisi için terminalden npm start çalıştırılabilir).',
        filePath: localPath,
        fileName
      });
    }
    return res.status(500).json({ success: false, error: error.message });
  }
});

// 5. Obsidian Kasasındaki Ders Notlarını Listele
app.get('/api/obsidian/notes', (req, res) => {
  const notesList = [];

  courses.forEach(c => {
    const notlarDir = path.join(VAULT_PATH, c.obsidianFolder, 'Notlar');
    if (fs.existsSync(notlarDir)) {
      try {
        const files = fs.readdirSync(notlarDir).filter(f => f.endsWith('.md'));
        files.forEach(f => {
          const stats = fs.statSync(path.join(notlarDir, f));
          notesList.push({
            courseCode: c.code,
            courseName: c.name,
            fileName: f,
            modifiedAt: stats.mtime,
            filePath: path.join(notlarDir, f)
          });
        });
      } catch (e) {
        console.error(`Error reading ${notlarDir}:`, e);
      }
    }
  });

  res.json({ success: true, notes: notesList });
});

function safeReadFile(primaryPath, fallbackPath) {
  try {
    if (fs.existsSync(primaryPath)) {
      return fs.readFileSync(primaryPath, 'utf-8');
    }
  } catch (e) {
    // EPERM or access error, fallback
  }
  try {
    if (fallbackPath && fs.existsSync(fallbackPath)) {
      return fs.readFileSync(fallbackPath, 'utf-8');
    }
  } catch (err) {}
  return null;
}

// 6. Obsidian İngilizce ve SQL Dosyalarını Çekip Flashcard Destesi Yap
app.get('/api/vault/decks', (req, res) => {
  const decks = [];

  // İngilizce Kelimeler
  const englishContent = safeReadFile(
    path.join(VAULT_PATH, 'İngilizce Kelimeler.md'),
    path.join(__dirname, 'vault_cache', 'İngilizce Kelimeler.md')
  );

  if (englishContent) {
    try {
      const lines = englishContent.split('\n').filter(l => l.includes('='));
      const cards = lines.map((line, idx) => {
        const parts = line.split('=').map(p => p.trim());
        return {
          id: `eng_${idx}`,
          question: parts[0],
          answer: parts.slice(1).join(' = '),
          topic: 'YDS & İngilizce Kelimeler',
          difficulty: 'Orta'
        };
      });
      decks.push({
        id: 'english-vocab',
        name: 'YDS & Akademik İngilizce',
        count: cards.length,
        cards
      });
    } catch (e) {
      console.error('Error parsing English vocab:', e);
    }
  }

  // SQL Notları
  const sqlContent = safeReadFile(
    path.join(VAULT_PATH, 'SQL Notları.md'),
    path.join(__dirname, 'vault_cache', 'SQL Notları.md')
  );

  if (sqlContent) {
    try {
      const cards = [];
      const sections = sqlContent.split('### ').filter(s => s.trim());
      sections.forEach((sec, idx) => {
        const firstLine = sec.split('\n')[0].trim();
        const rest = sec.split('\n').slice(1).join('\n').trim();
        if (firstLine && rest) {
          cards.push({
            id: `sql_${idx}`,
            question: `SQL: ${firstLine} komutu ne işe yarar ve nasıl kullanılır?`,
            answer: rest.slice(0, 300),
            topic: 'SQL & Veri Tabanı',
            difficulty: 'Orta'
          });
        }
      });
      decks.push({
        id: 'sql-notes',
        name: 'SQL & Veri Tabanı Notları',
        count: cards.length,
        cards
      });
    } catch (e) {
      console.error('Error reading SQL notes:', e);
    }
  }

  res.json({ success: true, decks });
});

// 7. Kullanıcı İstatistikleri & Çalışma Verileri
app.get('/api/stats', (req, res) => {
  res.json({ success: true, stats: getStats() });
});

app.post('/api/stats/update', (req, res) => {
  const current = getStats();
  const updated = { ...current, ...req.body };
  saveStats(updated);
  res.json({ success: true, stats: updated });
});

// Static frontend files (if client/dist exists)
const clientDist = path.join(__dirname, '../client/dist');
if (fs.existsSync(clientDist)) {
  app.use(express.static(clientDist));
  app.get('*', (req, res) => {
    if (!req.path.startsWith('/api')) {
      res.sendFile(path.join(clientDist, 'index.html'));
    }
  });
}

app.listen(PORT, () => {
  console.log(`🚀 Study Studio Backend running on http://localhost:${PORT}`);
  console.log(`📁 Connected to Obsidian Vault at: ${VAULT_PATH}`);
});

