// Diacritic-tolerant Arabic text highlighter for authentic Uthmani verses fetched from AlQuran Cloud.

const ARABIC_DIACRITICS_RE =
  /[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06DC\u06DF-\u06E8\u06EA-\u06ED\u0640]/g;

export interface VerseSegment {
  text: string;
  isMatch: boolean;
}

export function normalizeArabicForMatch(text = ''): string {
  return text
    .replace(ARABIC_DIACRITICS_RE, '')
    .replace(/[أإآٱ]/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/ة/g, 'ه')
    .replace(/ؤ/g, 'و')
    .replace(/ئ/g, 'ي')
    .replace(/[^\u0621-\u063A\u0641-\u064A\s]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

export function segmentUthmaniVerse(uthmaniText = '', highlightQuery = ''): VerseSegment[] {
  if (!uthmaniText) return [];
  if (!highlightQuery) return [{ text: uthmaniText, isMatch: false }];

  const words = uthmaniText.trim().split(/\s+/);
  const queryNormWords = normalizeArabicForMatch(highlightQuery).split(' ').filter(Boolean);

  if (queryNormWords.length === 0) {
    return [{ text: uthmaniText, isMatch: false }];
  }

  const normalizedWords = words.map((w) => normalizeArabicForMatch(w));
  const matchedIndices = new Set<number>();

  for (let i = 0; i <= normalizedWords.length - queryNormWords.length; i++) {
    let allMatch = true;
    for (let j = 0; j < queryNormWords.length; j++) {
      const candidate = normalizedWords[i + j];
      const target = queryNormWords[j];
      if (!candidate || (!candidate.includes(target) && !target.includes(candidate))) {
        allMatch = false;
        break;
      }
    }
    if (allMatch) {
      for (let j = 0; j < queryNormWords.length; j++) {
        matchedIndices.add(i + j);
      }
      break;
    }
  }

  if (matchedIndices.size === 0) {
    return [{ text: uthmaniText, isMatch: false }];
  }

  const segments: VerseSegment[] = [];
  let buffer: string[] = [];
  let currentMatch = matchedIndices.has(0);

  words.forEach((word, idx) => {
    const isMatch = matchedIndices.has(idx);
    if (isMatch !== currentMatch) {
      segments.push({ text: buffer.join(' '), isMatch: currentMatch });
      buffer = [word];
      currentMatch = isMatch;
    } else {
      buffer.push(word);
    }
  });

  if (buffer.length > 0) {
    segments.push({ text: buffer.join(' '), isMatch: currentMatch });
  }

  return segments;
}
