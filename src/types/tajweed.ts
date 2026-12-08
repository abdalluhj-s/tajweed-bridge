export type TajweedColorKey =
  | 'izhar'
  | 'ghunnah'
  | 'ikhfaa'
  | 'qalqalah'
  | 'madd'
  | 'tafkheem'
  | 'makhraj';

export interface TajweedColorMeta {
  key: TajweedColorKey;
  labelEn: string;
  labelAr: string;
  descriptionEn: string;
  badgeBg: string;
  badgeText: string;
  highlightClass: string;
  dotColor: string;
}

export interface QuranExample {
  ayahRef: string; // e.g., "1:7"
  surahEn: string;
  surahAr: string;
  fallbackUthmani: string;
  highlightSegment: string;
  highlightTranslit: string;
  translation: string;
  ruleNoteEn: string;
  ruleNoteAr: string;
}

export interface ClassroomDrill {
  studentProfile: string;
  studentSays: string;
  targetWord: string;
  diagnosisPrompt: string;
  diagnosisAr: string;
  diagnosisEn: string;
  sandwichScript: {
    praise: string;
    isolate: string;
    model: string;
    repeat: string;
  };
}

export interface RuleCard {
  id: string;
  arabicTerm: string;
  arabicDefinition: string;
  englishTerm: string;
  transliteration: string;
  englishDefinition: string;
  practicePhrase: string; // phrase used in "Practice Saying It" SpeechRecognition check
  letters?: string[];
  colorRule: TajweedColorKey;
  teachingScript: string;
  arabicTeacherTip: string;
  studentMistake: string;
  phoneticBridge: string;
  quranExample: QuranExample;
  classroomDrill?: ClassroomDrill;
}

export interface Lesson {
  id: string;
  levelId: 1 | 2 | 3;
  order: number;
  titleEn: string;
  titleAr: string;
  subtitleEn: string;
  estimatedMinutes: number;
  showVocalTractMap?: boolean;
  cards: RuleCard[];
}

export interface Level {
  id: 1 | 2 | 3;
  badge: string;
  titleEn: string;
  titleAr: string;
  subtitleEn: string;
  subtitleAr: string;
  passScore: number;
  lessons: Lesson[];
}

export interface VocalTractRegion {
  id: 'jawf' | 'halq' | 'lisan' | 'shafatan' | 'khayshoom';
  arabicName: string;
  englishName: string;
  transliteration: string;
  lettersCount: string;
  letters: string[];
  anatomyEn: string;
  anatomyAr: string;
  teachingScript: string;
  subPoints: { nameEn: string; nameAr: string; letters: string }[];
  color: string;
}

export type CheatSheetCategory = 'corrections' | 'encouragement' | 'articulation' | 'pacing';

export interface CheatSheetPhrase {
  id: string;
  category: CheatSheetCategory;
  situationAr: string;
  englishPhrase: string;
  transliterationTip?: string;
  tags: string[];
}

export type QuizQuestionType = 'mcq' | 'audio' | 'scenario';

export interface QuizQuestion {
  id: string;
  levelId: 1 | 2 | 3;
  type: QuizQuestionType;
  promptEn: string;
  promptAr: string;
  scenarioBox?: {
    studentSaid: string;
    targetAyahWord: string;
  };
  audioExample?: {
    ayahRef: string;
    surahEn: string;
    fallbackUthmani: string;
    hintSegment?: string;
  };
  options: {
    id: string;
    textEn: string;
    textAr?: string;
  }[];
  correctOptionId: string;
  feedbackEn: string;
  feedbackAr: string;
}

export interface LevelQuizResult {
  bestScore: number;
  passed: boolean;
  attempts: number;
  lastAttemptAt: string;
}

export interface CertificateRecord {
  certificateCode: string;
  teacherName: string;
  issuedAt: string;
  verifiedInCloud?: boolean;
}

export interface TeacherProgressState {
  teacherName: string;
  teacherArabicName: string;
  academyName: string;
  completedLessons: string[];
  quizScores: Record<number, LevelQuizResult>;
  certificate: CertificateRecord | null;
  bookmarks: string[];
}

export type UserRole = 'teacher' | 'admin';

export interface CustomLessonContentJson {
  contentType?: 'lesson' | 'interview_qa';
  subtitleEn?: string;
  estimatedMinutes?: number;
  arabicTerm?: string;
  arabicDefinition?: string;
  englishTerm?: string;
  transliteration?: string;
  englishDefinition?: string;
  practicePhrase?: string;
  teachingScript?: string;
  arabicTeacherTip?: string;
  studentMistake?: string;
  phoneticBridge?: string;
  colorRule?: TajweedColorKey;
  ayahRef?: string;
  surahEn?: string;
  surahAr?: string;
  fallbackUthmani?: string;
  highlightSegment?: string;
  highlightTranslit?: string;
  translation?: string;
  ruleNoteEn?: string;
  ruleNoteAr?: string;
}

export interface CustomLessonRecord {
  id: string;
  level: 1 | 2 | 3;
  title_ar: string;
  title_en: string;
  content_json: CustomLessonContentJson;
  is_published: boolean;
  created_at: string;
  updated_at?: string;
}

export interface AdminTeacherRow {
  id: string;
  full_name: string;
  email: string | null;
  role: UserRole;
  current_level: 1 | 2 | 3;
  phone: string | null;
  notes: string | null;
  created_at: string;
  completedLessonsCount: number;
  quizScores: Record<number, number>;
  certificate: {
    id: string;
    certificate_code: string;
    teacher_name: string;
    issued_at: string;
  } | null;
}

export interface AdminCertificateRow {
  id: string;
  user_id: string | null;
  teacher_name: string;
  certificate_code: string;
  issued_at: string;
}
