import { Student, SubjectMeta, Announcement, Petition, MealInfo, CalendarEvent } from './types';

export const STUDENTS: Student[] = [
  { id: 1, name: "김동하", A: "인공지능기초", B: "세계사", C: "지구과학", D: "세계시민과 지리", E: "사회와 문화(가)" },
  { id: 2, name: "김시현", A: "인공지능기초", B: "미술 창작", C: "사회와 문화(가)", D: "세계시민과 지리", E: "윤리와 사상" },
  { id: 3, name: "김예린", A: "화학", B: "생명과학", C: "물리학", D: "기하", E: "인공지능기초" },
  { id: 4, name: "김태유", A: "중국어", B: "세계사", C: "사회와 문화(가)", D: "윤리와 사상", E: "미술 창작" },
  { id: 5, name: "박범석", A: "사회와 문화(나)", B: "일본어", C: "지구과학", D: "인공지능기초", E: "미술 창작" },
  { id: 6, name: "박병준", A: "기하", B: "생명과학", C: "물리학", D: "화학", E: "인공지능기초" },
  { id: 7, name: "박서현", A: "기하", B: "화학", C: "음악 연주와 창작", D: "생명과학", E: "물리학" },
  { id: 8, name: "박인성", A: "지구과학", B: "미술 창작", C: "사회와 문화(나)", D: "중국어", E: "윤리와 사상" },
  { id: 9, name: "배준성", A: "사회와 문화(나)", B: "물리학", C: "인공지능기초", D: "기하", E: "화학" },
  { id: 10, name: "손우진", A: "인공지능기초", B: "화학", C: "생명과학", D: "물리학", E: "기하" },
  { id: 11, name: "송다연", A: "중국어", B: "생명과학", C: "사회와 문화(나)", D: "인공지능기초", E: "음악 연주와 창작" },
  { id: 12, name: "송예담", A: "미술 창작", B: "생명과학", C: "사회와 문화(가)", D: "일본어", E: "윤리와 사상" },
  { id: 13, name: "신윤아", A: "미술 창작", B: "세계사", C: "사회와 문화(나)", D: "일본어", E: "윤리와 사상" },
  { id: 14, name: "신주용", A: "기하", B: "화학", C: "생명과학", D: "물리학", E: "인공지능기초" },
  { id: 15, name: "오은별", A: "인공지능기초", B: "윤리와 사상", C: "미술 창작", D: "세계시민과 지리", E: "사회와 문화(가)" },
  { id: 16, name: "우연아", A: "기하", B: "화학", C: "인공지능기초", D: "생명과학", E: "물리학" },
  { id: 17, name: "유은솔", A: "사회와 문화(나)", B: "세계사", C: "미술 창작", D: "중국어", E: "세계시민과 지리" },
  { id: 18, name: "유지수", A: "사회와 문화(나)", B: "중국어", C: "지구과학", D: "윤리와 사상", E: "인공지능기초" },
  { id: 19, name: "이나현", A: "사회와 문화(가)", B: "일본어", C: "윤리와 사상", D: "세계시민과 지리", E: "미술 창작" },
  { id: 20, name: "이상현", A: "미술 창작", B: "윤리와 사상", C: "세계사", D: "중국어", E: "음악 연주와 창작" },
  { id: 21, name: "이예준", A: "중국어", B: "미술 창작", C: "사회와 문화(나)", D: "윤리와 사상", E: "인공지능기초" },
  { id: 22, name: "이윤호", A: "세계시민과 지리", B: "물리학", C: "세계사", D: "인공지능기초", E: "사회와 문화(가)" },
  { id: 23, name: "이준우", A: "일본어", B: "중국어", C: "음악 연주와 창작", D: "사회와 문화(나)", E: "세계시민과 지리" },
  { id: 24, name: "임수민", A: "일본어", B: "화학", C: "사회와 문화(나)", D: "물리학", E: "인공지능기초" },
  { id: 25, name: "장민성", A: "사회와 문화(나)", B: "물리학", C: "생명과학", D: "기하", E: "화학" },
  { id: 26, name: "전예서", A: "미술 창작", B: "일본어", C: "윤리와 사상", D: "생명과학", E: "화학" },
  { id: 27, name: "정해성", A: "기하", B: "일본어", C: "인공지능기초", D: "화학", E: "물리학" },
  { id: 28, name: "조은찬", A: "지구과학", B: "세계사", C: "사회와 문화(가)", D: "일본어", E: "미술 창작" },
  { id: 29, name: "최정민", A: "일본어", B: "지구과학", C: "세계사", D: "화학", E: "인공지능기초" },
  { id: 30, name: "최지완", A: "중국어", B: "지구과학", C: "생명과학", D: "윤리와 사상", E: "음악 연주와 창작" },
  { id: 31, name: "홍주율", A: "기하", B: "화학", C: "생명과학", D: "물리학", E: "인공지능기초" },
  { id: 32, name: "황린우", A: "미술 창작", B: "지구과학", C: "사회와 문화(나)", D: "일본어", E: "인공지능기초" }
];

