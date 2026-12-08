import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  CheckCircle2,
  Copy,
  Check,
  Volume2,
  MessageSquareQuote,
  AlertTriangle,
  Sparkles,
  Layers,
  LayoutList,
  Eye,
  GraduationCap,
} from 'lucide-react';
import type { Lesson, Level, RuleCard } from '../types/tajweed';
import { TAJWEED_COLOR_LEGEND } from '../data/tajweedData';
import { speakEnglishText } from '../services/quranApi';
import { QuranAudioCard } from './QuranAudioCard';
import { VocalTractDiagram } from './VocalTractDiagram';
import { PronunciationChecker } from './PronunciationChecker';

interface LessonViewerProps {
  level: Level;
  lesson: Lesson;
  isCompleted: boolean;
  bookmarks: string[];
  onToggleBookmark: (cardId: string) => void;
  onMarkComplete: (lessonId: string) => void;
  onBackToDashboard: () => void;
  onSelectLesson: (lessonId: string) => void;
  onStartQuiz: (levelId: 1 | 2 | 3) => void;
}

export const LessonViewer: React.FC<LessonViewerProps> = ({
  level,
  lesson,
  isCompleted,
  bookmarks,
  onToggleBookmark,
  onMarkComplete,
  onBackToDashboard,
  onSelectLesson,
  onStartQuiz,
}) => {
  const [viewMode, setViewMode] = useState<'flashcard' | 'all'>('flashcard');
  const [cardIndex, setCardIndex] = useState(0);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [speakingKey, setSpeakingKey] = useState<string | null>(null);
  const [revealedDrills, setRevealedDrills] = useState<Record<string, boolean>>({});

  useEffect(() => {
    setCardIndex(0);
    setRevealedDrills({});
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [lesson.id]);

  const currentLessonIdx = level.lessons.findIndex((l) => l.id === lesson.id);
  const nextLesson = level.lessons[currentLessonIdx + 1] || null;

  const cardsToRender: RuleCard[] =
    viewMode === 'flashcard' ? [lesson.cards[cardIndex] || lesson.cards[0]] : lesson.cards;

  const handleSpeak = (key: string, text: string) => {
    speakEnglishText(text.replace(/^"|"$/g, ''), {
      rate: 0.9,
      onStart: () => setSpeakingKey(key),
      onEnd: () => setSpeakingKey(null),
      onError: () => setSpeakingKey(null),
    });
  };

  const handleCopyScript = async (cardId: string, script: string) => {
    try {
      await navigator.clipboard.writeText(script.replace(/^"|"$/g, ''));
      setCopiedId(cardId);
      window.setTimeout(() => setCopiedId((prev) => (prev === cardId ? null : prev)), 1800);
    } catch {
      // ignore
    }
  };

  const toggleDrillReveal = (cardId: string) => {
    setRevealedDrills((prev) => ({ ...prev, [cardId]: !prev[cardId] }));
  };

  return (
    <div className="space-y-6 pb-10">
      {/* Top Breadcrumb & Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBackToDashboard}
          className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-bold text-slate-700 hover:border-emerald-800 hover:text-emerald-900 transition shadow-xs"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Roadmap
        </button>

        <div className="flex items-center gap-2">
          <div className="inline-flex rounded-xl bg-white border border-slate-200 p-1 shadow-xs">
            <button
              type="button"
              onClick={() => setViewMode('flashcard')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                viewMode === 'flashcard' ? 'bg-emerald-900 text-white' : 'text-slate-600 hover:text-emerald-900'
              }`}
            >
              <Layers className="h-3.5 w-3.5" />
              Flashcard Focus
            </button>
            <button
              type="button"
              onClick={() => setViewMode('all')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                viewMode === 'all' ? 'bg-emerald-900 text-white' : 'text-slate-600 hover:text-emerald-900'
              }`}
            >
              <LayoutList className="h-3.5 w-3.5" />
              All {lesson.cards.length} Cards
            </button>
          </div>
        </div>
      </div>

      {/* Lesson Hero Header */}
      <div className="rounded-3xl bg-emerald-900 text-white p-6 sm:p-7 shadow-elevated islamic-pattern">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-gold-600/25 border border-gold-400/40 px-3 py-1 text-xs font-bold text-gold-100">
            {level.badge} • Lesson {lesson.order} of {level.lessons.length}
          </span>
          {isCompleted && (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/25 border border-emerald-300/40 px-3 py-1 text-xs font-bold text-emerald-100">
              <CheckCircle2 className="h-3.5 w-3.5" /> Lesson Completed
            </span>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-end">
          <div className="lg:col-span-7">
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">{lesson.titleEn}</h1>
            <p className="text-sm text-emerald-100/90 mt-1.5">{lesson.subtitleEn}</p>
          </div>
          <div dir="rtl" className="lg:col-span-5 text-right">
            <p className="font-arabic text-xl sm:text-2xl font-bold text-gold-300">{lesson.titleAr}</p>
            <p className="font-arabic text-xs text-emerald-100/80 mt-1">
              {lesson.cards.length} بطاقات تفاعلية ثنائية اللغة • ~{lesson.estimatedMinutes} دقائق
            </p>
          </div>
        </div>
      </div>

      {/* Optional Interactive Vocal Tract Map (Level 1 Lesson 2) */}
      {lesson.showVocalTractMap && <VocalTractDiagram />}

      {/* Flashcard Stepper Navigation */}
      {viewMode === 'flashcard' && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-white border border-cream-200 px-4 py-3 shadow-xs">
          <div className="flex items-center gap-1.5 overflow-x-auto">
            {lesson.cards.map((c, idx) => (
              <button
                key={c.id}
                type="button"
                onClick={() => setCardIndex(idx)}
                className={`rounded-xl px-3 py-1.5 text-xs font-bold transition whitespace-nowrap ${
                  idx === cardIndex
                    ? 'bg-emerald-900 text-white shadow-xs'
                    : 'bg-cream text-slate-600 hover:bg-emerald-50 hover:text-emerald-900'
                }`}
              >
                Card {idx + 1}: <span className="font-arabic">{c.arabicTerm.split(' ')[0]}</span>
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={cardIndex === 0}
              onClick={() => setCardIndex((i) => Math.max(0, i - 1))}
              className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 hover:border-emerald-800 disabled:opacity-40 transition"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> Prev
            </button>
            <span className="text-xs font-bold text-slate-500">
              {cardIndex + 1} / {lesson.cards.length}
            </span>
            <button
              type="button"
              disabled={cardIndex === lesson.cards.length - 1}
              onClick={() => setCardIndex((i) => Math.min(lesson.cards.length - 1, i + 1))}
              className="inline-flex items-center gap-1 rounded-xl bg-emerald-900 px-3 py-1.5 text-xs font-bold text-white hover:bg-emerald-800 disabled:opacity-40 transition"
            >
              Next <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* Bilingual Rule Cards */}
      <div className="space-y-6">
        {cardsToRender.map((card) => {
          const colorMeta = TAJWEED_COLOR_LEGEND[card.colorRule] || TAJWEED_COLOR_LEGEND.makhraj;
          const isBookmarked = bookmarks.includes(card.id);
          const drillRevealed = Boolean(revealedDrills[card.id]);

          return (
            <article
              key={card.id}
              className="rounded-3xl border border-emerald-900/12 bg-white shadow-card overflow-hidden"
            >
              {/* Top Color Accent Bar */}
              <div className="flex items-center justify-between gap-2 bg-cream/90 border-b border-cream-200 px-5 py-3">
                <div className="flex items-center gap-2 flex-wrap">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold ${colorMeta.badgeBg} ${colorMeta.badgeText}`}
                  >
                    <span className={`h-2 w-2 rounded-full ${colorMeta.dotColor}`} />
                    {colorMeta.labelEn}
                  </span>
                  {card.letters && card.letters.length > 0 && (
                    <div dir="rtl" className="flex items-center gap-1 flex-wrap">
                      {card.letters.map((ltr, i) => (
                        <span
                          key={i}
                          className="font-quran text-base font-bold bg-white border border-emerald-900/15 text-emerald-950 px-2 py-0.5 rounded-lg"
                        >
                          {ltr}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => onToggleBookmark(card.id)}
                  className={`inline-flex items-center gap-1 rounded-xl px-2.5 py-1.5 text-xs font-bold transition ${
                    isBookmarked
                      ? 'bg-gold-100 text-gold-700'
                      : 'text-slate-500 hover:bg-white hover:text-emerald-900'
                  }`}
                >
                  <Bookmark className={`h-3.5 w-3.5 ${isBookmarked ? 'fill-gold-600' : ''}`} />
                  {isBookmarked ? 'Saved' : 'Save'}
                </button>
              </div>

              <div className="p-5 sm:p-6 space-y-5">
                {/* 1 & 2. BILINGUAL SIDE-BY-SIDE: English Term (LTR) + Arabic Term (RTL) */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                  {/* English Side (LTR) */}
                  <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 sm:p-5 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <span className="text-[11px] font-bold uppercase tracking-wider text-gold-700">
                            English Term & Transliteration
                          </span>
                          <h2 className="text-xl font-extrabold text-emerald-950 mt-0.5">{card.englishTerm}</h2>
                          <p className="text-sm font-semibold text-emerald-700 italic">{card.transliteration}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            handleSpeak(`term-${card.id}`, `${card.transliteration}. ${card.englishTerm}`)
                          }
                          className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold transition shrink-0 ${
                            speakingKey === `term-${card.id}`
                              ? 'bg-gold-600 text-white'
                              : 'bg-emerald-900 text-white hover:bg-emerald-800'
                          }`}
                        >
                          <Volume2
                            className={`h-3.5 w-3.5 ${speakingKey === `term-${card.id}` ? 'animate-pulse' : ''}`}
                          />
                          Listen
                        </button>
                      </div>
                      <p className="text-sm text-slate-700 leading-relaxed mt-3">{card.englishDefinition}</p>
                    </div>
                  </div>

                  {/* Arabic Side (RTL) */}
                  <div
                    dir="rtl"
                    className="rounded-2xl border border-emerald-900/15 bg-emerald-50/45 p-4 sm:p-5 text-right flex flex-col justify-between"
                  >
                    <div>
                      <span className="font-arabic text-[11px] font-bold text-emerald-800">
                        المصطلح والتعريف بالعربية
                      </span>
                      <h2 className="font-arabic text-2xl font-extrabold text-emerald-950 mt-0.5">
                        {card.arabicTerm}
                      </h2>
                      <p className="font-arabic text-sm sm:text-base text-slate-800 leading-loose mt-2.5">
                        {card.arabicDefinition}
                      </p>
                    </div>
                  </div>
                </div>

                {/* 3. HOW TO EXPLAIN IT TO A NON-ARAB STUDENT (Ready-to-Use Classroom Script) */}
                <div className="rounded-2xl border-2 border-gold-400/50 bg-gradient-to-br from-gold-50 via-white to-cream p-4 sm:p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                    <span className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-gold-700">
                      <MessageSquareQuote className="h-4 w-4" />
                      How to Explain to a Non-Arab Student (Live Script)
                    </span>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => handleSpeak(`script-${card.id}`, card.teachingScript)}
                        className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-bold transition ${
                          speakingKey === `script-${card.id}`
                            ? 'bg-gold-600 text-white'
                            : 'bg-white border border-gold-400/50 text-gold-700 hover:bg-gold-100'
                        }`}
                      >
                        <Volume2
                          className={`h-3.5 w-3.5 ${speakingKey === `script-${card.id}` ? 'animate-pulse' : ''}`}
                        />
                        Hear Script
                      </button>
                      <button
                        type="button"
                        onClick={() => handleCopyScript(card.id, card.teachingScript)}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-900 px-2.5 py-1.5 text-xs font-bold text-white hover:bg-emerald-800 transition"
                      >
                        {copiedId === card.id ? (
                          <>
                            <Check className="h-3.5 w-3.5" /> Copied
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" /> Copy
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  <p className="text-base font-semibold text-slate-900 leading-relaxed">{card.teachingScript}</p>

                  {/* Arabic Teacher Coaching Tip */}
                  <div dir="rtl" className="mt-3 pt-3 border-t border-gold-400/30 text-right">
                    <p className="font-arabic text-xs sm:text-sm text-slate-700 leading-relaxed">
                      <strong className="text-emerald-900">توجيه تربوي للمعلم: </strong>
                      {card.arabicTeacherTip}
                    </p>
                  </div>
                </div>

                {/* Phonetic Bridge + Common Non-Arab Student Mistake */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                  <div className="rounded-2xl border border-emerald-900/10 bg-emerald-50/40 p-4">
                    <p className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-emerald-900 mb-1.5">
                      <Sparkles className="h-3.5 w-3.5 text-gold-600" /> English Phonetic Bridge
                    </p>
                    <p className="text-sm text-slate-700 leading-relaxed">{card.phoneticBridge}</p>
                  </div>
                  <div className="rounded-2xl border border-rose-200/80 bg-rose-50/50 p-4">
                    <p className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-rose-800 mb-1.5">
                      <AlertTriangle className="h-3.5 w-3.5" /> Common Non-Arab Student Mistake
                    </p>
                    <p className="text-sm text-slate-700 leading-relaxed">{card.studentMistake}</p>
                  </div>
                </div>

                {/* Practice Saying It (Web Speech Recognition Mic Check) */}
                <PronunciationChecker
                  targetPhrase={card.practicePhrase}
                  label="Practice Saying It — Teacher English Delivery Check"
                />

                {/* 4. INTERACTIVE QURANIC EXAMPLE (AlQuran Cloud + Sheikh Al-Husary) */}
                <QuranAudioCard example={card.quranExample} colorRule={card.colorRule} />

                {/* Optional Level 3 Interactive Classroom Roleplay Drill */}
                {card.classroomDrill && (
                  <div className="rounded-2xl border-2 border-emerald-900/20 bg-emerald-950 text-white p-5 space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-gold-600 px-3 py-1 text-xs font-bold text-white">
                        <GraduationCap className="h-3.5 w-3.5" /> Interactive Classroom Simulation
                      </span>
                      <span className="text-xs text-emerald-200">{card.classroomDrill.studentProfile}</span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div className="rounded-xl bg-white/10 p-3.5">
                        <p className="text-[11px] uppercase font-bold text-rose-300 mb-1">Student Mispronounces:</p>
                        <p className="text-sm font-bold text-white">{card.classroomDrill.studentSays}</p>
                      </div>
                      <div dir="rtl" className="rounded-xl bg-white/10 p-3.5 text-right">
                        <p className="font-arabic text-[11px] font-bold text-gold-300 mb-1">النص القرآني الصحيح:</p>
                        <p className="font-quran text-xl text-white">{card.classroomDrill.targetWord}</p>
                      </div>
                    </div>

                    <p className="text-sm text-emerald-100">{card.classroomDrill.diagnosisPrompt}</p>

                    <button
                      type="button"
                      onClick={() => toggleDrillReveal(card.id)}
                      className="inline-flex items-center gap-2 rounded-xl bg-gold-600 px-4 py-2 text-xs font-bold text-white hover:bg-gold-500 transition"
                    >
                      <Eye className="h-4 w-4" />
                      {drillRevealed ? 'Hide Model Diagnosis & Sandwich Script' : 'Reveal Diagnosis & 4-Step Correction Script'}
                    </button>

                    {drillRevealed && (
                      <div className="space-y-3 pt-2 border-t border-white/15">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                          <div className="rounded-xl bg-white/10 p-3">
                            <p className="font-bold text-gold-300 mb-1">Pedagogical Diagnosis:</p>
                            <p className="text-emerald-50 leading-relaxed">{card.classroomDrill.diagnosisEn}</p>
                          </div>
                          <div dir="rtl" className="rounded-xl bg-white/10 p-3 text-right">
                            <p className="font-arabic font-bold text-gold-300 mb-1">التشخيص التربوي:</p>
                            <p className="font-arabic text-emerald-50 leading-relaxed">
                              {card.classroomDrill.diagnosisAr}
                            </p>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                          <div className="rounded-xl bg-emerald-900/90 border border-emerald-700 p-3">
                            <span className="font-extrabold text-emerald-300">1. Praise:</span>
                            <p className="text-white mt-1">“{card.classroomDrill.sandwichScript.praise}”</p>
                          </div>
                          <div className="rounded-xl bg-emerald-900/90 border border-emerald-700 p-3">
                            <span className="font-extrabold text-gold-300">2. Isolate:</span>
                            <p className="text-white mt-1">“{card.classroomDrill.sandwichScript.isolate}”</p>
                          </div>
                          <div className="rounded-xl bg-emerald-900/90 border border-emerald-700 p-3">
                            <span className="font-extrabold text-sky-300">3. Model:</span>
                            <p className="text-white mt-1">“{card.classroomDrill.sandwichScript.model}”</p>
                          </div>
                          <div className="rounded-xl bg-emerald-900/90 border border-emerald-700 p-3">
                            <span className="font-extrabold text-teal-300">4. Repeat:</span>
                            <p className="text-white mt-1">“{card.classroomDrill.sandwichScript.repeat}”</p>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </article>
          );
        })}
      </div>

      {/* Bottom Action Bar */}
      <div className="rounded-3xl bg-white border border-emerald-900/15 p-5 shadow-card flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-sm font-extrabold text-emerald-950">
            {isCompleted ? 'Great job — this lesson is marked complete!' : 'Finished reviewing all dual-language cards?'}
          </p>
          <p dir="rtl" className="font-arabic text-xs text-slate-500 mt-0.5">
            {isCompleted
              ? 'أحسنت! يمكنك الانتقال إلى الدرس التالي أو اختبار نهاية المستوى.'
              : 'قم بتأكيد إتمام الدرس لتسجيل تقدمك في لوحة الجاهزية.'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {!isCompleted && (
            <button
              type="button"
              onClick={() => onMarkComplete(lesson.id)}
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-900 px-5 py-2.5 text-sm font-bold text-white hover:bg-emerald-800 shadow-sm transition"
            >
              <CheckCircle2 className="h-4 w-4" />
              Mark Lesson Complete
            </button>
          )}

          {nextLesson ? (
            <button
              type="button"
              onClick={() => {
                if (!isCompleted) onMarkComplete(lesson.id);
                onSelectLesson(nextLesson.id);
              }}
              className="inline-flex items-center gap-2 rounded-xl bg-gold-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-gold-700 shadow-sm transition"
            >
              Next: Lesson {nextLesson.order}
              <ArrowRight className="h-4 w-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => {
                if (!isCompleted) onMarkComplete(lesson.id);
                onStartQuiz(level.id);
              }}
              className="inline-flex items-center gap-2 rounded-xl bg-gold-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-gold-700 shadow-sm transition"
            >
              Take Level {level.id} Gate Quiz (80% Pass)
              <ArrowRight className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
