import React from 'react';
import { Calendar, PenTool, HelpCircle, BookOpen, GraduationCap, Layers, Award, Timer, Library, FolderKanban } from 'lucide-react';

export default function Navbar({ activeTab, setActiveTab }) {
  const tabs = [
    { id: 'study',      label: 'Konu Çalış (PDF)', icon: Library },
    { id: 'formula',    label: 'Sınav Kağıdı',     icon: BookOpen },
    { id: 'project',    label: 'Proje & R Lab',    icon: FolderKanban },
    { id: 'exams',      label: 'Çıkmış Sorular',   icon: HelpCircle },
    { id: 'courses',    label: 'Program',          icon: Calendar },
    { id: 'notes',      label: 'Not Stüdyosu',     icon: PenTool },
    { id: 'flashcards', label: 'Kart Tekrarı',     icon: Layers },
    { id: 'quiz',       label: 'Sınav Çöz',        icon: Award },
    { id: 'syllabus',   label: 'Müfredat',         icon: GraduationCap },
    { id: 'focus',      label: 'Odak',             icon: Timer },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#e8e8e5] no-print">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-4">

        {/* Brand */}
        <button
          onClick={() => setActiveTab('study')}
          className="flex items-center gap-2.5 shrink-0 group"
        >
          <div className="w-7 h-7 rounded-lg bg-[#191919] text-white flex items-center justify-center text-xs font-bold tracking-tight transition-transform group-hover:scale-105">
            Y
          </div>
          <div className="leading-tight hidden sm:block">
            <span className="block font-semibold text-sm text-[#191919]">Ders Çalışma Alanı</span>
            <span className="block text-[11px] text-[#737373]">MSGSÜ İstatistik · Son Sınıf</span>
          </div>
        </button>

        {/* Navigation Tabs */}
        <nav className="flex items-center gap-0.5 overflow-x-auto no-scrollbar">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`tab-btn ${isActive ? 'active' : ''}`}
              >
                <Icon className="w-3.5 h-3.5 shrink-0" />
                <span className="hidden sm:inline">{tab.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Status */}
        <div className="hidden md:flex items-center gap-1.5 text-[11px] text-[#737373] shrink-0">
          <span className="live-dot" />
          <span>Obsidian</span>
        </div>

      </div>
    </header>
  );
}