export const COMMON_TIMETABLE: Record<string, string[]> = {
  "월": ["스생", "C", "대수", "A", "D", "문학", "E"],
  "화": ["영어", "스생", "C", "A", "창체", "창체", ""],
  "수": ["영어", "E", "대수", "문학", "B", "D", ""],
  "목": ["진로", "B", "영어", "D", "대수", "문학", ""],
  "금": ["E", "문학", "대수", "C", "A", "B", "영어"]
};

export const PERIOD_TIMES = [
  { period: 1, start: "09:00", end: "09:50" },
  { period: 2, start: "10:00", end: "10:50" },
  { period: 3, start: "11:00", end: "11:50" },
  { period: 4, start: "12:00", end: "12:50" },
  { period: 5, start: "13:50", end: "14:40" },
  { period: 6, start: "14:50", end: "15:40" },
  { period: 7, start: "15:50", end: "16:40" }
];

export const SUBJECT_METAS: Record<string, SubjectMeta> = {
  "대수": { name: "대수", teacher: "미입력", room: "2-2 교실", color: "from-emerald-400/20 to-emerald-500/10 border-emerald-500/20 text-emerald-800 dark:text-emerald-200" },
  "문학": { name: "문학", teacher: "미입력", room: "2-2 교실", color: "from-purple-400/20 to-purple-500/10 border-purple-500/20 text-purple-800 dark:text-purple-200" },
  "영어": { name: "영어", teacher: "미입력", room: "2-2 교실", color: "from-blue-400/20 to-blue-500/10 border-blue-500/20 text-blue-800 dark:text-blue-200" },
  "스생": { name: "스포츠 생활", teacher: "미입력", room: "체육관", color: "from-orange-400/20 to-orange-500/10 border-orange-500/20 text-orange-800 dark:text-orange-200" },
  "진로": { name: "진로활동", teacher: "미입력", room: "진로활동실", color: "from-amber-400/20 to-amber-500/10 border-amber-500/20 text-amber-800 dark:text-amber-200" },
  "창체": { name: "창의적 체험활동", teacher: "미입력", room: "2-2 교실", color: "from-pink-400/20 to-pink-500/10 border-pink-500/20 text-pink-800 dark:text-pink-200" },
  
  "인공지능기초": { name: "인공지능 기초", teacher: "미입력", room: "정보융합실", color: "from-indigo-400/20 to-indigo-500/10 border-indigo-500/20 text-indigo-800 dark:text-indigo-200" },
  "세계사": { name: "세계사", teacher: "미입력", room: "사회실A", color: "from-yellow-400/20 to-yellow-500/10 border-yellow-500/20 text-yellow-800 dark:text-yellow-200" },
  "지구과학": { name: "지구과학 I", teacher: "미입력", room: "과학실B", color: "from-cyan-400/20 to-cyan-500/10 border-cyan-500/20 text-cyan-800 dark:text-cyan-200" },
  "세계시민과 지리": { name: "세계시민과 지리", teacher: "미입력", room: "지리교실", color: "from-teal-400/20 to-teal-500/10 border-teal-500/20 text-teal-800 dark:text-teal-200" },
  "사회와 문화(가)": { name: "사회와 문화", teacher: "미입력", room: "다목적실A", color: "from-rose-400/20 to-rose-500/10 border-rose-500/20 text-rose-800 dark:text-rose-200" },
  "사회와 문화(나)": { name: "사회와 문화", teacher: "미입력", room: "다목적실B", color: "from-sky-400/20 to-sky-500/10 border-sky-500/20 text-sky-800 dark:text-sky-200" },
  "미술 창작": { name: "미술 창작", teacher: "미입력", room: "미술실", color: "from-fuchsia-400/20 to-fuchsia-500/10 border-fuchsia-500/20 text-fuchsia-800 dark:text-fuchsia-200" },
  "윤리와 사상": { name: "윤리와 사상", teacher: "미입력", room: "도덕윤리실", color: "from-lime-400/20 to-lime-500/10 border-lime-500/20 text-lime-800 dark:text-lime-200" },
  "화학": { name: "화학 I", teacher: "미입력", room: "화학실", color: "from-red-400/20 to-red-500/10 border-red-500/20 text-red-800 dark:text-red-200" },
  "생명과학": { name: "생명과학 I", teacher: "미입력", room: "생명과학실", color: "from-green-400/20 to-green-500/10 border-green-500/20 text-green-800 dark:text-green-200" },
  "물리학": { name: "물리학 I", teacher: "미입력", room: "물리실", color: "from-violet-400/20 to-violet-500/10 border-violet-500/20 text-violet-800 dark:text-violet-200" },
  "기하": { name: "기하", teacher: "미입력", room: "수학교실A", color: "from-emerald-400/20 to-emerald-500/10 border-emerald-500/20 text-emerald-800 dark:text-emerald-200" },
  "중국어": { name: "중국어 I", teacher: "미입력", room: "어학실A", color: "from-amber-400/20 to-amber-500/10 border-amber-500/20 text-amber-800 dark:text-amber-200" },
  "일본어": { name: "일본어 I", teacher: "미입력", room: "어학실B", color: "from-orange-400/20 to-orange-500/10 border-orange-500/20 text-orange-800 dark:text-orange-200" },
  "음악 연주와 창작": { name: "음악 연주와 창작", teacher: "미입력", room: "음악실", color: "from-pink-400/20 to-pink-500/10 border-pink-500/20 text-pink-800 dark:text-pink-200" }
};

