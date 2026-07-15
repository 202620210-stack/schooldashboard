import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Sparkles, Calendar, Clock, Volume2, Award } from 'lucide-react';
import { Announcement } from '../types';

interface BannerProps {
  announcements: Announcement[];
}

export default function Banner({ announcements }: BannerProps) {
  const [time, setTime] = useState<Date>(new Date());
  const [tickerIndex, setTickerIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (announcements.length === 0) return;
    const tickerTimer = setInterval(() => {
      setTickerIndex((prev) => (prev + 1) % announcements.length);
    }, 5000);
    return () => clearInterval(tickerTimer);
  }, [announcements]);

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('ko-KR', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    });
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('ko-KR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      weekday: 'long',
    });
  };

  const getGreeting = () => {
    const hours = time.getHours();
    if (hours < 6) return '고요한 새벽이네요, 2반! 🌙';
    if (hours < 12) return '오늘도 활기찬 아침이에요, 2반! ☀️';
    if (hours < 17) return '나른한 오후, 끝까지 힘내봐요! ⚡';
    return '오늘 하루도 정말 수고 많았어요, 2반! ✨';
  };

  const latestAnn = announcements[tickerIndex];

  return (
    <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-blue-600 via-teal-500 to-emerald-400 p-6 md:p-8 text-white shadow-xl shadow-blue-500/10">
      {/* Decorative ambient blobs */}
      <div className="absolute -top-12 -right-12 h-48 w-48 rounded-full bg-white/10 blur-3xl" />
      <div className="absolute -bottom-12 -left-12 h-36 w-36 rounded-full bg-teal-300/20 blur-2xl" />

      <div className="relative z-10 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
        {/* Left column: School & Class Title */}
        <div className="md:col-span-7 space-y-4">
          <div className="flex items-center space-x-2 bg-white/10 backdrop-blur-md px-3.5 py-1.5 rounded-full w-fit border border-white/20">
            <Award className="h-4.5 w-4.5 text-yellow-300 animate-pulse" />
            <span className="text-xs font-semibold tracking-wider uppercase">Sanghyun High School</span>
          </div>

          <div className="space-y-1">
            <h1 className="text-3xl md:text-4xl font-bold tracking-tight">
              상현고 <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-blue-100">2학년 2반</span>
            </h1>
            <p className="text-sm md:text-base text-white/95 font-medium">
              {getGreeting()}
            </p>
          </div>

          {/* Announcement Ticker */}
          {latestAnn && (
            <motion.div
              key={latestAnn.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.5 }}
              className="flex items-start space-x-3 bg-white/15 backdrop-blur-md border border-white/20 rounded-2xl p-3 md:p-4 hover:bg-white/20 transition-colors duration-250 cursor-pointer"
            >
              <div className="mt-1 bg-rose-500 rounded-lg p-1.5 shrink-0 flex items-center justify-center shadow-md shadow-rose-500/20">
                <Volume2 className="h-4 w-4 text-white" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center space-x-2">
                  <span className="text-[10px] font-bold bg-white/20 px-2 py-0.5 rounded-full uppercase">
                    {latestAnn.category}
                  </span>
                  <span className="text-xs text-white/80 font-mono">
                    {new Date(latestAnn.date).toLocaleDateString('ko-KR', { month: 'short', day: 'numeric' })}
                  </span>
                </div>
                <h3 className="text-sm font-semibold truncate mt-1">
                  {latestAnn.title}
                </h3>
              </div>
            </motion.div>
          )}
        </div>

        {/* Right column: Beautiful glassmorphic digital widgets */}
        <div className="md:col-span-5 flex flex-col items-center md:items-end justify-center space-y-3">
          <div className="w-full max-w-sm bg-white/10 backdrop-blur-lg border border-white/15 rounded-2xl p-4 flex items-center justify-between shadow-lg">
            <div className="flex items-center space-x-3">
              <div className="bg-white/15 p-2.5 rounded-xl">
                <Clock className="h-5 w-5 text-blue-100" />
              </div>
              <div>
                <div className="text-[10px] uppercase tracking-wider text-white/70 font-semibold">Current Time</div>
                <div className="text-xl font-bold font-mono tracking-tight text-white">
                  {formatTime(time)}
                </div>
              </div>
            </div>
            <div className="h-8 w-px bg-white/15" />
            <div className="flex items-center space-x-3">
              <div className="bg-white/15 p-2.5 rounded-xl">
                <Calendar className="h-5 w-5 text-teal-100" />
              </div>
              <div className="text-right">
                <div className="text-[10px] uppercase tracking-wider text-white/70 font-semibold">Today</div>
                <div className="text-xs font-bold text-teal-50">
                  {time.toLocaleDateString('ko-KR', { month: 'short', day: 'numeric', weekday: 'short' })}
                </div>
              </div>
            </div>
          </div>

          <div className="w-full max-w-sm text-center md:text-right px-2">
            <p className="text-[10px] text-white/70 font-mono">
              Last Synced: 2026-07-09 UTC | 학급 자치 대시보드 v1.2
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
