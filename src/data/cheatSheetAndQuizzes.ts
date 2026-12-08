import type { CheatSheetPhrase, QuizQuestion } from '../types/tajweed';

/**
 * 28 Ready-to-Use English Classroom Phrases for Live Zoom / Meet Tajweed Sessions
 * Organized into Corrections, Encouragement, Articulation Cues, and Pacing & Flow.
 */
export const CHEAT_SHEET_PHRASES: CheatSheetPhrase[] = [
  // CORRECTIONS (8)
  {
    id: 'cs-1',
    category: 'corrections',
    situationAr: 'التصحيح اللطيف بعد خطأ في النطق',
    englishPhrase: 'That was a great try! Let us pause on that word and adjust just one letter.',
    tags: ['gentle', 'correction', 'pause'],
  },
  {
    id: 'cs-2',
    category: 'corrections',
    situationAr: 'الطالب يخلط بين حرفين متقاربين (مثل س و ص أو ت و ط)',
    englishPhrase: 'Listen closely to the difference between these two sounds — one is light with a smile, and the other is heavy and full.',
    tags: ['heavy', 'light', 'tafkheem', 'contrast'],
  },
  {
    id: 'cs-3',
    category: 'corrections',
    situationAr: 'الطالب ينسى الغنة في الإدغام أو الإخفاء أو النون المشددة',
    englishPhrase: 'Hold that hum in your nose for two full beats before moving to the next letter.',
    tags: ['ghunnah', 'nasal', 'noon', 'meem'],
  },
  {
    id: 'cs-4',
    category: 'corrections',
    situationAr: 'الطالب يقصّر المد الطبيعي أو يسرع فيه',
    englishPhrase: 'Stretch that vowel smoothly for two steady counts — try not to rush it.',
    tags: ['madd', 'elongation', 'vowel'],
  },
  {
    id: 'cs-5',
    category: 'corrections',
    situationAr: 'الطالب يقلقل حرفاً ليس من حروف القلقلة (مثل اللام أو الميم)',
    englishPhrase: 'Keep your tongue resting gently on that letter without bouncing it at the end.',
    tags: ['qalqalah', 'bounce', 'sukoon'],
  },
  {
    id: 'cs-6',
    category: 'corrections',
    situationAr: 'الطالب ينسى القلقلة في أحد حروف (ق ط ب ج د) الساكنة',
    englishPhrase: 'Give that letter a crisp, light bounce — like letting go of a spring without adding an "uh" vowel.',
    tags: ['qalqalah', 'echo', 'sukoon'],
  },
  {
    id: 'cs-7',
    category: 'corrections',
    situationAr: 'الطالب يضيف همزة أو نفساً زائداً عند الوقف',
    englishPhrase: 'Stop cleanly on the last letter with a gentle silence — no extra vowel sound at the end.',
    tags: ['waqf', 'stopping', 'ending'],
  },
  {
    id: 'cs-8',
    category: 'corrections',
    situationAr: 'الطالب يطبق نبرة اللغة الإنجليزية على الكلمة العربية',
    englishPhrase: 'In Quran recitation, every short vowel gets equal, balanced timing — avoid stressing one syllable loudly.',
    tags: ['rhythm', 'harakat', 'stress'],
  },

  // ARTICULATION CUES (8)
  {
    id: 'cs-9',
    category: 'articulation',
    situationAr: 'شرح مخرج حرف العين (ع) لغير الناطق بالعربية',
    englishPhrase: 'Gently tighten the middle of your throat, like a soft squeeze while keeping your voice flowing smoothly.',
    transliterationTip: 'Ayn — middle throat constriction, never a sudden glottal stop.',
    tags: ['ayn', 'throat', 'halq', 'makhraj'],
  },
  {
    id: 'cs-10',
    category: 'articulation',
    situationAr: 'شرح مخرج حرف الحاء (ح) والفرق بينه وبين الهاء (هـ)',
    englishPhrase: 'Whisper a warm stream of air from the middle of your throat — like fogging up a pair of glasses.',
    transliterationTip: 'Haa — sharper, breathier middle-throat air than English "H".',
    tags: ['haa', 'throat', 'hams', 'whisper'],
  },
  {
    id: 'cs-11',
    category: 'articulation',
    situationAr: 'شرح مخرج حرف القاف (ق) والفرق بينه وبين الكاف (ك)',
    englishPhrase: 'Move the very back of your tongue further back than English "K" until it taps the soft area near the uvula.',
    transliterationTip: 'Qaaf — deep, heavy, no puff of air.',
    tags: ['qaaf', 'deep', 'tongue', 'heavy'],
  },
  {
    id: 'cs-12',
    category: 'articulation',
    situationAr: 'شرح مخرج الحروف اللثوية (ث، ذ، ظ)',
    englishPhrase: 'Let the very tip of your tongue gently peek out and touch the edge of your upper front teeth.',
    transliterationTip: 'Thaa (like "think"), Dhaal (like "this"), Dhaa (heavy "this").',
    tags: ['interdental', 'thaa', 'dhaal', 'tongue'],
  },
  {
    id: 'cs-13',
    category: 'articulation',
    situationAr: 'شرح مخرج حرف الراء (ر) وتجنب الراء الإنجليزية الملتفة',
    englishPhrase: 'Do not curl your tongue backward like English "R". Instead, tap the top of your tongue lightly once behind your upper teeth.',
    transliterationTip: 'Arabic Raa — single light tap, avoid heavy trill.',
    tags: ['raa', 'tap', 'tongue', 'trill'],
  },
  {
    id: 'cs-14',
    category: 'articulation',
    situationAr: 'شرح التفخيم (الحروف المفخمة خ ص ض غ ط ق ظ)',
    englishPhrase: 'Raise the back of your tongue toward the roof of your mouth so the sound echoes deep and full inside.',
    tags: ['tafkheem', 'heavy', 'istilaa'],
  },
  {
    id: 'cs-15',
    category: 'articulation',
    situationAr: 'شرح الترقيق للحروف المرققة',
    englishPhrase: 'Keep your tongue flat and relaxed, and give a gentle smile with your lips to keep the sound light.',
    tags: ['tarqeeq', 'light', 'smile'],
  },
  {
    id: 'cs-16',
    category: 'articulation',
    situationAr: 'التأكد من خروج الغنة من الخيشوم (اختبار الأنف)',
    englishPhrase: 'Pinch your nose gently for one second while holding the sound — if the sound stops, you found the right nasal resonance!',
    tags: ['khayshoom', 'ghunnah', 'nose', 'test'],
  },

  // ENCOURAGEMENT (6)
  {
    id: 'cs-17',
    category: 'encouragement',
    situationAr: 'تشجيع الطالب بعد تحسن واضح في نطق حرف صعب',
    englishPhrase: 'MashaAllah! That articulation was spot on — you nailed the exact throat sound!',
    tags: ['praise', 'motivation', 'mashaAllah'],
  },
  {
    id: 'cs-18',
    category: 'encouragement',
    situationAr: 'طمأنة طالب يشعر بالإحباط من صعوبة النطق',
    englishPhrase: 'Remember, your tongue is learning brand-new muscle memory. Every single repetition earns reward and builds fluency.',
    tags: ['patience', 'mindset', 'reassurance'],
  },
  {
    id: 'cs-19',
    category: 'encouragement',
    situationAr: 'الإشادة بالتزام الطالب بالمدود والغنة',
    englishPhrase: 'Beautiful pacing! Your Madd lengths and Ghunnah timing sounded calm, clear, and well-balanced.',
    tags: ['praise', 'madd', 'ghunnah'],
  },
  {
    id: 'cs-20',
    category: 'encouragement',
    situationAr: 'تذكير الطالب بحديث الماهر بالقرآن عند التعثر',
    englishPhrase: 'Even when a letter feels challenging, the Prophet (peace be upon him) promised double reward for the one who strives with it.',
    tags: ['hadith', 'spiritual', 'motivation'],
  },
  {
    id: 'cs-21',
    category: 'encouragement',
    situationAr: 'تقدير تصحيح الطالب لنفسه تلقائياً',
    englishPhrase: 'Excellent self-correction! Hearing your own mistake is the biggest sign that your Tajweed ear is maturing.',
    tags: ['self-correction', 'listening', 'growth'],
  },
  {
    id: 'cs-22',
    category: 'encouragement',
    situationAr: 'ختام الحصة بكلمة إيجابية محفزة',
    englishPhrase: 'You made wonderful progress today. Practice those three verses slowly for five minutes each day before our next class.',
    tags: ['closing', 'homework', 'encouragement'],
  },

  // PACING & CLASSROOM FLOW (6)
  {
    id: 'cs-23',
    category: 'pacing',
    situationAr: 'بداية الحصة بالترحيب والاستعاذة',
    englishPhrase: 'Assalamu Alaikum! Welcome back. Take a calm breath, and let us begin with Isti’adhah and Basmalah.',
    tags: ['opening', 'welcome', 'basmalah'],
  },
  {
    id: 'cs-24',
    category: 'pacing',
    situationAr: 'الطلب من الطالب الاستماع والترديد (التلقين)',
    englishPhrase: 'Listen to me recite this phrase slowly twice, watching my lips, and then repeat after me.',
    tags: ['talqeen', 'modeling', 'repeat'],
  },
  {
    id: 'cs-25',
    category: 'pacing',
    situationAr: 'تقسيم آية طويلة لتسهيل النطق والنفس',
    englishPhrase: 'Let us break this long ayah into two smaller phrases so you never run out of breath.',
    tags: ['breathing', 'chunking', 'long ayah'],
  },
  {
    id: 'cs-26',
    category: 'pacing',
    situationAr: 'إبطاء سرعة قراءة الطالب (التحقيق)',
    englishPhrase: 'Slow down by about thirty percent — when we read at Tahqeeq pace, every letter gets its full right.',
    tags: ['slow', 'tahqeeq', 'pace'],
  },
  {
    id: 'cs-27',
    category: 'pacing',
    situationAr: 'طلب إعادة الكلمة ثلاث مرات لترسيخها',
    englishPhrase: 'Now that you got it right, let us lock it in by repeating that exact word three smooth times in a row.',
    tags: ['drill', 'repetition', 'mastery'],
  },
  {
    id: 'cs-28',
    category: 'pacing',
    situationAr: 'التحقق من فهم الطالب للقاعدة قبل الانتقال',
    englishPhrase: 'Before we move to the next verse, can you tell me in your own words which Tajweed rule we just applied here?',
    tags: ['check', 'comprehension', 'active learning'],
  },
];

