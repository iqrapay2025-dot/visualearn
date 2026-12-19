# VisualLearn

**Turn a teacher's lesson note into illustrated, source-checked classroom cards to project or print. Pupils need no phone.**

Built at the Kwara AI Summit 2.0 AI Hackathon (Work track · Ilorin, December 2026) by **Jumah Muhammed O.**

- **Live Demo (no login required):** https://visualearn-sigma.vercel.app/
- **Repository:** https://github.com/iqrapay2025-dot/visualearn
- **Demo Recording (<= 2 min):** https://drive.google.com/file/d/1uh7xFlIEhrjYUwfwPnio8WaLFuvEu33x/view?usp=sharing

---

## What VisualLearn Does

In many Nigerian classrooms, pupils share one projector, whiteboard, or printed sheet and do not have personal smartphones. Teachers spend valuable time copying notes and making visual aids. Chatbots alone require prompt writing, change formats each time, and can invent facts outside the lesson.

VisualLearn gives teachers a fast, consistent classroom workflow:
1. **Paste or upload lesson notes** — accepts typed notes or uploaded `PDF`, `DOCX`, `PPTX`, `TXT`, and handwritten photo (`JPG`/`PNG`) files (up to 10 MB per file, 5 files at once; discarded in memory and never saved).
2. **Choose important points for long notes** — notes of ~300+ words are split into `<= 1,500`-word sections via `/api/outline`. Teachers check/uncheck points, edit titles/summaries, reorder, tap **Select the most important**, or split sets over 8 cards / 6 slides before generating. Notes under ~300 words skip directly to cards (with a manual option).
3. **Templates & custom formats** — 5 built-in sample templates (`Generic flashcard`, `Do and Do Not rules`, `Vocabulary words`, `Lesson slides`, `Printable worksheet` — clearly marked non-official) plus **Upload a template** saved only in `localStorage`.
4. **Grounded cards with Teacher Check** — every generated card or outline point carries a verbatim `source_quote` checked case-insensitively against the note on the server; ungrounded points or prompt injections are dropped automatically. Cards start as **Check before use** until the teacher edits or taps **Approve**.
5. **Present, print A4, export `.pptx`, or teach offline** — full-screen **Present** mode with slide transitions and **Read aloud**, 4-card-per-page A4 **Print cards**, 16:9 `.pptx` slide download, and a built-in **Load sample** offline mode.
6. **Multilingual UI, AI generation & Read Aloud** — full **English**, **Yorùbá**, **Igbo**, and **Hausa** website switcher, localized card/outline generation, interactive step-by-step **Teacher Guide**, **9jaLingo** native voice playback for Yorùbá/Igbo/Hausa, and Gemini TTS for English and fallback.
7. **AI Subject & Class Detection + Visual `.pptx` Export** — automatically detects the subject (and class level when written in the file) with editable inputs and hides the template section after file upload for a cleaner Studio. Exported `.pptx` decks mirror the web cards' coloured bands, flat vector icons, status pills, Quick Check boxes, and cover logo.

---

## Run Locally in 5 Minutes

### Prerequisites
- Node.js `>= 20` (tested on Node `24.10.0`)
- A free Google AI Studio key from https://aistudio.google.com/apikey (`GEMINI_API_KEY`)
- *(Optional, recommended for natural Yorùbá/Igbo/Hausa voices)* A 9jaLingo API key (`NAIJALINGO_API_KEY`) from https://www.9jalingo.org

### Setup

```bash
git clone https://github.com/iqrapay2025-dot/visualearn.git
cd visualearn
cp .env.example .env.local
# Open .env.local and add GEMINI_API_KEY=... (and optional NAIJALINGO_API_KEY=...)
npm install
npm run dev
```

Open http://localhost:3000 (landing overview) or http://localhost:3000/studio (Card Studio).

### Useful Scripts

```bash
npm run typecheck   # TypeScript check (tsc --noEmit)
npm run lint        # ESLint
npm test            # Vitest unit tests (26 tests across 6 files)
npm run build       # Production Next.js build
```

---

## Architecture Overview

