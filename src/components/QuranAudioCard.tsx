import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Volume2, Pause, RotateCcw, Loader2, Sparkles, AlertCircle, Gauge } from 'lucide-react';
import type { QuranExample, TajweedColorKey } from '../types/tajweed';
import { TAJWEED_COLOR_LEGEND } from '../data/tajweedData';
import { fetchAyahWithAudio, type FetchedAyah } from '../services/quranApi';
import { segmentUthmaniVerse } from '../utils/arabicHighlight';

interface QuranAudioCardProps {
  example: QuranExample;
  colorRule: TajweedColorKey;
  compact?: boolean;
  hideRuleNote?: boolean;
}

export const QuranAudioCard: React.FC<QuranAudioCardProps> = ({
  example,
  colorRule,
  compact = false,
  hideRuleNote = false,
}) => {
  const [ayahData, setAyahData] = useState<FetchedAyah | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [audioError, setAudioError] = useState<string | null>(null);
  const [playbackRate, setPlaybackRate] = useState<number>(1);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const colorMeta = TAJWEED_COLOR_LEGEND[colorRule] || TAJWEED_COLOR_LEGEND.makhraj;

  useEffect(() => {
    let active = true;
    setLoading(true);
    setAudioError(null);
    setIsPlaying(false);

    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }

    fetchAyahWithAudio(example.ayahRef, {
      fallbackUthmani: example.fallbackUthmani,
      translation: example.translation,
      surahEn: example.surahEn,
      surahAr: example.surahAr,
    }).then((data) => {
      if (!active) return;
      setAyahData(data);
      setLoading(false);
    });

    return () => {
      active = false;
      if (audioRef.current) {
        audioRef.current.pause();
      }
    };
  }, [example.ayahRef, example.fallbackUthmani, example.surahAr, example.surahEn, example.translation]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.playbackRate = playbackRate;
    }
  }, [playbackRate]);

  const arabicText = ayahData?.arabicText || example.fallbackUthmani;

  const segments = useMemo(
    () => segmentUthmaniVerse(arabicText, example.highlightSegment),
    [arabicText, example.highlightSegment]
  );

  const handleTogglePlay = async () => {
    setAudioError(null);
    const audioUrl = ayahData?.audioUrl;
    if (!audioUrl) {
      setAudioError('Audio stream unavailable right now. Check connection and try again.');
      return;
    }

    if (!audioRef.current) {
      const audio = new Audio(audioUrl);
      audio.playbackRate = playbackRate;
      audio.onended = () => setIsPlaying(false);
      audio.onerror = () => {
        setIsPlaying(false);
        setAudioError('Could not stream Sheikh Al-Husary audio. Please retry.');
      };
      audioRef.current = audio;
    } else if (audioRef.current.src !== audioUrl) {
      audioRef.current.src = audioUrl;
      audioRef.current.playbackRate = playbackRate;
    }

    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      try {
        await audioRef.current.play();
        setIsPlaying(true);
      } catch {
        setIsPlaying(false);
        setAudioError('Browser blocked playback — click Play again to start audio.');
      }
    }
  };

  const handleReplay = async () => {
    if (!audioRef.current) {
      await handleTogglePlay();
      return;
    }
    audioRef.current.currentTime = 0;
    try {
      await audioRef.current.play();
      setIsPlaying(true);
      setAudioError(null);
    } catch {
      setAudioError('Unable to replay audio.');
    }
  };

  const toggleSpeed = () => {
    setPlaybackRate((prev) => (prev === 1 ? 0.8 : 1));
  };

  return (
    <div className="rounded-2xl border border-emerald-900/15 bg-gradient-to-br from-emerald-50/70 via-white to-gold-50/50 p-4 sm:p-5 shadow-sm">
      {/* Header Row */}
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-900 px-3 py-1 text-xs font-semibold text-white">
            <Sparkles className="h-3.5 w-3.5 text-gold-400" />
            {ayahData?.surahNameEn || example.surahEn} ({example.ayahRef})
          </span>
          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${colorMeta.badgeBg} ${colorMeta.badgeText}`}
          >
            <span className={`h-2 w-2 rounded-full ${colorMeta.dotColor}`} />
            {colorMeta.labelEn}
          </span>
        </div>

        {/* Audio Controls */}
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={toggleSpeed}
            title="Toggle Educational Slow Speed (0.8x / 1x)"
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:border-emerald-700 hover:text-emerald-900 transition"
          >
            <Gauge className="h-3.5 w-3.5" />
            {playbackRate === 1 ? '1.0x' : '0.8x Slow'}
          </button>

          {isPlaying && (
            <button
              type="button"
              onClick={handleReplay}
              title="Replay verse"
              className="inline-flex items-center justify-center rounded-lg border border-slate-200 bg-white p-1.5 text-slate-600 hover:border-emerald-700 hover:text-emerald-900 transition"
            >
              <RotateCcw className="h-4 w-4" />
            </button>
          )}

          <button
            type="button"
            onClick={handleTogglePlay}
            disabled={loading}
            className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-1.5 text-xs font-bold shadow-sm transition ${
              isPlaying
                ? 'bg-gold-600 text-white hover:bg-gold-700'
                : 'bg-emerald-900 text-white hover:bg-emerald-800 disabled:opacity-60'
            }`}
          >
            {loading ? (
              <>
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
                Loading Audio…
              </>
            ) : isPlaying ? (
              <>
                <Pause className="h-3.5 w-3.5" />
                Pause Al-Husary
              </>
            ) : (
              <>
                <Volume2 className="h-3.5 w-3.5" />
                Play Al-Husary
              </>
            )}
          </button>
        </div>
      </div>

      {/* Authentic Uthmani Verse with Color-Coded Tajweed Highlight */}
      <div
        dir="rtl"
        className={`rounded-xl bg-white/95 border border-cream-200 px-4 sm:px-6 ${
          compact ? 'py-3' : 'py-4 sm:py-5'
        } text-right`}
      >
        <p className={`font-quran text-slate-900 ${compact ? 'text-2xl sm:text-3xl' : 'text-3xl sm:text-4xl'}`}>
          {segments.map((seg, index) => (
            <React.Fragment key={index}>
              {index > 0 ? ' ' : ''}
              {seg.isMatch ? (
                <span className={`${colorMeta.highlightClass} inline-block font-bold`}>{seg.text}</span>
              ) : (
                <span>{seg.text}</span>
              )}
            </React.Fragment>
          ))}
        </p>
      </div>

      {/* Transliteration, Translation & Reciter Attribution */}
      <div className="mt-3 space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="font-semibold text-emerald-900 bg-emerald-100/70 px-2.5 py-1 rounded-md">
            Focus: {example.highlightTranslit}
          </span>
          <span className="text-slate-500">
            Reciter: <strong className="text-slate-700">Sheikh Al-Husary</strong>{' '}
            {ayahData?.fromApi ? (
              <span className="text-emerald-700 font-medium">• Live API</span>
            ) : (
              <span className="text-amber-700 font-medium">• Local Script</span>
            )}
          </span>
        </div>

        {!compact && (
          <p className="text-sm text-slate-600 italic">“{ayahData?.translation || example.translation}”</p>
        )}

        {!hideRuleNote && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2 pt-2 border-t border-emerald-900/10 text-xs">
            <p className="text-slate-700">
              <strong className="text-emerald-900">Tajweed Focus:</strong> {example.ruleNoteEn}
            </p>
            <p dir="rtl" className="font-arabic text-slate-700 text-right">
              <strong className="text-emerald-900">ملاحظة التجويد:</strong> {example.ruleNoteAr}
            </p>
          </div>
        )}

        {audioError && (
          <div className="flex items-center gap-1.5 rounded-lg bg-rose-50 border border-rose-200 px-3 py-1.5 text-xs text-rose-700">
            <AlertCircle className="h-3.5 w-3.5 shrink-0" />
            <span>{audioError}</span>
          </div>
        )}
      </div>
    </div>
  );
};
