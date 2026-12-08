import React from 'react';
import {
  Award,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  Lock,
  Sparkles,
  Headphones,
  MapPin,
  Trophy,
  Clock,
  ShieldCheck,
} from 'lucide-react';
import { ALL_LESSONS, LEVELS, TAJWEED_COLOR_LEGEND } from '../data/tajweedData';
import type { TeacherProgressState } from '../types/tajweed';

interface DashboardProps {
  state: TeacherProgressState;
  onOpenLesson: (lessonId: string) => void;
  onStartQuiz: (levelId: 1 | 2 | 3) => void;
  onOpenCertificate: () => void;
  onOpenHelper: () => void;
  onOpenMakharijLab: () => void;
  onOpenAuthModal: () => void;
}

export const Dashboard: React.FC<DashboardProps> = ({
  state,
  onOpenLesson,
  onStartQuiz,
  onOpenCertificate,
  onOpenHelper,
  onOpenMakharijLab,
  onOpenAuthModal,
}) => {
  const completedLessonsCount = state.completedLessons.length;
  const totalLessonsCount = ALL_LESSONS.length;
  const passedQuizzesCount = [1, 2, 3].filter((id) => state.quizScores[id]?.passed).length;

  const totalMilestones = totalLessonsCount + 3; // 9 lessons + 3 gate quizzes
  const achievedMilestones = completedLessonsCount + passedQuizzesCount;
  const overallProgress = Math.round((achievedMilestones / totalMilestones) * 100);

  const isLevelUnlocked = (levelId: 1 | 2 | 3): boolean => {
    if (levelId === 1) return true;
    if (levelId === 2) return Boolean(state.quizScores[1]?.passed);
    return Boolean(state.quizScores[2]?.passed);
  };

  const isCertified = Boolean(state.quizScores[3]?.passed);

  // Determine recommended next action
  const nextRecommendedLesson = ALL_LESSONS.find(
    (l) => isLevelUnlocked(l.levelId) && !state.completedLessons.includes(l.id)
  );

  return (
    <div className="space-y-8 pb-12">
      {/* Hero Banner — Teacher Readiness Command Center */}
      <section className="rounded-3xl bg-emerald-900 text-white p-6 sm:p-8 shadow-elevated islamic-pattern relative overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center relative z-10">
          <div className="lg:col-span-7 space-y-4">
            <div className="inline-flex items-center gap-2 rounded-full bg-gold-600/25 border border-gold-400/40 px-3.5 py-1 text-xs font-bold text-gold-100">
              <Sparkles className="h-3.5 w-3.5 text-gold-300" />
              3-Level Bilingual Quran Educator Certification
            </div>

            <div className="space-y-1.5">
              <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight leading-tight">
                Welcome, <button type="button" onClick={onOpenAuthModal} className="underline decoration-gold-400/70 underline-offset-4 hover:text-gold-200 transition">{state.teacherName}</button>
              </h1>
              <p dir="rtl" className="font-arabic text-lg sm:text-xl font-bold text-gold-300 text-right sm:text-left">
                جسر التجويد — طريقك العملي لتدريس التجويد لغير الناطقين بالعربية بالإنجليزية
              </p>
            </div>

            <p className="text-sm text-emerald-100/90 max-w-xl leading-relaxed">
              Master authoritative English Tajweed terminology, ready-to-use classroom scripts, Sheikh Al-Husary
              recitation models, and live error-correction drills to thrive in international online Quran academies.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              {isCertified ? (
                <button
                  type="button"
                  onClick={onOpenCertificate}
                  className="inline-flex items-center gap-2 rounded-xl bg-gold-600 px-5 py-3 text-sm font-extrabold text-white hover:bg-gold-500 shadow-md transition"
                >
                  <Award className="h-4 w-4" />
                  View & Download Certificate
                </button>
              ) : nextRecommendedLesson ? (
                <button
                  type="button"
                  onClick={() => onOpenLesson(nextRecommendedLesson.id)}
                  className="inline-flex items-center gap-2 rounded-xl bg-gold-600 px-5 py-3 text-sm font-extrabold text-white hover:bg-gold-500 shadow-md transition"
                >
                  <BookOpen className="h-4 w-4" />
                  Continue: L{nextRecommendedLesson.levelId}.{nextRecommendedLesson.order} — {nextRecommendedLesson.titleEn.split('—')[0].trim()}
                  <ChevronRight className="h-4 w-4" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => onStartQuiz(passedQuizzesCount === 0 ? 1 : passedQuizzesCount === 1 ? 2 : 3)}
                  className="inline-flex items-center gap-2 rounded-xl bg-gold-600 px-5 py-3 text-sm font-extrabold text-white hover:bg-gold-500 shadow-md transition"
                >
                  <Trophy className="h-4 w-4" />
                  Take Next Level Gate Quiz
                </button>
              )}

              <button
                type="button"
                onClick={onOpenHelper}
                className="inline-flex items-center gap-2 rounded-xl bg-white/12 border border-white/20 px-4 py-3 text-sm font-bold text-white hover:bg-white/20 transition"
              >
                <Headphones className="h-4 w-4 text-gold-300" />
                Live Class Helper (28 Phrases)
              </button>
            </div>
          </div>

          {/* Right Readiness Gauge Card */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl bg-emerald-950/65 border border-white/15 p-5 space-y-4 backdrop-blur-xs">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-emerald-200">
                    Teaching Readiness Index
                  </p>
                  <p className="text-3xl font-extrabold text-white mt-0.5">{overallProgress}%</p>
                </div>
                <div
                  className={`h-12 w-12 rounded-2xl flex items-center justify-center ${
                    isCertified ? 'bg-gold-600 text-white' : 'bg-white/10 text-gold-300'
                  }`}
                >
                  {isCertified ? <Award className="h-6 w-6" /> : <ShieldCheck className="h-6 w-6" />}
                </div>
              </div>

              {/* Overall Progress Bar */}
              <div className="h-3 w-full rounded-full bg-white/15 overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-gold-400 to-emerald-400 transition-all duration-500"
                  style={{ width: `${Math.max(4, overallProgress)}%` }}
                />
              </div>

              {/* 3 Stat Tiles */}
              <div className="grid grid-cols-3 gap-2.5 text-center">
                <div className="rounded-xl bg-white/10 p-2.5">
                  <p className="text-lg font-extrabold text-white">
                    {completedLessonsCount}/{totalLessonsCount}
                  </p>
                  <p className="text-[11px] text-emerald-200">Lessons</p>
                </div>
                <div className="rounded-xl bg-white/10 p-2.5">
                  <p className="text-lg font-extrabold text-gold-300">{passedQuizzesCount}/3</p>
                  <p className="text-[11px] text-emerald-200">Gate Quizzes</p>
                </div>
                <div className="rounded-xl bg-white/10 p-2.5">
                  <p className="text-lg font-extrabold text-emerald-300">
                    {isCertified ? 'Ready' : `Lvl ${passedQuizzesCount + 1}`}
                  </p>
                  <p className="text-[11px] text-emerald-200">Status</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Teaching Tools Strip */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <button
          type="button"
          onClick={onOpenMakharijLab}
          className="text-left rounded-2xl border border-emerald-900/12 bg-white p-4 shadow-card hover:border-emerald-700 hover:shadow-elevated transition flex items-start gap-3.5"
        >
          <div className="h-11 w-11 rounded-xl bg-emerald-50 text-emerald-900 flex items-center justify-center shrink-0">
            <MapPin className="h-5 w-5" />
          </div>
          <div>
            <h3 className="text-sm font-extrabold text-emerald-950">Interactive Vocal Tract Map</h3>
            <p className="text-xs text-slate-600 mt-0.5">
              Click any of the 5 Makharij zones for anatomy & ready-to-read English student cues.
            </p>
          </div>
        </button>

        <button
          type="button"
          onClick={onOpenHelper}
          className="text-left rounded-2xl border border-gold-400/40 bg-gold-50/60 p-4 shadow-card hover:border-gold-600 hover:shadow-elevated transition flex items-start gap-3.5"
        >
          <div className="h-11 w-11 rounded-xl bg-gold-600 text-white flex items-center justify-center shrink-0">
            <Headphones className="h-5 w-5" />
          </div>
          <div>
            <h3 className="text-sm font-extrabold text-emerald-950">Live Class Helper (Zoom/Meet)</h3>
            <p className="text-xs text-slate-700 mt-0.5">
              28 searchable English phrases for live corrections, praise & articulation cues.
            </p>
          </div>
        </button>

        <button
          type="button"
          onClick={onOpenCertificate}
          className="text-left rounded-2xl border border-emerald-900/12 bg-white p-4 shadow-card hover:border-emerald-700 hover:shadow-elevated transition flex items-start gap-3.5"
        >
          <div className="h-11 w-11 rounded-xl bg-emerald-900 text-gold-300 flex items-center justify-center shrink-0">
            <Award className="h-5 w-5" />
          </div>
          <div>
            <h3 className="text-sm font-extrabold text-emerald-950">
              {isCertified ? 'Your Certificate Is Ready!' : 'Readiness Certificate & Verifier'}
            </h3>
            <p className="text-xs text-slate-600 mt-0.5">
              {isCertified
                ? 'Download PNG or print PDF with your verified credential ID.'
                : 'Pass Level 3 (80%+) to unlock your verifiable academy credential.'}
            </p>
          </div>
        </button>
      </section>

      {/* 3-Level Certification Path */}
      <section className="space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-emerald-950">
              Your 3-Level Certification Roadmap
            </h2>
            <p className="text-sm text-slate-600">
              Complete all 3 bilingual lessons in a level and score 80%+ on the gate quiz to unlock the next tier.
            </p>
          </div>
          <p dir="rtl" className="font-arabic text-base font-bold text-emerald-800">
            مسار التأهيل المعتمد (٣ مستويات • ٩ دروس • ٣ اختبارات)
          </p>
        </div>

        <div className="space-y-5">
          {LEVELS.map((level) => {
            const unlocked = isLevelUnlocked(level.id);
            const quizResult = state.quizScores[level.id];
            const levelCompletedLessons = level.lessons.filter((l) =>
              state.completedLessons.includes(l.id)
            ).length;

            return (
              <div
                key={level.id}
                className={`rounded-3xl border transition overflow-hidden ${
                  unlocked
                    ? 'border-emerald-900/15 bg-white shadow-card'
                    : 'border-slate-200 bg-slate-50/80 opacity-85'
                }`}
              >
                {/* Level Header */}
                <div
                  className={`px-5 sm:px-6 py-4 border-b flex flex-wrap items-center justify-between gap-3 ${
                    quizResult?.passed
                      ? 'bg-emerald-50/90 border-emerald-200'
                      : unlocked
                        ? 'bg-cream/80 border-cream-200'
                        : 'bg-slate-100/80 border-slate-200'
                  }`}
                >
                  <div className="space-y-0.5">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span
                        className={`rounded-full px-3 py-0.5 text-xs font-extrabold ${
                          quizResult?.passed
                            ? 'bg-emerald-900 text-white'
                            : unlocked
                              ? 'bg-gold-100 text-gold-700'
                              : 'bg-slate-200 text-slate-600'
                        }`}
                      >
                        {level.badge}
                      </span>
                      {quizResult?.passed && (
                        <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-800">
                          <CheckCircle2 className="h-4 w-4 text-emerald-700" />
                          Certified ({quizResult.bestScore}%)
                        </span>
                      )}
                      {!unlocked && (
                        <span className="inline-flex items-center gap-1 text-xs font-bold text-slate-500">
                          <Lock className="h-3.5 w-3.5" />
                          Pass Level {level.id - 1} Quiz (80%+) to unlock
                        </span>
                      )}
                    </div>
                    <h3 className="text-lg sm:text-xl font-extrabold text-emerald-950">{level.titleEn}</h3>
                    <p className="text-xs sm:text-sm text-slate-600">{level.subtitleEn}</p>
                  </div>

                  <div dir="rtl" className="text-right">
                    <p className="font-arabic text-base sm:text-lg font-extrabold text-emerald-900">{level.titleAr}</p>
                    <p className="font-arabic text-xs text-slate-500 mt-0.5">
                      الدروس المكتملة: {levelCompletedLessons} من {level.lessons.length}
                    </p>
                  </div>
                </div>

                {/* Lessons Grid + Gate Quiz Footer */}
                <div className="p-5 sm:p-6 space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
                    {level.lessons.map((lesson) => {
                      const done = state.completedLessons.includes(lesson.id);
                      return (
                        <button
                          key={lesson.id}
                          type="button"
                          disabled={!unlocked}
                          onClick={() => onOpenLesson(lesson.id)}
                          className={`text-left rounded-2xl border p-4 transition flex flex-col justify-between gap-3 ${
                            !unlocked
                              ? 'border-slate-200 bg-slate-100/60 cursor-not-allowed'
                              : done
                                ? 'border-emerald-200 bg-emerald-50/40 hover:border-emerald-700 hover:shadow-sm'
                                : 'border-cream-200 bg-cream/40 hover:border-emerald-800 hover:bg-white hover:shadow-sm'
                          }`}
                        >
                          <div className="space-y-1.5">
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-[11px] font-extrabold uppercase tracking-wider text-gold-700">
                                Lesson {lesson.order}
                              </span>
                              {done ? (
                                <CheckCircle2 className="h-4 w-4 text-emerald-700" />
                              ) : !unlocked ? (
                                <Lock className="h-3.5 w-3.5 text-slate-400" />
                              ) : (
                                <span className="inline-flex items-center gap-1 text-[11px] text-slate-500">
                                  <Clock className="h-3 w-3" /> {lesson.estimatedMinutes}m
                                </span>
                              )}
                            </div>
                            <h4 className="text-sm font-extrabold text-slate-900 leading-snug">{lesson.titleEn}</h4>
                            <p dir="rtl" className="font-arabic text-xs font-bold text-emerald-800 text-right">
                              {lesson.titleAr}
                            </p>
                          </div>

                          <div className="flex items-center justify-between pt-2 border-t border-slate-200/70 text-xs font-bold text-emerald-900">
                            <span>{lesson.cards.length} Bilingual Cards</span>
                            <span className="inline-flex items-center gap-0.5">
                              {done ? 'Review' : 'Start'} <ChevronRight className="h-3.5 w-3.5" />
                            </span>
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  {/* Level Gate Quiz Row */}
                  <div className="rounded-2xl bg-cream/80 border border-cream-200 p-4 flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <p className="text-sm font-extrabold text-emerald-950">
                        Level {level.id} Gate Assessment — MCQ + Al-Husary Audio + Student Mistake Scenarios
                      </p>
                      <p className="text-xs text-slate-600 mt-0.5">
                        Minimum passing score: <strong>{level.passScore}%</strong> (5 of 6 questions)
                        {quizResult ? ` • Best score: ${quizResult.bestScore}% (${quizResult.attempts} attempt${quizResult.attempts > 1 ? 's' : ''})` : ''}
                      </p>
                    </div>

                    <button
                      type="button"
                      disabled={!unlocked}
                      onClick={() => onStartQuiz(level.id)}
                      className={`inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-xs font-extrabold transition shadow-xs ${
                        !unlocked
                          ? 'bg-slate-200 text-slate-500 cursor-not-allowed'
                          : quizResult?.passed
                            ? 'bg-white border border-emerald-800 text-emerald-900 hover:bg-emerald-50'
                            : 'bg-emerald-900 text-white hover:bg-emerald-800'
                      }`}
                    >
                      <Trophy className="h-4 w-4 text-gold-400" />
                      {quizResult?.passed ? `Retake Level ${level.id} Quiz` : `Take Level ${level.id} Gate Quiz`}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Color-Coded Tajweed Reference Legend */}
      <section className="rounded-3xl border border-emerald-900/12 bg-white p-5 sm:p-6 shadow-card">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <h3 className="text-base font-extrabold text-emerald-950">Color-Coded Tajweed Highlighting Legend</h3>
          <span dir="rtl" className="font-arabic text-xs font-bold text-emerald-800">
            دليل ألوان أحكام التجويد في الأمثلة القرآنية
          </span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
          {Object.values(TAJWEED_COLOR_LEGEND).map((meta) => (
            <div key={meta.key} className="rounded-xl border border-slate-100 bg-cream/50 p-3 flex items-start gap-2.5">
              <span className={`h-3 w-3 rounded-full mt-1 shrink-0 ${meta.dotColor}`} />
              <div>
                <p className="text-xs font-extrabold text-slate-900">{meta.labelEn}</p>
                <p dir="rtl" className="font-arabic text-[11px] font-bold text-emerald-800">
                  {meta.labelAr}
                </p>
                <p className="text-[11px] text-slate-500 mt-0.5">{meta.descriptionEn}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