export const INITIAL_ANNOUNCEMENTS: Announcement[] = [
  {
    id: "ann-1",
    title: "[수행평가] 대수 탐구보고서 제출 기한 안내",
    content: "대수 탐구보고서 '현실 세계의 함수 적용 예시' 제출 기한이 이번주 금요일(7월 12일) 17:00까지입니다. 배움책 뒤에 있는 양식을 채워서 교무실 박성훈 선생님 자리로 직접 제출하거나 파일로 제출하세요.",
    date: "2026-07-09T08:15:00Z",
    category: "수행평가",
    author: "반장"
  },
  {
    id: "ann-2",
    title: "[긴급] 내일 2교시 스생 야외 수업 체육관 변경 안내",
    content: "내일(금요일) 오전 전국적인 비 예보가 있어, 2교시 스포츠 생활 수업은 운동장이 아닌 체육관에서 진행됩니다. 실내화(체육관용 운동화)를 꼭 지참해주세요. 미지참 시 감점 요인이 될 수 있습니다.",
    date: "2026-07-08T15:30:00Z",
    category: "긴급",
    author: "담임선생님"
  },
  {
    id: "ann-3",
    title: "[준비물] 금요일 세계시민과 지리 이동수업 준비물",
    content: "금요일 4교시 세계시민과 지리 선택 학생들은 개인 태블릿 및 개인 사회 탐구노트, 색펜을 꼭 지참하여 지리교실로 이동해주세요. 크롬북 대여가 제한적일 수 있으니 완충해서 오세요.",
    date: "2026-07-08T09:00:00Z",
    category: "준비물",
    author: "지리 지킴이"
  },
  {
    id: "ann-4",
    title: "[행사] 다음주 수요일 상현고 학술 페스티벌 부스 운영 회의",
    content: "우리 2학년 2반은 'AI와 미래 직업 체험' 부스를 운영합니다. 다음주 수요일 부스 설치 및 체험 역할 분담을 위한 학급 자치 회의가 오늘 종례 직후에 10분간 진행될 예정이니 이동하지 말고 자리에 착석 바랍니다.",
    date: "2026-07-07T14:00:00Z",
    category: "행사",
    author: "부반장"
  },
  {
    id: "ann-5",
    title: "[일반] 교실 에어컨 가동 및 환기 지침 확인",
    content: "최근 환기 없이 에어컨을 가동하여 교실 공기가 다소 답답합니다. 매 교시 쉬는 시간 시작 시 2분간 앞뒤 문과 창문을 열어 의무 환기를 실시하겠습니다. 환경부장과 창문 근처 학생들은 적극 협조해 주시길 바랍니다.",
    date: "2026-07-06T11:20:00Z",
    category: "일반",
    author: "환경부장"
  }
];

