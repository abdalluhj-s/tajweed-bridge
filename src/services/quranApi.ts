// AlQuran Cloud API client + Web Speech Synthesis & Recognition helpers

const API_BASE = 'https://api.alquran.cloud/v1';
const MEMORY_CACHE = new Map<string, FetchedAyah>();
const SESSION_PREFIX = 'tajweedbridge_ayah_v2_';

export interface FetchedAyah {
  ayahRef: string;
  arabicText: string;
  audioUrl: string | null;
  audioSecondary: string[];
  translation: string;
  surahNameEn: string;
  surahNameAr: string;
  numberInSurah: number | null;
  reciterName: string;
  reciterNameAr: string;
  fromApi: boolean;
  error?: string;
}

export interface FallbackAyahMeta {
  fallbackUthmani?: string;
  translation?: string;
  surahEn?: string;
  surahAr?: string;
}

/**
 * Fetches authentic Uthmani script, Sahih International English translation,
 * and Sheikh Mahmoud Khalil Al-Husary (ar.husary) slow educational audio.
 */
export async function fetchAyahWithAudio(
  ayahRef: string,
  fallback: FallbackAyahMeta = {}
): Promise<FetchedAyah> {
  if (MEMORY_CACHE.has(ayahRef)) {
    return MEMORY_CACHE.get(ayahRef)!;
  }

  try {
    const cachedRaw = sessionStorage.getItem(SESSION_PREFIX + ayahRef);
    if (cachedRaw) {
      const parsed = JSON.parse(cachedRaw) as FetchedAyah;
      MEMORY_CACHE.set(ayahRef, parsed);
      return parsed;
    }
  } catch {
    // sessionStorage unavailable
  }

  const controller = new AbortController();
  const timeout = window.setTimeout(() => controller.abort(), 8500);

  try {
    const url = `${API_BASE}/ayah/${encodeURIComponent(ayahRef)}/editions/quran-uthmani,ar.husary,en.sahih`;
    const res = await fetch(url, { signal: controller.signal });
    window.clearTimeout(timeout);

    if (!res.ok) {
      throw new Error(`AlQuran Cloud API returned HTTP ${res.status}`);
    }

    const json = await res.json();
    if (json.code !== 200 || !Array.isArray(json.data) || json.data.length < 2) {
      throw new Error('Unexpected AlQuran Cloud API payload');
    }

    const uthmani = json.data.find((e: { edition?: { identifier?: string } }) => e.edition?.identifier === 'quran-uthmani') || json.data[0];
    const audioEdition = json.data.find((e: { edition?: { identifier?: string } }) => e.edition?.identifier === 'ar.husary') || json.data[1];
    const englishEdition = json.data.find((e: { edition?: { identifier?: string } }) => e.edition?.identifier === 'en.sahih');

    const result: FetchedAyah = {
      ayahRef,
      arabicText: uthmani?.text || fallback.fallbackUthmani || '',
      audioUrl: audioEdition?.audio || audioEdition?.audioSecondary?.[0] || null,
      audioSecondary: Array.isArray(audioEdition?.audioSecondary) ? audioEdition.audioSecondary : [],
      translation: englishEdition?.text || fallback.translation || '',
      surahNameEn: uthmani?.surah?.englishName || fallback.surahEn || '',
      surahNameAr: uthmani?.surah?.name || fallback.surahAr || '',
      numberInSurah: uthmani?.numberInSurah ?? null,
      reciterName: 'Sheikh Mahmoud Khalil Al-Husary',
      reciterNameAr: 'الشيخ محمود خليل الحصري',
      fromApi: true,
    };

    MEMORY_CACHE.set(ayahRef, result);
    try {
      sessionStorage.setItem(SESSION_PREFIX + ayahRef, JSON.stringify(result));
    } catch {
      // ignore quota errors
    }
    return result;
  } catch (err) {
    window.clearTimeout(timeout);
    return {
      ayahRef,
      arabicText: fallback.fallbackUthmani || '',
      audioUrl: null,
      audioSecondary: [],
      translation: fallback.translation || '',
      surahNameEn: fallback.surahEn || '',
      surahNameAr: fallback.surahAr || '',
      numberInSurah: null,
      reciterName: 'Sheikh Mahmoud Khalil Al-Husary',
      reciterNameAr: 'الشيخ محمود خليل الحصري',
      fromApi: false,
      error: err instanceof Error ? err.message : 'Unable to reach AlQuran Cloud API',
    };
  }
}

