import React, { useState, useEffect } from 'react';
import { COURSES } from '../data/courses';
import { Clock, MapPin, User, ChevronRight, PenTool, CalendarDays, Timer } from 'lucide-react';

/* ────────── helpers ────────── */
function toMinutes(hhmm) {
  const [h, m] = hhmm.split(':').map(Number);
  return h * 60 + m;
}

function fmtDuration(mins) {
  if (mins <= 0) return null;
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  if (h > 0 && m > 0) return `${h} sa ${m} dk`;
  if (h > 0) return `${h} sa`;
  return `${m} dk`;
}

function useNow() {
  const [now, setNow] = useState(new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 30_000); // 30 sn
    return () => clearInterval(id);
  }, []);
  return now;
}

/* Her ders slotu için durum hesapla */
function slotStatus(slot, nowMins) {
  const start = toMinutes(slot.start);
  const end   = toMinutes(slot.end);
  if (nowMins < start) return { state: 'upcoming', diffMins: start - nowMins };
  if (nowMins >= start && nowMins <= end) {
    const elapsed  = nowMins - start;
    const total    = end - start;
    return { state: 'active', elapsed, total, remaining: end - nowMins };
  }
  return { state: 'done' };
}

/* Renk paleti indexe göre (courses.js'deki color değeri kullanılıyor) */
const COLORS = {
  IST401:  { dot: '#125b48', light: '#f0fdf4', text: '#14532d' },
  IST301:  { dot: '#2563eb', light: '#eff6ff', text: '#1e40af' },
  IST403:  { dot: '#7c3aed', light: '#faf5ff', text: '#5b21b6' },
  IST333:  { dot: '#d97706', light: '#fffbeb', text: '#92400e' },
  IST331:  { dot: '#059669', light: '#f0fdfa', text: '#065f46' },
  IST345:  { dot: '#dc2626', light: '#fef2f2', text: '#991b1b' },
  ODB293S: { dot: '#4f46e5', light: '#eef2ff', text: '#3730a3' },
};

