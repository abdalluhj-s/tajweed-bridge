import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  CheckCircle2,
  XCircle,
  RotateCcw,
  Headphones,
  AlertTriangle,
  HelpCircle,
  Trophy,
} from 'lucide-react';
import type { Level, QuizQuestion } from '../types/tajweed';
import { QuranAudioCard } from './QuranAudioCard';

interface QuizEngineProps {
  level: Level;
  questions: QuizQuestion[];
  onCompleteQuiz: (levelId: 1 | 2 | 3, scorePercent: number, passed: boolean) => void;
  onBackToDashboard: () => void;
  onGoToCertificate: () => void;
}

export const QuizEngine: React.FC<QuizEngineProps> = ({
  level,
  questions,
  onCompleteQuiz,
  onBackToDashboard,
  onGoToCertificate,
}) => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);
  const [finished, setFinished] = useState(false);

  const currentQuestion = questions[currentIdx];
  const progressPct = Math.round(((currentIdx + (submitted ? 1 : 0)) / questions.length) * 100);

  const handleSelect = (optionId: string) => {
    if (submitted) return;
    setSelectedOptionId(optionId);
  };

  const handleCheckAnswer = () => {
    if (!selectedOptionId || submitted) return;
    const isCorrect = selectedOptionId === currentQuestion.correctOptionId;
    if (isCorrect) {
      setCorrectCount((c) => c + 1);
    }
    setSubmitted(true);
  };

  const handleNext = () => {
    if (currentIdx < questions.length - 1) {
      setCurrentIdx((i) => i + 1);
      setSelectedOptionId(null);
      setSubmitted(false);
    } else {
      const scorePercent = Math.round((correctCount / questions.length) * 100);
      const passed = scorePercent >= level.passScore;
      setFinished(true);
      onCompleteQuiz(level.id, scorePercent, passed);
    }
  };

  const handleRetry = () => {
    setCurrentIdx(0);
    setSelectedOptionId(null);
    setSubmitted(false);
    setCorrectCount(0);
    setFinished(false);
  };

  if (finished) {
    const scorePercent = Math.round((correctCount / questions.length) * 100);
    const passed = scorePercent >= level.passScore;

    return (
      <div className="max-w-2xl mx-auto py-4">
        <div className="rounded-3xl border border-emerald-900/15 bg-white shadow-elevated overflow-hidden text-center">
          <div
            className={`p-8 text-white islamic-pattern ${
              passed ? 'bg-emerald-900' : 'bg-slate-800'
            }`}
          >
            <div
              className={`h-16 w-16 rounded-2xl mx-auto flex items-center justify-center mb-4 ${
                passed ? 'bg-gold-600 text-white' : 'bg-white/15 text-gold-300'
              }`}
            >
              {passed ? <Trophy className="h-9 w-9" /> : <RotateCcw className="h-8 w-8" />}
            </div>

            <h2 className="text-2xl sm:text-3xl font-extrabold">
              {passed ? `MashaAllah! Level ${level.id} Passed` : `Keep Practicing — Almost There!`}
            </h2>
            <p dir="rtl" className="font-arabic text-base text-gold-300 mt-1">
              {passed
                ? `مبارك! لقد اجتزت اختبار المستوى ${level.id} بنجاح`
                : `تحتاج إلى ٨٠٪ على الأقل لاجتياز هذا المستوى — حاول مرة أخرى`}
            </p>
          </div>

          <div className="p-6 sm:p-8 space-y-6">
            <div className="grid grid-cols-3 gap-3">
              <div className="rounded-2xl bg-cream p-4">
                <p className="text-xs font-bold text-slate-500">Your Score</p>
                <p className={`text-3xl font-extrabold mt-1 ${passed ? 'text-emerald-900' : 'text-rose-600'}`}>
                  {scorePercent}%
                </p>
              </div>
              <div className="rounded-2xl bg-cream p-4">
                <p className="text-xs font-bold text-slate-500">Correct</p>
                <p className="text-3xl font-extrabold text-slate-900 mt-1">
                  {correctCount}/{questions.length}
                </p>
              </div>
              <div className="rounded-2xl bg-cream p-4">
                <p className="text-xs font-bold text-slate-500">Required</p>
                <p className="text-3xl font-extrabold text-gold-700 mt-1">{level.passScore}%</p>
              </div>
            </div>

            <p className="text-sm text-slate-600 leading-relaxed">
              {passed
                ? level.id === 3
                  ? 'You have completed all 3 levels of TajweedBridge! Your downloadable & verifiable "Ready to Teach Tajweed in English" Certificate is now unlocked.'
                  : `Level ${level.id + 1} is now unlocked on your dashboard. Continue building your international teaching mastery!`
                : 'Review the bilingual lesson cards and phonetic cues, then retake the quiz whenever you are ready.'}
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              {passed && level.id === 3 ? (
                <button
                  type="button"
                  onClick={onGoToCertificate}
                  className="inline-flex items-center gap-2 rounded-xl bg-gold-600 px-6 py-3 text-sm font-extrabold text-white hover:bg-gold-700 shadow-sm transition"
                >
                  <Award className="h-5 w-5" />
                  View & Download My Certificate
                </button>
              ) : (
                <button
                  type="button"
                  onClick={onBackToDashboard}
                  className="inline-flex items-center gap-2 rounded-xl bg-emerald-900 px-6 py-3 text-sm font-extrabold text-white hover:bg-emerald-800 shadow-sm transition"
                >
                  {passed ? `Proceed to Level ${level.id + 1}` : 'Return to Dashboard'}
                  <ArrowRight className="h-4 w-4" />
                </button>
              )}

              <button
                type="button"
                onClick={handleRetry}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-bold text-slate-700 hover:border-emerald-800 transition"
              >
                <RotateCcw className="h-4 w-4" />
                Retake Quiz
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const isCorrectSelection = submitted && selectedOptionId === currentQuestion.correctOptionId;

  return (
    <div className="max-w-3xl mx-auto space-y-5 pb-10">
      {/* Top Bar */}
      <div className="flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBackToDashboard}
          className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-bold text-slate-700 hover:border-emerald-800 transition"
        >
          <ArrowLeft className="h-4 w-4" />
          Exit Quiz
        </button>

        <div className="text-right">
          <p className="text-xs font-extrabold text-emerald-900">
            Level {level.id} Gate Quiz • Question {currentIdx + 1} of {questions.length}
          </p>
          <p className="text-[11px] text-slate-500">Passing score: {level.passScore}% (5 of 6)</p>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="h-2.5 w-full rounded-full bg-cream-200 overflow-hidden">
        <div
          className="h-full rounded-full bg-gradient-to-r from-emerald-900 to-gold-500 transition-all duration-300"
          style={{ width: `${Math.max(8, progressPct)}%` }}
        />
      </div>

      {/* Question Card */}
      <div className="rounded-3xl border border-emerald-900/15 bg-white p-5 sm:p-7 shadow-card space-y-5">
        {/* Question Type Pill */}
        <div className="flex items-center justify-between gap-2">
          {currentQuestion.type === 'audio' ? (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-100 text-indigo-900 px-3 py-1 text-xs font-bold">
              <Headphones className="h-3.5 w-3.5" /> Audio Identification (Al-Husary)
            </span>
          ) : currentQuestion.type === 'scenario' ? (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 text-amber-900 px-3 py-1 text-xs font-bold">
              <AlertTriangle className="h-3.5 w-3.5" /> Spot the Student’s Mistake
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 text-emerald-900 px-3 py-1 text-xs font-bold">
              <HelpCircle className="h-3.5 w-3.5" /> Tajweed Pedagogy Check
            </span>
          )}
          <span className="text-xs font-bold text-slate-400">#{currentIdx + 1}</span>
        </div>

        {/* Bilingual Prompt */}
        <div className="space-y-2">
          <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 leading-snug">
            {currentQuestion.promptEn}
          </h2>
          <p dir="rtl" className="font-arabic text-base font-semibold text-emerald-900 text-right leading-relaxed">
            {currentQuestion.promptAr}
          </p>
        </div>

        {/* Scenario Box if present */}
        {currentQuestion.scenarioBox && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 rounded-2xl bg-amber-50/80 border border-amber-200 p-4">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-amber-800">Student Recited:</p>
              <p className="text-sm font-bold text-slate-900 mt-1">{currentQuestion.scenarioBox.studentSaid}</p>
            </div>
            <div dir="rtl" className="text-right">
              <p className="font-arabic text-[11px] font-bold text-emerald-900">الكلمة المستهدفة:</p>
              <p className="font-quran text-2xl font-bold text-emerald-950 mt-0.5">
                {currentQuestion.scenarioBox.targetAyahWord}
              </p>
            </div>
          </div>
        )}

        {/* Audio Example if present */}
        {currentQuestion.audioExample && (
          <QuranAudioCard
            compact
            hideRuleNote
            colorRule="makhraj"
            example={{
              ayahRef: currentQuestion.audioExample.ayahRef,
              surahEn: currentQuestion.audioExample.surahEn,
              surahAr: '',
              fallbackUthmani: currentQuestion.audioExample.fallbackUthmani,
              highlightSegment: currentQuestion.audioExample.hintSegment || '',
              highlightTranslit: 'Listen carefully to Sheikh Al-Husary',
              translation: '',
              ruleNoteEn: '',
              ruleNoteAr: '',
            }}
          />
        )}

        {/* Options */}
        <div className="space-y-2.5">
          {currentQuestion.options.map((opt) => {
            const isSelected = selectedOptionId === opt.id;
            const isCorrectOption = opt.id === currentQuestion.correctOptionId;

            let optionClasses =
              'border-slate-200 bg-white hover:border-emerald-700 hover:bg-emerald-50/40 text-slate-800';
            if (submitted) {
              if (isCorrectOption) {
                optionClasses = 'border-emerald-600 bg-emerald-50 text-emerald-950 ring-2 ring-emerald-600/20';
              } else if (isSelected && !isCorrectOption) {
                optionClasses = 'border-rose-500 bg-rose-50 text-rose-950';
              } else {
                optionClasses = 'border-slate-200 bg-slate-50/50 text-slate-400';
              }
            } else if (isSelected) {
              optionClasses = 'border-emerald-900 bg-emerald-50/70 text-emerald-950 ring-2 ring-emerald-900/15';
            }

            return (
              <button
                key={opt.id}
                type="button"
                disabled={submitted}
                onClick={() => handleSelect(opt.id)}
                className={`w-full text-left rounded-2xl border-2 p-4 transition flex items-start gap-3 ${optionClasses}`}
              >
                <span
                  className={`h-6 w-6 rounded-full flex items-center justify-center text-xs font-extrabold uppercase shrink-0 mt-0.5 ${
                    submitted && isCorrectOption
                      ? 'bg-emerald-700 text-white'
                      : submitted && isSelected && !isCorrectOption
                        ? 'bg-rose-600 text-white'
                        : isSelected
                          ? 'bg-emerald-900 text-white'
                          : 'bg-cream text-slate-600'
                  }`}
                >
                  {opt.id}
                </span>
                <div className="flex-1 space-y-1">
                  <p className="text-sm font-semibold leading-snug">{opt.textEn}</p>
                  {opt.textAr && (
                    <p dir="rtl" className="font-arabic text-xs text-slate-600 text-right">
                      {opt.textAr}
                    </p>
                  )}
                </div>
                {submitted && isCorrectOption && (
                  <CheckCircle2 className="h-5 w-5 text-emerald-700 shrink-0 mt-0.5" />
                )}
                {submitted && isSelected && !isCorrectOption && (
                  <XCircle className="h-5 w-5 text-rose-600 shrink-0 mt-0.5" />
                )}
              </button>
            );
          })}
        </div>

        {/* Instant Bilingual Feedback */}
        {submitted && (
          <div
            className={`rounded-2xl border p-4 space-y-2 ${
              isCorrectSelection
                ? 'bg-emerald-50 border-emerald-200'
                : 'bg-rose-50 border-rose-200'
            }`}
          >
            <p
              className={`text-xs font-extrabold uppercase tracking-wider ${
                isCorrectSelection ? 'text-emerald-800' : 'text-rose-800'
              }`}
            >
              {isCorrectSelection ? 'Correct Answer! • إجابة صحيحة' : 'Explanation • التصحيح والتوضيح'}
            </p>
            <p className="text-sm text-slate-800 leading-relaxed">{currentQuestion.feedbackEn}</p>
            <p dir="rtl" className="font-arabic text-sm text-slate-800 text-right leading-relaxed">
              {currentQuestion.feedbackAr}
            </p>
          </div>
        )}

        {/* Action Button */}
        <div className="flex justify-end pt-2">
          {!submitted ? (
            <button
              type="button"
              disabled={!selectedOptionId}
              onClick={handleCheckAnswer}
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-900 px-6 py-3 text-sm font-bold text-white hover:bg-emerald-800 disabled:opacity-40 shadow-sm transition"
            >
              Check Answer
            </button>
          ) : (
            <button
              type="button"
              onClick={handleNext}
              className="inline-flex items-center gap-2 rounded-xl bg-gold-600 px-6 py-3 text-sm font-bold text-white hover:bg-gold-700 shadow-sm transition"
            >
              {currentIdx < questions.length - 1 ? 'Next Question' : 'View Quiz Results'}
              <ArrowRight className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