/**
 * Pronounces English Tajweed terms or classroom scripts via Web Speech API (speechSynthesis).
 */
export function speakEnglishText(
  text: string,
  options: {
    rate?: number;
    onStart?: () => void;
    onEnd?: () => void;
    onError?: (msg: string) => void;
  } = {}
): boolean {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    options.onError?.('Speech synthesis is not supported in this browser.');
    return false;
  }

  try {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-US';
    utterance.rate = options.rate ?? 0.92;
    utterance.pitch = 1;

    const voices = window.speechSynthesis.getVoices();
    const preferred =
      voices.find(
        (v) =>
          /en-(US|GB)/i.test(v.lang) &&
          /(Natural|Google|Samantha|Daniel|Microsoft Aria|Microsoft Guy)/i.test(v.name)
      ) || voices.find((v) => /^en-/i.test(v.lang));

    if (preferred) {
      utterance.voice = preferred;
    }

    utterance.onstart = () => options.onStart?.();
    utterance.onend = () => options.onEnd?.();
    utterance.onerror = (e) => options.onError?.(e.error || 'Speech synthesis error');

    window.speechSynthesis.speak(utterance);
    return true;
  } catch (err) {
    options.onError?.(err instanceof Error ? err.message : 'Unable to speak text');
    return false;
  }
}

export function stopEnglishSpeech(): void {
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
}

export interface PronunciationCheckResult {
  transcript: string;
  similarity: number; // 0-100
  status: 'excellent' | 'good' | 'retry';
  feedbackEn: string;
  feedbackAr: string;
}

function normalizeSpokenEnglish(input: string): string {
  return input
    .toLowerCase()
    .replace(/['’-]/g, ' ')
    .replace(/[^a-z0-9\s]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function levenshtein(a: string, b: string): number {
  const m = a.length;
  const n = b.length;
  if (m === 0) return n;
  if (n === 0) return m;
  const dp: number[][] = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0));
  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
    }
  }
  return dp[m][n];
}

export function scoreEnglishPronunciation(target: string, spoken: string): PronunciationCheckResult {
  const normTarget = normalizeSpokenEnglish(target);
  const normSpoken = normalizeSpokenEnglish(spoken);

  if (!normSpoken) {
    return {
      transcript: spoken,
      similarity: 0,
      status: 'retry',
      feedbackEn: 'We did not catch any words. Try speaking a bit closer to the microphone.',
      feedbackAr: 'لم يتم التقاط الصوت بوضوح. حاول الاقتراب قليلاً من الميكروفون وإعادة المحاولة.',
    };
  }

  const targetWords = normTarget.split(' ').filter(Boolean);
  const spokenWords = normSpoken.split(' ').filter(Boolean);

  // Word-level best match average + overall edit distance
  const wordScores = targetWords.map((tw) => {
    let best = 0;
    for (const sw of spokenWords) {
      const dist = levenshtein(tw, sw);
      const maxLen = Math.max(tw.length, sw.length);
      const ratio = maxLen > 0 ? Math.max(0, 1 - dist / maxLen) : 1;
      if (ratio > best) best = ratio;
    }
    return best;
  });

  const avgWordMatch = wordScores.reduce((sum, s) => sum + s, 0) / Math.max(1, wordScores.length);
  const overallDist = levenshtein(normTarget, normSpoken);
  const overallSim = Math.max(0, 1 - overallDist / Math.max(normTarget.length, normSpoken.length, 1));
  const similarity = Math.round(Math.min(100, (avgWordMatch * 0.72 + overallSim * 0.28) * 100));

  if (similarity >= 78) {
    return {
      transcript: spoken,
      similarity,
      status: 'excellent',
      feedbackEn: 'Clear & confident English delivery! Non-Arab students will understand this immediately.',
      feedbackAr: 'نطق إنجليزي واضح وممتاز! سيفهمه الطلاب غير الناطقين بالعربية بكل سهولة.',
    };
  }

  if (similarity >= 52) {
    return {
      transcript: spoken,
      similarity,
      status: 'good',
      feedbackEn: 'Close! Listen to the English audio once more and emphasize each syllable slowly.',
      feedbackAr: 'قريب جداً! استمع إلى النطق الإنجليزي مرة أخرى وأعد نطق المقاطع ببطء ووضوح.',
    };
  }

  return {
    transcript: spoken,
    similarity,
    status: 'retry',
    feedbackEn: 'Try again slowly — break the English term into smaller chunks after listening.',
    feedbackAr: 'حاول مرة أخرى ببطء — استمع للنطق الإنجليزي ثم قسّم المصطلح إلى مقاطع قصيرة.',
  };
}

