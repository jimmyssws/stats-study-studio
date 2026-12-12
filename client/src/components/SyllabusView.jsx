import React, { useState } from 'react';
import { COURSES } from '../data/courses';
import {
  BookOpen, ChevronRight, ChevronDown, ChevronUp,
  Clock, User, Award, Globe, PenTool, X
} from 'lucide-react';

/* ─── Palette (kopyalandı courses.js renk mantığından) ─── */
const PALETTE = {
  IST401:  { dot: '#125b48', light: '#f0fdf4', text: '#14532d', border: '#bbf7d0' },
  IST301:  { dot: '#2563eb', light: '#eff6ff', text: '#1e40af', border: '#bfdbfe' },
  IST403:  { dot: '#7c3aed', light: '#faf5ff', text: '#5b21b6', border: '#ddd6fe' },
  IST333:  { dot: '#d97706', light: '#fffbeb', text: '#92400e', border: '#fde68a' },
  IST331:  { dot: '#059669', light: '#f0fdfa', text: '#065f46', border: '#a7f3d0' },
  IST345:  { dot: '#dc2626', light: '#fef2f2', text: '#991b1b', border: '#fecaca' },
  ODB293S: { dot: '#4f46e5', light: '#eef2ff', text: '#3730a3', border: '#c7d2fe' },
};

