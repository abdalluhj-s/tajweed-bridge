# TajweedBridge | جسر التجويد

**TajweedBridge (جسر التجويد)** is a responsive, bilingual Islamic EdTech web application designed to train and qualify Arabic-speaking Quran teachers to teach Tajweed to non-Arabic speakers in clear, practical English.

## Key Features

- **3-Level Gamified Certification Path (9 Complete Lessons):**
  - **Level 1 (Foundations & Terminology):** Core English Tajweed vocabulary, Interactive 5-Zone Vocal Tract Makharij Lab, and Sifaat Al-Huroof.
  - **Level 2 (Applied Rules):** Noon Sakinah & Tanween, Meem Sakinah, Qalqalah, Madd counts, and Tafkheem & Tarqeeq.
  - **Level 3 (Ready to Teach):** Bridging abstract Arabic sounds with English phonetics, diagnosing common non-Arab errors, and interactive live classroom error-correction drills.
- **Authentic Quranic Verses & Educational Audio:** Integrates the **AlQuran Cloud API** (`quran-uthmani`, `ar.husary` by Sheikh Mahmoud Khalil Al-Husary, and `en.sahih`) with diacritic-tolerant color-coded Tajweed highlighting and `0.8x / 1.0x` playback speed control.
- **Interactive English Delivery Practice:**
  - **Web Speech `speechSynthesis`** to listen to English Tajweed terms and classroom teaching scripts.
  - **"Practice Saying It" (`SpeechRecognition`)** live microphone pronunciation check with instant bilingual feedback.
- **Live Class Helper (مساعد الحصة المباشرة):** Floating & navbar-accessible searchable drawer with **28 categorized ready-to-use English Zoom/Meet phrases** (*Corrections*, *Articulation Cues*, *Encouragement*, *Pacing & Flow*) with 1-click Copy & Audio.
- **Level-Gate Quizzes (80% Passing Gate):** 6 curated questions per level mixing Multiple Choice, Live Sheikh Al-Husary Audio Identification, and "Spot the Student's Mistake" scenarios with bilingual feedback.
- **Downloadable & Verifiable Readiness Certificate:** Export high-res PNG badge or print landscape PDF upon passing Level 3, plus public academy credential verification by `certificate_code`.
- **Supabase Cloud Sync + Seamless Guest Fallback:** Works offline/immediately in Guest Mode via `localStorage`, and automatically syncs `profiles`, `lesson_progress`, and `certificates` when Supabase environment variables are configured.

## Tech Stack

- **Frontend:** React 18, TypeScript, Vite, Tailwind CSS, Lucide Icons
- **Backend / Auth:** Supabase (`@supabase/supabase-js`) with Row Level Security (RLS)
- **APIs:** AlQuran Cloud API (`https://api.alquran.cloud/v1/`), Browser Web Speech API
- **Hosting:** Cloudflare Pages ready (`public/_redirects` included for SPA routing)

## Local Development

```bash
npm install
cp .env.example .env.local # optional: add your Supabase keys for cloud sync
npm run dev
```

## Database Setup (Supabase)

Run the migration in [`supabase/migrations/001_initial_schema.sql`](./supabase/migrations/001_initial_schema.sql) in your Supabase SQL Editor to create:
- `public.profiles`
- `public.lesson_progress`
- `public.certificates` (with public verification RLS policy by `certificate_code`)

## Deploying to Cloudflare Pages

- **Build command:** `npm run build`
- **Build output directory:** `dist`
- **Environment variables:**
  - `VITE_SUPABASE_URL`
  - `VITE_SUPABASE_ANON_KEY`
- **SPA Routing:** Handled automatically via `public/_redirects` (`/* /index.html 200`).
