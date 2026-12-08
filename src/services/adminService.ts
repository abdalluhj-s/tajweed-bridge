import type { User } from '@supabase/supabase-js';
import type {
  AdminCertificateRow,
  AdminTeacherRow,
  CustomLessonContentJson,
  CustomLessonRecord,
  Lesson,
  Level,
  RuleCard,
} from '../types/tajweed';
import { generateCertificateCode, supabase } from './supabaseClient';

const LOCAL_CUSTOM_LESSONS_KEY = 'tajweedbridge_custom_lessons_cache_v1';

const ADMIN_EMAIL_ENV = (import.meta.env.VITE_ADMIN_EMAIL as string | undefined)
  ?.trim()
  .replace(/^['"]+|['"]+$/g, '')
  .toLowerCase();

export async function checkIsUserAdmin(user: User | null): Promise<boolean> {
  if (!user) return false;
  if (ADMIN_EMAIL_ENV && user.email?.toLowerCase() === ADMIN_EMAIL_ENV) {
    return true;
  }
  if (!supabase) return false;

  const { data, error } = await supabase
    .from('profiles')
    .select('role')
    .eq('id', user.id)
    .maybeSingle();

  if (error || !data) return false;
  return data.role === 'admin';
}

export function mapCustomLessonToCurriculumLesson(
  record: CustomLessonRecord,
  orderNumber: number
): Lesson {
  const c: CustomLessonContentJson = record.content_json || {};
  const isInterview = c.contentType === 'interview_qa';

  const card: RuleCard = {
    id: `cms-card-${record.id}`,
    arabicTerm: c.arabicTerm || record.title_ar,
    arabicDefinition:
      c.arabicDefinition ||
      (isInterview
        ? 'سؤال متكرر في مقابلات القبول لأكاديميات القرآن الدولية مع الإجابة النموذجية بالإنجليزية.'
        : 'درس مخصص مضاف عبر لوحة إدارة جسر التجويد.'),
    englishTerm: c.englishTerm || record.title_en,
    transliteration: c.transliteration || (isInterview ? 'Academy Interview Q&A' : 'Custom CMS Lesson'),
    englishDefinition:
      c.englishDefinition ||
      c.subtitleEn ||
      'Custom curriculum lesson published dynamically from TajweedBridge Admin CMS.',
    practicePhrase: c.practicePhrase || c.englishTerm || record.title_en,
    colorRule: c.colorRule || (isInterview ? 'ghunnah' : 'makhraj'),
    teachingScript:
      c.teachingScript ||
      '"Practice delivering this explanation calmly and clearly in simple English during your live session."',
    arabicTeacherTip:
      c.arabicTeacherTip || 'راجع العبارة الإنجليزية ونطقها ببطء قبل الحصة أو المقابلة الشخصية.',
    studentMistake:
      c.studentMistake || 'Rushing the explanation or using untranslated technical Arabic terms.',
    phoneticBridge:
      c.phoneticBridge || 'Anchor the concept to a simple English everyday sound or visual hand cue.',
    quranExample: {
      ayahRef: c.ayahRef || '1:1',
      surahEn: c.surahEn || 'Al-Fatihah',
      surahAr: c.surahAr || 'الفاتحة',
      fallbackUthmani: c.fallbackUthmani || 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ',
      highlightSegment: c.highlightSegment || 'الرَّحْمَٰنِ',
      highlightTranslit: c.highlightTranslit || 'Practice Example',
      translation:
        c.translation || 'In the name of Allah, the Entirely Merciful, the Especially Merciful.',
      ruleNoteEn: c.ruleNoteEn || 'Listen to Sheikh Al-Husary and model the exact articulation.',
      ruleNoteAr: c.ruleNoteAr || 'استمع لتلاوة الشيخ الحصري ودرّب الطالب على النطق الدقيق.',
    },
  };

  return {
    id: `cms-${record.id}`,
    levelId: record.level,
    order: orderNumber,
    titleEn: record.title_en,
    titleAr: record.title_ar,
    subtitleEn:
      c.subtitleEn ||
      (isInterview
        ? 'Academy Interview Q&A — model English answer and delivery tips.'
        : 'Custom curriculum lesson added by TajweedBridge administration.'),
    estimatedMinutes: c.estimatedMinutes || 6,
    cards: [card],
  };
}

export function mergeLevelsWithCustomLessons(
  baseLevels: Level[],
  customLessons: CustomLessonRecord[]
): Level[] {
  const published = customLessons.filter((l) => l.is_published);
  if (published.length === 0) return baseLevels;

  return baseLevels.map((lvl) => {
    const extras = published
      .filter((cl) => cl.level === lvl.id)
      .map((cl, idx) => mapCustomLessonToCurriculumLesson(cl, lvl.lessons.length + idx + 1));

    return {
      ...lvl,
      lessons: [...lvl.lessons, ...extras],
    };
  });
}

export async function fetchPublishedCustomLessons(): Promise<CustomLessonRecord[]> {
  if (!supabase) {
    try {
      const cached = localStorage.getItem(LOCAL_CUSTOM_LESSONS_KEY);
      return cached ? (JSON.parse(cached) as CustomLessonRecord[]) : [];
    } catch {
      return [];
    }
  }

  const { data, error } = await supabase
    .from('custom_lessons')
    .select('id, level, title_ar, title_en, content_json, is_published, created_at, updated_at')
    .eq('is_published', true)
    .order('created_at', { ascending: true });

  if (error || !Array.isArray(data)) {
    return [];
  }

  const normalized = data as CustomLessonRecord[];
  try {
    localStorage.setItem(LOCAL_CUSTOM_LESSONS_KEY, JSON.stringify(normalized));
  } catch {
    // ignore
  }
  return normalized;
}

export interface AdminSnapshot {
  teachers: AdminTeacherRow[];
  certificates: AdminCertificateRow[];
  customLessons: CustomLessonRecord[];
  error?: string;
}

export async function fetchAdminSnapshot(): Promise<AdminSnapshot> {
  if (!supabase) {
    return {
      teachers: [],
      certificates: [],
      customLessons: [],
      error: 'Supabase is not configured.',
    };
  }

  const [profilesRes, progressRes, certsRes, lessonsRes] = await Promise.all([
    supabase
      .from('profiles')
      .select('id, full_name, email, role, current_level, phone, notes, created_at')
      .order('created_at', { ascending: false }),
    supabase.from('lesson_progress').select('user_id, lesson_id, completed, quiz_score'),
    supabase
      .from('certificates')
      .select('id, user_id, teacher_name, certificate_code, issued_at')
      .order('issued_at', { ascending: false }),
    supabase
      .from('custom_lessons')
      .select('id, level, title_ar, title_en, content_json, is_published, created_at, updated_at')
      .order('created_at', { ascending: false }),
  ]);

  if (profilesRes.error) {
    return {
      teachers: [],
      certificates: [],
      customLessons: [],
      error: profilesRes.error.message,
    };
  }

  const progressRows = progressRes.data || [];
  const certRows = (certsRes.data || []) as AdminCertificateRow[];
  const lessonRows = (lessonsRes.data || []) as CustomLessonRecord[];

  const teachers: AdminTeacherRow[] = (profilesRes.data || []).map((p) => {
    const userProgress = progressRows.filter((pr) => pr.user_id === p.id);
    const completedLessonsCount = userProgress.filter(
      (pr) => pr.completed && !pr.lesson_id.startsWith('quiz-level-')
    ).length;

    const quizScores: Record<number, number> = {};
    for (const pr of userProgress) {
      if (pr.lesson_id.startsWith('quiz-level-') && typeof pr.quiz_score === 'number') {
        const lvl = Number(pr.lesson_id.replace('quiz-level-', ''));
        if (lvl >= 1 && lvl <= 3) {
          quizScores[lvl] = Math.max(quizScores[lvl] ?? 0, pr.quiz_score);
        }
      }
    }

    const cert = certRows.find((c) => c.user_id === p.id) || null;

    return {
      id: p.id,
      full_name: p.full_name || 'Quran Teacher',
      email: p.email ?? null,
      role: p.role === 'admin' ? 'admin' : 'teacher',
      current_level: (p.current_level >= 1 && p.current_level <= 3 ? p.current_level : 1) as 1 | 2 | 3,
      phone: p.phone ?? null,
      notes: p.notes ?? null,
      created_at: p.created_at,
      completedLessonsCount,
      quizScores,
      certificate: cert
        ? {
            id: cert.id,
            certificate_code: cert.certificate_code,
            teacher_name: cert.teacher_name,
            issued_at: cert.issued_at,
          }
        : null,
    };
  });

  return {
    teachers,
    certificates: certRows,
    customLessons: lessonRows,
  };
}

export async function adminUpdateTeacher(
  teacherId: string,
  updates: {
    full_name?: string;
    current_level?: 1 | 2 | 3;
    phone?: string | null;
    notes?: string | null;
    role?: 'teacher' | 'admin';
  }
): Promise<{ error: string | null }> {
  if (!supabase) return { error: 'Supabase not configured' };

  const { error } = await supabase.from('profiles').update(updates).eq('id', teacherId);
  if (error) return { error: error.message };

  if (updates.current_level && updates.current_level >= 2) {
    const unlockRows = [];
    if (updates.current_level >= 2) {
      unlockRows.push({
        user_id: teacherId,
        lesson_id: 'quiz-level-1',
        completed: true,
        quiz_score: 100,
        updated_at: new Date().toISOString(),
      });
    }
    if (updates.current_level === 3) {
      unlockRows.push({
        user_id: teacherId,
        lesson_id: 'quiz-level-2',
        completed: true,
        quiz_score: 100,
        updated_at: new Date().toISOString(),
      });
    }
    await supabase.from('lesson_progress').upsert(unlockRows, { onConflict: 'user_id,lesson_id' });
  }

  return { error: null };
}

export async function adminIssueCertificate(params: {
  userId?: string | null;
  teacherName: string;
  customCode?: string;
}): Promise<{ data: AdminCertificateRow | null; error: string | null }> {
  if (!supabase) return { data: null, error: 'Supabase not configured' };

  const code = (params.customCode?.trim().toUpperCase() || generateCertificateCode()).replace(/\s+/g, '-');
  const payload = {
    user_id: params.userId || null,
    teacher_name: params.teacherName.trim(),
    certificate_code: code,
    issued_at: new Date().toISOString(),
  };

  const query = params.userId
    ? supabase.from('certificates').upsert(payload, { onConflict: 'user_id' }).select().single()
    : supabase.from('certificates').insert(payload).select().single();

  const { data, error } = await query;
  if (error) return { data: null, error: error.message };
  return { data: data as AdminCertificateRow, error: null };
}

export async function adminRevokeCertificate(certId: string): Promise<{ error: string | null }> {
  if (!supabase) return { error: 'Supabase not configured' };
  const { error } = await supabase.from('certificates').delete().eq('id', certId);
  return { error: error ? error.message : null };
}

export async function adminSaveCustomLesson(
  lesson: Omit<CustomLessonRecord, 'id' | 'created_at' | 'updated_at'> & { id?: string }
): Promise<{ data: CustomLessonRecord | null; error: string | null }> {
  if (!supabase) return { data: null, error: 'Supabase not configured' };

  const now = new Date().toISOString();
  if (lesson.id) {
    const { data, error } = await supabase
      .from('custom_lessons')
      .update({
        level: lesson.level,
        title_ar: lesson.title_ar,
        title_en: lesson.title_en,
        content_json: lesson.content_json,
        is_published: lesson.is_published,
        updated_at: now,
      })
      .eq('id', lesson.id)
      .select()
      .single();

    return { data: (data as CustomLessonRecord) || null, error: error ? error.message : null };
  }

  const { data, error } = await supabase
    .from('custom_lessons')
    .insert({
      level: lesson.level,
      title_ar: lesson.title_ar,
      title_en: lesson.title_en,
      content_json: lesson.content_json,
      is_published: lesson.is_published,
      updated_at: now,
    })
    .select()
    .single();

  return { data: (data as CustomLessonRecord) || null, error: error ? error.message : null };
}

export async function adminDeleteCustomLesson(lessonId: string): Promise<{ error: string | null }> {
  if (!supabase) return { error: 'Supabase not configured' };
  const { error } = await supabase.from('custom_lessons').delete().eq('id', lessonId);
  return { error: error ? error.message : null };
}

export function getDemoAdminSnapshot(): AdminSnapshot {
  return {
    teachers: [
      {
        id: 'demo-t1',
        full_name: 'الشيخ أحمد المنصور',
        email: 'ahmad.mansoor@quranacademy.org',
        role: 'teacher',
        current_level: 3,
        phone: '+20 100 555 0192',
        notes: 'متميز في شرح المخارج — جاهز لمقابلة أكاديمية لندن',
        created_at: new Date(Date.now() - 1000 * 60 * 60 * 24 * 12).toISOString(),
        completedLessonsCount: 9,
        quizScores: { 1: 100, 2: 83, 3: 100 },
        certificate: {
          id: 'demo-c1',
          certificate_code: 'TB-2026-K9M4P2',
          teacher_name: 'Ustadh Ahmad Al-Mansoor',
          issued_at: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2).toISOString(),
        },
      },
      {
        id: 'demo-t2',
        full_name: 'الأستاذة مريم الشريف',
        email: 'mariam.sherif@tajweed.edu',
        role: 'teacher',
        current_level: 2,
        phone: '+20 112 440 8821',
        notes: 'أنهت المستوى الأول بنسبة 100% وتتدرب حالياً على المدود',
        created_at: new Date(Date.now() - 1000 * 60 * 60 * 24 * 6).toISOString(),
        completedLessonsCount: 5,
        quizScores: { 1: 100 },
        certificate: null,
      },
      {
        id: 'demo-t3',
        full_name: 'الأستاذ عمر عبد الرحمن',
        email: 'omar.abdelrahman@onlinequran.net',
        role: 'teacher',
        current_level: 1,
        phone: '+966 55 310 9940',
        notes: 'التحق حديثاً — يحتاج تركيزاً على عبارات الحصة المباشرة',
        created_at: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2).toISOString(),
        completedLessonsCount: 2,
        quizScores: {},
        certificate: null,
      },
    ],
    certificates: [
      {
        id: 'demo-c1',
        user_id: 'demo-t1',
        teacher_name: 'Ustadh Ahmad Al-Mansoor',
        certificate_code: 'TB-2026-K9M4P2',
        issued_at: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2).toISOString(),
      },
    ],
    customLessons: [
      {
        id: 'demo-cms-1',
        level: 3,
        title_ar: 'سؤال مقابلة: كيف تشرح الغنة لطفل عمره ٧ سنوات؟',
        title_en: 'Interview Q&A: Explaining Ghunnah to a 7-Year-Old',
        is_published: true,
        created_at: new Date(Date.now() - 1000 * 60 * 60 * 24 * 4).toISOString(),
        content_json: {
          contentType: 'interview_qa',
          subtitleEn: 'Top academy hiring interview question with a memorable child-friendly English demo.',
          estimatedMinutes: 5,
          arabicTerm: 'سؤال مقابلة: تبسيط الغنة للأطفال',
          arabicDefinition: 'تسأل الأكاديميات الدولية دائماً عن قدرتك على تبسيط أحكام التجويد للأطفال غير الناطقين بالعربية دون مصطلحات معقدة.',
          englishTerm: 'Child-Friendly Ghunnah Demo',
          transliteration: 'Academy Interview Q&A',
          englishDefinition: 'Use a playful bee-humming analogy and the gentle nose-pinch check to make Ghunnah unforgettable for kids.',
          practicePhrase: 'Ghunnah is a gentle buzzing sound that lives inside your nose',
          teachingScript:
            '"Imagine a friendly little honeybee humming softly inside your nose for two seconds — Mmmm! Touch your nose gently to feel the buzz!"',
          arabicTeacherTip: 'أظهر ابتسامة دافئة وحركة يد بسيطة أمام الكاميرا أثناء المقابلة؛ الأكاديميات تقيّم طاقة المعلم وتبسيطه بقدر تقييمها لعلمه.',
          studentMistake: 'Giving a dry adult textbook definition ("nasalization from Al-Khayshoom") to a 7-year-old.',
          phoneticBridge: 'Compare Ghunnah to the gentle hum of "Mmm, yummy!"',
          colorRule: 'ghunnah',
          ayahRef: '114:1',
          surahEn: 'An-Nas',
          surahAr: 'الناس',
          fallbackUthmani: 'قُلْ أَعُوذُ بِرَبِّ النَّاسِ',
          highlightSegment: 'النَّاسِ',
          highlightTranslit: 'An-Naas (2-beat friendly hum)',
          translation: 'Say, "I seek refuge in the Lord of mankind."',
          ruleNoteEn: 'Hold the Noon Mushaddadah hum steadily while counting 2 fingers.',
          ruleNoteAr: 'عدّ حركتين على أصابعك أمام الكاميرا لتعليم الطفل ضبط زمن الغنة.',
        },
      },
    ],
  };
}
