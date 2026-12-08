import React, { useRef, useState } from 'react';
import { Mic, MicOff, CheckCircle2, RefreshCw, AlertCircle, Sparkles } from 'lucide-react';
import {
  isSpeechRecognitionSupported,
  startEnglishPronunciationCheck,
  type PronunciationCheckResult,
  type SpeechSessionHandle,
} from '../services/quranApi';

interface PronunciationCheckerProps {
  targetPhrase: string;
  label?: string;
}

export const PronunciationChecker: React.FC<PronunciationCheckerProps> = ({
  targetPhrase,
  label = 'Practice Saying It (Mic Check)',
}) => {
  const [isListening, setIsListening] = useState(false);
  const [result, setResult] = useState<PronunciationCheckResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const sessionRef = useRef<SpeechSessionHandle | null>(null);
  const supported = isSpeechRecognitionSupported();

  const handleToggleMic = () => {
    if (isListening) {
      sessionRef.current?.stop();
      setIsListening(false);
      return;
    }

    setError(null);
    setResult(null);

    sessionRef.current = startEnglishPronunciationCheck(targetPhrase, {
      onListening: () => setIsListening(true),
      onResult: (res) => {
        setResult(res);
        setIsListening(false);
      },
      onError: (msg) => {
        setError(msg);
        setIsListening(false);
      },
      onEnd: () => setIsListening(false),
    });
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-slate-50/80 p-3.5 sm:p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="min-w-0 flex-1">
          <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-800 flex items-center gap-1.5">
            <Sparkles className="h-3.5 w-3.5 text-gold-600" />
            {label}
          </p>
          <p className="text-xs sm:text-sm font-semibold text-slate-800 mt-0.5 truncate sm:whitespace-normal">
            Target: “{targetPhrase}”
          </p>
        </div>

        <button
          type="button"
          onClick={handleToggleMic}
          disabled={!supported}
          className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold shadow-sm transition shrink-0 ${
            isListening
              ? 'bg-rose-600 text-white animate-pulse hover:bg-rose-700'
              : 'bg-white border border-emerald-900/20 text-emerald-900 hover:bg-emerald-900 hover:text-white disabled:opacity-50'
          }`}
        >
          {isListening ? (
            <>
              <MicOff className="h-3.5 w-3.5" />
              Listening… Stop
            </>
          ) : (
            <>
              <Mic className="h-3.5 w-3.5" />
              Practice Saying It
            </>
          )}
        </button>
      </div>

      {!supported && (
        <p className="mt-2 text-xs text-slate-500">
          Live mic recognition requires Chrome or Edge (Web Speech API). You can still use the “Listen” buttons above!
        </p>
      )}

      {error && (
        <div className="mt-2.5 flex items-center gap-1.5 rounded-lg bg-rose-50 border border-rose-200 px-3 py-2 text-xs text-rose-700">
          <AlertCircle className="h-4 w-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {result && (
        <div
          className={`mt-3 rounded-xl border p-3 ${
            result.status === 'excellent'
              ? 'bg-emerald-50 border-emerald-200'
              : result.status === 'good'
                ? 'bg-amber-50 border-amber-200'
                : 'bg-rose-50 border-rose-200'
          }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-900">
              {result.status === 'excellent' ? (
                <CheckCircle2 className="h-4 w-4 text-emerald-700" />
              ) : (
                <RefreshCw className="h-3.5 w-3.5 text-amber-700" />
              )}
              Heard: “{result.transcript}”
            </span>
            <span
              className={`rounded-full px-2.5 py-0.5 text-xs font-extrabold ${
                result.status === 'excellent'
                  ? 'bg-emerald-900 text-white'
                  : result.status === 'good'
                    ? 'bg-amber-600 text-white'
                    : 'bg-rose-600 text-white'
              }`}
            >
              {result.similarity}% Match
            </span>
          </div>
          <p className="text-xs text-slate-700">{result.feedbackEn}</p>
          <p dir="rtl" className="font-arabic text-xs text-slate-700 text-right mt-1">
            {result.feedbackAr}
          </p>
        </div>
      )}
    </div>
  );
};
