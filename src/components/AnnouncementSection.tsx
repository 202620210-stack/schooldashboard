import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Plus, Edit2, Trash2, Calendar, User, Check, X, FileText, AlertCircle } from 'lucide-react';
import { Announcement, CategoryType } from '../types';

interface AnnouncementSectionProps {
  announcements: Announcement[];
  onAdd: (newAnn: Omit<Announcement, 'id' | 'date'>) => void;
  onEdit: (id: string, updatedFields: Partial<Announcement>) => void;
  onDelete: (id: string) => void;
  currentStudentName: string;
}

export default function AnnouncementSection({
  announcements,
  onAdd,
  onEdit,
  onDelete,
  currentStudentName
}: AnnouncementSectionProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<CategoryType>('전체');
  
  // Modal state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingAnnId, setEditingAnnId] = useState<string | null>(null);
  
  // Form fields
  const [formTitle, setFormTitle] = useState('');
  const [formContent, setFormContent] = useState('');
  const [formCategory, setFormCategory] = useState<Exclude<CategoryType, '전체'>>('일반');
  const [formAuthor, setFormAuthor] = useState(currentStudentName || '2반 도우미');

  // Sync author name with current student if changed
  React.useEffect(() => {
    if (currentStudentName) {
      setFormAuthor(currentStudentName);
    }
  }, [currentStudentName]);

  const categories: CategoryType[] = ['전체', '긴급', '수행평가', '준비물', '행사', '일반'];

  // Filter & Search Logic
  const filteredAnnouncements = announcements
    .filter((ann) => {
      const matchCategory = selectedCategory === '전체' || ann.category === selectedCategory;
      const matchSearch =
        ann.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        ann.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
        ann.author.toLowerCase().includes(searchTerm.toLowerCase());
      return matchCategory && matchSearch;
    })
    // Sort latest first
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  const handleOpenAddModal = () => {
    setEditingAnnId(null);
    setFormTitle('');
    setFormContent('');
    setFormCategory('일반');
    setFormAuthor(currentStudentName || '2반 도우미');
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (ann: Announcement) => {
    setEditingAnnId(ann.id);
    setFormTitle(ann.title);
    setFormContent(ann.content);
    setFormCategory(ann.category);
    setFormAuthor(ann.author);
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formTitle.trim() || !formContent.trim()) return;

    if (editingAnnId) {
      onEdit(editingAnnId, {
        title: formTitle,
        content: formContent,
        category: formCategory,
        author: formAuthor,
      });
    } else {
      onAdd({
        title: formTitle,
        content: formContent,
        category: formCategory,
        author: formAuthor,
      });
    }
    setIsModalOpen(false);
  };

  // Badge styles
  const getCategoryStyle = (cat: string) => {
    switch (cat) {
      case '긴급':
        return 'bg-rose-500/10 text-rose-700 dark:bg-rose-500/20 dark:text-rose-300 border-rose-500/20';
      case '수행평가':
        return 'bg-violet-500/10 text-violet-700 dark:bg-violet-500/20 dark:text-violet-300 border-violet-500/20';
      case '준비물':
        return 'bg-amber-500/10 text-amber-700 dark:bg-amber-500/20 dark:text-amber-300 border-amber-500/20';
      case '행사':
        return 'bg-pink-500/10 text-pink-700 dark:bg-pink-500/20 dark:text-pink-300 border-pink-500/20';
      default:
        return 'bg-slate-500/10 text-slate-700 dark:bg-slate-500/20 dark:text-slate-300 border-slate-500/20';
    }
  };

  return (
    <div className="bg-white/70 backdrop-blur-md rounded-3xl border border-white/40 p-6 shadow-xl shadow-slate-200/50 dark:bg-slate-900/40 dark:border-slate-800/40 dark:shadow-none space-y-6">
      
      {/* Header and Add Button */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center space-x-3">
          <div className="bg-rose-500/10 p-2.5 rounded-2xl dark:bg-rose-500/20">
            <FileText className="h-6 w-6 text-rose-600 dark:text-rose-400" />
          </div>
          <div>
            <h2 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">학급 알림장 (전달 사항)</h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">매일 알아야 할 수행평가 정보와 긴급 준비물을 확인하세요.</p>
          </div>
        </div>

        <button
          onClick={handleOpenAddModal}
          className="flex items-center justify-center space-x-1 px-4 py-2.5 bg-rose-600 hover:bg-rose-500 active:scale-95 text-white rounded-xl text-xs font-semibold shadow-md shadow-rose-500/10 transition-all cursor-pointer self-start sm:self-auto"
        >
          <Plus className="h-4 w-4" />
          <span>새 알림 등록</span>
        </button>
      </div>

      {/* Filter and Search Bar Row */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        {/* Horizontal scroll on mobile for filter tabs */}
        <div className="flex space-x-1 overflow-x-auto pb-1 md:pb-0 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 whitespace-nowrap ${
                selectedCategory === cat
                  ? 'bg-rose-600 text-white shadow-sm shadow-rose-500/10'
                  : 'bg-slate-100 hover:bg-slate-200/70 text-slate-600 dark:bg-slate-800 dark:hover:bg-slate-700 dark:text-slate-300'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Search Input */}
        <div className="relative w-full md:max-w-xs">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
          <input
            type="text"
            placeholder="알림장 제목, 내용, 작성자 검색..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-rose-500 dark:text-white"
          />
          {searchTerm && (
            <button
              onClick={() => setSearchTerm('')}
              className="absolute right-3 top-2.5 text-slate-400 hover:text-slate-600"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Announcement Cards List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <AnimatePresence mode="popLayout">
          {filteredAnnouncements.length > 0 ? (
            filteredAnnouncements.map((ann) => (
              <motion.div
                key={ann.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.2 }}
                className="group relative flex flex-col justify-between p-5 bg-gradient-to-b from-slate-50 to-white dark:from-slate-900 dark:to-slate-950 border border-slate-100 dark:border-slate-800 rounded-2xl hover:shadow-lg transition-all duration-250"
              >
                {/* Accent top line for urgent */}
                {ann.category === '긴급' && (
                  <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-rose-500 to-red-600 rounded-t-2xl" />
                )}

                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full border ${getCategoryStyle(ann.category)}`}>
                      {ann.category}
                    </span>
                    
                    {/* Action buttons on hover */}
                    <div className="flex space-x-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                      <button
                        onClick={() => handleOpenEditModal(ann)}
                        className="p-1 text-slate-400 hover:text-blue-500 dark:text-slate-500 dark:hover:text-blue-400 transition-colors"
                        title="수정"
                      >
                        <Edit2 className="h-3.5 w-3.5" />
                      </button>
                      <button
                        onClick={() => onDelete(ann.id)}
                        className="p-1 text-slate-400 hover:text-rose-500 dark:text-slate-500 dark:hover:text-rose-400 transition-colors"
                        title="삭제"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>

                  <h3 className="text-sm font-bold text-slate-900 dark:text-white leading-snug group-hover:text-rose-600 dark:group-hover:text-rose-400 transition-colors">
                    {ann.title}
                  </h3>

                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed whitespace-pre-wrap">
                    {ann.content}
                  </p>
                </div>

                {/* Footer Metadata */}
                <div className="flex items-center justify-between border-t border-slate-100 dark:border-slate-800/80 pt-3 mt-4 text-[10px] font-semibold text-slate-400 dark:text-slate-500">
                  <div className="flex items-center space-x-1">
                    <User className="h-3 w-3" />
                    <span>작성자: {ann.author}</span>
                  </div>
                  <div className="flex items-center space-x-1 font-mono">
                    <Calendar className="h-3 w-3" />
                    <span>{new Date(ann.date).toLocaleDateString('ko-KR', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}</span>
                  </div>
                </div>
              </motion.div>
            ))
          ) : (
            <div className="md:col-span-2 py-12 flex flex-col items-center justify-center text-center text-slate-400 dark:text-slate-600">
              <AlertCircle className="h-10 w-10 mb-2 stroke-[1.5]" />
              <p className="text-xs font-semibold">검색 조건에 맞는 공지 사항이 없습니다.</p>
              <p className="text-[10px] opacity-75 mt-0.5">새로운 전달 사항이 있으면 직접 등록해 보세요!</p>
            </div>
          )}
        </AnimatePresence>
      </div>

      {/* Register/Edit Glassmorphic Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            />

            {/* Modal Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-lg bg-white/90 dark:bg-slate-900/90 backdrop-blur-md rounded-2xl border border-white/20 dark:border-slate-800 shadow-2xl p-6 space-y-4 text-left"
            >
              <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  {editingAnnId ? '알림장 수정하기' : '새로운 학급 알림장 작성'}
                </h3>
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="p-1 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4 text-xs font-semibold">
                {/* Category & Author */}
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-slate-500 dark:text-slate-400 mb-1.5">카테고리</label>
                    <select
                      value={formCategory}
                      onChange={(e) => setFormCategory(e.target.value as Exclude<CategoryType, '전체'>)}
                      className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-500 dark:text-white"
                    >
                      <option value="일반">일반</option>
                      <option value="긴급">긴급</option>
                      <option value="수행평가">수행평가</option>
                      <option value="준비물">준비물</option>
                      <option value="행사">행사</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-slate-500 dark:text-slate-400 mb-1.5">작성자</label>
                    <input
                      type="text"
                      value={formAuthor}
                      onChange={(e) => setFormAuthor(e.target.value)}
                      placeholder="예: 반장, 담임쌤"
                      className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-500 dark:text-white"
                      required
                    />
                  </div>
                </div>

                {/* Title */}
                <div>
                  <label className="block text-slate-500 dark:text-slate-400 mb-1.5">제목</label>
                  <input
                    type="text"
                    value={formTitle}
                    onChange={(e) => setFormTitle(e.target.value)}
                    placeholder="수행평가 제출 기한 혹은 행사 공지 내용을 요약해주세요."
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-500 dark:text-white"
                    required
                  />
                </div>

                {/* Content */}
                <div>
                  <label className="block text-slate-500 dark:text-slate-400 mb-1.5">전달 내용</label>
                  <textarea
                    rows={5}
                    value={formContent}
                    onChange={(e) => setFormContent(e.target.value)}
                    placeholder="상세 일자, 준비물 목록, 제출 방법 등을 자세히 남겨주세요."
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-500 dark:text-white resize-none"
                    required
                  />
                </div>

                {/* Actions */}
                <div className="flex justify-end space-x-2 pt-3 border-t border-slate-100 dark:border-slate-800">
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="px-4 py-2 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-950 transition-all cursor-pointer"
                  >
                    취소
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 bg-rose-600 hover:bg-rose-500 text-white rounded-xl shadow-md shadow-rose-500/10 transition-all flex items-center space-x-1 cursor-pointer"
                  >
                    <Check className="h-4 w-4" />
                    <span>{editingAnnId ? '저장하기' : '등록하기'}</span>
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
