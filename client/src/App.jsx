import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import StudyAreaView from './components/StudyAreaView';
import CourseScheduleView from './components/CourseScheduleView';
import NoteStudioView from './components/NoteStudioView';
import PastExamsView from './components/PastExamsView';
import ProjectStudioView from './components/ProjectStudioView';
import FormulaSheet from './components/FormulaSheet';
import SyllabusView from './components/SyllabusView';
import FlashcardArena from './components/FlashcardArena';
import ExamSimulator from './components/ExamSimulator';
import FocusTimer from './components/FocusTimer';
import { IST401_TOPICS, CHEATSHEET_PRESETS } from './data/ist401StudyData';

function getInitialCheatsheet() {
  try {
    const saved = localStorage.getItem('ist401_cheatsheet_items');
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch {}

  const defaultPreset = CHEATSHEET_PRESETS[0];
  const initial = [];
  IST401_TOPICS.forEach(t => {
    t.formulas.forEach(f => {
      if (defaultPreset.formulaIds.includes(f.id)) {
        initial.push({
          id: f.id,
          topicTitle: t.group || t.chapter,
          label: f.label,
          latex: f.latex,
          note: f.note
        });
      }
    });
  });
  return initial;
}

export default function App() {
  const [activeTab, setActiveTab] = useState('study');
  const [selectedCourseId, setSelectedCourseId] = useState('IST401');
  const [cheatsheetItems, setCheatsheetItems] = useState(getInitialCheatsheet);

  useEffect(() => {
    try {
      localStorage.setItem('ist401_cheatsheet_items', JSON.stringify(cheatsheetItems));
    } catch {}
  }, [cheatsheetItems]);

  const handleToggleCheatsheetItem = (item) => {
    setCheatsheetItems(prev => {
      const exists = prev.some(x => x.id === item.id);
      if (exists) {
        return prev.filter(x => x.id !== item.id);
      }
      return [...prev, item];
    });
  };

  const handleAddMultipleToCheatsheet = (items) => {
    setCheatsheetItems(prev => {
      const existingIds = new Set(prev.map(x => x.id));
      const toAdd = items.filter(x => !existingIds.has(x.id));
      return [...prev, ...toAdd];
    });
  };

  const handleStartNote = (courseId) => {
    setSelectedCourseId(courseId || 'IST401');
    setActiveTab('notes');
  };

  return (
    <div className="min-h-screen flex flex-col" style={{ background: 'var(--paper)' }}>

      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />

      <main className="flex-1 w-full max-w-5xl mx-auto px-4 sm:px-6 py-7 print:max-w-none print:p-0">
        {activeTab === 'study' && (
          <StudyAreaView
            cheatsheetItems={cheatsheetItems}
            onToggleCheatsheetItem={handleToggleCheatsheetItem}
            onAddMultipleToCheatsheet={handleAddMultipleToCheatsheet}
            onGoToCheatsheet={() => setActiveTab('formula')}
            onStartNote={handleStartNote}
          />
        )}
        {activeTab === 'courses'    && <CourseScheduleView onStartNote={handleStartNote} />}
        {activeTab === 'notes'      && <NoteStudioView initialCourseId={selectedCourseId} />}
        {activeTab === 'flashcards' && <FlashcardArena />}
        {activeTab === 'quiz'       && <ExamSimulator />}
        {activeTab === 'focus'      && <FocusTimer />}
        {activeTab === 'exams'      && <PastExamsView />}
        {activeTab === 'project'    && <ProjectStudioView />}
        {activeTab === 'formula'    && (
          <FormulaSheet
            cheatsheetItems={cheatsheetItems}
            setCheatsheetItems={setCheatsheetItems}
            onToggleCheatsheetItem={handleToggleCheatsheetItem}
          />
        )}
        {activeTab === 'syllabus'   && <SyllabusView onStartNote={handleStartNote} />}
      </main>

      <footer className="no-print" style={{ borderTop: '1px solid var(--border)', background: '#fff', padding: '12px 0' }}>
        <div
          className="max-w-5xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-2"
          style={{ fontSize: 11, color: 'var(--muted)' }}
        >
          <div className="flex items-center gap-2">
            <span style={{ fontWeight: 600, color: 'var(--ink)', fontSize: 12 }}>Ders Çalışma Alanı</span>
            <span>·</span>
            <span>Yusuf Ali Karpuz</span>
          </div>
          <div className="flex items-center gap-3">
            <span>MSGSÜ İstatistik 2026–2027 Güz</span>
            <span>·</span>
            <span>
              Kasa:{' '}
              <code style={{ fontSize: 10, background: 'var(--hover)', padding: '1px 5px', borderRadius: 4 }}>
                sample_vault
              </code>
            </span>
          </div>
        </div>
      </footer>

    </div>
  );
}
