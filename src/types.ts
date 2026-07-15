export type CategoryType = '전체' | '긴급' | '수행평가' | '준비물' | '행사' | '일반';

export interface Student {
  id: number;
  name: string;
  A: string;
  B: string;
  C: string;
  D: string;
  E: string;
}

export interface SubjectMeta {
  name: string;
  teacher: string;
  room: string;
  color: string; // Tailwind class background
}

export interface TimetableCell {
  subjectCodeOrName: string; // "A", "B", "영어", etc.
  period: number;
  day: string; // "월" | "화" | "수" | "목" | "금"
}

export interface Announcement {
  id: string;
  title: string;
  content: string;
  date: string;
  category: Exclude<CategoryType, '전체'>;
  author: string;
}

export interface Petition {
  id: string;
  title: string;
  content: string;
  emoji: string;
  color: string; // Tailwind class background
  likes: number;
  date: string;
}

export interface MealReview {
  id: string;
  rating: number;
  comment: string;
  date: string;
  author: string;
}

export interface MealInfo {
  menu: string[];
  calories: number;
  reviews: MealReview[];
}

export interface CalendarEvent {
  id: string;
  title: string;
  date: string;
  category: '시험' | '축제' | '방학' | '학교 행사';
}