export const INITIAL_PETITIONS: Petition[] = [
  {
    id: "pet-1",
    title: "교실 뒤편에 보드게임(부루마블, 루미큐브) 비치를 청원합니다!",
    content: "점심시간과 쉬는 시간에 교실에서 건전하게 친목을 도모할 수 있도록 보드게임 2-3가지를 학급비로 구매하여 비치했으면 좋겠습니다. 다들 소중히 다루고 분실 방지를 위해 부장들이 관리하겠습니다.",
    emoji: "🎲",
    color: "from-violet-400/20 to-indigo-500/20 border-violet-500/20 text-violet-900 dark:text-violet-100",
    likes: 24,
    date: "2026-07-08T10:00:00Z"
  },
  {
    id: "pet-2",
    title: "점심시간 교실 라디오(신청곡 틀어주기) 진행 제안",
    content: "점심시간 13:00 ~ 13:20 사이에 잔잔한 음악이나 학급 친구들의 사연을 받아서 방송부 장비를 활용해 라디오를 운영하면 어떨까요? 건조한 점심시간이 더 따뜻하고 풍요로워질 것 같습니다.",
    emoji: "📻",
    color: "from-rose-400/20 to-orange-500/20 border-rose-500/20 text-rose-900 dark:text-rose-100",
    likes: 18,
    date: "2026-07-07T13:45:00Z"
  },
  {
    id: "pet-3",
    title: "체육대회 반티 시안 교체 관련 건의",
    content: "저번에 투표했던 반티 시안 중에서 품절 문제가 발생할 가능성이 크다고 합니다. 2지망이었던 축구 유니폼 시안으로 재빠르게 변경하여 주문할 것을 청원합니다. 찬성해 주세요!",
    emoji: "👕",
    color: "from-sky-400/20 to-teal-500/20 border-sky-500/20 text-sky-900 dark:text-sky-100",
    likes: 31,
    date: "2026-07-09T01:20:00Z"
  }
];

export const INITIAL_MEAL: MealInfo = {
  menu: [
    "치즈돈가스 (Cheese Pork Cutlet)",
    "가쓰오우동 (Udon with Katsuobushi)",
    "양상추샐러드 & 아일랜드드레싱",
    "포기김치 (Kimchi)",
    "요구르트 (Yogurt)"
  ],
  calories: 845,
  reviews: []
};

export const INITIAL_CALENDAR_EVENTS: CalendarEvent[] = [
  { id: "cal-1", title: "1학기 기말고사 완료", date: "2026-07-04", category: "시험" },
  { id: "cal-2", title: "상현고 여름 학술 페스티벌", date: "2026-07-16", category: "축제" },
  { id: "cal-3", title: "여름방학 식", date: "2026-07-24", category: "방학" },
  { id: "cal-4", title: "2학기 개학일", date: "2026-08-18", category: "학교 행사" },
  { id: "cal-5", title: "2학기 중간고사", date: "2026-10-12", category: "시험" }
];
