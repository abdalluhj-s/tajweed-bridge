import { createClient, type SupabaseClient, type User } from '@supabase/supabase-js';
import type { CertificateRecord, TeacherProgressState } from '../types/tajweed';

function sanitizeEnvValue(raw: unknown): string | undefined {
  if (typeof raw !== 'string') return undefined;
  const cleaned = raw.trim().replace(/^['"]+|['"]+$/g, '').trim();
  return cleaned.length > 0 ? cleaned : undefined;
}

function isValidHttpUrl(value: string | undefined): value is string {
  if (!value) return false;
  try {
    const parsed = new URL(value);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

const SUPABASE_URL = sanitizeEnvValue(import.meta.env.VITE_SUPABASE_URL);
const SUPABASE_ANON_KEY = sanitizeEnvValue(import.meta.env.VITE_SUPABASE_ANON_KEY);

export const isSupabaseConfigured = Boolean(
  isValidHttpUrl(SUPABASE_URL) &&
    SUPABASE_ANON_KEY &&
    !SUPABASE_URL.includes('your-project-ref') &&
    !SUPABASE_ANON_KEY.includes('your-supabase-anon-key')
);

function buildSupabaseClient(): SupabaseClient | null {
  if (!isSupabaseConfigured || !SUPABASE_URL || !SUPABASE_ANON_KEY) return null;
  try {
    return createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
  } catch {
    return null;
  }
}

export const supabase: SupabaseClient | null = buildSupabaseClient();

const STORAGE_KEY = 'tajweedbridge_teacher_state_v2';

export const DEFAULT_TEACHER_STATE: TeacherProgressState = {
  teacherName: 'Ustadh Ahmad Al-Mansoor',
  teacherArabicName: 'الأستاذ أحمد المنصور',
  academyName: 'International Quran Academy',
  completedLessons: [],
  quizScores: {},
  certificate: null,
  bookmarks: [],
};

export function loadLocalTeacherState(): TeacherProgressState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULT_TEACHER_STATE };
    const parsed = JSON.parse(raw) as Partial<TeacherProgressState>;
    return {
      ...DEFAULT_TEACHER_STATE,
      ...parsed,
      completedLessons: Array.isArray(parsed.completedLessons) ? parsed.completedLessons : [],
      quizScores: parsed.quizScores && typeof parsed.quizScores === 'object' ? parsed.quizScores : {},
      bookmarks: Array.isArray(parsed.bookmarks) ? parsed.bookmarks : [],
    };
  } catch {
    return { ...DEFAULT_TEACHER_STATE };
  }
}

export function saveLocalTeacherState(state: TeacherProgressState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore quota errors
  }
}

export function clearLocalTeacherState(): TeacherProgressState {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // ignore
  }
  return { ...DEFAULT_TEACHER_STATE };
}

export function generateCertificateCode(): string {
  const year = new Date().getFullYear();
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let token = '';
  for (let i = 0; i < 6; i++) {
    token += alphabet[Math.floor(Math.random() * alphabet.length)];
  }
  return `TB-${year}-${token}`;
}

export async function signInWithMagicLink(email: string, fullName?: string): Promise<{ error: string | null }> {
  if (!supabase) {
    return { error: 'Cloud sync is not configured yet. You can continue seamlessly in Guest Mode!' };
  }
  const { error } = await supabase.auth.signInWithOtp({
    email,
    options: {
      emailRedirectTo: window.location.origin,
      data: fullName ? { full_name: fullName } : undefined,
    },
  });
  return { error: error ? error.message : null };
}

export async function signOutTeacher(): Promise<void> {
  if (!supabase) return;
  await supabase.auth.signOut();
}

