import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ThumbsUp, Send, Heart, Flame, MessageSquare, AlertTriangle, Trash2 } from 'lucide-react';
import { Petition } from '../types';

interface PetitionSectionProps {
  petitions: Petition[];
  onAdd: (newPet: Omit<Petition, 'id' | 'likes' | 'date'>) => void;
  onLike: (id: string) => void;
  onDelete?: (id: string) => void;
}

export default function PetitionSection({ petitions, onAdd, onLike, onDelete }: PetitionSectionProps) {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [formTitle, setFormTitle] = useState('');
  const [formContent, setFormContent] = useState('');
  const [selectedEmoji, setSelectedEmoji] = useState('💡');
  const [selectedColor, setSelectedColor] = useState('violet');

  const emojis = ['💡', '🎲', '📻', '👕', '🍕', '📚', '🏃', '🎸', '📢'];

  const colorPresets = [
    {
      id: 'violet',
      name: '보라 블루',
      style: 'from-violet-400/20 to-indigo-500/20 border-violet-500/20 text-violet-900 dark:text-violet-100',
      radioBg: 'bg-gradient-to-tr from-violet-400 to-indigo-500',
    },
    {
      id: 'rose',
      name: '로즈 오렌지',
      style: 'from-rose-400/20 to-orange-500/20 border-rose-500/20 text-rose-900 dark:text-rose-100',
      radioBg: 'bg-gradient-to-tr from-rose-400 to-orange-500',
    },
    {
      id: 'sky',
      name: '스카이 민트',
      style: 'from-sky-400/20 to-teal-500/20 border-sky-500/20 text-sky-900 dark:text-sky-100',
      radioBg: 'bg-gradient-to-tr from-sky-400 to-teal-500',
    },
    {
      id: 'amber',
      name: '앰버 옐로우',
      style: 'from-amber-400/20 to-yellow-500/20 border-amber-500/20 text-amber-900 dark:text-amber-100',
      radioBg: 'bg-gradient-to-tr from-amber-400 to-yellow-500',
    },
    {
      id: 'emerald',
      name: '에메랄드 그린',
      style: 'from-emerald-400/20 to-teal-500/20 border-emerald-500/20 text-emerald-900 dark:text-emerald-100',
      radioBg: 'bg-gradient-to-tr from-emerald-400 to-teal-500',
    },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formTitle.trim() || !formContent.trim()) return;

    // Resolve color preset style
    const matchedColor = colorPresets.find(c => c.id === selectedColor);
    const colorStyle = matchedColor ? matchedColor.style : colorPresets[0].style;

    onAdd({
      title: formTitle,
      content: formContent,
      emoji: selectedEmoji,
      color: colorStyle,
    });

    setFormTitle('');
    setFormContent('');
    setSelectedEmoji('💡');
    setSelectedColor('violet');
    setIsFormOpen(false);
  };

  return (
    <div className="bg-white/70 backdrop-blur-md rounded-3xl border border-white/40 p-6 shadow-xl shadow-slate-200/50 dark:bg-slate-900/40 dark:border-slate-800/40 dark:shadow-none space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center space-x-3">
          <div className="bg-violet-500/10 p-2.5 rounded-2xl dark:bg-violet-500/20">
            <MessageSquare className="h-6 w-6 text-violet-600 dark:text-violet-400" />
          </div>
          <div>
            <h2 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">학급 건의 및 청원 게시판</h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">학급을 개선하기 위해 자유로운 의견을 개진하고 동의를 얻으세요.</p>
          </div>
        </div>

        <button
          onClick={() => setIsFormOpen(!isFormOpen)}
          className="flex items-center justify-center space-x-1 px-4 py-2.5 bg-violet-600 hover:bg-violet-500 active:scale-95 text-white rounded-xl text-xs font-semibold shadow-md shadow-violet-500/10 transition-all cursor-pointer self-start sm:self-auto"
        >
          <span>{isFormOpen ? '건의함 닫기' : '건의사항 작성'}</span>
        </button>
      </div>

      {/* Slide-out Add Petition Form */}
      <AnimatePresence>
        {isFormOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/20 rounded-2xl"
          >
            <form onSubmit={handleSubmit} className="p-5 space-y-4 text-xs font-semibold">
              <h3 className="text-sm font-bold text-slate-800 dark:text-white flex items-center gap-1.5">
                <Flame className="h-4 w-4 text-orange-500" />
                <span>우리가 직접 만드는 2반의 규칙 / 제안</span>
              </h3>

              {/* Emoji & Theme Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Emoji Selection */}
                <div>
                  <label className="block text-slate-500 dark:text-slate-400 mb-1.5">아이콘 이모지 선택</label>
                  <div className="flex flex-wrap gap-2">
                    {emojis.map((em) => (
                      <button
                        key={em}
                        type="button"
                        onClick={() => setSelectedEmoji(em)}
                        className={`w-9 h-9 rounded-lg flex items-center justify-center text-lg transition-all ${
                          selectedEmoji === em
                            ? 'bg-violet-600 text-white scale-110 shadow-md shadow-violet-500/20'
                            : 'bg-white hover:bg-slate-100 border border-slate-200 dark:bg-slate-900 dark:border-slate-800'
                        }`}
                      >
                        {em}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Color Theme Selector */}
                <div>
                  <label className="block text-slate-500 dark:text-slate-400 mb-1.5">카드 디자인 테마 선택</label>
                  <div className="flex flex-wrap gap-2.5">
                    {colorPresets.map((preset) => (
                      <button
                        key={preset.id}
                        type="button"
                        onClick={() => setSelectedColor(preset.id)}
                        className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-full border text-[10px] font-bold tracking-tight transition-all ${
                          selectedColor === preset.id
                            ? 'ring-2 ring-violet-500 ring-offset-2 dark:ring-offset-slate-950 scale-105'
                            : 'opacity-75 hover:opacity-100'
                        } ${preset.style}`}
                      >
                        <span className={`w-2.5 h-2.5 rounded-full ${preset.radioBg}`} />
                        <span>{preset.name}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Title Input */}
              <div>
                <label className="block text-slate-500 dark:text-slate-400 mb-1.5">제안 제목 (한 줄 요약)</label>
                <input
                  type="text"
                  value={formTitle}
                  onChange={(e) => setFormTitle(e.target.value)}
                  placeholder="예: 학급에 무소음 마우스 비치를 청원합니다."
                  className="w-full px-3 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-violet-500 dark:text-white"
                  required
                />
              </div>

              {/* Content Input */}
              <div>
                <label className="block text-slate-500 dark:text-slate-400 mb-1.5">청원 이유 및 기대 효과</label>
                <textarea
                  rows={4}
                  value={formContent}
                  onChange={(e) => setFormContent(e.target.value)}
                  placeholder="상현고 2-2 학우들이 공감하고 지지할 수 있도록 구체적인 이유와 운영 규칙 등을 작성해 주세요."
                  className="w-full px-3 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-violet-500 dark:text-white resize-none"
                  required
                />
              </div>

              {/* Action */}
              <div className="flex justify-end pt-2 border-t border-slate-200/50 dark:border-slate-800/50">
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-violet-600 hover:bg-violet-500 text-white rounded-xl shadow-md shadow-violet-500/10 transition-all flex items-center space-x-1.5 cursor-pointer"
                >
                  <Send className="h-3.5 w-3.5" />
                  <span>학급 청원 제안하기</span>
                </button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Colorful Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <AnimatePresence mode="popLayout">
          {petitions.length > 0 ? (
            petitions.map((pet) => (
              <motion.div
                key={pet.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.2 }}
                className={`group relative overflow-hidden rounded-2xl border p-5 flex flex-col justify-between space-y-4 shadow-sm hover:shadow-md transition-shadow bg-gradient-to-br ${pet.color}`}
              >
                {/* Decorative overlay background shape */}
                <div className="absolute -top-6 -right-6 text-5xl opacity-15 select-none pointer-events-none font-sans">
                  {pet.emoji}
                </div>

                {onDelete && (
                  <button
                    onClick={() => onDelete(pet.id)}
                    className="absolute top-4 right-4 z-20 opacity-0 group-hover:opacity-100 p-1.5 text-slate-400 hover:text-rose-600 rounded-lg bg-white/60 dark:bg-slate-900/60 hover:bg-white dark:hover:bg-slate-900 shadow-sm transition-all cursor-pointer"
                    title="청원 삭제"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                )}

                <div className="space-y-2.5 relative z-10">
                  <div className="flex items-center space-x-2">
                    <span className="text-2xl">{pet.emoji}</span>
                    <span className="text-[10px] uppercase tracking-wider font-bold opacity-60">
                      Class Petition
                    </span>
                  </div>

                  <h3 className="text-sm font-extrabold leading-snug tracking-tight text-slate-900 dark:text-slate-100">
                    {pet.title}
                  </h3>

                  <p className="text-xs opacity-85 leading-relaxed font-medium whitespace-pre-wrap">
                    {pet.content}
                  </p>
                </div>

                {/* Like Button and Info */}
                <div className="flex items-center justify-between border-t border-slate-500/10 pt-3 mt-1.5 relative z-10 text-[10px] font-bold">
                  <div className="flex items-center space-x-1 text-slate-500 dark:text-slate-400">
                    <Heart className="h-3.5 w-3.5 fill-red-500 stroke-red-500" />
                    <span>현재 <strong className="text-slate-900 dark:text-white font-black">{pet.likes}명</strong> 동의함</span>
                  </div>

                  <motion.button
                    whileTap={{ scale: 0.9 }}
                    onClick={() => onLike(pet.id)}
                    className="flex items-center space-x-1 bg-white hover:bg-slate-100 text-slate-800 border border-slate-200/50 px-3 py-1.5 rounded-lg shadow-sm transition-all cursor-pointer select-none"
                  >
                    <ThumbsUp className="h-3.5 w-3.5 text-blue-500" />
                    <span>동의</span>
                  </motion.button>
                </div>
              </motion.div>
            ))
          ) : (
            <div className="md:col-span-3 py-12 flex flex-col items-center justify-center text-center text-slate-400 dark:text-slate-600">
              <AlertTriangle className="h-10 w-10 mb-2 stroke-[1.5]" />
              <p className="text-xs font-semibold">진행 중인 청원 건의 사항이 없습니다.</p>
              <p className="text-[10px] opacity-75 mt-0.5">학급 복지나 아이디어가 있다면 첫 번째 청원을 올려보세요!</p>
            </div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
