import React, { useState } from 'react';
import { Volume2, MapPin, MessageSquareQuote } from 'lucide-react';
import { VOCAL_TRACT_REGIONS } from '../data/tajweedData';
import type { VocalTractRegion } from '../types/tajweed';
import { speakEnglishText } from '../services/quranApi';

export const VocalTractDiagram: React.FC = () => {
  const [selectedId, setSelectedId] = useState<VocalTractRegion['id']>('halq');
  const [speaking, setSpeaking] = useState(false);

  const activeRegion =
    VOCAL_TRACT_REGIONS.find((r) => r.id === selectedId) || VOCAL_TRACT_REGIONS[0];

  const handleSpeakScript = (text: string) => {
    speakEnglishText(text.replace(/^"|"$/g, ''), {
      onStart: () => setSpeaking(true),
      onEnd: () => setSpeaking(false),
      onError: () => setSpeaking(false),
    });
  };

  return (
    <div className="rounded-3xl border border-emerald-900/15 bg-white p-5 sm:p-6 shadow-card">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-gold-600">
            <MapPin className="h-3.5 w-3.5" /> Interactive Makharij Anatomy Lab
          </span>
          <h3 className="text-lg sm:text-xl font-extrabold text-emerald-950 mt-0.5">
            The 5 Major Articulation Areas — المخارج العامة الخمسة
          </h3>
        </div>
        <p className="text-xs text-slate-500">Click any vocal tract zone to inspect letters & English cues</p>
      </div>

      {/* Quick Zone Selector Pills */}
      <div className="flex flex-wrap gap-2 mb-5">
        {VOCAL_TRACT_REGIONS.map((region) => {
          const isSelected = region.id === selectedId;
          return (
            <button
              key={region.id}
              type="button"
              onClick={() => setSelectedId(region.id)}
              className={`inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-bold transition border ${
                isSelected
                  ? 'bg-emerald-900 text-white border-emerald-900 shadow-sm'
                  : 'bg-cream text-slate-700 border-cream-200 hover:border-emerald-700'
              }`}
            >
              <span
                className="h-2.5 w-2.5 rounded-full"
                style={{ backgroundColor: isSelected ? '#FBBF24' : region.color }}
              />
              <span>{region.transliteration}</span>
              <span className="font-arabic opacity-90">({region.arabicName})</span>
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Interactive Vocal Tract Cross-Section SVG */}
        <div className="lg:col-span-5 rounded-2xl bg-cream border border-cream-200 p-4 flex flex-col items-center">
          <svg
            viewBox="0 0 360 320"
            className="w-full max-w-[330px] h-auto select-none"
            role="img"
            aria-label="Interactive Arabic Makharij Vocal Tract Diagram"
          >
            {/* Soft Head Profile Silhouette */}
            <path
              d="M95,25 C175,20 250,55 268,125 C276,158 265,205 245,245 L245,305 L145,305 L145,258 C118,255 96,242 86,216 C77,196 86,184 74,174 C60,162 56,144 74,126 C64,108 70,68 95,25 Z"
              fill="#FFFFFF"
              stroke="#064E3B"
              strokeWidth="2.5"
              strokeOpacity="0.28"
            />

            {/* 1. AL-KHAYSHOOM (Nasal Passage) */}
            <g onClick={() => setSelectedId('khayshoom')} className="cursor-pointer">
              <path
                d="M84,116 C115,92 162,92 195,126 C170,132 128,136 88,134 Z"
                fill={selectedId === 'khayshoom' ? '#F59E0B' : '#FEF3C7'}
                fillOpacity={selectedId === 'khayshoom' ? 0.85 : 0.9}
                stroke="#D97706"
                strokeWidth={selectedId === 'khayshoom' ? 3 : 1.5}
              />
              <text x="142" y="118" textAnchor="middle" className="text-[11px] font-bold fill-amber-950">
                Al-Khayshoom
              </text>
              <text x="142" y="130" textAnchor="middle" className="text-[10px] font-arabic fill-amber-900">
                الخيشوم
              </text>
            </g>

            {/* 2. AL-JAWF (Empty Space of Mouth & Throat) */}
            <g onClick={() => setSelectedId('jawf')} className="cursor-pointer">
              <path
                d="M108,144 C150,138 192,142 214,174 C222,190 218,220 206,246 L186,244 C194,216 192,188 176,174 C154,162 126,162 106,160 Z"
                fill={selectedId === 'jawf' ? '#4F46E5' : '#E0E7FF'}
                fillOpacity={selectedId === 'jawf' ? 0.78 : 0.85}
                stroke="#4F46E5"
                strokeWidth={selectedId === 'jawf' ? 3 : 1.5}
              />
              <text
                x="164"
                y="158"
                textAnchor="middle"
                className={`text-[11px] font-bold ${selectedId === 'jawf' ? 'fill-white' : 'fill-indigo-950'}`}
              >
                Al-Jawf (الجوف)
              </text>
            </g>

            {/* 3. ASH-SHAFATAN (Two Lips) */}
            <g onClick={() => setSelectedId('shafatan')} className="cursor-pointer">
              <ellipse
                cx="82"
                cy="168"
                rx="22"
                ry="16"
                fill={selectedId === 'shafatan' ? '#0D9488' : '#CCFBF1'}
                stroke="#0D9488"
                strokeWidth={selectedId === 'shafatan' ? 3 : 1.5}
              />
              <text
                x="82"
                y="167"
                textAnchor="middle"
                className={`text-[9.5px] font-bold ${selectedId === 'shafatan' ? 'fill-white' : 'fill-teal-950'}`}
              >
                Lips
              </text>
              <text
                x="82"
                y="177"
                textAnchor="middle"
                className={`text-[9px] font-arabic ${selectedId === 'shafatan' ? 'fill-teal-50' : 'fill-teal-900'}`}
              >
                الشفتان
              </text>
            </g>

            {/* 4. AL-LISAN (The Tongue) */}
            <g onClick={() => setSelectedId('lisan')} className="cursor-pointer">
              <path
                d="M106,176 C132,168 170,170 185,194 C192,208 184,226 154,224 C126,222 106,204 106,176 Z"
                fill={selectedId === 'lisan' ? '#064E3B' : '#D1FAE5'}
                stroke="#064E3B"
                strokeWidth={selectedId === 'lisan' ? 3 : 1.5}
              />
              <text
                x="148"
                y="196"
                textAnchor="middle"
                className={`text-[11px] font-bold ${selectedId === 'lisan' ? 'fill-white' : 'fill-emerald-950'}`}
              >
                Al-Lisan
              </text>
              <text
                x="148"
                y="210"
                textAnchor="middle"
                className={`text-[10px] font-arabic ${selectedId === 'lisan' ? 'fill-emerald-100' : 'fill-emerald-900'}`}
              >
                اللسان
              </text>
            </g>

            {/* 5. AL-HALQ (The Throat: 3 Levels) */}
            <g onClick={() => setSelectedId('halq')} className="cursor-pointer">
              <rect
                x="184"
                y="222"
                width="48"
                height="74"
                rx="14"
                fill={selectedId === 'halq' ? '#E11D48' : '#FFE4E6'}
                stroke="#E11D48"
                strokeWidth={selectedId === 'halq' ? 3 : 1.5}
              />
              <line x1="188" y1="246" x2="228" y2="246" stroke="#E11D48" strokeOpacity="0.4" strokeDasharray="3 2" />
              <line x1="188" y1="270" x2="228" y2="270" stroke="#E11D48" strokeOpacity="0.4" strokeDasharray="3 2" />
              <text
                x="208"
                y="239"
                textAnchor="middle"
                className={`text-[9px] font-bold ${selectedId === 'halq' ? 'fill-white' : 'fill-rose-950'}`}
              >
                غ خ
              </text>
              <text
                x="208"
                y="262"
                textAnchor="middle"
                className={`text-[9px] font-bold ${selectedId === 'halq' ? 'fill-white' : 'fill-rose-950'}`}
              >
                ع ح
              </text>
              <text
                x="208"
                y="286"
                textAnchor="middle"
                className={`text-[9px] font-bold ${selectedId === 'halq' ? 'fill-white' : 'fill-rose-950'}`}
              >
                ء هـ
              </text>
              <text x="275" y="256" textAnchor="middle" className="text-[11px] font-bold fill-rose-800">
                Al-Halq
              </text>
              <text x="275" y="270" textAnchor="middle" className="text-[10px] font-arabic fill-rose-700">
                الحلق
              </text>
            </g>

            {/* Caption */}
            <text x="180" y="314" textAnchor="middle" className="text-[10px] fill-slate-500">
              Tap any colored region above to explore teaching cues
            </text>
          </svg>
        </div>

        {/* Active Region Bilingual Breakdown */}
        <div className="lg:col-span-7 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100">
            <div>
              <h4 className="text-xl font-extrabold text-emerald-950">
                {activeRegion.transliteration} — {activeRegion.englishName}
              </h4>
              <p className="text-xs font-semibold text-gold-700 mt-0.5">{activeRegion.lettersCount}</p>
            </div>
            <div dir="rtl" className="font-arabic text-2xl font-extrabold text-emerald-900">
              {activeRegion.arabicName}
            </div>
          </div>

          {/* Arabic & English Anatomical Explanations */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="rounded-xl bg-slate-50 p-3.5 border border-slate-100">
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1">
                Anatomical Guide (English)
              </p>
              <p className="text-sm text-slate-700 leading-relaxed">{activeRegion.anatomyEn}</p>
            </div>
            <div dir="rtl" className="rounded-xl bg-emerald-50/50 p-3.5 border border-emerald-900/10 text-right">
              <p className="font-arabic text-[11px] font-bold text-emerald-800 mb-1">التعريف التشريحي (بالعربية)</p>
              <p className="font-arabic text-sm text-slate-800 leading-relaxed">{activeRegion.anatomyAr}</p>
            </div>
          </div>

          {/* Sub-points table */}
          <div className="space-y-2">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Specific Articulation Points</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {activeRegion.subPoints.map((sp, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5"
                >
                  <div>
                    <p className="text-xs font-bold text-slate-800">{sp.nameEn}</p>
                    <p dir="rtl" className="font-arabic text-xs text-slate-500">
                      {sp.nameAr}
                    </p>
                  </div>
                  <span dir="rtl" className="font-quran text-lg font-bold text-emerald-900 bg-emerald-50 px-2.5 py-0.5 rounded-lg shrink-0">
                    {sp.letters}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Ready-to-use English Classroom Script */}
          <div className="rounded-2xl bg-gold-50 border border-gold-400/40 p-4">
            <div className="flex items-center justify-between gap-2 mb-1.5">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-gold-700">
                <MessageSquareQuote className="h-4 w-4" /> Say This to Your Non-Arab Student
              </span>
              <button
                type="button"
                onClick={() => handleSpeakScript(activeRegion.teachingScript)}
                className="inline-flex items-center gap-1.5 rounded-lg bg-white border border-gold-400/50 px-2.5 py-1 text-xs font-bold text-gold-700 hover:bg-gold-100 transition"
              >
                <Volume2 className={`h-3.5 w-3.5 ${speaking ? 'animate-pulse' : ''}`} />
                {speaking ? 'Speaking…' : 'Listen'}
              </button>
            </div>
            <p className="text-sm font-medium text-slate-800 leading-relaxed">{activeRegion.teachingScript}</p>
          </div>
        </div>
      </div>
    </div>
  );
};