export async function syncProgressToSupabase(user: User, state: TeacherProgressState): Promise<void> {
  if (!supabase) return;

  const currentLevel = state.quizScores[2]?.passed ? 3 : state.quizScores[1]?.passed ? 2 : 1;

  await supabase.from('profiles').upsert({
    id: user.id,
    full_name: state.teacherName,
    current_level: currentLevel,
  });

  // Sync completed lessons
  const lessonRows = state.completedLessons.map((lessonId) => ({
    user_id: user.id,
    lesson_id: lessonId,
    completed: true,
    updated_at: new Date().toISOString(),
  }));

  // Sync level quiz scores as lesson_id = "quiz-level-1", etc.
  const quizRows = Object.entries(state.quizScores).map(([levelId, result]) => ({
    user_id: user.id,
    lesson_id: `quiz-level-${levelId}`,
    completed: result.passed,
    quiz_score: result.bestScore,
    updated_at: result.lastAttemptAt,
  }));

  const allProgress = [...lessonRows, ...quizRows];
  if (allProgress.length > 0) {
    await supabase.from('lesson_progress').upsert(allProgress, { onConflict: 'user_id,lesson_id' });
  }

  if (state.certificate) {
    await supabase.from('certificates').upsert(
      {
        user_id: user.id,
        teacher_name: state.certificate.teacherName,
        certificate_code: state.certificate.certificateCode,
        issued_at: state.certificate.issuedAt,
      },
      { onConflict: 'user_id' }
    );
  }
}

export async function pullProgressFromSupabase(
  user: User,
  localFallback: TeacherProgressState
): Promise<TeacherProgressState> {
  if (!supabase) return localFallback;

  const [{ data: profile }, { data: progressRows }, { data: certRow }] = await Promise.all([
    supabase.from('profiles').select('full_name, current_level').eq('id', user.id).maybeSingle(),
    supabase.from('lesson_progress').select('lesson_id, completed, quiz_score, updated_at').eq('user_id', user.id),
    supabase
      .from('certificates')
      .select('teacher_name, certificate_code, issued_at')
      .eq('user_id', user.id)
      .maybeSingle(),
  ]);

  const completedSet = new Set<string>(localFallback.completedLessons);
  const quizScores = { ...localFallback.quizScores };

  if (Array.isArray(progressRows)) {
    for (const row of progressRows) {
      if (row.lesson_id.startsWith('quiz-level-')) {
        const levelId = Number(row.lesson_id.replace('quiz-level-', ''));
        if (levelId >= 1 && levelId <= 3 && typeof row.quiz_score === 'number') {
          const prev = quizScores[levelId];
          const bestScore = Math.max(prev?.bestScore ?? 0, row.quiz_score);
          quizScores[levelId] = {
            bestScore,
            passed: bestScore >= 80 || Boolean(row.completed) || Boolean(prev?.passed),
            attempts: Math.max(prev?.attempts ?? 0, 1),
            lastAttemptAt: row.updated_at || new Date().toISOString(),
          };
        }
      } else if (row.completed) {
        completedSet.add(row.lesson_id);
      }
    }
  }

  const certificate: CertificateRecord | null = certRow
    ? {
        certificateCode: certRow.certificate_code,
        teacherName: certRow.teacher_name,
        issuedAt: certRow.issued_at,
        verifiedInCloud: true,
      }
    : localFallback.certificate;

  const merged: TeacherProgressState = {
    ...localFallback,
    teacherName: profile?.full_name || localFallback.teacherName,
    completedLessons: Array.from(completedSet),
    quizScores,
    certificate,
  };

  saveLocalTeacherState(merged);
  return merged;
}

export async function verifyCertificateByCode(
  code: string,
  localCert: CertificateRecord | null
): Promise<{ found: boolean; certificate?: CertificateRecord; source?: 'supabase' | 'local' }> {
  const cleaned = code.trim().toUpperCase();
  if (!cleaned) return { found: false };

  if (supabase) {
    const { data, error } = await supabase
      .from('certificates')
      .select('teacher_name, certificate_code, issued_at')
      .eq('certificate_code', cleaned)
      .maybeSingle();

    if (!error && data) {
      return {
        found: true,
        source: 'supabase',
        certificate: {
          certificateCode: data.certificate_code,
          teacherName: data.teacher_name,
          issuedAt: data.issued_at,
          verifiedInCloud: true,
        },
      };
    }
  }

  if (localCert && localCert.certificateCode.toUpperCase() === cleaned) {
    return {
      found: true,
      source: 'local',
      certificate: localCert,
    };
  }

  return { found: false };
}
