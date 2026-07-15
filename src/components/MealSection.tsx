import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Utensils, Star, Flame, Send, MessageSquare, Plus, Award, Trash2 } from 'lucide-react';
import { MealInfo, MealReview } from '../types';

interface MealSectionProps {
  meal: MealInfo;
  onAddReview: (rating: number, comment: string, author: string) => void;
  onDeleteReview?: (id: string) => void;
  currentStudentName: string;
}

export default function MealSection({ meal, onAddReview, onDeleteReview, currentStudentName }: MealSectionProps) {
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState<number | null>(null);
  const [comment, setComment] = useState('');
  const [author, setAuthor] = useState(currentStudentName || '배고픈 고2');

  // Sync author name with current student if changed
  React.useEffect(() => {
    if (currentStudentName) {
      setAuthor(currentStudentName);
    }
  }, [currentStudentName]);

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!comment.trim()) return;

    onAddReview(rating, comment.trim(), author.trim());
    setComment('');
    // Keep the rating or reset to 5
    setRating(5);
  };

  // Calculate Average Rating
  const averageRating = meal.reviews.length > 0
    ? (meal.reviews.reduce((sum, rev) => sum + rev.rating, 0) / meal.reviews.length).toFixed(1)
    : "0.0";

  return (
    <div className="bg-white/70 backdrop-blur-md rounded-3xl border border-white/40 p-6 shadow-xl shadow-slate-200/50 dark:bg-slate-900/40 dark:border-slate-800/40 dark:shadow-none space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center space-x-3">
          <div className="bg-emerald-500/10 p-2.5 rounded-2xl dark:bg-emerald-500/20">
            <Utensils className="h-6 w-6 text-emerald-600 dark:text-emerald-400" />
          </div>
          <div>
            <h2 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">오늘의 급식표 및 평가</h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">학식 메뉴와 칼로리를 확인하고, 실시간 한 줄 후기를 남겨주세요.</p>
          </div>
        </div>

        {/* Calorie Pill */}
        <div className="flex items-center space-x-1.5 bg-orange-500/10 dark:bg-orange-500/20 border border-orange-500/20 text-orange-700 dark:text-orange-400 px-3.5 py-1.5 rounded-2xl text-xs font-bold w-fit self-start sm:self-auto">
          <Flame className="h-4 w-4 text-orange-500" />
          <span>총 칼로리: {meal.calories} kcal</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        
        {/* Left Column: Menu Display (5 cols) */}
        <div className="md:col-span-5 space-y-4">
          <div className="bg-gradient-to-br from-emerald-500/5 to-teal-500/5 dark:from-slate-800/20 border border-emerald-500/10 dark:border-slate-800 rounded-2xl p-5 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-emerald-700 dark:text-emerald-400 bg-emerald-500/10 dark:bg-emerald-500/20 px-2.5 py-1 rounded-full uppercase tracking-wider">Today's Menu</span>
              <span className="text-[10px] text-slate-400 font-mono">상현고 영양실</span>
            </div>

            <ul className="space-y-2.5">
              {meal.menu.map((food, idx) => (
                <li
                  key={idx}
                  className="flex items-center space-x-2.5 text-slate-700 dark:text-slate-300 text-xs font-semibold py-1.5 border-b border-dashed border-slate-200/50 dark:border-slate-800/50 last:border-0"
                >
                  <span className="flex items-center justify-center w-5.5 h-5.5 rounded-lg bg-emerald-100 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-200 text-[10px] font-bold">
                    {idx + 1}
                  </span>
                  <span className="truncate">{food}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Average Rating Big Card */}
          <div className="bg-slate-50 dark:bg-slate-950/20 border border-slate-100 dark:border-slate-800 rounded-2xl p-4.5 flex items-center justify-between">
            <div className="space-y-0.5">
              <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">평균 급식 평점</span>
              <div className="flex items-baseline space-x-1">
                <span className="text-2xl font-black text-slate-800 dark:text-white font-mono">{averageRating}</span>
                <span className="text-xs text-slate-400">/ 5.0</span>
              </div>
            </div>

            <div className="flex flex-col items-end space-y-1">
              <div className="flex space-x-0.5">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    className={`h-4.5 w-4.5 ${
                      star <= Math.round(Number(averageRating))
                        ? 'text-amber-400 fill-amber-400'
                        : 'text-slate-200 dark:text-slate-700'
                    }`}
                  />
                ))}
              </div>
              <span className="text-[10px] text-slate-400 font-semibold">
                총 {meal.reviews.length}명의 학우 평가 참여
              </span>
            </div>
          </div>
        </div>

        {/* Right Column: Reviews list & Submit form (7 cols) */}
        <div className="md:col-span-7 space-y-4 flex flex-col justify-between">
          {/* Reviews list container */}
          <div className="space-y-2.5 max-h-[220px] overflow-y-auto pr-1.5 scrollbar-thin">
            <AnimatePresence mode="popLayout">
              {meal.reviews.map((rev) => (
                <motion.div
                  key={rev.id}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="group/rev bg-slate-50/50 dark:bg-slate-950/10 border border-slate-100 dark:border-slate-800 rounded-xl p-3 flex justify-between gap-3 text-xs"
                >
                  <div className="space-y-1">
                    <div className="flex items-center space-x-2">
                      <span className="font-bold text-slate-800 dark:text-slate-200">{rev.author}</span>
                      <span className="text-[9px] text-slate-400 font-mono">
                        {new Date(rev.date).toLocaleTimeString('ko-KR', { hour: '2-digit', minute: '2-digit', hour12: false })}
                      </span>
                    </div>
                    <p className="text-slate-600 dark:text-slate-400 leading-normal font-medium">
                      {rev.comment}
                    </p>
                  </div>

                  <div className="flex items-center space-x-2 shrink-0">
                    <div className="flex items-center bg-amber-400/5 border border-amber-400/10 rounded-lg px-2 py-1 h-fit font-bold font-mono text-amber-600 dark:text-amber-400 gap-1 text-[10px]">
                      <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                      <span>{rev.rating}</span>
                    </div>
                    {onDeleteReview && (
                      <button
                        onClick={() => onDeleteReview(rev.id)}
                        className="opacity-0 group-hover/rev:opacity-100 p-1 text-slate-400 hover:text-rose-500 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-all cursor-pointer"
                        title="리뷰 삭제"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Form to submit review */}
          <form onSubmit={handleSubmitReview} className="bg-slate-50 dark:bg-slate-950/20 border border-slate-100 dark:border-slate-800 rounded-2xl p-4.5 space-y-3.5 text-xs font-semibold">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              {/* Star interactive selection */}
              <div className="flex items-center space-x-2">
                <span className="text-slate-500 dark:text-slate-400 text-[10px] uppercase font-bold tracking-wider">나의 별점:</span>
                <div className="flex space-x-1">
                  {[1, 2, 3, 4, 5].map((star) => {
                    const isActive = hoverRating !== null ? star <= hoverRating : star <= rating;
                    return (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setRating(star)}
                        onMouseEnter={() => setHoverRating(star)}
                        onMouseLeave={() => setHoverRating(null)}
                        className="p-0.5 rounded transition-transform active:scale-90"
                      >
                        <Star
                          className={`h-5 w-5 ${
                            isActive ? 'text-amber-400 fill-amber-400' : 'text-slate-200 dark:text-slate-700'
                          }`}
                        />
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Author name field */}
              <div className="flex items-center space-x-1">
                <span className="text-slate-500 dark:text-slate-400 text-[10px] uppercase font-bold tracking-wider">작성자:</span>
                <input
                  type="text"
                  value={author}
                  onChange={(e) => setAuthor(e.target.value)}
                  placeholder="닉네임"
                  className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg px-2 py-1 max-w-[100px] text-xs font-bold focus:outline-none focus:ring-1 focus:ring-emerald-500 dark:text-white"
                  required
                />
              </div>
            </div>

            {/* Comment field & send button */}
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="급식에 대한 한 줄 후기를 자유롭게 남겨주세요! (예: 오늘 치돈 진짜 미쳤습니다.)"
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                className="flex-1 px-3 py-2.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 dark:text-white"
                required
              />
              <button
                type="submit"
                className="px-4 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl shadow-md shadow-emerald-500/10 active:scale-95 transition-all flex items-center justify-center cursor-pointer shrink-0"
              >
                <Send className="h-4 w-4" />
              </button>
            </div>
          </form>
        </div>

      </div>
    </div>
  );
}
