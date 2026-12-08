import React, { useState } from 'react';
import {
  Award,
  Printer,
  Download,
  ShieldCheck,
  Search,
  Lock,
  CheckCircle2,
  XCircle,
  ArrowLeft,
  Sparkles,
} from 'lucide-react';
import type { TeacherProgressState } from '../types/tajweed';
import { verifyCertificateByCode } from '../services/supabaseClient';

interface CertificateViewProps {
  state: TeacherProgressState;
  isUnlocked: boolean;
  onUpdateTeacherName: (name: string) => void;
  onBackToDashboard: () => void;
}

export const CertificateView: React.FC<CertificateViewProps> = ({
  state,
  isUnlocked,
  onUpdateTeacherName,
  onBackToDashboard,
}) => {
  const [verifyCode, setVerifyCode] = useState(state.certificate?.certificateCode || '');
  const [verifyLoading, setVerifyLoading] = useState(false);
  const [verifyResult, setVerifyResult] = useState<{
    checked: boolean;
    found: boolean;
    teacherName?: string;
    issuedAt?: string;
    code?: string;
    source?: string;
  }>({ checked: false, found: false });

  const issuedDate = state.certificate?.issuedAt
    ? new Date(state.certificate.issuedAt).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      })
    : new Date().toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      });

  const certCode = state.certificate?.certificateCode || 'TB-PREVIEW-LOCKED';

  const handlePrint = () => {
    window.print();
  };

  /**
   * Generates a crisp high-resolution 1600x1100 PNG certificate directly via HTML5 Canvas
   * so the teacher can attach it to LinkedIn, CVs, or online Quran academy applications.
   */
  const handleDownloadPng = () => {
    const canvas = document.createElement('canvas');
    canvas.width = 1600;
    canvas.height = 1100;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Background cream
    ctx.fillStyle = '#FFFDF8';
    ctx.fillRect(0, 0, 1600, 1100);

    // Outer deep emerald border
    ctx.strokeStyle = '#064E3B';
    ctx.lineWidth = 26;
    ctx.strokeRect(36, 36, 1528, 1028);

    // Inner warm gold frame
    ctx.strokeStyle = '#D97706';
    ctx.lineWidth = 6;
    ctx.strokeRect(68, 68, 1464, 964);

    // Top emerald header ribbon
    ctx.fillStyle = '#064E3B';
    ctx.fillRect(100, 100, 1400, 150);

    ctx.fillStyle = '#FBBF24';
    ctx.font = 'bold 26px "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('TAJWEEDBRIDGE  •  جسر التجويد', 800, 162);

    ctx.fillStyle = '#ECFDF5';
    ctx.font = '600 22px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('INTERNATIONAL QURAN EDUCATOR CERTIFICATION', 800, 212);

    // Title
    ctx.fillStyle = '#064E3B';
    ctx.font = 'bold 56px Georgia, serif';
    ctx.fillText('Certificate of Teaching Readiness', 800, 355);

    ctx.fillStyle = '#B45309';
    ctx.font = 'bold 28px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('READY TO TEACH TAJWEED IN ENGLISH', 800, 405);

    // Presented to
    ctx.fillStyle = '#475569';
    ctx.font = '24px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('This certifies that', 800, 480);

    // Teacher Name
    ctx.fillStyle = '#0F172A';
    ctx.font = 'bold 62px Georgia, serif';
    ctx.fillText(state.teacherName || 'Quran Teacher', 800, 565);

    // Gold underline
    ctx.strokeStyle = '#D97706';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(460, 592);
    ctx.lineTo(1140, 592);
    ctx.stroke();

    // Description
    ctx.fillStyle = '#334155';
    ctx.font = '25px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(
      'has successfully completed all 3 certification levels of the TajweedBridge curriculum',
      800,
      655
    );
    ctx.fillText(
      '(Foundations & Makharij, Applied Tajweed Rules, and English Pedagogical Mastery)',
      800,
      695
    );
    ctx.fillText('with a passing mastery score of 80% or higher in every assessment.', 800, 735);

    // Level scores row
    const l1 = state.quizScores[1]?.bestScore ?? 100;
    const l2 = state.quizScores[2]?.bestScore ?? 100;
    const l3 = state.quizScores[3]?.bestScore ?? 100;
    ctx.fillStyle = '#064E3B';
    ctx.font = 'bold 22px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(`Level 1: ${l1}%   •   Level 2: ${l2}%   •   Level 3: ${l3}%`, 800, 805);

    // Footer metadata
    ctx.textAlign = 'left';
    ctx.fillStyle = '#64748B';
    ctx.font = '20px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(`Issued Date: ${issuedDate}`, 130, 935);
    ctx.fillText(`Credential ID: ${certCode}`, 130, 972);

    ctx.textAlign = 'right';
    ctx.fillStyle = '#064E3B';
    ctx.font = 'bold 24px Georgia, serif';
    ctx.fillText('TajweedBridge Academic Board', 1470, 935);
    ctx.fillStyle = '#64748B';
    ctx.font = '19px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('Verified Bilingual Tajweed Educator Track', 1470, 972);

    const link = document.createElement('a');
    link.download = `TajweedBridge-Certificate-${certCode}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!verifyCode.trim()) return;
    setVerifyLoading(true);
    const res = await verifyCertificateByCode(verifyCode, state.certificate);
    setVerifyLoading(false);
    setVerifyResult({
      checked: true,
      found: res.found,
      teacherName: res.certificate?.teacherName,
      issuedAt: res.certificate?.issuedAt,
      code: res.certificate?.certificateCode,
      source: res.source,
    });
  };

  return (
    <div className="space-y-6 pb-10">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 no-print">
        <button
          type="button"
          onClick={onBackToDashboard}
          className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-bold text-slate-700 hover:border-emerald-800 transition"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Dashboard
        </button>

        {isUnlocked && (
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleDownloadPng}
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-900 px-4 py-2.5 text-xs font-bold text-white hover:bg-emerald-800 shadow-sm transition"
            >
              <Download className="h-4 w-4" />
              Download PNG Badge
            </button>
            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center gap-2 rounded-xl bg-gold-600 px-4 py-2.5 text-xs font-bold text-white hover:bg-gold-700 shadow-sm transition"
            >
              <Printer className="h-4 w-4" />
              Print / Save PDF
            </button>
          </div>
        )}
      </div>

      {/* Locked State Notice */}
      {!isUnlocked ? (
        <div className="rounded-3xl border-2 border-dashed border-emerald-900/20 bg-white p-8 sm:p-10 text-center space-y-4">
          <div className="h-16 w-16 rounded-2xl bg-cream mx-auto flex items-center justify-center text-emerald-900">
            <Lock className="h-8 w-8" />
          </div>
          <h2 className="text-2xl font-extrabold text-emerald-950">Certificate Locked Until Level 3 Is Passed</h2>
          <p dir="rtl" className="font-arabic text-base text-emerald-800">
            تُفتح شهادة «جاهز لتدريس التجويد بالإنجليزية» فور اجتياز اختبار المستوى الثالث بنسبة ٨٠٪ فأكثر
          </p>
          <p className="text-sm text-slate-600 max-w-lg mx-auto">
            Complete Levels 1, 2, and 3 (passing each gate quiz with at least 80%) to unlock your personalized,
            downloadable & verifiable TajweedBridge Educator Certificate.
          </p>
          <button
            type="button"
            onClick={onBackToDashboard}
            className="inline-flex items-center gap-2 rounded-xl bg-emerald-900 px-6 py-3 text-sm font-bold text-white hover:bg-emerald-800 transition"
          >
            Continue My Certification Path
          </button>
        </div>
      ) : (
        <>
          {/* Personalize Name Controls (Hidden when printing) */}
          <div className="rounded-2xl bg-white border border-cream-200 p-4 flex flex-wrap items-center justify-between gap-4 no-print">
            <div className="flex-1 min-w-[240px]">
              <label htmlFor="cert-teacher-name" className="block text-xs font-bold text-slate-600 mb-1">
                Teacher Full Name Printed on Certificate
              </label>
              <input
                id="cert-teacher-name"
                type="text"
                value={state.teacherName}
                onChange={(e) => onUpdateTeacherName(e.target.value)}
                className="w-full max-w-md rounded-xl border border-slate-300 px-3.5 py-2 text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-800"
              />
            </div>
            <div className="text-xs text-slate-500">
              Credential Code: <strong className="font-mono text-emerald-900 text-sm">{certCode}</strong>
            </div>
          </div>

          {/* Printable Certificate Canvas */}
          <div className="print-only-certificate rounded-3xl border-[10px] border-emerald-900 p-2 bg-white shadow-elevated max-w-4xl mx-auto">
            <div className="rounded-2xl border-2 border-gold-500 certificate-pattern p-6 sm:p-10 text-center relative overflow-hidden">
              {/* Header Banner */}
              <div className="inline-flex items-center gap-2 rounded-full bg-emerald-900 px-5 py-1.5 text-xs font-bold text-gold-300 tracking-wider uppercase mb-5">
                <Sparkles className="h-3.5 w-3.5" />
                TajweedBridge • جسر التجويد
              </div>

              <h1 className="text-3xl sm:text-4xl font-extrabold text-emerald-950 tracking-tight">
                Certificate of Teaching Readiness
              </h1>
              <p className="text-sm sm:text-base font-extrabold uppercase tracking-widest text-gold-600 mt-1.5">
                Ready to Teach Tajweed in English
              </p>
              <p dir="rtl" className="font-arabic text-base font-bold text-emerald-800 mt-1">
                شهادة إتمام التأهيل لتدريس التجويد لغير الناطقين بالعربية
              </p>

              <p className="text-sm text-slate-500 mt-6">This proudly certifies that</p>

              <p className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-2 pb-2 border-b-2 border-gold-400/70 inline-block px-8">
                {state.teacherName}
              </p>

              <p className="text-sm sm:text-base text-slate-700 max-w-2xl mx-auto mt-5 leading-relaxed">
                has successfully completed the 3-Level <strong>TajweedBridge</strong> Educator Qualification Track —
                demonstrating proficiency in English Tajweed terminology, Makharij & Sifaat pedagogy, applied Tajweed
                rules, and live non-Arab error-correction coaching.
              </p>

              {/* Level Scores Strip */}
              <div className="grid grid-cols-3 gap-3 max-w-xl mx-auto mt-6">
                {[1, 2, 3].map((lvl) => (
                  <div key={lvl} className="rounded-xl bg-white/90 border border-emerald-900/15 py-2.5 px-3">
                    <p className="text-[11px] font-bold uppercase text-slate-500">Level {lvl}</p>
                    <p className="text-lg font-extrabold text-emerald-900">
                      {state.quizScores[lvl]?.bestScore ?? 100}%
                    </p>
                  </div>
                ))}
              </div>

              {/* Footer Seals & Verification */}
              <div className="mt-8 pt-6 border-t border-emerald-900/15 flex flex-wrap items-end justify-between gap-4 text-left">
                <div>
                  <p className="text-xs text-slate-500">Issued Date</p>
                  <p className="text-sm font-bold text-slate-800">{issuedDate}</p>
                  <p className="text-xs text-slate-500 mt-1.5">
                    Verification ID:{' '}
                    <span className="font-mono font-bold text-emerald-900">{certCode}</span>
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <div className="h-14 w-14 rounded-full bg-gradient-to-br from-gold-500 to-gold-700 text-white flex items-center justify-center shadow-md border-4 border-gold-100">
                    <Award className="h-7 w-7" />
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-extrabold text-emerald-950">TajweedBridge Board</p>
                    <p className="text-xs text-slate-500">Certified Bilingual Quran Educator</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </>
      )}

      {/* Public Certificate Verification Widget (Uses Supabase RLS public select + local check) */}
      <div className="rounded-3xl border border-emerald-900/15 bg-white p-5 sm:p-6 shadow-card max-w-4xl mx-auto no-print">
        <div className="flex items-center gap-2 mb-2">
          <ShieldCheck className="h-5 w-5 text-emerald-800" />
          <h3 className="text-base font-extrabold text-emerald-950">
            Academy Credential Verification — التحقق من الشهادة
          </h3>
        </div>
        <p className="text-xs text-slate-600 mb-4">
          Online Quran academies can enter any TajweedBridge verification code (e.g. <code>TB-2026-XXXXXX</code>) to
          confirm a teacher’s qualification.
        </p>

        <form onSubmit={handleVerify} className="flex flex-wrap gap-2">
          <div className="relative flex-1 min-w-[220px]">
            <Search className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={verifyCode}
              onChange={(e) => setVerifyCode(e.target.value)}
              placeholder="Enter certificate code (e.g. TB-2026-…)"
              className="w-full rounded-xl border border-slate-300 pl-10 pr-4 py-2.5 text-sm font-mono uppercase focus:outline-none focus:ring-2 focus:ring-emerald-800"
            />
          </div>
          <button
            type="submit"
            disabled={verifyLoading}
            className="rounded-xl bg-emerald-900 px-5 py-2.5 text-xs font-bold text-white hover:bg-emerald-800 disabled:opacity-60 transition"
          >
            {verifyLoading ? 'Verifying…' : 'Verify Credential'}
          </button>
        </form>

        {verifyResult.checked && (
          <div
            className={`mt-4 rounded-xl border p-3.5 flex items-start gap-2.5 text-sm ${
              verifyResult.found
                ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                : 'bg-rose-50 border-rose-200 text-rose-900'
            }`}
          >
            {verifyResult.found ? (
              <>
                <CheckCircle2 className="h-5 w-5 text-emerald-700 shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold">
                    Valid Credential — {verifyResult.teacherName} ({verifyResult.code})
                  </p>
                  <p className="text-xs text-emerald-800 mt-0.5">
                    Verified via {verifyResult.source === 'supabase' ? 'Supabase Cloud Registry' : 'Local Session Record'}.
                  </p>
                </div>
              </>
            ) : (
              <>
                <XCircle className="h-5 w-5 text-rose-600 shrink-0 mt-0.5" />
                <p className="font-semibold">No matching certificate found for “{verifyCode}”.</p>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