/* ─── Course Card (collapsed list view) ─── */
function CourseCard({ course, onSelect }) {
  const p = PALETTE[course.id] || { dot: '#737373', light: '#f5f5f2', text: '#737373', border: '#e8e8e5' };
  return (
    <button
      onClick={() => onSelect(course)}
      className="w-full text-left card card-body group hover:shadow-sm transition-all"
    >
      <div className="flex items-start gap-3">
        <span
          className="w-2.5 h-2.5 rounded-full shrink-0 mt-1"
          style={{ backgroundColor: p.dot }}
        />
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono font-bold text-xs text-[#191919]">{course.code}</span>
            <div className="flex items-center gap-2 text-[11px] text-[#737373]">
              <span
                className="pill"
                style={{ backgroundColor: p.light, color: p.text }}
              >
                {course.type}
              </span>
              <span className="pill bg-[#f0f0ed] text-[#737373]">{course.ects} AKTS</span>
            </div>
          </div>
          <h3 className="font-semibold text-sm text-[#191919] mt-1 leading-snug">{course.name}</h3>
          <div className="flex items-center gap-3 mt-1.5 text-[11px] text-[#737373]">
            <span className="flex items-center gap-1">
              <User className="w-3 h-3" />
              {course.instructor}
            </span>
            <span className="flex items-center gap-1">
              <Clock className="w-3 h-3" />
              {course.slots.map(s => `${s.day.slice(0,3)} ${s.start}`).join(' · ')}
            </span>
          </div>

          {/* Topic pills */}
          <div className="mt-2.5 flex flex-wrap gap-1">
            {course.topics.slice(0, 4).map((t, i) => (
              <span
                key={i}
                className="pill text-[10px]"
                style={{ backgroundColor: p.light, color: p.text }}
              >
                {t}
              </span>
            ))}
            {course.topics.length > 4 && (
              <span className="pill bg-[#f0f0ed] text-[#737373] text-[10px]">
                +{course.topics.length - 4} konu
              </span>
            )}
          </div>
        </div>
        <ChevronRight className="w-4 h-4 text-[#737373] shrink-0 mt-1 group-hover:text-[#191919] transition-colors" />
      </div>
    </button>
  );
}

/* ─── Detail Modal / Panel ─── */
function CourseDetail({ course, onClose, onNote }) {
  const [tab, setTab] = useState('syllabus'); // 'syllabus' | 'weekly' | 'refs'
  const p = PALETTE[course.id] || { dot: '#737373', light: '#f5f5f2', text: '#737373', border: '#e8e8e5' };

  const tabs = [
    { id: 'syllabus', label: 'Müfredat Konuları' },
    { id: 'weekly',   label: 'Haftalık Plan' },
    { id: 'refs',     label: 'Kaynaklar' },
  ];

  // Current week estimation (semester started ~Sep 29)
  const semesterStart = new Date('2026-09-29');
  const now = new Date();
  const weeksPassed = Math.max(0, Math.floor((now - semesterStart) / (7 * 24 * 60 * 60 * 1000)));
  const currentWeek = Math.min(weeksPassed + 1, 14);

  return (
    <div className="modal-overlay">
      <div className="modal-panel">

        {/* Header */}
        <div
          className="px-6 py-5 border-b border-[#f0f0ed]"
          style={{ borderLeftWidth: 4, borderLeftColor: p.dot }}
        >
          <div className="flex items-start justify-between gap-3">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="font-mono font-bold text-xs" style={{ color: p.dot }}>{course.code}</span>
                <span
                  className="pill text-[10px]"
                  style={{ backgroundColor: p.light, color: p.text }}
                >
                  {course.type}
                </span>
                <span className="pill bg-[#f0f0ed] text-[#737373] text-[10px]">{course.ects} AKTS</span>
              </div>
              <h2 className="font-semibold text-base text-[#191919] leading-snug">{course.name}</h2>
              <p className="text-[11px] text-[#737373] italic mt-0.5">{course.nameEn}</p>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-2 text-[11px] text-[#737373]">
                <span className="flex items-center gap-1"><User className="w-3 h-3" />{course.instructor}</span>
                <span className="flex items-center gap-1"><Globe className="w-3 h-3" />{course.lang}</span>
                {course.slots.map((s, i) => (
                  <span key={i} className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />{s.day} {s.start}–{s.end} · {s.room}
                  </span>
                ))}
              </div>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                onClick={() => onNote(course.id)}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#191919] hover:bg-[#333] text-white text-[11px] font-medium transition-all"
              >
                <PenTool className="w-3 h-3" />
                Not Al
              </button>
              <button
                onClick={onClose}
                className="p-1.5 rounded-lg hover:bg-[#f0f0ed] text-[#737373] hover:text-[#191919] transition-all"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Course aim */}
          {course.aim && (
            <p className="text-xs text-[#737373] mt-3 leading-relaxed border-l-2 pl-3" style={{ borderColor: p.border }}>
              {course.aim}
            </p>
          )}
        </div>

        {/* Tabs */}
        <div className="flex border-b border-[#f0f0ed] px-6 gap-1 shrink-0">
          {tabs.map(t => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`tab-btn ${tab === t.id ? 'active' : ''}`}
              style={tab === t.id ? { '--tw-text-opacity': 1 } : {}}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="overflow-y-auto flex-1 px-6 py-4">

          {/* Syllabus tab */}
          {tab === 'syllabus' && (
            <div className="space-y-1.5 animate-fadeIn">
              {course.topics.map((topic, i) => (
                <div
                  key={i}
                  className="flex items-start gap-3 py-2 border-b border-[#f8f7f4] last:border-0"
                >
                  <span
                    className="w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-mono font-bold shrink-0 mt-0.5"
                    style={{ backgroundColor: p.light, color: p.text }}
                  >
                    {i + 1}
                  </span>
                  <span className="text-sm text-[#191919]">{topic}</span>
                </div>
              ))}
            </div>
          )}

          {/* Weekly plan tab */}
          {tab === 'weekly' && (
            <div className="space-y-1 animate-fadeIn">
              {course.weeklyPlan?.map((row) => {
                const isPast    = row.week < currentWeek;
                const isCurrent = row.week === currentWeek;
                const isExam    = row.topic.toLowerCase().includes('sınav');
                return (
                  <div
                    key={row.week}
                    className={`flex items-start gap-3 py-2.5 border-b border-[#f8f7f4] last:border-0 rounded-lg px-2 transition-colors ${
                      isCurrent ? 'bg-[#fbfbfa]' : ''
                    }`}
                  >
                    {/* Week badge */}
                    <span
                      className={`w-7 h-7 rounded-full flex items-center justify-center text-[11px] font-mono font-bold shrink-0 ${
                        isCurrent
                          ? 'bg-[#191919] text-white'
                          : isPast
                          ? 'bg-[#f0f0ed] text-[#aaa]'
                          : 'text-[11px]'
                      }`}
                      style={!isCurrent && !isPast ? { backgroundColor: p.light, color: p.text } : {}}
                    >
                      {row.week}
                    </span>

                    <div className="flex-1 min-w-0">
                      <span className={`text-sm ${isPast ? 'text-[#aaa] line-through' : 'text-[#191919]'} ${isCurrent ? 'font-medium' : ''}`}>
                        {row.topic}
                      </span>
                      {isCurrent && (
                        <span className="ml-2 pill bg-[#191919] text-white text-[10px]">bu hafta</span>
                      )}
                      {isExam && !isPast && (
                        <span className="ml-2 pill text-[10px]" style={{ backgroundColor: p.light, color: p.text }}>📝 sınav</span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* References tab */}
          {tab === 'refs' && (
            <div className="space-y-2 animate-fadeIn">
              {course.references?.map((ref, i) => (
                <div key={i} className="flex items-start gap-3 py-2 border-b border-[#f8f7f4] last:border-0">
                  <span
                    className="w-5 h-5 rounded flex items-center justify-center text-[10px] font-mono font-bold shrink-0 mt-0.5"
                    style={{ backgroundColor: p.light, color: p.text }}
                  >
                    {i + 1}
                  </span>
                  <span className="text-sm text-[#191919]">{ref}</span>
                </div>
              ))}
            </div>
          )}

        </div>
      </div>
    </div>
  );
}

/* ─── Main Component ─── */
export default function SyllabusView({ onStartNote }) {
  const [selected, setSelected] = useState(null);

  return (
    <div className="space-y-4 animate-fadeIn">

      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="section-heading">
            <BookOpen className="w-4 h-4" />
            Ders Müfredatları
          </h2>
          <p className="text-xs text-[#737373] mt-0.5">
            MSGSÜİstatistik Bölümü · 2026–2027 Güz · Resmi ders bilgi formlarından
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="pill bg-[#f0f0ed] text-[#737373] text-[10px]">7 ders</span>
          <a
            href="https://msgsu.edu.tr/wp-content/uploads/2022/07/istatistik.pdf"
            target="_blank"
            rel="noreferrer"
            className="pill bg-[#f0f0ed] text-[#737373] text-[10px] hover:text-[#191919] transition-colors"
          >
            PDF Kaynak ↗
          </a>
        </div>
      </div>

      {/* Legend */}
      <div className="flex flex-wrap gap-2 text-[11px] text-[#737373]">
        {[
          { label: 'Zorunlu', color: '#191919' },
          { label: 'Seçmeli', color: '#737373' },
          { label: 'Serbest Seçmeli', color: '#a8a395' },
        ].map(l => (
          <span key={l.label} className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full" style={{ backgroundColor: l.color }} />
            {l.label}
          </span>
        ))}
      </div>

      {/* Course cards */}
      <div className="space-y-2.5 stagger-children">
        {COURSES.map(course => (
          <div key={course.id} className="animate-fadeIn">
            <CourseCard course={course} onSelect={setSelected} />
          </div>
        ))}
      </div>

      {/* Detail Modal */}
      {selected && (
        <CourseDetail
          course={selected}
          onClose={() => setSelected(null)}
          onNote={(id) => {
            setSelected(null);
            onStartNote(id);
          }}
        />
      )}

    </div>
  );
}
