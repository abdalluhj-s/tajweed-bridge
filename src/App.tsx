import React, { useEffect, useState } from 'react';
import {
  Award,
  BookOpenCheck,
  Headphones,
  MapPin,
  User as UserIcon,
  RotateCcw,
  Cloud,
  CheckCircle2,
} from 'lucide-react';
import type { User } from '@supabase/supabase-js';
import { ALL_LESSONS, LEVELS, QUIZZES } from './data/tajweedData';
import type { TeacherProgressState } from './types/tajweed';
import {
  clearLocalTeacherState,
  generateCertificateCode,
  isSupabaseConfigured,
  loadLocalTeacherState,
  pullProgressFromSupabase,
  saveLocalTeacherState,
  supabase,
  syncProgressToSupabase,
} from './services/supabaseClient';
import { Dashboard } from './components/Dashboard';
import { LessonViewer } from './components/LessonViewer';
import { QuizEngine } from './components/QuizEngine';
import { CertificateView } from './components/CertificateView';
import { LiveClassHelperDrawer } from './components/LiveClassHelperDrawer';
import { VocalTractDiagram } from './components/VocalTractDiagram';
import { AuthModal } from './components/AuthModal';

type ActiveView =
  | { type: 'dashboard' }
  | { type: 'lesson'; lessonId: string }
  | { type: 'quiz'; levelId: 1 | 2 | 3 }
  | { type: 'certificate' }
  | { type: 'makharij' };