/* ────────── component ────────── */
export default function CourseScheduleView({ onStartNote }) {
  const daysOfWeek = ['Pazar', 'Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi'];
  const now             = useNow();
  const currentDayIndex = now.getDay();
  const currentDayName  = daysOfWeek[currentDayIndex];
  const nowMins         = now.getHours() * 60 + now.getMinutes();

  /* Bugünün dersleri */
  const todayClasses = [];
  COURSES.forEach(course => {
    course.slots.forEach(slot => {
      if (slot.dayIndex === currentDayIndex) {
        const status = slotStatus(slot, nowMins);
        todayClasses.push({ ...slot, course, status });
      }
    });
  });
  todayClasses.sort((a, b) => a.start.localeCompare(b.start));

  const activeClass   = todayClasses.find(c => c.status.state === 'active');
  const upcomingFirst = todayClasses.find(c => c.status.state === 'upcoming');

  return (
    <div className="space-y-6 animate-fadeIn">

      {/* ── Hero: Aktif / Yaklaşan Ders ── */}
      {(activeClass || upcomingFirst) && (
        <div className={activeClass ? 'hero-dark' : 'card card-body'}>
          {activeClass ? (
            <ActiveClassCard item={activeClass} onNote={onStartNote} />
          ) : (
            <UpcomingClassCard item={upcomingFirst} onNote={onStartNote} />
          )}
        </div>
      )}

      {/* ── Bugünün Tüm Dersleri ── */}
      <div className="card">
        <div className="card-body pb-0">
          <div className="flex items-center justify-between mb-4">
            <h2 className="section-heading">
              <CalendarDays className="w-4 h-4" />
              {currentDayName} — {now.toLocaleDateString('tr-TR', { day: 'numeric', month: 'long' })}
            </h2>
            <span className="text-xs text-[#737373]">
              {todayClasses.length > 0 ? `${todayClasses.length} ders` : 'Boş gün'}
            </span>
          </div>

          {todayClasses.length > 0 ? (
            <div className="space-y-2 pb-4 stagger-children">
              {todayClasses.map((item, idx) => {
                const palette = COLORS[item.course.id] || { dot: '#737373', light: '#f5f5f2', text: '#737373' };
                const isDone     = item.status.state === 'done';
                const isActive   = item.status.state === 'active';
                const isUpcoming = item.status.state === 'upcoming';
                return (
                  <div
                    key={idx}
                    className={`animate-fadeIn flex items-center gap-3 p-3 rounded-xl border transition-all ${
                      isActive
                        ? 'border-[#191919] bg-[#fbfbfa]'
                        : isDone
                        ? 'border-[#f0f0ed] opacity-50'
                        : 'border-[#e8e8e5] hover:border-[#c8c8c4]'
                    }`}
                  >
                    {/* Renk noktası */}
                    <span
                      className="w-2.5 h-2.5 rounded-full shrink-0"
                      style={{ backgroundColor: isActive ? palette.dot : isDone ? '#d4d0c5' : palette.dot }}
                    />

                    {/* Bilgi */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-mono font-semibold text-xs text-[#191919]">{item.course.code}</span>
                        <span className="text-xs text-[#191919] truncate">{item.course.name}</span>
                        {isActive && (
                          <span className="pill bg-[#191919] text-white text-[10px]">Şu an</span>
                        )}
                      </div>
                      <div className="flex flex-wrap items-center gap-x-3 mt-0.5 text-[11px] text-[#737373]">
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {item.start} – {item.end}
                        </span>
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3 h-3" />
                          {item.room}
                        </span>
                        {isActive && item.status.remaining != null && (
                          <span className="flex items-center gap-1 text-[#191919] font-medium">
                            <Timer className="w-3 h-3" />
                            {fmtDuration(item.status.remaining)} kaldı
                          </span>
                        )}
                        {isUpcoming && (
                          <span className="flex items-center gap-1 font-medium" style={{ color: palette.dot }}>
                            <Timer className="w-3 h-3" />
                            {fmtDuration(item.status.diffMins)} sonra
                          </span>
                        )}
                      </div>
                      {/* Progress bar for active */}
                      {isActive && (
                        <div className="progress-bar-track mt-2 w-full">
                          <div
                            className="progress-bar-fill bg-[#191919]"
                            style={{ width: `${Math.min(100, (item.status.elapsed / item.status.total) * 100)}%` }}
                          />
                        </div>
                      )}
                    </div>

                    {/* Note button */}
                    {!isDone && (
                      <button
                        onClick={() => onStartNote(item.course.id)}
                        className="shrink-0 inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#191919] hover:bg-[#333] text-white text-[11px] font-medium transition-all"
                      >
                        <PenTool className="w-3 h-3" />
                        <span className="hidden sm:inline">Not</span>
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          ) : (
            <p className="text-xs text-[#737373] pb-4">Bugün kayıtlı ders yok.</p>
          )}
        </div>
      </div>

      {/* ── Tüm Dersler Grid ── */}
      <div className="space-y-3">
        <h3 className="section-heading">2026–2027 Güz Dönemi (Son Sınıf)</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 stagger-children">
          {COURSES.map(course => {
            const palette = COLORS[course.id] || { dot: '#737373', light: '#f5f5f2', text: '#737373' };
            return (
              <div
                key={course.id}
                className="animate-fadeIn card card-body flex flex-col justify-between gap-3"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span
                        className="w-2 h-2 rounded-full shrink-0 mt-0.5"
                        style={{ backgroundColor: palette.dot }}
                      />
                      <span className="font-mono font-bold text-xs text-[#191919]">{course.code}</span>
                    </div>
                    <span className="text-[11px] text-[#737373] shrink-0">{course.instructor}</span>
                  </div>
                  <h4 className="font-medium text-sm text-[#191919] mt-2 leading-snug">{course.name}</h4>

                  {/* Saatler */}
                  <div className="mt-2.5 space-y-1">
                    {course.slots.map((s, i) => (
                      <div key={i} className="flex items-center justify-between text-[11px] text-[#737373]">
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {s.day} · {s.start}–{s.end}
                        </span>
                        <span className="font-medium text-[#191919]">{s.room}</span>
                      </div>
                    ))}
                  </div>

                  {/* Konular */}
                  <div className="mt-3 flex flex-wrap gap-1">
                    {course.topics.slice(0, 3).map((t, i) => (
                      <span
                        key={i}
                        className="pill text-[10px]"
                        style={{ backgroundColor: palette.light, color: palette.text }}
                      >
                        {t}
                      </span>
                    ))}
                    {course.topics.length > 3 && (
                      <span className="pill bg-[#f0f0ed] text-[#737373] text-[10px]">
                        +{course.topics.length - 3}
                      </span>
                    )}
                  </div>
                </div>

                <div className="divider mb-0" />
                <button
                  onClick={() => onStartNote(course.id)}
                  className="self-end inline-flex items-center gap-1 text-xs font-medium text-[#737373] hover:text-[#191919] transition-colors"
                >
                  Not ekle <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* ── Haftalık Tablo ── */}
      <WeeklyTable />

    </div>
  );
}

/* ── Alt bileşenler ── */

function ActiveClassCard({ item, onNote }) {
  const palette = COLORS[item.course.id] || { dot: '#737373' };
  const pct = Math.min(100, (item.status.elapsed / item.status.total) * 100);
  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2">
        <span className="live-dot" style={{ backgroundColor: '#34d399' }} />
        <span className="text-xs font-medium text-white/70 uppercase tracking-wide">Şu an devam ediyor</span>
      </div>
      <div>
        <span className="font-mono text-xs text-white/50">{item.course.code}</span>
        <h3 className="font-semibold text-base text-white mt-0.5 leading-snug">{item.course.name}</h3>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-1.5 text-xs text-white/60">
          <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{item.start} – {item.end}</span>
          <span className="flex items-center gap-1"><MapPin className="w-3 h-3" />{item.room}</span>
          <span className="flex items-center gap-1 text-white font-medium">
            <Timer className="w-3 h-3" />
            {fmtDuration(item.status.remaining)} kaldı
          </span>
        </div>
      </div>
      {/* Progress */}
      <div className="h-1 bg-white/20 rounded-full overflow-hidden">
        <div className="h-full bg-white rounded-full transition-all duration-1000" style={{ width: `${pct}%` }} />
      </div>
      <div className="flex items-center justify-between">
        <span className="text-[11px] text-white/40">{Math.round(pct)}% tamamlandı</span>
        <button
          onClick={() => onNote(item.course.id)}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white text-[#191919] text-xs font-semibold hover:bg-white/90 transition-all"
        >
          <PenTool className="w-3 h-3" />
          Not Al
        </button>
      </div>
    </div>
  );
}

function UpcomingClassCard({ item, onNote }) {
  const palette = COLORS[item.course.id] || { dot: '#737373', light: '#f5f5f2', text: '#737373' };
  return (
    <div className="flex items-start justify-between gap-4">
      <div>
        <div className="flex items-center gap-2 mb-1">
          <Timer className="w-3.5 h-3.5 text-[#737373]" />
          <span className="text-xs text-[#737373]">Bir sonraki ders</span>
        </div>
        <h3 className="font-semibold text-sm text-[#191919]">{item.course.name}</h3>
        <div className="flex flex-wrap items-center gap-x-3 mt-1 text-[11px] text-[#737373]">
          <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{item.start}</span>
          <span className="flex items-center gap-1"><MapPin className="w-3 h-3" />{item.room}</span>
          <span className="font-semibold" style={{ color: palette.dot }}>
            {fmtDuration(item.status.diffMins)} sonra başlıyor
          </span>
        </div>
      </div>
      <button
        onClick={() => onNote(item.course.id)}
        className="shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#191919] hover:bg-[#333] text-white text-xs font-medium transition-all"
      >
        <PenTool className="w-3 h-3" />
        Not Al
      </button>
    </div>
  );
}

function WeeklyTable() {
  const daysOfWeek = ['Pazar', 'Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi'];
  const todayIndex = new Date().getDay();

  const rows = COURSES
    .flatMap(c => c.slots.map(s => ({ ...s, course: c })))
    .sort((a, b) => a.dayIndex - b.dayIndex || a.start.localeCompare(b.start));

  return (
    <div className="card card-body space-y-3">
      <h3 className="section-heading">
        <CalendarDays className="w-4 h-4" />
        Haftalık Ders Takvimi
      </h3>
      <div className="overflow-x-auto">
        <table className="w-full text-xs text-left">
          <thead>
            <tr className="border-b border-[#e8e8e5] text-[#737373]">
              <th className="py-2 pr-4 font-medium">Gün</th>
              <th className="py-2 px-3 font-medium">Saat</th>
              <th className="py-2 px-3 font-medium">Ders</th>
              <th className="py-2 px-3 font-medium">Derslik</th>
              <th className="py-2 pl-3 font-medium hidden sm:table-cell">Hoca</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#f0f0ed]">
            {rows.map((row, i) => {
              const isToday = row.dayIndex === todayIndex;
              const palette = COLORS[row.course.id];
              return (
                <tr
                  key={i}
                  className={`transition-colors ${isToday ? 'bg-[#fbfbfa]' : 'hover:bg-[#fbfbfa]'}`}
                >
                  <td className="py-2.5 pr-4">
                    <span className={`font-medium ${isToday ? 'text-[#191919]' : 'text-[#737373]'}`}>
                      {row.day}
                    </span>
                    {isToday && (
                      <span className="ml-1.5 pill bg-[#191919] text-white text-[10px] py-0">bugün</span>
                    )}
                  </td>
                  <td className="py-2.5 px-3 font-mono text-[#737373]">{row.start} – {row.end}</td>
                  <td className="py-2.5 px-3">
                    <span className="flex items-center gap-1.5">
                      <span
                        className="w-1.5 h-1.5 rounded-full shrink-0"
                        style={{ backgroundColor: palette?.dot ?? '#737373' }}
                      />
                      <span className="font-medium text-[#191919]">{row.course.code}</span>
                      <span className="text-[#737373] hidden md:inline">– {row.course.name}</span>
                    </span>
                  </td>
                  <td className="py-2.5 px-3 text-[#737373]">{row.room}</td>
                  <td className="py-2.5 pl-3 text-[#737373] hidden sm:table-cell">{row.course.instructor}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
