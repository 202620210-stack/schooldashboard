import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, UserCheck, RefreshCw, Clock, MapPin, User, ChevronRight, Info, LayoutGrid, CalendarRange, Utensils } from 'lucide-react';
import { Student, SubjectMeta } from '../types';
import { STUDENTS, COMMON_TIMETABLE, PERIOD_TIMES, SUBJECT_METAS } from '../data';

interface TimetableSectionProps {
  onStudentSelected?: (student: Student | null) => void;
}

export default function TimetableSection({ onStudentSelected }: TimetableSectionProps) {
  const [studentIdInput, setStudentIdInput] = useState('');
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
  const [errorMessage, setErrorMessage] = useState('');
  
  // Tab: 'today' | 'weekly'
  const [activeTab, setActiveTab] = useState<'today' | 'weekly'>('today');
  
  // Selected day for 'today' view (defaults to current day if Mon-Fri, else '월')
  const [selectedDay, setSelectedDay] = useState('월');
  
  // Real time simulation / detection
  const [currentTimeStr, setCurrentTimeStr] = useState('09:10'); // Default demo time
  const [isDemoMode, setIsDemoMode] = useState(false);
  const [currentPeriod, setCurrentPeriod] = useState<number | null>(null);

  // Load from LocalStorage on mount
  useEffect(() => {
    const savedId = localStorage.getItem('sgh_student_id');
    if (savedId) {
      const idNum = parseInt(savedId, 10);
      const student = STUDENTS.find(s => s.id === idNum);
      if (student) {
        setSelectedStudent(student);
        if (onStudentSelected) onStudentSelected(student);
      }
    }

    // Set today's day
    const dayNames = ['일', '월', '화', '수', '목', '금', '토'];
    const todayNum = new Date().getDay();
    const todayName = dayNames[todayNum];
    if (['월', '화', '수', '목', '금'].includes(todayName)) {
      setSelectedDay(todayName);
    } else {
      setSelectedDay('월'); // Default to Monday on weekends
    }

    // Set current time string
    const now = new Date();
    const hours = String(now.getHours()).padStart(2, '0');
    const mins = String(now.getMinutes()).padStart(2, '0');
    setCurrentTimeStr(`${hours}:${mins}`);
  }, []);

  // Track period based on time
  useEffect(() => {
    // Convert time string to minutes since midnight
    const getMinutes = (tStr: string) => {
      const [h, m] = tStr.split(':').map(Number);
      return h * 60 + m;
    };

    const currentMins = getMinutes(currentTimeStr);
    
    let activePeriod: number | null = null;
    for (const pt of PERIOD_TIMES) {
      const startMins = getMinutes(pt.start);
      const endMins = getMinutes(pt.end);
      if (currentMins >= startMins && currentMins <= endMins) {
        activePeriod = pt.period;
        break;
      }
    }
    setCurrentPeriod(activePeriod);
  }, [currentTimeStr]);

  // Real-time ticking if not in demo mode
  useEffect(() => {
    if (isDemoMode) return;
    const ticker = setInterval(() => {
      const now = new Date();
      const hours = String(now.getHours()).padStart(2, '0');
      const mins = String(now.getMinutes()).padStart(2, '0');
      setCurrentTimeStr(`${hours}:${mins}`);
    }, 15000);
    return () => clearInterval(ticker);
  }, [isDemoMode]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');
    
    const idNum = parseInt(studentIdInput.trim(), 10);
    if (isNaN(idNum) || idNum < 1 || idNum > 32) {
      setErrorMessage('학번은 1번부터 32번 사이의 숫자여야 합니다. 2학년 2반 학생 번호를 입력해 주세요.');
      return;
    }

    const student = STUDENTS.find(s => s.id === idNum);
    if (student) {
      setSelectedStudent(student);
      localStorage.setItem('sgh_student_id', idNum.toString());
      setStudentIdInput('');
      if (onStudentSelected) onStudentSelected(student);
    } else {
      setErrorMessage('해당 학번을 찾을 수 없습니다.');
    }
  };

  const handleReset = () => {
    setSelectedStudent(null);
    localStorage.removeItem('sgh_student_id');
    if (onStudentSelected) onStudentSelected(null);
  };

  // Helper to translate common timetable cell (A, B, C, D, E or subject name)
  const getTranslatedSubject = (cellValue: string, student: Student | null): string => {
    if (!cellValue) return '';
    if (!student) return cellValue; // If no student, just show common placeholder

    if (cellValue === 'A') return student.A;
    if (cellValue === 'B') return student.B;
    if (cellValue === 'C') return student.C;
    if (cellValue === 'D') return student.D;
    if (cellValue === 'E') return student.E;
    return cellValue;
  };

  // Helper to get meta configuration of a translated subject
  const getSubjectMeta = (subjectName: string): SubjectMeta => {
    const meta = SUBJECT_METAS[subjectName];
    if (meta) return meta;
    
    // Fallback meta
    return {
      name: subjectName,
      teacher: "담당 교사",
      room: "지정 교실",
      color: "from-slate-400/10 to-slate-500/10 border-slate-500/10 text-slate-800 dark:text-slate-200"
    };
  };

  const daysOfWeek = ['월', '화', '수', '목', '금'];

  return (
    <div className="bg-white/70 backdrop-blur-md rounded-3xl border border-white/40 p-6 shadow-xl shadow-slate-200/50 dark:bg-slate-900/40 dark:border-slate-800/40 dark:shadow-none space-y-6">
      
      {/* Header & Mode Switch */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center space-x-3">
          <div className="bg-blue-500/10 p-2.5 rounded-2xl dark:bg-blue-500/20">
            <CalendarRange className="h-6 w-6 text-blue-600 dark:text-blue-400" />
          </div>
          <div>
            <h2 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">학급 시간표 시스템</h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">학번별로 개인 맞춤 이동수업 시간표가 자동 완성됩니다.</p>
          </div>
        </div>

        {/* Tab Controls */}
        {selectedStudent && (
          <div className="flex bg-slate-100 p-1 rounded-xl dark:bg-slate-800/80 w-fit self-start">
            <button
              onClick={() => setActiveTab('today')}
              className={`flex items-center space-x-1.5 px-4 py-1.5 rounded-lg text-xs font-semibold transition-all duration-200 ${
                activeTab === 'today'
                  ? 'bg-white text-blue-600 shadow-sm dark:bg-slate-700 dark:text-white'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
              }`}
            >
              <Clock className="h-3.5 w-3.5" />
              <span>오늘의 시간표</span>
            </button>
            <button
              onClick={() => setActiveTab('weekly')}
              className={`flex items-center space-x-1.5 px-4 py-1.5 rounded-lg text-xs font-semibold transition-all duration-200 ${
                activeTab === 'weekly'
                  ? 'bg-white text-blue-600 shadow-sm dark:bg-slate-700 dark:text-white'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
              }`}
            >
              <LayoutGrid className="h-3.5 w-3.5" />
              <span>주간 시간표</span>
            </button>
          </div>
        )}
      </div>

      {/* STEP 1: If student is not selected, prompt for student number */}
      <AnimatePresence mode="wait">
        {!selectedStudent ? (
          <motion.div
            key="login-view"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="flex flex-col items-center justify-center py-10 px-4 border border-dashed border-slate-200 dark:border-slate-800 rounded-2xl bg-slate-50/50 dark:bg-slate-950/20 text-center"
          >
            <div className="bg-gradient-to-tr from-blue-500 to-teal-400 p-4 rounded-full text-white mb-4 shadow-lg shadow-blue-500/20">
              <Search className="h-8 w-8 animate-pulse" />
            </div>
            
            <h3 className="text-lg font-bold text-slate-800 dark:text-slate-200 mb-1">나의 시간표 조회하기</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 max-w-sm mb-6">
              2학년 2반 친구들의 학번(1~32번)을 입력하여, 공통 시간표 속 나의 이동수업 매칭과 교실을 실시간으로 확인하세요!
            </p>

            <form onSubmit={handleSearch} className="w-full max-w-md flex flex-col sm:flex-row gap-2">
              <div className="relative flex-1">
                <input
                  type="text"
                  pattern="[0-9]*"
                  inputMode="numeric"
                  placeholder="학번 입력 (예: 10)"
                  value={studentIdInput}
                  onChange={(e) => setStudentIdInput(e.target.value)}
                  className="w-full px-4 py-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500 dark:text-white shadow-sm"
                />
                <span className="absolute right-3.5 top-3 text-xs font-semibold text-slate-400">번</span>
              </div>
              
              <button
                type="submit"
                className="px-6 py-3 bg-blue-600 hover:bg-blue-500 active:scale-95 text-white rounded-xl text-sm font-semibold shadow-md shadow-blue-500/10 transition-all flex items-center justify-center space-x-1"
              >
                <UserCheck className="h-4 w-4" />
                <span>시간표 불러오기</span>
              </button>
            </form>

            {errorMessage && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-xs text-red-500 font-medium mt-3"
              >
                ⚠️ {errorMessage}
              </motion.p>
            )}

            {/* Quick Demo Assist */}
            <div className="mt-8 pt-6 border-t border-slate-200 dark:border-slate-800 w-full max-w-lg">
              <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400 block mb-3">빠른 샘플 입력 (번-이름)</span>
              <div className="flex flex-wrap gap-1.5 justify-center">
                {[
                  { id: 1, name: "김동하" },
                  { id: 10, name: "손우진" },
                  { id: 15, name: "오은별" },
                  { id: 22, name: "이윤호" },
                  { id: 32, name: "황린우" }
                ].map((std) => (
                  <button
                    key={std.id}
                    onClick={() => {
                      setStudentIdInput(std.id.toString());
                    }}
                    className="text-xs font-medium bg-slate-100 hover:bg-blue-50 dark:bg-slate-800 dark:hover:bg-slate-700 px-2.5 py-1.5 rounded-lg text-slate-700 dark:text-slate-300 transition-colors border border-slate-200/50 dark:border-slate-700/50"
                  >
                    {std.id}번 {std.name}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        ) : (
          /* STEP 2: Render translated timetable when student is selected */
          <motion.div
            key="timetable-view"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-6"
          >
            {/* Student Profile Card & Controls */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 bg-gradient-to-r from-blue-500/5 to-teal-500/5 border border-blue-500/10 rounded-2xl dark:bg-slate-800/20 dark:border-slate-800 gap-4">
              <div className="flex items-center space-x-3">
                <div className="bg-gradient-to-tr from-blue-600 to-teal-500 text-white rounded-xl h-11 w-11 flex items-center justify-center font-bold shadow-md">
                  {selectedStudent.id}
                </div>
                <div>
                  <div className="flex items-center space-x-2">
                    <span className="text-base font-bold text-slate-800 dark:text-white">{selectedStudent.name} 학생</span>
                    <span className="bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300 text-[10px] font-bold px-2 py-0.5 rounded-full">
                      2학년 2반
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    선택과목: [A: {selectedStudent.A}] [B: {selectedStudent.B}] [C: {selectedStudent.C}] [D: {selectedStudent.D}] [E: {selectedStudent.E}]
                  </p>
                </div>
              </div>

              <button
                onClick={handleReset}
                className="flex items-center space-x-1 text-xs font-semibold text-slate-500 hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400 bg-white hover:bg-blue-50/50 border border-slate-200 dark:bg-slate-900 dark:border-slate-800 px-3 py-2 rounded-xl shadow-sm transition-all active:scale-95 shrink-0"
              >
                <RefreshCw className="h-3.5 w-3.5" />
                <span>학번 변경</span>
              </button>
            </div>

            {/* TAB CONTENT: Today's Timeline */}
            {activeTab === 'today' && (
              <div className="space-y-4">
                {/* Day Navigation Rails */}
                <div className="flex items-center justify-between">
                  <div className="flex space-x-1 bg-slate-100 dark:bg-slate-800/60 p-1 rounded-xl">
                    {daysOfWeek.map((day) => {
                      const isToday = selectedDay === day;
                      return (
                        <button
                          key={day}
                          onClick={() => setSelectedDay(day)}
                          className={`w-10 h-10 rounded-lg text-xs font-bold transition-all duration-200 flex flex-col items-center justify-center ${
                            isToday
                              ? 'bg-blue-600 text-white shadow-md shadow-blue-500/10'
                              : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white hover:bg-slate-200/50 dark:hover:bg-slate-700'
                          }`}
                        >
                          <span>{day}</span>
                          <span className="text-[8px] opacity-75">요일</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Timeline Grid */}
                <div className="grid grid-cols-1 gap-3.5">
                  {COMMON_TIMETABLE[selectedDay]?.flatMap((cellValue, idx) => {
                    const period = idx + 1;
                    const rawSubject = cellValue;
                    const translatedSubject = getTranslatedSubject(rawSubject, selectedStudent);
                    const isPeriodActive = currentPeriod === period;
                    const timeMeta = PERIOD_TIMES.find(p => p.period === period);
                    
                    const isLunchActive = (() => {
                      const getMinutes = (tStr: string) => {
                        const [h, m] = tStr.split(':').map(Number);
                        return h * 60 + m;
                      };
                      const currentMins = getMinutes(currentTimeStr);
                      return currentMins >= getMinutes('12:50') && currentMins < getMinutes('13:50');
                    })();

                    let periodCard = null;

                    if (!translatedSubject || translatedSubject === "") {
                      // Empty period
                      periodCard = (
                        <div
                          key={`period-${period}`}
                          className="flex items-center justify-between p-4 rounded-2xl border border-slate-100 dark:border-slate-800 bg-slate-50/20 dark:bg-slate-950/5 opacity-50"
                        >
                          <div className="flex items-center space-x-4">
                            <span className="font-mono font-bold text-slate-400 text-sm">{period}교시</span>
                            <span className="text-xs text-slate-400 font-medium">수업 없음 (자습 또는 일과 종료)</span>
                          </div>
                          <span className="text-xs font-mono text-slate-400">
                            {timeMeta?.start === '미입력' ? '미입력' : `${timeMeta?.start} - ${timeMeta?.end}`}
                          </span>
                        </div>
                      );
                    } else {
                      const subjectMeta = getSubjectMeta(translatedSubject);
                      periodCard = (
                        <motion.div
                          key={`period-${period}`}
                          whileHover={{ y: -2 }}
                          className={`relative overflow-hidden rounded-2xl border border-slate-200/80 dark:border-slate-800/80 bg-black/[0.03] dark:bg-black/30 p-4.5 transition-all flex flex-col md:flex-row md:items-center justify-between gap-4 ${
                            isPeriodActive
                              ? 'ring-2 ring-slate-800 dark:ring-ring ring-offset-2 dark:ring-offset-slate-950 shadow-md bg-black/[0.08] dark:bg-black/50'
                              : 'shadow-sm'
                          }`}
                        >
                          {isPeriodActive && (
                            <div className="absolute top-0 left-0 bottom-0 w-1.5 bg-slate-800 dark:bg-slate-300" />
                          )}

                          <div className="flex items-center space-x-4">
                            <div className="flex flex-col items-center justify-center shrink-0 w-12 h-12 bg-slate-100 dark:bg-slate-800/80 rounded-xl text-slate-800 dark:text-white">
                              <span className="text-xs font-bold font-mono leading-none">{period}</span>
                              <span className="text-[9px] font-bold opacity-75 mt-0.5">교시</span>
                            </div>

                            <div className="space-y-1">
                              <div className="flex items-center gap-2">
                                <span className="font-bold text-sm md:text-base tracking-tight text-slate-900 dark:text-white">
                                  {translatedSubject}
                                </span>
                                {isPeriodActive && (
                                  <span className="bg-red-500 text-white text-[9px] font-bold px-2 py-0.5 rounded-full animate-pulse uppercase tracking-wide">
                                    진행 중
                                  </span>
                                )}
                              </div>
                              
                              <div className="flex flex-wrap items-center gap-3 text-xs opacity-80">
                                <span className="flex items-center gap-1">
                                  <User className="h-3.5 w-3.5 shrink-0 text-slate-500 dark:text-slate-400" />
                                  <span className="text-slate-700 dark:text-slate-300">{subjectMeta.teacher}</span>
                                </span>
                                <span className="flex items-center gap-1">
                                  <MapPin className="h-3.5 w-3.5 shrink-0 text-slate-500 dark:text-slate-400" />
                                  <span className="font-semibold underline decoration-dotted text-slate-700 dark:text-slate-300">{subjectMeta.room}</span>
                                </span>
                              </div>
                            </div>
                          </div>

                          <div className="flex items-center justify-between md:justify-end gap-3.5 border-t border-slate-200/20 pt-2 md:pt-0 md:border-t-0 font-mono text-xs">
                            <span className="text-slate-500 dark:text-slate-400 flex items-center gap-1">
                              <Clock className="h-3.5 w-3.5" />
                              <span>
                                {timeMeta?.start === '미입력' ? '미입력' : `${timeMeta?.start} - ${timeMeta?.end}`}
                              </span>
                            </span>
                          </div>
                        </motion.div>
                      );
                    }

                    if (idx === 3) {
                      const lunchCard = (
                        <motion.div
                          key="lunch-break"
                          whileHover={{ y: -2 }}
                          className={`relative overflow-hidden rounded-2xl border border-slate-200/80 dark:border-slate-800/80 bg-black/[0.03] dark:bg-black/30 p-4.5 transition-all flex flex-col md:flex-row md:items-center justify-between gap-4 ${
                            isLunchActive
                              ? 'ring-2 ring-slate-800 dark:ring-ring ring-offset-2 dark:ring-offset-slate-950 shadow-md bg-black/[0.08] dark:bg-black/50'
                              : 'shadow-sm opacity-80'
                          }`}
                        >
                          {isLunchActive && (
                            <div className="absolute top-0 left-0 bottom-0 w-1.5 bg-slate-800 dark:bg-slate-300" />
                          )}

                          <div className="flex items-center space-x-4">
                            <div className="flex flex-col items-center justify-center shrink-0 w-12 h-12 bg-slate-100 dark:bg-slate-800/80 text-slate-600 dark:text-slate-400 rounded-xl">
                              <Utensils className="h-5 w-5" />
                            </div>

                            <div className="space-y-1">
                              <div className="flex items-center gap-2">
                                <span className="font-bold text-sm md:text-base tracking-tight text-slate-900 dark:text-white">
                                  점심시간 🍱
                                </span>
                                {isLunchActive && (
                                  <span className="bg-slate-800 dark:bg-slate-300 text-white dark:text-slate-900 text-[9px] font-bold px-2 py-0.5 rounded-full animate-pulse uppercase tracking-wide">
                                    진행 중
                                  </span>
                                )}
                              </div>
                              <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                                맛있는 급식 식사와 자유로운 휴식 시간입니다.
                              </p>
                            </div>
                          </div>

                          <div className="flex items-center justify-between md:justify-end gap-3.5 border-t border-slate-200/20 pt-2 md:pt-0 md:border-t-0 font-mono text-xs">
                            <span className="text-slate-500 dark:text-slate-400 flex items-center gap-1">
                              <Clock className="h-3.5 w-3.5" />
                              <span>12:50 - 13:50</span>
                            </span>
                          </div>
                        </motion.div>
                      );
                      return [periodCard, lunchCard];
                    }

                    return [periodCard];
                  })}
                </div>

                {/* Footnote information */}
                <div className="flex items-start gap-2 text-xs bg-blue-50/40 dark:bg-blue-950/10 border border-blue-500/10 rounded-xl p-3 text-blue-700 dark:text-blue-300">
                  <Info className="h-4.5 w-4.5 mt-0.5 shrink-0 text-blue-500" />
                  <p className="leading-relaxed">
                    <strong>선택과목 이동수업 요령:</strong> 본인 학번에 맞춰 교과서와 태블릿을 챙기고 종소리가 울리기 전 <strong>지정 교실</strong>로 이동하세요. 세계사(사회실A), 생명과학(생명실), 윤리와사상(윤리실) 등으로 구분되어 있습니다.
                  </p>
                </div>
              </div>
            )}

            {/* TAB CONTENT: Weekly Grid View */}
            {activeTab === 'weekly' && (
              <div className="overflow-x-auto rounded-2xl border border-slate-100 dark:border-slate-800">
                <table className="w-full min-w-[650px] border-collapse text-left text-xs bg-white/30 dark:bg-slate-900/20">
                  <thead>
                    <tr className="bg-slate-100 dark:bg-slate-800/80 text-slate-700 dark:text-slate-300 font-bold border-b border-slate-200 dark:border-slate-800">
                      <th className="p-3 w-16 text-center border-r border-slate-200/50 dark:border-slate-800/50">교시</th>
                      {daysOfWeek.map((day) => (
                        <th key={day} className={`p-3 text-center transition-all ${selectedDay === day ? 'bg-black/[0.06] dark:bg-black/30 text-slate-900 dark:text-white font-black' : ''}`}>
                          {day}요일
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {(() => {
                      const rows = [];
                      for (let i = 0; i < PERIOD_TIMES.length; i++) {
                        const pt = PERIOD_TIMES[i];
                        const period = pt.period;
                        
                        // Push standard class row
                        rows.push(
                          <tr
                            key={period}
                            className="border-b border-slate-200/50 dark:border-slate-800/50 last:border-0 hover:bg-slate-50/50 dark:hover:bg-slate-950/10 transition-colors"
                          >
                            {/* Period Label */}
                            <td className="p-3 text-center bg-slate-100/50 dark:bg-slate-800/30 font-semibold border-r border-slate-200/50 dark:border-slate-800/50">
                              <div className="font-mono text-slate-800 dark:text-slate-200 font-bold">{period}교시</div>
                              <div className="text-[9px] text-slate-400 font-mono mt-0.5">{pt.start}</div>
                            </td>

                            {/* Days Cells */}
                            {daysOfWeek.map((day) => {
                              const rawSubject = COMMON_TIMETABLE[day]?.[period - 1] || "";
                              const translatedSubject = getTranslatedSubject(rawSubject, selectedStudent);
                              const meta = getSubjectMeta(translatedSubject);
                              const isTodayAndThisPeriod = selectedDay === day && currentPeriod === period;

                              if (!translatedSubject || translatedSubject === "") {
                                return (
                                  <td key={day} className="p-2 text-center text-slate-400 bg-black/[0.01] dark:bg-black/10 italic">
                                    -
                                  </td>
                                );
                              }

                              return (
                                <td
                                  key={day}
                                  className={`p-2 transition-all ${
                                    selectedDay === day ? 'bg-black/[0.04] dark:bg-black/20' : ''
                                  } ${isTodayAndThisPeriod ? 'ring-2 ring-slate-800 ring-inset shadow-inner bg-black/[0.08] dark:bg-black/40' : ''}`}
                                >
                                  <div className="text-center space-y-1">
                                    <div className="font-bold text-slate-800 dark:text-white leading-tight">
                                      {translatedSubject}
                                    </div>
                                    <div className="text-[10px] text-slate-500 dark:text-slate-400 font-medium truncate">
                                      {meta.teacher.split(' ')[0]}
                                    </div>
                                    <div className="inline-block text-[9px] bg-white/60 dark:bg-slate-900/60 px-1.5 py-0.5 rounded-md text-slate-600 dark:text-slate-300 font-semibold border border-slate-200/40 dark:border-slate-700/40 truncate max-w-full">
                                      {meta.room}
                                    </div>
                                  </div>
                                </td>
                              );
                            })}
                          </tr>
                        );

                        // Push lunch break row after period 4
                        if (period === 4) {
                          rows.push(
                            <tr key="lunch-break" className="bg-slate-50/10 dark:bg-slate-900/5 border-b border-slate-200/50 dark:border-slate-800/50">
                              <td className="p-3 text-center bg-slate-100/50 dark:bg-slate-800/30 font-semibold border-r border-slate-200/50 dark:border-slate-800/50 text-[11px] text-slate-700 dark:text-slate-300 font-bold">
                                <div className="font-bold flex items-center justify-center gap-1">
                                  <Utensils className="h-3 w-3" />
                                  <span>점심시간</span>
                                </div>
                                <div className="text-[9px] font-mono mt-0.5">12:50 - 13:50</div>
                              </td>
                              <td colSpan={5} className="p-3 text-center text-xs font-semibold text-slate-500 dark:text-slate-400 italic tracking-wider">
                                맛있는 점심 식사 및 휴식 시간 🍱 (12:50 ~ 13:50)
                              </td>
                            </tr>
                          );
                        }
                      }
                      return rows;
                    })()}
                  </tbody>
                </table>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