export function App() {
  const [state, setState] = useState<TeacherProgressState>(() => loadLocalTeacherState());
  const [view, setView] = useState<ActiveView>({ type: 'dashboard' });
  const [helperOpen, setHelperOpen] = useState(false);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [user, setUser] = useState<User | null>(null);

  // Sync state to localStorage and Supabase (when signed in)
  const updateState = (updater: (prev: TeacherProgressState) => TeacherProgressState) => {
    setState((prev) => {
      const next = updater(prev);
      saveLocalTeacherState(next);
      if (user) {
        void syncProgressToSupabase(user, next);
      }
      return next;
    });
  };

  // Listen for Supabase Auth session changes if configured
  useEffect(() => {
    if (!supabase) return;

    supabase.auth.getSession().then(({ data }) => {
      const sessionUser = data.session?.user ?? null;
      setUser(sessionUser);
      if (sessionUser) {
        pullProgressFromSupabase(sessionUser, loadLocalTeacherState()).then((merged) => {
          setState(merged);
        });
      }
    });

    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      const sessionUser = session?.user ?? null;
      setUser(sessionUser);
      if (sessionUser) {
        pullProgressFromSupabase(sessionUser, loadLocalTeacherState()).then((merged) => {
          setState(merged);
        });
      }
    });

    return () => {
      listener.subscription.unsubscribe();
    };
  }, []);

  const isCertified = Boolean(state.quizScores[3]?.passed);

  const handleMarkLessonComplete = (lessonId: string) => {
    updateState((prev) => {
      if (prev.completedLessons.includes(lessonId)) return prev;
      return {
        ...prev,
        completedLessons: [...prev.completedLessons, lessonId],
      };
    });
  };

  const handleToggleBookmark = (cardId: string) => {
    updateState((prev) => {
      const exists = prev.bookmarks.includes(cardId);
      return {
        ...prev,
        bookmarks: exists ? prev.bookmarks.filter((b) => b !== cardId) : [...prev.bookmarks, cardId],
      };
    });
  };

  const handleCompleteQuiz = (levelId: 1 | 2 | 3, scorePercent: number, passed: boolean) => {
    updateState((prev) => {
      const existing = prev.quizScores[levelId];
      const bestScore = Math.max(existing?.bestScore ?? 0, scorePercent);
      const hasPassed = passed || Boolean(existing?.passed);
      const now = new Date().toISOString();

      let certificate = prev.certificate;
      if (levelId === 3 && hasPassed && !certificate) {
        certificate = {
          certificateCode: generateCertificateCode(),
          teacherName: prev.teacherName,
          issuedAt: now,
          verifiedInCloud: Boolean(user),
        };
      }

      return {
        ...prev,
        quizScores: {
          ...prev.quizScores,
          [levelId]: {
            bestScore,
            passed: hasPassed,
            attempts: (existing?.attempts ?? 0) + 1,
            lastAttemptAt: now,
          },
        },
        certificate,
      };
    });
  };

  const handleUpdateTeacherName = (name: string) => {
    updateState((prev) => ({
      ...prev,
      teacherName: name,
      certificate: prev.certificate ? { ...prev.certificate, teacherName: name } : null,
    }));
  };

  const handleResetProgress = () => {
    if (window.confirm('Reset all local TajweedBridge progress and quiz scores?')) {
      const fresh = clearLocalTeacherState();
      setState(fresh);
      setView({ type: 'dashboard' });
    }
  };

  const activeLesson =
    view.type === 'lesson' ? ALL_LESSONS.find((l) => l.id === view.lessonId) || null : null;
  const activeLessonLevel = activeLesson
    ? LEVELS.find((lvl) => lvl.id === activeLesson.levelId) || null
    : null;
  const activeQuizLevel =
    view.type === 'quiz' ? LEVELS.find((lvl) => lvl.id === view.levelId) || null : null;

  return (
    <div className="min-h-screen flex flex-col bg-cream text-slate-800">
      {/* Sticky Top Navigation Bar */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-cream-200 no-print">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          {/* Brand Logo */}
          <button
            type="button"
            onClick={() => setView({ type: 'dashboard' })}
            className="flex items-center gap-2.5 text-left group"
          >
            <div className="h-10 w-10 rounded-xl bg-emerald-900 text-gold-400 flex items-center justify-center shadow-sm group-hover:bg-emerald-800 transition">
              <BookOpenCheck className="h-5 w-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-base sm:text-lg font-extrabold text-emerald-950 tracking-tight">
                  TajweedBridge
                </span>
                <span className="font-arabic text-sm font-bold text-gold-700 hidden sm:inline">جسر التجويد</span>
              </div>
              <p className="text-[10px] font-semibold text-slate-500 hidden sm:block">
                Teach Tajweed in English • Educator Platform
              </p>
            </div>
          </button>

          {/* Center Navigation Links */}
          <nav className="hidden md:flex items-center gap-1">
            <button
              type="button"
              onClick={() => setView({ type: 'dashboard' })}
              className={`rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                view.type === 'dashboard' || view.type === 'lesson' || view.type === 'quiz'
                  ? 'bg-emerald-50 text-emerald-900'
                  : 'text-slate-600 hover:text-emerald-900 hover:bg-cream'
              }`}
            >
              Certification Path
            </button>
            <button
              type="button"
              onClick={() => setView({ type: 'makharij' })}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                view.type === 'makharij'
                  ? 'bg-emerald-50 text-emerald-900'
                  : 'text-slate-600 hover:text-emerald-900 hover:bg-cream'
              }`}
            >
              <MapPin className="h-3.5 w-3.5" />
              Makharij Lab
            </button>
            <button
              type="button"
              onClick={() => setView({ type: 'certificate' })}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                view.type === 'certificate'
                  ? 'bg-emerald-50 text-emerald-900'
                  : 'text-slate-600 hover:text-emerald-900 hover:bg-cream'
              }`}
            >
              <Award className="h-3.5 w-3.5 text-gold-600" />
              Certificate
              {isCertified && <CheckCircle2 className="h-3.5 w-3.5 text-emerald-700" />}
            </button>
          </nav>

          {/* Right Quick Actions: Live Class Helper + Profile/Sync */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setHelperOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-gold-600 px-3 sm:px-3.5 py-2 text-xs font-extrabold text-white hover:bg-gold-700 shadow-xs transition"
              title="Open Live Class Helper Cheat Sheet"
            >
              <Headphones className="h-4 w-4" />
              <span className="hidden sm:inline">Live Class Helper</span>
              <span className="font-arabic hidden lg:inline text-gold-100">• مساعد الحصة</span>
            </button>

            <button
              type="button"
              onClick={() => setAuthModalOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-slate-700 hover:border-emerald-800 hover:text-emerald-900 transition"
              title="Teacher Profile & Cloud Sync"
            >
              {user ? (
                <Cloud className="h-4 w-4 text-emerald-700" />
              ) : (
                <UserIcon className="h-4 w-4 text-slate-500" />
              )}
              <span className="hidden sm:inline max-w-[110px] truncate">
                {user ? 'Synced' : state.teacherName.split(' ')[0]}
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Container */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 pt-6 sm:pt-8">
        {view.type === 'dashboard' && (
          <Dashboard
            state={state}
            onOpenLesson={(lessonId) => setView({ type: 'lesson', lessonId })}
            onStartQuiz={(levelId) => setView({ type: 'quiz', levelId })}
            onOpenCertificate={() => setView({ type: 'certificate' })}
            onOpenHelper={() => setHelperOpen(true)}
            onOpenMakharijLab={() => setView({ type: 'makharij' })}
            onOpenAuthModal={() => setAuthModalOpen(true)}
          />
        )}

        {view.type === 'lesson' && activeLesson && activeLessonLevel && (
          <LessonViewer
            level={activeLessonLevel}
            lesson={activeLesson}
            isCompleted={state.completedLessons.includes(activeLesson.id)}
            bookmarks={state.bookmarks}
            onToggleBookmark={handleToggleBookmark}
            onMarkComplete={handleMarkLessonComplete}
            onBackToDashboard={() => setView({ type: 'dashboard' })}
            onSelectLesson={(lessonId) => setView({ type: 'lesson', lessonId })}
            onStartQuiz={(levelId) => setView({ type: 'quiz', levelId })}
          />
        )}

        {view.type === 'quiz' && activeQuizLevel && (
          <QuizEngine
            level={activeQuizLevel}
            questions={QUIZZES[activeQuizLevel.id]}
            onCompleteQuiz={handleCompleteQuiz}
            onBackToDashboard={() => setView({ type: 'dashboard' })}
            onGoToCertificate={() => setView({ type: 'certificate' })}
          />
        )}

        {view.type === 'certificate' && (
          <CertificateView
            state={state}
            isUnlocked={isCertified}
            onUpdateTeacherName={handleUpdateTeacherName}
            onBackToDashboard={() => setView({ type: 'dashboard' })}
          />
        )}

        {view.type === 'makharij' && (
          <div className="space-y-5 pb-10">
            <div className="flex items-center justify-between">
              <button
                type="button"
                onClick={() => setView({ type: 'dashboard' })}
                className="rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-bold text-slate-700 hover:border-emerald-800 transition"
              >
                ← Back to Dashboard
              </button>
              <button
                type="button"
                onClick={() => setView({ type: 'lesson', lessonId: 'l1-2' })}
                className="rounded-xl bg-emerald-900 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-800 transition"
              >
                Open Full Makharij Lesson →
              </button>
            </div>
            <VocalTractDiagram />
          </div>
        )}
      </main>

      {/* Floating Quick-Access Live Class Helper Button (Mobile & Desktop Convenience) */}
      <button
        type="button"
        onClick={() => setHelperOpen(true)}
        className="fixed bottom-5 right-5 z-30 inline-flex items-center gap-2 rounded-full bg-emerald-900 text-white px-4 py-3 text-xs font-extrabold shadow-elevated hover:bg-emerald-800 border-2 border-gold-400/60 transition no-print"
        aria-label="Open Live Class Helper"
      >
        <Headphones className="h-4 w-4 text-gold-300" />
        <span>Live Class Helper</span>
      </button>

      {/* Footer */}
      <footer className="border-t border-cream-200 bg-white/80 py-5 px-4 text-xs text-slate-500 no-print">
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <p>
            <strong className="text-emerald-950">TajweedBridge (جسر التجويد)</strong> • Quranic verses & Sheikh
            Al-Husary audio powered by{' '}
            <a
              href="https://alquran.cloud/api"
              target="_blank"
              rel="noreferrer"
              className="underline hover:text-emerald-900"
            >
              AlQuran Cloud API
            </a>{' '}
            • Reference pedagogy inspired by <em>Tajweed Rules of the Qur’an</em>.
          </p>
          <div className="flex items-center gap-4">
            <span>
              Storage:{' '}
              <strong className="text-emerald-800">
                {user ? 'Supabase Cloud + Local' : isSupabaseConfigured ? 'Guest Local (Cloud Ready)' : 'Guest Local Mode'}
              </strong>
            </span>
            <button
              type="button"
              onClick={handleResetProgress}
              className="inline-flex items-center gap-1 text-slate-400 hover:text-rose-600 transition"
            >
              <RotateCcw className="h-3 w-3" /> Reset Progress
            </button>
          </div>
        </div>
      </footer>

      {/* Slide-Over Live Class Helper Drawer */}
      <LiveClassHelperDrawer open={helperOpen} onClose={() => setHelperOpen(false)} />

      {/* Teacher Profile & Supabase Magic Link Auth Modal */}
      <AuthModal
        open={authModalOpen}
        user={user}
        teacherName={state.teacherName}
        onClose={() => setAuthModalOpen(false)}
        onUpdateTeacherName={handleUpdateTeacherName}
      />
    </div>
  );
}

export default App;