export function isSpeechRecognitionSupported(): boolean {
  if (typeof window === 'undefined') return false;
  const w = window as unknown as Record<string, unknown>;
  return Boolean(w.SpeechRecognition || w.webkitSpeechRecognition);
}

export interface SpeechSessionHandle {
  stop: () => void;
}

export function startEnglishPronunciationCheck(
  targetPhrase: string,
  callbacks: {
    onListening: () => void;
    onResult: (result: PronunciationCheckResult) => void;
    onError: (message: string) => void;
    onEnd: () => void;
  }
): SpeechSessionHandle | null {
  if (typeof window === 'undefined') return null;
  const w = window as unknown as Record<string, unknown>;
  const SpeechRecognitionCtor = (w.SpeechRecognition || w.webkitSpeechRecognition) as
    | (new () => {
        lang: string;
        interimResults: boolean;
        maxAlternatives: number;
        continuous: boolean;
        onstart: (() => void) | null;
        onresult: ((ev: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
        onerror: ((ev: { error: string }) => void) | null;
        onend: (() => void) | null;
        start: () => void;
        stop: () => void;
      })
    | undefined;

  if (!SpeechRecognitionCtor) {
    callbacks.onError('Speech recognition is not supported in this browser. Try Chrome or Edge.');
    return null;
  }

  try {
    const recognition = new SpeechRecognitionCtor();
    recognition.lang = 'en-US';
    recognition.interimResults = false;
    recognition.maxAlternatives = 3;
    recognition.continuous = false;

    recognition.onstart = () => callbacks.onListening();
    recognition.onresult = (event) => {
      const firstResult = event.results?.[0];
      let bestCheck: PronunciationCheckResult | null = null;
      if (firstResult) {
        for (let i = 0; i < firstResult.length; i++) {
          const transcript = firstResult[i]?.transcript || '';
          const scored = scoreEnglishPronunciation(targetPhrase, transcript);
          if (!bestCheck || scored.similarity > bestCheck.similarity) {
            bestCheck = scored;
          }
        }
      }
      if (bestCheck) {
        callbacks.onResult(bestCheck);
      }
    };
    recognition.onerror = (event) => {
      const msg =
        event.error === 'not-allowed'
          ? 'Microphone permission was denied. Please allow mic access in your browser.'
          : event.error === 'no-speech'
            ? 'No speech detected. Click Practice Saying It and speak clearly.'
            : `Speech check error: ${event.error}`;
      callbacks.onError(msg);
    };
    recognition.onend = () => callbacks.onEnd();

    recognition.start();
    return {
      stop: () => {
        try {
          recognition.stop();
        } catch {
          // ignore
        }
      },
    };
  } catch (err) {
    callbacks.onError(err instanceof Error ? err.message : 'Unable to start speech recognition.');
    return null;
  }
}