- `app/page.tsx`, `components/HomeClient.tsx`, `components/HomeShowcase.tsx`: Visual overview with interactive preview deck and Nigerian classroom photography (`public/images/*.webp`).
- `app/studio/page.tsx`, `components/VisualLearnApp.tsx`: Full Card Studio workspace (`UploadBox`, `TemplatePicker`, `OutlineSelector`, `CardGrid`, `PresentMode`).
- `app/samples/page.tsx`, `app/about/page.tsx`: Sample lesson notes, offline card preview, prompt-injection test instructions, and safety summary.
- `app/api/cards/route.ts`: Zod-validated generation (`gemini-3.8-flash` -> `gemini-3.5-flash-lite` fallback -> offline sample fallback) with verbatim `source_quote` filtering and 10 req/min IP rate limiting.
- `app/api/outline/route.ts`: Chunked (`<= 1,500` words) outline extraction and quote grounding.
- `app/api/extract/route.ts` & `app/api/detect/route.ts`: In-memory text/OCR extraction for PDF (`unpdf` + scanned PDF Gemini OCR), DOCX (`mammoth`), PPTX (`jszip`), TXT, and JPG/PNG images, plus AI subject and class-level detection (`lib/detectMetadata.ts`).
- `app/api/template/route.ts`: Sample template structure extraction saved only in `localStorage`.
- `app/api/tts/route.ts` & `lib/ttsClient.ts`: Multilingual WAV voice synthesis via **9jaLingo** (`adeola_yo`, `adaeze_ig`, `aisha_ha`) and Gemini TTS (`gemini-3.8-flash-lite-tts` -> `gemini-3.8-flash-tts`) played through an unlocked Web `AudioContext` (with Web Speech offline fallback).
- `lib/i18n.ts`, `components/LanguageProvider.tsx`, `components/TeacherTour.tsx`: Full English, Yorùbá, Igbo, and Hausa UI and step-by-step teacher walkthrough.

---

## AI Agents, APIs & Human Oversight

- **Coding Agent Used:** Antigravity AI coding assistant (Plan -> Execute -> Browser QA -> Review cadence). Every milestone, model check, bug caught by the human/agent, UI fix, and test output is documented honestly in [docs/agent-log.md](docs/agent-log.md).
  - *Examples of human direction & verification:* Replaced `assets/logo-original.jpg` only after reviewing a traced SVG comparison; removed a broken external link (`oer4nosp.col.org`), hero sparkles/3D emojis, and vertical grid lines; separated the landing overview from Studio; requested long-note outline selection, the step-by-step Teacher Guide, Yorùbá/Igbo/Hausa localization, non-blocking header/footer guide placement, and Read Aloud audio fixes.
- **Runtime AI APIs:**
  - Google Gemini API (`gemini-3.8-flash`, `gemini-3.5-flash-lite`, `gemini-3.8-flash-lite-tts`, `gemini-3.8-flash-tts`) via HTTPS REST with server-side `GEMINI_API_KEY` (never exposed to the client or committed).
  - 9jaLingo TTS API (`https://api.9jalingo.org/v1/audio/speech`) via server-side `NAIJALINGO_API_KEY` for natural Yorùbá, Igbo, and Hausa speech.
- **Note on Rate Limiting & Caching:** The API routes use an in-memory sliding-window rate limiter (`lib/rateLimit.ts`) and TTS audio cache, which reset on serverless cold starts (fine for single-school pilots; replaceable with Redis/Upstash for multi-instance scale).

---

## Open-Source Libraries & Assets Used

- [Next.js](https://nextjs.org/) `16.5.3` & [React](https://react.dev/) `19.3.1` (MIT)
- [Zod](https://zod.dev/) `4.6.7` (MIT) — schema validation
- [unpdf](https://github.com/unjs/unpdf) `3.1.0`, [mammoth](https://github.com/mwilliamson/mammoth.js) `1.13.1`, [JSZip](https://stuk.github.io/jszip/) `3.10.2` — in-memory document parsing
- [PptxGenJS](https://gitbrent.github.io/PptxGenJS/) `4.0.1` — PowerPoint `.pptx` generation
- [sharp](https://sharp.pixelplumbing.com/) & [potrace](https://github.com/tooolbox/node-potrace) — icon generation and logo tracing
- [Vitest](https://vitest.dev/), TypeScript, ESLint

---

## Privacy & Safety Notice

- Cards are drafts made by AI from your material. Teacher to check before pupils see them.
- Uploaded files and lesson notes are processed in memory and are **not saved on the server** (`localStorage` stores only browser convenience state).
- Because free-tier Gemini API usage may be logged by Google according to Google AI Studio's terms, teachers should use **sample or non-sensitive classroom material** during hackathon testing and never upload pupil names, grades, or personal data.

---

Built at the Kwara AI Summit 2.0 AI Hackathon.
