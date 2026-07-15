import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar, Plus, Sparkles, Trash2, Clock, Check, X, AlertCircle } from 'lucide-react';
import { CalendarEvent } from '../types';

interface CalendarSectionProps {
  events: CalendarEvent[];
  onAddEvent: (event: Omit<CalendarEvent, 'id'>) => void;
  onDeleteEvent: (id: string) => void;
}

export default function CalendarSection({ events, onAddEvent, onDeleteEvent }: CalendarSectionProps) {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [date, setDate] = useState('2026-07-16'); // default to a future date
  const [category, setCategory] = useState<'시험' | '축제' | '방학' | '학교 행사'>('학교 행사');

  // We set our reference today as 2026-07-09, based on system local time.
  const referenceTodayStr = '2026-07-09';

  const calculateDDay = (targetDateStr: string) => {
    const today = new Date(`${referenceTodayStr}T00:00:00`);
    const target = new Date(`${targetDateStr}T00:00:00`);
    
    // Normalize timestamps
    const diffTime = target.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 0) return 'D-Day';
    if (diffDays > 0) return `D-${diffDays}`;
    return `D+${Math.abs(diffDays)}`;
  };

  const isUpcoming = (targetDateStr: string) => {
    const today = new Date(`${referenceTodayStr}T00:00:00`);
    const target = new Date(`${targetDateStr}T00:00:00`);
    return target.getTime() >= today.getTime();
  };

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !date) return;

    onAddEvent({
      title: title.trim(),
      date,
      category,
    });

    setTitle('');
    setIsFormOpen(false);
  };

  const getCategoryColor = (cat: string) => {
    switch (cat) {
      case '시험':
        return 'from-indigo-500 to-blue-600 bg-indigo-50 text-indigo-700 dark:bg-indigo-950/40 dark:text-indigo-300 border-indigo-200/50';
      case '축제':
        return 'from-rose-500 to-pink-600 bg-rose-50 text-rose-700 dark:bg-rose-950/40 dark:text-rose-300 border-rose-200/50';
      case '방학':
        return 'from-emerald-500 to-teal-600 bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300 border-emerald-200/50';
      default: // 학교 행사
        return 'from-amber-500 to-orange-600 bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-300 border-amber-200/50';
    }
  };

  // Sort events chronologically
  const sortedEvents = [...events].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

  // Split into upcoming and past
  const upcomingEvents = sortedEvents.filter(e => isUpcoming(e.date));
  const pastEvents = sortedEvents.filter(e => !isUpcoming(e.date)).reverse(); // latest past first

  return (
    <div className="bg-white/70 backdrop-blur-md rounded-3xl border border-white/40 p-6 shadow-xl shadow-slate-200/50 dark:bg-slate-900/40 dark:border-slate-800/40 dark:shadow-none space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center space-x-3">
          <div className="bg-blue-500/10 p-2.5 rounded-2xl dark:bg-blue-500/20">
            <Calendar className="h-6 w-6 text-blue-600 dark:text-blue-400" />
          </div>
          <div>
            <h2 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">학사일정 & D-Day 카운트다운</h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">지필평가, 축제, 방학식 등 상현고의 중요한 일정을 한 눈에 확인하세요.</p>
          </div>
        </div>

        <button
          onClick={() => setIsFormOpen(!isFormOpen)}
          className="flex items-center justify-center space-x-1 px-4 py-2.5 bg-blue-600 hover:bg-blue-500 active:scale-95 text-white rounded-xl text-xs font-semibold shadow-md shadow-blue-500/10 transition-all cursor-pointer self-start sm:self-auto"
        >
          <Plus className="h-4 w-4" />
          <span>학사일정 추가</span>
        </button>
      </div>

      {/* Slide-out Add Event Form */}
      <AnimatePresence>
        {isFormOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/20 rounded-2xl"
          >
            <form onSubmit={handleAdd} className="p-5 space-y-4 text-xs font-semibold">
              <h3 className="text-sm font-bold text-slate-800 dark:text-white flex items-center gap-1.5">
                <Sparkles className="h-4 w-4 text-blue-500" />
                <span>새 학사일정 등록하기</span>
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {/* Title */}
                <div className="sm:col-span-1">
                  <label className="block text-slate-500 dark:text-slate-400 mb-1.5">일정 타이틀</label>
                  <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="예: 2학기 지필고사"
                    className="w-full px-3 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 dark:text-white"
                    required
                  />
                </div>

                {/* Date */}
                <div>
                  <label className="block text-slate-500 dark:text-slate-400 mb-1.5">날짜 지정</label>
                  <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full px-3 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 dark:text-white"
                    required
                  />
                </div>

                {/* Category */}
                <div>
                  <label className="block text-slate-500 dark:text-slate-400 mb-1.5">구분 카테고리</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as any)}
                    className="w-full px-3 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 dark:text-white"
                  >
                    <option value="시험">시험</option>
                    <option value="축제">축제</option>
                    <option value="방학">방학</option>
                    <option value="학교 행사">학교 행사</option>
                  </select>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex justify-end space-x-2 pt-2 border-t border-slate-200/50 dark:border-slate-800/50">
                <button
                  type="button"
                  onClick={() => setIsFormOpen(false)}
                  className="px-4 py-2 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-950 transition-all cursor-pointer"
                >
                  취소
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-xl shadow-md shadow-blue-500/10 transition-all flex items-center space-x-1 cursor-pointer"
                >
                  <Check className="h-4 w-4" />
                  <span>추가하기</span>
                </button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Timelines Content Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Upcoming events (가장 가까운 행사) */}
        <div className="space-y-4">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
            <Clock className="h-4 w-4 text-blue-500" />
            <span>다가오는 학사일정</span>
          </h3>

          <div className="space-y-3">
            <AnimatePresence mode="popLayout">
              {upcomingEvents.length > 0 ? (
                upcomingEvents.map((ev) => {
                  const dday = calculateDDay(ev.date);
                  const isDDayZero = dday === 'D-Day';
                  
                  return (
                    <motion.div
                      key={ev.id}
                      layout
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -10 }}
                      className="flex items-center justify-between p-4 bg-gradient-to-r from-slate-50 to-white dark:from-slate-900 dark:to-slate-950 border border-slate-100 dark:border-slate-800 rounded-2xl group hover:shadow-md transition-all"
                    >
                      <div className="flex items-center space-x-3.5 min-w-0">
                        {/* Interactive Dynamic D-Day badge */}
                        <div className={`shrink-0 w-16 h-12 flex items-center justify-center rounded-xl text-xs font-black shadow-inner border font-mono ${
                          isDDayZero 
                            ? 'bg-red-500 text-white border-red-500'
                            : 'bg-gradient-to-br ' + getCategoryColor(ev.category)
                        }`}>
                          {dday}
                        </div>

                        <div className="space-y-0.5 min-w-0">
                          <h4 className="text-xs font-bold text-slate-900 dark:text-white truncate">
                            {ev.title}
                          </h4>
                          <div className="flex items-center space-x-2 text-[10px] text-slate-400 font-semibold">
                            <span className="font-mono">{ev.date}</span>
                            <span className="opacity-40">•</span>
                            <span>{ev.category}</span>
                          </div>
                        </div>
                      </div>

                      {/* Delete icon */}
                      <button
                        onClick={() => onDeleteEvent(ev.id)}
                        className="opacity-0 group-hover:opacity-100 p-1.5 text-slate-400 hover:text-rose-500 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-all cursor-pointer"
                        title="일정 삭제"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </motion.div>
                  );
                })
              ) : (
                <div className="py-8 flex flex-col items-center justify-center border border-dashed border-slate-200 dark:border-slate-800 rounded-2xl text-center text-slate-400 dark:text-slate-600">
                  <AlertCircle className="h-8 w-8 mb-1.5 opacity-50" />
                  <p className="text-xs font-semibold">예정된 일정이 없습니다.</p>
                </div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Past events / archive */}
        <div className="space-y-4">
          <h3 className="text-sm font-bold text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
            <Check className="h-4 w-4 text-slate-400" />
            <span>종료된 학사일정</span>
          </h3>

          <div className="space-y-3 opacity-60 hover:opacity-100 transition-opacity duration-200">
            <AnimatePresence mode="popLayout">
              {pastEvents.length > 0 ? (
                pastEvents.map((ev) => {
                  const dday = calculateDDay(ev.date);
                  return (
                    <motion.div
                      key={ev.id}
                      layout
                      initial={{ opacity: 0, x: 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 10 }}
                      className="flex items-center justify-between p-3.5 bg-slate-50 dark:bg-slate-950/20 border border-slate-100 dark:border-slate-800/60 rounded-2xl group"
                    >
                      <div className="flex items-center space-x-3 min-w-0">
                        <div className="shrink-0 w-12 h-9 bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-500 rounded-lg flex items-center justify-center text-[10px] font-bold font-mono">
                          {dday}
                        </div>
                        <div className="min-w-0">
                          <h4 className="text-xs font-semibold text-slate-700 dark:text-slate-300 line-through truncate">
                            {ev.title}
                          </h4>
                          <span className="text-[9px] text-slate-400 font-mono">
                            {ev.date}
                          </span>
                        </div>
                      </div>

                      <button
                        onClick={() => onDeleteEvent(ev.id)}
                        className="opacity-0 group-hover:opacity-100 p-1.5 text-slate-400 hover:text-rose-500 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-all cursor-pointer"
                        title="기록 삭제"
                      >
                        <Trash2 className="h-3 w-3" />
                      </button>
                    </motion.div>
                  );
                })
              ) : (
                <div className="py-8 flex flex-col items-center justify-center border border-dashed border-slate-200 dark:border-slate-800 rounded-2xl text-center text-slate-400 dark:text-slate-600">
                  <AlertCircle className="h-8 w-8 mb-1.5 opacity-50" />
                  <p className="text-xs font-semibold">종료된 일정이 없습니다.</p>
                </div>
              )}
            </AnimatePresence>
          </div>
        </div>

      </div>
    </div>
  );
}