/**
 * Level-Gate Quizzes (6 questions per level = 18 curated questions total)
 * Passing score: 80% (5/6 or 6/6) to unlock the next level & final certificate.
 */
export const QUIZZES: Record<1 | 2 | 3, QuizQuestion[]> = {
  1: [
    {
      id: 'q1-1',
      levelId: 1,
      type: 'mcq',
      promptEn: 'How should you explain "Lahn Jali" (اللحن الجلي) to a beginner non-Arab student?',
      promptAr: 'كيف تشرح مصطلح «اللحن الجلي» لطالب مبتدئ غير ناطق بالعربية؟',
      options: [
        {
          id: 'a',
          textEn: 'A subtle mistake in Ghunnah length that only specialists notice',
          textAr: 'خطأ خفي في مقدار الغنة لا يلاحظه إلا المتخصصون',
        },
        {
          id: 'b',
          textEn: 'A clear, obvious mistake (like swapping a letter or vowel) that can change the word’s meaning',
          textAr: 'خطأ واضح ظاهر (كتبديل حرف أو حركة) قد يغيّر معنى الكلمة',
        },
        {
          id: 'c',
          textEn: 'Reciting at a fast pace during personal revision',
          textAr: 'القراءة بسرعة الحدر أثناء المراجعة الشخصية',
        },
        {
          id: 'd',
          textEn: 'Stopping at the end of a verse to take a breath',
          textAr: 'الوقف عند رأس الآية لأخذ النفس',
        },
      ],
      correctOptionId: 'b',
      feedbackEn:
        'Correct! Lahn Jali means an obvious mistake in letters or vowels (e.g., reading ق as ك or changing a Fat-hah to a Kasrah), which directly affects correctness and meaning.',
      feedbackAr:
        'أحسنت! اللحن الجلي هو الخطأ الظاهر في الحروف أو الحركات (مثل إبدال القاف كافاً أو تغيير حركة الإعراب) وهو يخلّ بالمعنى أو المبنى.',
    },
    {
      id: 'q1-2',
      levelId: 1,
      type: 'audio',
      promptEn:
        'Listen to Sheikh Al-Husary reciting Surah Al-Fatihah (1:7). Which major articulation area produces the letter ع in «أَنْعَمْتَ»?',
      promptAr:
        'استمع لتلاوة الشيخ الحصري لسورة الفاتحة (١:٧). من أي مخرج رئيسي يخرج حرف العين في كلمة «أَنْعَمْتَ»؟',
      audioExample: {
        ayahRef: '1:7',
        surahEn: 'Al-Fatihah 1:7',
        fallbackUthmani: 'صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ',
        hintSegment: 'أَنْعَمْتَ',
      },
      options: [
        { id: 'a', textEn: 'Al-Jawf (The Empty Space of mouth & throat)', textAr: 'الجوف' },
        { id: 'b', textEn: 'Al-Halq — Middle of the Throat (Wasat Al-Halq)', textAr: 'الحلق — وسط الحلق' },
        { id: 'c', textEn: 'Al-Khayshoom (The Nasal Passage)', textAr: 'الخيشوم' },
        { id: 'd', textEn: 'Ash-Shafatan (The Two Lips)', textAr: 'الشفتان' },
      ],
      correctOptionId: 'b',
      feedbackEn:
        'Spot on! ع (Ayn) and ح (Haa) exit from Wasat Al-Halq (the middle of the throat), making throat constriction the key cue for English speakers.',
      feedbackAr:
        'ممتاز! يخرج حرفا العين والحاء من وسط الحلق (Wasat Al-Halq)، ولذلك نركز مع الطالب على تضييق وسط الحلق بلطف.',
    },
    {
      id: 'q1-3',
      levelId: 1,
      type: 'mcq',
      promptEn: 'Which articulation area is exclusively responsible for the nasal resonance known as Ghunnah (الغنة)?',
      promptAr: 'ما المخرج الرئيسي المختص بصوت الغنة فقط؟',
      options: [
        { id: 'a', textEn: 'Al-Jawf (Empty Space)', textAr: 'الجوف' },
        { id: 'b', textEn: 'Al-Lisan (The Tongue)', textAr: 'اللسان' },
        { id: 'c', textEn: 'Al-Khayshoom (The Nasal Passage)', textAr: 'الخيشوم' },
        { id: 'd', textEn: 'Adna Al-Halq (Closest Throat)', textAr: 'أدنى الحلق' },
      ],
      correctOptionId: 'c',
      feedbackEn:
        'Correct! Al-Khayshoom (the nasal passage) is the sole exit point for Ghunnah, which accompanies Noon and Meem.',
      feedbackAr:
        'صحيح! الخيشوم (Al-Khayshoom) هو المخرج الوحيد لصوت الغنة المصاحبة لحرفي النون والميم.',
    },
    {
      id: 'q1-4',
      levelId: 1,
      type: 'scenario',
      promptEn:
        'Spot the Student’s Mistake: Your student reads «الرَّحْمَٰنِ» with a very soft English "H" so it sounds like «الرَّهْمَان». Which characteristic & articulation point do they need?',
      promptAr:
        'اكتشف خطأ الطالب: قرأ الطالب «الرَّحْمَٰنِ» بهاء إنجليزية خفيفة حتى بدت كـ «الرَّهْمَان». ما المخرج والصفة التي يحتاج لتطبيقها؟',
      scenarioBox: {
        studentSaid: '"Ar-Rahmaan" (with loose English H from deepest throat)',
        targetAyahWord: 'الرَّحْمَٰنِ',
      },
      options: [
        {
          id: 'a',
          textEn: 'Move from deepest throat to Middle Throat (Wasat Al-Halq) with clear breath flow (Hams)',
          textAr: 'الانتقال من أقصى الحلق إلى وسط الحلق مع جريان النفس (الهمس)',
        },
        {
          id: 'b',
          textEn: 'Add strong Qalqalah bounce to the letter ح',
          textAr: 'إضافة قلقلة قوية على حرف الحاء',
        },
        {
          id: 'c',
          textEn: 'Raise the back of the tongue for Tafkheem heaviness',
          textAr: 'رفع أقصى اللسان لتفخيم الحاء',
        },
        {
          id: 'd',
          textEn: 'Round both lips tightly while pronouncing ح',
          textAr: 'ضم الشفتين بقوة عند نطق الحاء',
        },
      ],
      correctOptionId: 'a',
      feedbackEn:
        'Exactly right! English speakers naturally replace Arabic ح (middle throat) with English H / هـ (deepest throat). Cue them to exhale warm air from the middle throat like fogging glasses.',
      feedbackAr:
        'إجابة دقيقة! يستبدل غير الناطقين بالعربية الحاء بالهاء تلقائياً؛ والعلاج هو توجيههم لتضييق وسط الحلق وإخراج نفس دافئ مهموس.',
    },
    {
      id: 'q1-5',
      levelId: 1,
      type: 'audio',
      promptEn:
        'Listen to Surah Al-Ikhlas (112:1). Which characteristic causes the sharp, elevated heaviness in the letter ق of «قُلْ»?',
      promptAr:
        'استمع لسورة الإخلاص (١١٢:١). ما الصفة التي تعطي حرف القاف في «قُلْ» التفخيم والعلو؟',
      audioExample: {
        ayahRef: '112:1',
        surahEn: 'Al-Ikhlas 112:1',
        fallbackUthmani: 'قُلْ هُوَ اللَّهُ أَحَدٌ',
        hintSegment: 'قُلْ',
      },
      options: [
        { id: 'a', textEn: 'Hams (Whispered air flow)', textAr: 'الهمس' },
        { id: 'b', textEn: 'Isti’laa (Elevation of the back of the tongue)', textAr: 'الاستعلاء' },
        { id: 'c', textEn: 'Safeer (Whistling sound)', textAr: 'الصفير' },
        { id: 'd', textEn: 'Istifaal (Lowering of the tongue)', textAr: 'الاستفال' },
      ],
      correctOptionId: 'b',
      feedbackEn:
        'Correct! Isti’laa (elevation of the posterior tongue toward the soft palate) is what produces Tafkheem (heaviness) in the 7 elevated letters: خ ص ض غ ط ق ظ.',
      feedbackAr:
        'أحسنت! الاستعلاء (رفع أقصى اللسان نحو الحنك الأعلى) هو السبب المباشر للتفخيم في حروف «خص ضغط قظ».',
    },
    {
      id: 'q1-6',
      levelId: 1,
      type: 'scenario',
      promptEn:
        'Spot the Student’s Mistake: A student pronounces «تَ» (Taa) with a heavy puff of air on the vowel, but forgets Hams completely when stopping on «السَّمَاوَاتْ». What is the best English explanation of Hams?',
      promptAr:
        'اكتشف خطأ الطالب: ما أفضل شرح إنجليزي مبسّط لصفة «الهمس» (Hams) عند الوقف على التاء أو الكاف الساكنة؟',
      scenarioBox: {
        studentSaid: 'Stops dead on final ت with zero breath release',
        targetAyahWord: 'السَّمَاوَاتْ',
      },
      options: [
        {
          id: 'a',
          textEn: '"Hams means holding your breath completely until the word ends."',
          textAr: 'الهمس يعني حبس النفس تماماً حتى نهاية الكلمة',
        },
        {
          id: 'b',
          textEn: '"Hams is a soft, gentle release of whispered air after the tongue taps — clearest when the letter has a Sukoon."',
          textAr: 'الهمس هو جريان لطيف للنفس بعد ملامسة المخرج ويظهر بوضوح في الساكن',
        },
        {
          id: 'c',
          textEn: '"Hams means making the letter hum through your nose for two beats."',
          textAr: 'الهمس يعني إخراج غنة من الأنف بمقدار حركتين',
        },
        {
          id: 'd',
          textEn: '"Hams means bouncing the letter loudly like Qalqalah."',
          textAr: 'الهمس يعني قلقلة الحرف بصوت مرتفع',
        },
      ],
      correctOptionId: 'b',
      feedbackEn:
        'Great pedagogical framing! Explaining Hams as a "gentle whispered release of breath" keeps students from exaggerating it into an extra "tuh" or "tss" sound.',
      feedbackAr:
        'شرح تربوي رائع! وصف الهمس بجريان لطيف للنفس يمنع الطالب من المبالغة وتحويله إلى سين أو حركة زائدة.',
    },
  ],

  2: [
    {
      id: 'q2-1',
      levelId: 2,
      type: 'audio',
      promptEn:
        'Listen to Surah Al-Qadr (97:3) — «خَيْرٌ مِّنْ أَلْفِ شَهْرٍ». Which Noon Sakinah rule occurs between «مِّنْ» and «أَلْفِ»?',
      promptAr:
        'استمع لسورة القدر (٩٧:٣) — «خَيْرٌ مِّنْ أَلْفِ شَهْرٍ». ما حكم النون الساكنة بين «مِّنْ» و«أَلْفِ»؟',
      audioExample: {
        ayahRef: '97:3',
        surahEn: 'Al-Qadr 97:3',
        fallbackUthmani: 'لَيْلَةُ الْقَدْرِ خَيْرٌ مِّنْ أَلْفِ شَهْرٍ',
        hintSegment: 'مِّنْ أَلْفِ',
      },
      options: [
        { id: 'a', textEn: 'Al-Izhar Al-Halqi (Throat Clarification)', textAr: 'الإظهار الحلقي' },
        { id: 'b', textEn: 'Al-Idgham bi-Ghunnah (Merging with Nasalization)', textAr: 'الإدغام بغنة' },
        { id: 'c', textEn: 'Al-Iqlab (Conversion to hidden Meem)', textAr: 'الإقلاب' },
        { id: 'd', textEn: 'Al-Ikhfaa Al-Haqiqi (Real Hiding)', textAr: 'الإخفاء الحقيقي' },
      ],
      correctOptionId: 'a',
      feedbackEn:
        'Correct! Hamza (أ) is one of the 6 throat letters (ء هـ ع ح غ خ), so the Noon Sakinah in «مِنْ أَلْفِ» is pronounced clearly with NO extra Ghunnah (Al-Izhar Al-Halqi).',
      feedbackAr:
        'صحيح! الهمزة من حروف الحلق الستة، فتُظهر النون الساكنة في «مِنْ أَلْفِ» بوضوح دون غنة زائدة (الإظهار الحلقي).',
    },
    {
      id: 'q2-2',
      levelId: 2,
      type: 'mcq',
      promptEn: 'In English Tajweed pedagogy, what is the clearest way to describe "Al-Iqlab" (الإقلاب) before the letter ب?',
      promptAr: 'ما أوضح طريقة لشرح «الإقلاب» بالإنجليزية عندما تأتي الباء بعد النون الساكنة أو التنوين؟',
      options: [
        {
          id: 'a',
          textEn: 'Drop the Noon sound completely and jump straight into Baa with no nasal sound',
          textAr: 'حذف النون تماماً والانتقال للباء دون غنة',
        },
        {
          id: 'b',
          textEn: 'Convert the Noon Sakinah into a light, hidden Meem sound with a 2-count nasal Ghunnah before Baa',
          textAr: 'قلب النون الساكنة إلى ميم مخفاة لطيفة مع غنة بمقدار حركتين قبل الباء',
        },
        {
          id: 'c',
          textEn: 'Pronounce a crisp, loud N followed by a pause before Baa',
          textAr: 'نطق نون واضحة ثم سكتة قبل الباء',
        },
        {
          id: 'd',
          textEn: 'Bounce the Baa with Qalqalah Kubra',
          textAr: 'قلقلة الباء قلقلة كبرى',
        },
      ],
      correctOptionId: 'b',
      feedbackEn:
        'Exactly! Explaining Iqlab as "converting the N into a soft hidden M with 2 beats of nasal hum" makes examples like «مِنۢ بَعْدِ» instantly intuitive for English speakers.',
      feedbackAr:
        'ممتاز! شرح الإقلاب كتحويل للنون إلى ميم لطيفة مخفاة مع غنة حركتين يبسّط أمثلة مثل «مِنۢ بَعْدِ» فوراً.',
    },
    {
      id: 'q2-3',
      levelId: 2,
      type: 'audio',
      promptEn:
        'Listen to Surah Al-Falaq (113:1). Why does the final letter ق in «الْفَلَقِ» produce a clear echo when stopping?',
      promptAr:
        'استمع لسورة الفلق (١١٣:١). لماذا يظهر صدى واضح في حرف القاف عند الوقف على «الْفَلَقِ»؟',
      audioExample: {
        ayahRef: '113:1',
        surahEn: 'Al-Falaq 113:1',
        fallbackUthmani: 'قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ',
        hintSegment: 'الْفَلَقِ',
      },
      options: [
        { id: 'a', textEn: 'Because it is Madd Muttasil (Connected Elongation)', textAr: 'لأنه مد متصل' },
        { id: 'b', textEn: 'Because ق is one of the 5 Qalqalah letters (قُطْبُ جَدّ) made Sakin upon stopping (Qalqalah Kubra)', textAr: 'لأن القاف من حروف القلقلة الخمسة وعرض لها السكون عند الوقف (قلقلة كبرى)' },
        { id: 'c', textEn: 'Because it is an Izhar Shafawi rule', textAr: 'لأنه إظهار شفوي' },
        { id: 'd', textEn: 'Because ق has the characteristic of Hams', textAr: 'لأن القاف من حروف الهمس' },
      ],
      correctOptionId: 'b',
      feedbackEn:
        'Well done! Stopping on any of the 5 Qalqalah letters (ق ط ب ج د) makes it Sakin at the end of a word, producing Qalqalah Kubra (Major Echo/Bounce).',
      feedbackAr:
        'أحسنت! الوقف على أحد حروف «قطب جد» يسكّنه في نهاية الكلمة فتتحقق القلقلة الكبرى بوضوح.',
    },
    {
      id: 'q2-4',
      levelId: 2,
      type: 'mcq',
      promptEn: 'When Meem Sakinah (مْ) is followed by the letter Baa (ب) — as in «تَرْمِيهِم بِحِجَارَةٍ» — which rule applies?',
      promptAr: 'عندما تأتي الباء بعد الميم الساكنة كما في «تَرْمِيهِم بِحِجَارَةٍ»، ما الحكم المطبق؟',
      options: [
        { id: 'a', textEn: 'Izhar Shafawi (Labial Clarification)', textAr: 'الإظهار الشفوي' },
        { id: 'b', textEn: 'Ikhfaa Shafawi (Labial Hiding with 2-count Ghunnah)', textAr: 'الإخفاء الشفوي مع غنة حركتين' },
        { id: 'c', textEn: 'Idgham without Ghunnah', textAr: 'إدغام بغير غنة' },
        { id: 'd', textEn: 'Madd Lazim (6-count Elongation)', textAr: 'مد لازم ٦ حركات' },
      ],
      correctOptionId: 'b',
      feedbackEn:
        'Correct! Meem Sakinah + Baa = Ikhfaa Shafawi (Labial Hiding), held for 2 counts of nasal Ghunnah with soft lip contact.',
      feedbackAr:
        'صحيح! الميم الساكنة يليها حرف الباء حكمها الإخفاء الشفوي مع غنة بمقدار حركتين وتلامس لطيف للشفتين.',
    },
    {
      id: 'q2-5',
      levelId: 2,
      type: 'scenario',
      promptEn:
        'Spot the Student’s Mistake: Reading «مِن رَّبِّهِمْ», the student holds a 2-count nasal Ghunnah while merging the Noon into Raa. What is the exact correction?',
      promptAr:
        'اكتشف خطأ الطالب: عند قراءة «مِن رَّبِّهِمْ» أتى الطالب بغنة حركتين مع الإدغام في الراء. ما التصحيح الصحيح؟',
      scenarioBox: {
        studentSaid: '"Min-nn-rabbihim" (added nasal Ghunnah on Raa)',
        targetAyahWord: 'مِن رَّبِّهِمْ',
      },
      options: [
        {
          id: 'a',
          textEn: 'Tell them to hold the Ghunnah even longer (4 counts)',
          textAr: 'الطلب منه إطالة الغنة إلى ٤ حركات',
        },
        {
          id: 'b',
          textEn: 'Explain that ل and ر take Idgham WITHOUT Ghunnah — merge cleanly into Raa with zero nasal hum',
          textAr: 'توضيح أن اللام والراء لهما إدغام بغير غنة — ينتقل مباشرة إلى الراء المشددة بلا غنة',
        },
        {
          id: 'c',
          textEn: 'Tell them to apply Izhar Halqi and pronounce the Noon separately',
          textAr: 'الطلب منه إظهار النون إظهاراً حلقياً',
        },
        {
          id: 'd',
          textEn: 'Tell them to bounce the Noon with Qalqalah',
          textAr: 'الطلب منه قلقلة النون',
        },
      ],
      correctOptionId: 'b',
      feedbackEn:
        'Spot on! While ي ن م و take Idgham bi-Ghunnah (with nasal hum), ل and ر take Idgham bi-Ghayr Ghunnah (complete merging with NO nasal sound).',
      feedbackAr:
        'ممتاز! الإدغام في «ينمو» بغنة، أما في «اللام والراء» فإدغام كامل بغير غنة مطلقاً.',
    },
    {
      id: 'q2-6',
      levelId: 2,
      type: 'scenario',
      promptEn:
        'Spot the Student’s Mistake: In «وَلَا الضَّالِّينَ», your student only stretches the Alif for 2 counts before the Shaddah on Laam. How do you explain the rule in English?',
      promptAr:
        'اكتشف خطأ الطالب: مدّ الطالب الألف في «الضَّالِّينَ» حركتين فقط قبل اللام المشددة. كيف تشرح له الحكم بالإنجليزية؟',
      scenarioBox: {
        studentSaid: '"Wa lad-daal-leen" (only 2 counts on Alif)',
        targetAyahWord: 'وَلَا الضَّالِّينَ',
      },
      options: [
        {
          id: 'a',
          textEn: '"That is Madd Lazim Kalimi Muthaqqal — because a Shaddah follows the Madd letter, stretch it for a full 6 steady counts."',
          textAr: 'هذا مد لازم كلمي مثقل لوجود شدة بعد حرف المد، فيُلزم مده ٦ حركات كاملة',
        },
        {
          id: 'b',
          textEn: '"Two counts is actually fine because it is Madd Tabee’ee."',
          textAr: 'حركتان كافيتان لأنه مد طبيعي',
        },
        {
          id: 'c',
          textEn: '"Stretch it only 1 count so the Shaddah sounds faster."',
          textAr: 'مدّه حركة واحدة فقط لتسريع الشدة',
        },
        {
          id: 'd',
          textEn: '"Drop the Shaddah on the Laam to make the vowel easier."',
          textAr: 'تخفيف الشدة على اللام لتسهيل النطق',
        },
      ],
      correctOptionId: 'a',
      feedbackEn:
        'Excellent! Whenever a Madd letter is followed by a permanent Sukoon/Shaddah in the same word, it becomes Madd Lazim (Compulsory Elongation) of 6 full counts.',
      feedbackAr:
        'رائع! متى جاء بعد حرف المد سكون أصلي (شدة) في كلمة واحدة وجب المد اللازم بمقدار ٦ حركات كاملة.',
    },
  ],

  3: [
    {
      id: 'q3-1',
      levelId: 3,
      type: 'scenario',
      promptEn:
        'Spot the Student’s Mistake: An American adult learner reads «قَلْبٍ» (heart) as «كَلْبٍ» (dog). Which phonetic bridge will fix this fastest?',
      promptAr:
        'اكتشف خطأ الطالب: قرأ متعلم أمريكي «قَلْبٍ» كأنها «كَلْبٍ». ما الجسر الصوتي الأسرع لعلاج هذا الخطأ؟',
      scenarioBox: {
        studentSaid: '"Kalbin" (front English K with puff of air)',
        targetAyahWord: 'قَلْبٍ',
      },
      options: [
        {
          id: 'a',
          textEn: 'Ask them to whisper louder with Hams air',
          textAr: 'الطلب منه زيادة الهمس والنفس',
        },
        {
          id: 'b',
          textEn: 'Contrast English "K" (mid-roof + puff of air) vs Arabic Qaaf (very back of tongue touching soft uvula, deep voice, zero air puff)',
          textAr: 'المقارنة بين K الإنجليزية والقاف (أقصى اللسان مع اللهاة، صوت عميق بلا هواء)',
        },
        {
          id: 'c',
          textEn: 'Tell them to touch the tip of their tongue to their upper teeth',
          textAr: 'الطلب منه لمس طرف اللسان للأسنان العليا',
        },
        {
          id: 'd',
          textEn: 'Have them smile widely while pronouncing the letter',
          textAr: 'الطلب منه الابتسام العريض أثناء النطق',
        },
      ],
      correctOptionId: 'b',
      feedbackEn:
        'Masterful coaching! Anchoring on the familiar English "K" and walking the tongue backward to the soft palate/uvula — while removing the puff of air — solves Qaaf confusion immediately.',
      feedbackAr:
        'توجيه احترافي! الانطلاق من حرف K المألوف ثم سحب أقصى اللسان للخلف مع منع خروج الهواء يعالج الخلط بين القاف والكاف فوراً.',
    },
    {
      id: 'q3-2',
      levelId: 3,
      type: 'mcq',
      promptEn: 'What are the 4 steps of the "Positive Sandwich Correction" framework for live online Quran classes?',
      promptAr: 'ما الخطوات الأربع لمنهجية «التصحيح الإيجابي المرحلي» في حصص القرآن عبر الإنترنت؟',
      options: [
        {
          id: 'a',
          textEn: 'Interrupt mid-word → Correct every mistake at once → Grade the student → Move on',
          textAr: 'المقاطعة وسط الكلمة → تصحيح كل الأخطاء دفعة واحدة → إعطاء درجة → الانتقال',
        },
        {
          id: 'b',
          textEn: 'Praise effort → Isolate the single target word/letter → Model slowly with visual/physical cue → Student repeats 3 times',
          textAr: 'التشجيع → عزل الكلمة أو الحرف المستهدف → التلقين البطيء مع إشارة حسية → تكرار الطالب ٣ مرات',
        },
        {
          id: 'c',
          textEn: 'Translate the whole page → Assign 10 pages of homework → Skip pronunciation drills',
          textAr: 'ترجمة الصفحة كاملة → إعطاء واجب كبير → تجاوز التدريب الصوتي',
        },
        {
          id: 'd',
          textEn: 'Mute the student and recite the entire Surah without pausing',
          textAr: 'كتم صوت الطالب وقراءة السورة كاملة دون توقف',
        },
      ],
      correctOptionId: 'b',
      feedbackEn:
        'Exactly right! Praise → Isolate → Model → Repeat builds student confidence, prevents overwhelm, and locks in new muscle memory.',
      feedbackAr:
        'صحيح تماماً! (التشجيع ← العزل ← التلقين النموذجي ← التكرار) يحفظ ثقة الطالب ويمنع التشتت ويرسخ الذاكرة العضلية للنطق.',
    },
    {
      id: 'q3-3',
      levelId: 3,
      type: 'audio',
      promptEn:
        'Listen to Sheikh Al-Husary in Surah Al-Fatihah (1:2) — «الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ». Which TWO errors do non-Arab learners most frequently make in this single verse?',
      promptAr:
        'استمع للشيخ الحصري في الفاتحة (١:٢) — «الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ». ما الخطآن الأكثر شيوعاً لدى غير الناطقين بالعربية في هذه الآية؟',
      audioExample: {
        ayahRef: '1:2',
        surahEn: 'Al-Fatihah 1:2',
        fallbackUthmani: 'الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ',
        hintSegment: 'الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ',
      },
      options: [
        {
          id: 'a',
          textEn: 'Reading ح as English H, curling Raa like English "R", and swallowing ع in «الْعَالَمِينَ» into a plain "A"',
          textAr: 'تحويل الحاء إلى هاء، وتدوير الراء كالإنجليزية، وإسقاط العين في «العالمين» إلى همزة',
        },
        {
          id: 'b',
          textEn: 'Applying 6 counts of Madd Lazim to «لِلَّهِ»',
          textAr: 'مد كلمة «لله» ست حركات',
        },
        {
          id: 'c',
          textEn: 'Using Iqlab between «رَبِّ» and «الْعَالَمِينَ»',
          textAr: 'تطبيق الإقلاب بين «رب» و«العالمين»',
        },
        {
          id: 'd',
          textEn: 'Pronouncing Meem with Qalqalah Kubra',
          textAr: 'قلقلة الميم قلقلة كبرى',
        },
      ],
      correctOptionId: 'a',
      feedbackEn:
        'Spot on! Al-Fatihah 1:2 packs three classic non-Arab focal points: ح (middle throat), ر (single tap, not curled English R), and ع (middle throat constriction).',
      feedbackAr:
        'إجابة متقنة! تجمع الآية ثلاثة مواطن شهيرة للتدريب: الحاء، والراء غير الملتفة، والعين الحلقية.',
    },
    {
      id: 'q3-4',
      levelId: 3,
      type: 'scenario',
      promptEn:
        'Spot the Student’s Mistake: Your student curls their tongue far back when reading «الرَّحِيمِ», creating a muffled American "R" sound. What physical cue should you give?',
      promptAr:
        'اكتشف خطأ الطالب: يلف الطالب لسانه للخلف عند قراءة «الرَّحِيمِ» كالراء الأمريكية. ما التوجيه الحسي الصحيح؟',
      scenarioBox: {
        studentSaid: '"Ar-Raheem" (retroflex curled English R)',
        targetAyahWord: 'الرَّحِيمِ',
      },
      options: [
        {
          id: 'a',
          textEn: '"Keep your tongue curled back and round your lips tightly."',
          textAr: 'أبقِ اللسان ملفوفاً للخلف وضم الشفتين بشدة',
        },
        {
          id: 'b',
          textEn: '"Flatten the tongue and lightly tap the top tip once against the gum ridge right behind your upper teeth — like a soft Spanish single R."',
          textAr: 'افرد اللسان والمس بظهر طرفه اللثة خلف الأسنان العليا نقرة واحدة لطيفة دون تكرار مبالغ',
        },
        {
          id: 'c',
          textEn: '"Vibrate your tongue rapidly five times to make it sound authentic."',
          textAr: 'كرّر ارتعاد اللسان خمس مرات لتبدو عربية',
        },
        {
          id: 'd',
          textEn: '"Produce the R from the middle of your throat."',
          textAr: 'أخرج الراء من وسط الحلق',
        },
      ],
      correctOptionId: 'b',
      feedbackEn:
        'Excellent! Warning against BOTH the curled English "R" AND excessive trilling (Takreer) helps students achieve a clean, natural Arabic Raa.',
      feedbackAr:
        'أحسنت! التحذير من الراء الإنجليزية الملتفة ومن التكرار الزائد (التكرير) يضبط مخرج الراء بدقة.',
    },
    {
      id: 'q3-5',
      levelId: 3,
      type: 'audio',
      promptEn:
        'Listen to Surah Al-Fatihah (1:7) focusing on «الضَّالِّينَ». Why is telling a student "Daad (ض) is just a heavy English D" an incomplete teaching shortcut?',
      promptAr:
        'استمع إلى «الضَّالِّينَ» في الفاتحة (١:٧). لماذا يُعد وصف الضاد بأنها «مجرد حرف D مفخم» شرحاً غير دقيق؟',
      audioExample: {
        ayahRef: '1:7',
        surahEn: 'Al-Fatihah 1:7',
        fallbackUthmani: 'صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ',
        hintSegment: 'الضَّالِّينَ',
      },
      options: [
        {
          id: 'a',
          textEn: 'Because true Daad uses the side edge(s) of the tongue pressing against the upper molars with Istitalah (smooth elongation of the sound), not a sharp tip-tap like D',
          textAr: 'لأن الضاد تخرج من حافة اللسان مع الأضراس العليا مع صفة الاستطالة والرخاوة، وليست مجرد دال مفخمة من طرف اللسان',
        },
        {
          id: 'b',
          textEn: 'Because Daad is pronounced from the two lips',
          textAr: 'لأن الضاد تخرج من الشفتين',
        },
        {
          id: 'c',
          textEn: 'Because Daad is a light (Tarqeeq) letter',
          textAr: 'لأن الضاد حرف مرقق',
        },
        {
          id: 'd',
          textEn: 'Because Daad must always have a Qalqalah bounce',
          textAr: 'لأن الضاد من حروف القلقلة',
        },
      ],
      correctOptionId: 'a',
      feedbackEn:
        'True mastery! A heavy "D" produces a Plosive Shiddah sound (almost like ط), whereas authentic Daad uses the side tongue edge against the upper molars with smooth Rakhawah & Istitalah.',
      feedbackAr:
        'إتقان رائع! نطقها كدال مفخمة يحولها إلى حرف شديد يشبه الطاء، بينما الضاد الصحيحة رخوة مستطيلة من حافة اللسان مع الأضراس العليا.',
    },
    {
      id: 'q3-6',
      levelId: 3,
      type: 'mcq',
      promptEn: 'During a live Zoom class, a beginner student makes 4 different Tajweed mistakes in one ayah. What is the best pedagogical response?',
      promptAr: 'أثناء حصة مباشرة على زووم، وقع طالب مبتدئ في ٤ أخطاء تجويدية في آية واحدة. ما التصرف التربوي الأمثل؟',
      options: [
        {
          id: 'a',
          textEn: 'Stop and lecture on all 4 rules for 15 minutes before continuing',
          textAr: 'التوقف وشرح القواعد الأربع لمدة ١٥ دقيقة متواصلة',
        },
        {
          id: 'b',
          textEn: 'Prioritize the most critical mistake first (Lahn Jali / meaning-changing letter), praise their effort, fix 1–2 focal points, and note the rest for later',
          textAr: 'البدء بالأولوية الأهم (اللحن الجلي) مع التشجيع، وتصحيح موضع أو موضعين فقط حتى لا يُرهَق الطالب',
        },
        {
          id: 'c',
          textEn: 'Ignore all 4 mistakes so the student never feels corrected',
          textAr: 'تجاهل جميع الأخطاء تماماً',
        },
        {
          id: 'd',
          textEn: 'Switch completely to Arabic so they memorize the terminology faster',
          textAr: 'التحول الكامل إلى اللغة العربية لحفظ المصطلحات',
        },
      ],
      correctOptionId: 'b',
      feedbackEn:
        'Spoken like a seasoned online Quran educator! Prioritizing Lahn Jali first and fixing 1–2 targets per cycle keeps cognitive load low and retention high.',
      feedbackAr:
        'منهجية معلم محترف! تقديم الأهم (اللحن الجلي) وتصحيح هدف أو هدفين في كل دورة يمنع الإحباط ويثبّت الإتقان.',
    },
  ],
};
