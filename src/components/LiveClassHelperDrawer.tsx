import React, { useMemo, useState } from 'react';
import { X, Search, Copy, Check, Volume2, Headphones, Sparkles } from 'lucide-react';
import { CHEAT_SHEET_PHRASES } from '../data/tajweedData';
import type { CheatSheetCategory } from '../types/tajweed';
import { speakEnglishText } from '../services/quranApi';

interface LiveClassHelperDrawerProps {
  open: boolean;
  onClose: () => void;
}

const CATEGORIES: { id: 'all' | CheatSheetCategory; labelEn: string; labelAr: string }[] = [
  { id: 'all', labelEn: 'All (28)', labelAr: 'الكل' },
  { id: 'corrections', labelEn: 'Corrections', labelAr: 'التصحيح' },
  { id: 'articulation', labelEn: 'Articulation Cues', labelAr: 'المخارج' },
  { id: 'encouragement', labelEn: 'Encouragement', labelAr: 'التشجيع' },
  { id: 'pacing', labelEn: 'Pacing & Flow', labelAr: 'إدارة الحصة' },
];

export const LiveClassHelperDrawer: React.FC<LiveClassHelperDrawerProps> = ({ open, onClose }) => {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<'all' | CheatSheetCategory>('all');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [speakingId, setSpeakingId] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return CHEAT_SHEET_PHRASES.filter((p) => {
      if (category !== 'all' && p.category !== category) return false;
      if (!q) return true;
      return (
        p.englishPhrase.toLowerCase().includes(q) ||
        p.situationAr.includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q)) ||
        (p.transliterationTip && p.transliterationTip.toLowerCase().includes(q))
      );
    });
  }, [category, query]);

  if (!open) return null;

  const handleCopy = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId((curr) => (curr === id ? null : curr)), 1800);
    } catch {
      // clipboard fallback ignored
    }
  };

  const handleSpeak = (id: string, text: string) => {
    speakEnglishText(text, {
      rate: 0.92,
      onStart: () => setSpeakingId(id),
      onEnd: () => setSpeakingId(null),
      onError: () => setSpeakingId(null),
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-slate-950/50 backdrop-blur-xs no-print">
      <div
        className="w-full max-w-xl bg-cream h-full shadow-2xl flex flex-col border-l border-emerald-900/15 animate-in slide-in-from-right duration-200"
        role="dialog"
        aria-modal="true"
        aria-label="Live Class Helper Cheat Sheet"
      >
        {/* Drawer Header */}
        <div className="bg-emerald-900 text-white px-5 py-4 islamic-pattern">
          <div className="flex items-start justify-between gap-3">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-gold-600/25 border border-gold-400/40 px-2.5 py-0.5 text-[11px] font-bold text-gold-100">
                <Headphones className="h-3.5 w-3.5" /> Zoom / Meet Live Class Companion
              </span>
              <h2 className="text-lg sm:text-xl font-extrabold mt-1 flex items-center gap-2">
                Live Class Helper
                <span className="font-arabic text-base font-bold text-gold-300">مساعد الحصة المباشرة</span>
              </h2>
              <p className="text-xs text-emerald-100 mt-0.5">
                Instant searchable English classroom scripts with 1-click Copy & Audio.
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl bg-white/10 p-2 text-white hover:bg-white/20 transition"
              aria-label="Close Live Class Helper"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Search Input */}
          <div className="relative mt-3.5">
            <Search className="h-4 w-4 text-emerald-200 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by rule, letter, or Arabic situation (e.g. Ghunnah, Ayn, قلقلة)…"
              className="w-full rounded-xl bg-emerald-950/60 border border-white/15 pl-10 pr-4 py-2.5 text-sm text-white placeholder:text-emerald-200/70 focus:outline-none focus:ring-2 focus:ring-gold-400"
            />
          </div>
        </div>

        {/* Category Tabs */}
        <div className="bg-white border-b border-cream-200 px-4 py-2.5 flex items-center gap-1.5 overflow-x-auto">
          {CATEGORIES.map((cat) => {
            const active = category === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setCategory(cat.id)}
                className={`shrink-0 rounded-xl px-3 py-1.5 text-xs font-bold transition ${
                  active
                    ? 'bg-emerald-900 text-white shadow-sm'
                    : 'bg-cream text-slate-600 hover:bg-emerald-50 hover:text-emerald-900'
                }`}
              >
                {cat.labelEn} <span className="font-arabic opacity-80">• {cat.labelAr}</span>
              </button>
            );
          })}
        </div>

        {/* Phrases List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {filtered.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center">
              <Sparkles className="h-6 w-6 text-gold-600 mx-auto mb-2" />
              <p className="text-sm font-bold text-slate-700">No phrases matched “{query}”</p>
              <p className="text-xs text-slate-500 mt-1">
                Try searching for “throat”, “ghunnah”, “madd”, “praise”, or “قلقلة”.
              </p>
            </div>
          ) : (
            filtered.map((item) => (
              <div
                key={item.id}
                className="rounded-2xl border border-emerald-900/10 bg-white p-4 shadow-xs hover:border-emerald-700/30 transition"
              >
                <div className="flex items-start justify-between gap-2 mb-2">
                  <span className="inline-block rounded-md bg-emerald-50 text-emerald-900 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider">
                    {item.category}
                  </span>
                  <p dir="rtl" className="font-arabic text-xs font-bold text-emerald-900 text-right">
                    {item.situationAr}
                  </p>
                </div>

                <p className="text-sm font-semibold text-slate-900 leading-relaxed">“{item.englishPhrase}”</p>

                {item.transliterationTip && (
                  <p className="text-xs text-gold-700 bg-gold-50 rounded-lg px-2.5 py-1.5 mt-2">
                    Tip: {item.transliterationTip}
                  </p>
                )}

                <div className="flex items-center justify-end gap-2 mt-3 pt-2.5 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => handleSpeak(item.id, item.englishPhrase)}
                    className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                      speakingId === item.id
                        ? 'bg-gold-600 text-white'
                        : 'bg-cream text-emerald-900 hover:bg-emerald-50'
                    }`}
                  >
                    <Volume2 className={`h-3.5 w-3.5 ${speakingId === item.id ? 'animate-pulse' : ''}`} />
                    {speakingId === item.id ? 'Playing…' : 'Listen'}
                  </button>

                  <button
                    type="button"
                    onClick={() => handleCopy(item.id, item.englishPhrase)}
                    className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                      copiedId === item.id
                        ? 'bg-emerald-700 text-white'
                        : 'bg-emerald-900 text-white hover:bg-emerald-800'
                    }`}
                  >
                    {copiedId === item.id ? (
                      <>
                        <Check className="h-3.5 w-3.5" />
                        Copied!
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        Copy Phrase
                      </>
                    )}
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
