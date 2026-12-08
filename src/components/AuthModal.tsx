import React, { useState } from 'react';
import { X, Mail, Cloud, CheckCircle2, AlertCircle, LogOut } from 'lucide-react';
import type { User } from '@supabase/supabase-js';
import { isSupabaseConfigured, signInWithMagicLink, signOutTeacher } from '../services/supabaseClient';

interface AuthModalProps {
  open: boolean;
  user: User | null;
  teacherName: string;
  onClose: () => void;
  onUpdateTeacherName: (name: string) => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  open,
  user,
  teacherName,
  onClose,
  onUpdateTeacherName,
}) => {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [message, setMessage] = useState<string | null>(null);

  if (!open) return null;

  const handleMagicLink = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setStatus('sending');
    setMessage(null);

    const { error } = await signInWithMagicLink(email.trim(), teacherName);
    if (error) {
      setStatus('error');
      setMessage(error);
    } else {
      setStatus('sent');
      setMessage(`Magic link sent to ${email.trim()}! Open your inbox to sync your progress to the cloud.`);
    }
  };

  const handleSignOut = async () => {
    await signOutTeacher();
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 backdrop-blur-xs p-4 no-print">
      <div className="w-full max-w-md rounded-3xl bg-white shadow-2xl border border-emerald-900/15 overflow-hidden">
        <div className="bg-emerald-900 text-white px-6 py-5 islamic-pattern flex items-start justify-between">
          <div>
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-gold-300 uppercase tracking-wider">
              <Cloud className="h-3.5 w-3.5" /> Teacher Profile & Cloud Sync
            </span>
            <h2 className="text-xl font-extrabold mt-0.5">
              {user ? 'Cloud Sync Active' : 'Save & Sync Progress'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl bg-white/10 p-1.5 text-white hover:bg-white/20 transition"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-6 space-y-5">
          {/* Editable Teacher Display Name (works in Guest Mode & Signed-in Mode) */}
          <div>
            <label htmlFor="profile-name-input" className="block text-xs font-bold text-slate-700 mb-1.5">
              Your Teacher Name (shown on Dashboard & Certificate)
            </label>
            <input
              id="profile-name-input"
              type="text"
              value={teacherName}
              onChange={(e) => onUpdateTeacherName(e.target.value)}
              placeholder="e.g., Ustadh Ahmad Al-Mansoor"
              className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-800"
            />
          </div>

          {user ? (
            <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-4 space-y-3">
              <div className="flex items-center gap-2 text-emerald-900 font-bold text-sm">
                <CheckCircle2 className="h-5 w-5 text-emerald-700" />
                Signed in as {user.email}
              </div>
              <p className="text-xs text-slate-600">
                Your lesson completions, quiz scores, and verifiable certificate code are synced automatically with
                Supabase.
              </p>
              <button
                type="button"
                onClick={handleSignOut}
                className="inline-flex items-center gap-1.5 rounded-xl border border-rose-200 bg-white px-3.5 py-2 text-xs font-bold text-rose-700 hover:bg-rose-50 transition"
              >
                <LogOut className="h-3.5 w-3.5" />
                Sign Out
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              <div className="rounded-2xl bg-cream border border-cream-200 p-3.5 text-xs text-slate-700">
                <strong className="text-emerald-900">Guest Mode Active:</strong> Your progress is already saved locally
                in this browser.
                {isSupabaseConfigured
                  ? ' Sign in below with an email magic link to sync across devices and publish your certificate to the verification registry.'
                  : ' Once Supabase environment variables are connected, Email Magic-Link cloud sync activates automatically.'}
              </div>

              <form onSubmit={handleMagicLink} className="space-y-2.5">
                <label htmlFor="magic-email" className="block text-xs font-bold text-slate-700">
                  Email Magic Link (Optional Cloud Sync)
                </label>
                <div className="relative">
                  <Mail className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    id="magic-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="teacher@quranacademy.org"
                    className="w-full rounded-xl border border-slate-300 pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-800"
                  />
                </div>
                <button
                  type="submit"
                  disabled={status === 'sending' || !isSupabaseConfigured}
                  className="w-full rounded-xl bg-emerald-900 py-2.5 text-sm font-bold text-white hover:bg-emerald-800 disabled:opacity-50 transition"
                >
                  {status === 'sending'
                    ? 'Sending Magic Link…'
                    : isSupabaseConfigured
                      ? 'Send Magic Sign-In Link'
                      : 'Cloud Sync Ready (Awaiting Supabase Env Keys)'}
                </button>
              </form>

              {message && (
                <div
                  className={`rounded-xl p-3 text-xs flex items-start gap-2 ${
                    status === 'sent'
                      ? 'bg-emerald-50 text-emerald-900 border border-emerald-200'
                      : 'bg-amber-50 text-amber-900 border border-amber-200'
                  }`}
                >
                  {status === 'sent' ? (
                    <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5 text-emerald-700" />
                  ) : (
                    <AlertCircle className="h-4 w-4 shrink-0 mt-0.5 text-amber-700" />
                  )}
                  <span>{message}</span>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
