import React from 'react';
import { COURSES } from '../data/courses';
import { Clock, MapPin, User, ChevronRight, PenTool, Flame, CheckCircle2, Terminal, ArrowUpRight } from 'lucide-react';

export default function Dashboard({ onSelectCourse, onStartNote, onStartFlashcard, stats }) {
  const daysOfWeek = ['Pazar', 'Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi'];
  const todayDate = new Date();
  const currentDayIndex = todayDate.getDay();
  const currentDayName = daysOfWeek[currentDayIndex];

  // Bugünün derslerini bul
  const todayClasses = [];
  COURSES.forEach(course => {
    course.slots.forEach(slot => {
      if (slot.dayIndex === currentDayIndex) {
        todayClasses.push({
          ...slot,
          course
        });
      }
    });
  });
  todayClasses.sort((a, b) => a.start.localeCompare(b.start));

  return (
    <div className="space-y-6 animate-fadeIn">
      
      {/* Console Status Bar */}
      <div className="bg-[#11141a] rounded-xl p-4 sm:p-5 border border-[#262c36] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 rounded-lg bg-[#161b22] border border-[#30363d] flex items-center justify-center text-[#10b981]">
            <Terminal className="w-4 h-4" />
          </div>
          <div>
            <div className="flex items-center space-x-2 font-mono text-xs">
              <span className="text-[#10b981] font-semibold">student@stats:~$</span>
              <span className="text-[#8b949e]">{currentDayName}, {todayDate.toLocaleDateString('tr-TR')}</span>
            </div>
            <p className="text-xs text-[#f0f3f6] font-medium mt-0.5">
              {todayClasses.length > 0 
                ? `Bugün ${todayClasses.length} aktif ders seansı tanımlı.` 
                : 'Bugün dersin bulunmuyor; serbest çalışma ve tekrar modu.'}
            </p>
          </div>
        </div>

        {/* Quick Action Buttons */}
        <div className="flex items-center space-x-2 w-full sm:w-auto">
          <button
            onClick={() => onStartNote(todayClasses[0]?.course?.id || 'IST401')}
            className="flex-1 sm:flex-initial inline-flex items-center justify-center space-x-1.5 px-3.5 py-2 rounded-lg bg-[#10b981] hover:bg-[#059669] text-[#0a0c10] font-mono text-xs font-semibold shadow-sm transition-all active:scale-95"
          >
            <PenTool className="w-3.5 h-3.5" />
            <span>Not Yaz</span>
          </button>
          <button
            onClick={onStartFlashcard}
            className="flex-1 sm:flex-initial inline-flex items-center justify-center space-x-1.5 px-3.5 py-2 rounded-lg bg-[#161b22] hover:bg-[#1c2128] border border-[#30363d] text-[#f0f3f6] font-mono text-xs transition-all"
          >
            <span>Tekrar Et</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-[#8b949e]" />
          </button>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="bg-[#11141a] p-3.5 rounded-xl border border-[#262c36]">
          <div className="text-[11px] font-mono text-[#8b949e]">ÇALIŞMA SERİSİ</div>
          <div className="text-xl font-mono font-bold text-amber-400 mt-1 flex items-center space-x-1">
            <span>{stats?.streakDays || 4} gün</span>
            <Flame className="w-4 h-4 fill-amber-400/20" />
          </div>
        </div>

        <div className="bg-[#11141a] p-3.5 rounded-xl border border-[#262c36]">
          <div className="text-[11px] font-mono text-[#8b949e]">FLASHCARD TEKRARI</div>
          <div className="text-xl font-mono font-bold text-[#10b981] mt-1 flex items-center space-x-1">
            <span>{stats?.totalCardsReviewed || 42}</span>
            <CheckCircle2 className="w-4 h-4" />
          </div>
        </div>

        <div className="bg-[#11141a] p-3.5 rounded-xl border border-[#262c36]">
          <div className="text-[11px] font-mono text-[#8b949e]">ODAKLANMA SÜRESİ</div>
          <div className="text-xl font-mono font-bold text-[#f0f3f6] mt-1">
            {stats?.totalMinutesFocused || 180} <span className="text-xs font-normal text-[#8b949e]">dk</span>
          </div>
        </div>

        <div className="bg-[#11141a] p-3.5 rounded-xl border border-[#262c36]">
          <div className="text-[11px] font-mono text-[#8b949e]">KAYITLI DERSLER</div>
          <div className="text-xl font-mono font-bold text-[#f0f3f6] mt-1">
            7 <span className="text-xs font-normal text-[#8b949e]">ders</span>
          </div>
        </div>
      </div>

      {/* Main Grid: Today's Classes + Weekly Schedule */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Column (2 span): Today's Classes */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between border-b border-[#262c36] pb-2">
            <h2 className="font-mono text-xs font-bold text-[#f0f3f6] tracking-wider uppercase flex items-center space-x-2">
              <span className="w-2 h-2 rounded-full bg-[#10b981]"></span>
              <span>Bugünün Ders Programı</span>
            </h2>
            <span className="font-mono text-xs text-[#8b949e]">{todayClasses.length} Seans</span>
          </div>

          {todayClasses.length === 0 ? (
            <div className="bg-[#11141a] rounded-xl p-8 border border-dashed border-[#262c36] text-center">
              <p className="text-xs font-mono text-[#8b949e]">Bugün programda ders görünmüyor. Sağ taraftan istediğin derse doğrudan not ekleyebilirsin.</p>
            </div>
          ) : (
            <div className="space-y-3">
              {todayClasses.map((item, idx) => (
                <div
                  key={idx}
                  className="bg-[#11141a] rounded-xl p-4 sm:p-5 border border-[#262c36] hover:border-[#10b981]/50 transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center space-x-2">
                      <span className="px-2 py-0.5 rounded bg-[#161b22] border border-[#30363d] text-[#10b981] font-mono font-bold text-xs">
                        {item.course.code}
                      </span>
                      <h3 className="font-semibold text-sm text-[#f0f3f6]">{item.course.name}</h3>
                    </div>
                    
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-mono text-[#8b949e]">
                      <span className="flex items-center space-x-1.5 text-[#f0f3f6]">
                        <Clock className="w-3.5 h-3.5 text-[#10b981]" />
                        <span>{item.start} - {item.end}</span>
                      </span>
                      <span className="flex items-center space-x-1.5">
                        <MapPin className="w-3.5 h-3.5 text-[#8b949e]" />
                        <span>{item.room}</span>
                      </span>
                      <span className="flex items-center space-x-1.5">
                        <User className="w-3.5 h-3.5 text-[#8b949e]" />
                        <span>{item.course.instructor}</span>
                      </span>
                    </div>
                  </div>

                  <button
                    onClick={() => onStartNote(item.course.id)}
                    className="w-full sm:w-auto inline-flex items-center justify-center space-x-1 px-3 py-2 rounded-lg bg-[#161b22] hover:bg-[#10b981] hover:text-[#0a0c10] border border-[#30363d] text-xs font-mono text-[#f0f3f6] transition-all"
                  >
                    <span>Not Ekle</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          )}

          {/* Weekly Timetable Compact Matrix */}
          <div className="bg-[#11141a] rounded-xl p-4 sm:p-5 border border-[#262c36] space-y-3">
            <h3 className="font-mono text-xs font-bold text-[#8b949e] uppercase tracking-wider">Haftalık Dağılım Matrisi</h3>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
              {['Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma'].map((day, dIdx) => {
                const daySlotClasses = [];
                COURSES.forEach(c => {
                  c.slots.forEach(s => {
                    if (s.dayIndex === dIdx + 1) daySlotClasses.push({ ...s, course: c });
                  });
                });
                const isToday = currentDayIndex === dIdx + 1;

                return (
                  <div 
                    key={day} 
                    className={`p-2.5 rounded-lg border ${
                      isToday 
                        ? 'bg-[#161b22] border-[#10b981]/50' 
                        : 'bg-[#0a0c10] border-[#262c36]'
                    }`}
                  >
                    <div className={`font-mono text-[11px] font-semibold mb-2 ${isToday ? 'text-[#10b981]' : 'text-[#8b949e]'}`}>
                      {day} {isToday && '•'}
                    </div>
                    <div className="space-y-1.5">
                      {daySlotClasses.map((sc, sIdx) => (
                        <div
                          key={sIdx}
                          onClick={() => onSelectCourse(sc.course)}
                          className="px-2 py-1 rounded bg-[#11141a] border border-[#262c36] hover:border-[#10b981] cursor-pointer text-[10px] font-mono transition-colors"
                          title={`${sc.course.name} (${sc.start}-${sc.end}) ${sc.room}`}
                        >
                          <div className="font-bold text-[#f0f3f6]">{sc.course.code}</div>
                          <div className="text-[#8b949e] text-[9px]">{sc.start}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Column (1 span): Active Courses List */}
        <div className="space-y-4">
          <div className="flex items-center justify-between border-b border-[#262c36] pb-2">
            <h2 className="font-mono text-xs font-bold text-[#f0f3f6] tracking-wider uppercase">Kayıtlı Dersler</h2>
            <span className="font-mono text-xs text-[#8b949e]">7 Ders</span>
          </div>

          <div className="space-y-2">
            {COURSES.map((course) => (
              <div
                key={course.id}
                onClick={() => onSelectCourse(course)}
                className="bg-[#11141a] rounded-xl p-3 border border-[#262c36] hover:border-[#10b981]/60 transition-all cursor-pointer flex items-center justify-between group"
              >
                <div className="space-y-0.5">
                  <div className="flex items-center space-x-2">
                    <span className="font-mono font-bold text-xs text-[#10b981]">{course.code}</span>
                    <span className="text-xs font-medium text-[#f0f3f6] line-clamp-1">{course.name}</span>
                  </div>
                  <div className="text-[11px] text-[#8b949e]">{course.instructor}</div>
                </div>
                <ChevronRight className="w-4 h-4 text-[#8b949e] group-hover:text-[#10b981] transition-transform group-hover:translate-x-0.5" />
              </div>
            ))}
          </div>

          {/* Quick Deck Info */}
          <div className="bg-[#11141a] rounded-xl p-3.5 border border-[#262c36] font-mono text-xs text-[#8b949e] space-y-1">
            <div className="text-[#10b981] font-semibold">📁 Obsidian Kasa Senkronizasyonu</div>
            <p className="text-[11px] leading-relaxed">
              <code>İngilizce Kelimeler.md</code> (88 kart) ve <code>SQL Notları.md</code> (19 kart) otomatik flashcard destesi olarak hazırdır.
            </p>
          </div>
        </div>

      </div>

    </div>
  );
}
