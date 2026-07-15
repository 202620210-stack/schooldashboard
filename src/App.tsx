import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Landmark } from 'lucide-react';
import { Student } from './types';
import TimetableSection from './components/TimetableSection';

export default function App() {
  const [, setSelectedStudent] = useState<Student | null>(null);

  return (
    <div className="min-h-screen bg-slate-50/70 text-slate-800 font-sans leading-relaxed flex flex-col selection:bg-blue-500/20 antialiased">
      {/* Dynamic ambient blur background glow */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-[-1] opacity-40">
        <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-blue-400/20 blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50vw] h-[50vw] rounded-full bg-teal-300/20 blur-[120px]" />
      </div>

      {/* Top Brand Subtitle & Navigation */}
      <header className="border-b border-slate-200/40 bg-white/40 backdrop-blur-md sticky top-0 z-40 transition-colors">
        <div className="max-w-7xl mx-auto px-4 md:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="bg-gradient-to-tr from-slate-800 to-slate-600 p-1.5 rounded-xl text-white shadow-md">
              <Landmark className="h-5 w-5" />
            </div>
            <div>
              <span className="text-xs font-black tracking-wider text-slate-400 uppercase font-display block leading-none">
                SANGHYUN HIGH SCHOOL
              </span>
              <span className="text-sm font-extrabold text-slate-900 leading-none">
                2학년 2반 학급시간표 시스템
              </span>
            </div>
          </div>

          <div className="flex items-center space-x-2.5">
            <span className="h-2.5 w-2.5 rounded-full bg-slate-500 animate-ping" />
            <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400 font-mono">
              Online
            </span>
          </div>
        </div>
      </header>

      {/* Main Dashboard Container */}
      <main className="flex-1 max-w-7xl mx-auto px-4 md:px-6 py-6 md:py-8 w-full">
        {/* Timetable Section (The Sole Focus) */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <TimetableSection onStudentSelected={setSelectedStudent} />
        </motion.div>
      </main>

      {/* Decorative footer */}
      <footer className="border-t border-slate-200/30 bg-white/20 backdrop-blur-md py-6 text-center mt-12 text-xs text-slate-400 font-semibold font-mono">
        <div className="max-w-7xl mx-auto px-4">
          <p>© 2026 SANGHYUN HIGH SCHOOL • GRADE 2 CLASS 2 TIMETABLE SYSTEM</p>
          <p className="text-[10px] opacity-60 mt-1 font-sans">
            본 사이트는 상현고등학교 2학년 2반의 맞춤식 선택과목 일정을 관리하는 학급시간표 시스템입니다.
          </p>
        </div>
      </footer>
    </div>
  );
}
