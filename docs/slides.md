# VisualLearn — Pitch Deck (5 Slides)

---

## Slide 1 · Title & Problem
**VisualLearn** — *Turn lesson notes into picture cards.*  
*Built at the Kwara AI Summit 2.0 AI Hackathon* (Work Track · Jumah Muhammed O.)

### The Classroom Gap
- In many Nigerian schools, **40+ pupils share one chalkboard or one screen** — and **pupils have no phones**.
- Teachers spend hours preparing visual aids or writing notes by hand.
- General AI chatbots need careful prompting, change layout every time, and can **invent unverified facts**.

---

## Slide 2 · The Solution (Why VisualLearn)
- **Zero prompting:** Paste text or upload **PDF, DOCX, PPTX, TXT, or photo** (`<= 10 MB`, never saved). AI auto-detects the **subject** and **class level** (13 Nigerian school subjects + custom input); edit anytime if needed.
- **Long-note Outline Check:** Notes `>= 300` words split cleanly into editable sections and key points before card generation.
- **Grounded & Teacher-Checked:** Every card carries a verbatim `source_quote` checked against the note on the server (ungrounded points and prompt injections dropped automatically) and stays **Check before use** until approved.
- **Inclusive by Default:** **English, Yorùbá, Igbo, and Hausa** UI + AI output + **9jaLingo** & Gemini **Read aloud** (`audio/wav`), plus an interactive **"Hello teacher!"** step-by-step guide.

---

## Slide 3 · Live Demo & Classroom Output
**Try it live (no login):** `https://visualearn-sigma.vercel.app`

1. **Card Studio (`/studio`):** Select `Primary 4-6` · `Basic Science` -> tap a quick sample or upload a lesson file.
2. **Choose & Approve:** Edit wording inline, check each `From your note` quote, and tap **Approve all**.
3. **Teach Anywhere (Zero Pupil Phones):**
   - **Present** full-screen on a shared projector/laptop with **Read aloud**.
   - **Print cards** — crisp 4-card-per-A4 sheet with zero UI chrome.
   - **Download `.pptx`** — visual PowerPoint deck matching the web cards and icons, ready for low-data classrooms.
   - **Load sample** — built-in sample works offline with zero API calls once loaded.

---

## Slide 4 · How I Worked With the AI Agent
**Solo builder directing Antigravity step-by-step (logged in `docs/agent-log.md`):**

- **Plan -> Check -> Build -> QA loop:** Stopped at human checkpoints before major decisions; zero secrets committed (`GEMINI_API_KEY` kept strictly in `.env.local` and Vercel env vars).
- **Key Human Audits & Fixes:**
  - Verified Gemini models (`gemini-3.8-flash`, `gemini-3.5-flash-lite`, `gemini-3.8-flash-lite-tts`) first instead of guessing.
  - Traced `logo-original.jpg` with `potrace`, compared side by side, removed broken external link and cluttered 3D emojis.
  - Separated landing overview (`/`) with classroom photography from `/studio`, upgraded dropdowns, added long-note point selection, guided onboarding, Yorùbá/Igbo/Hausa translation, and fixed browser `AudioContext` speech unlock after QA testing.
- **Automated Quality Gate:** `tsc --noEmit`, ESLint, `next build`, and **26/26 Vitest unit tests** passing alongside real Desktop + Mobile browser QA passes.

---

## Slide 5 · Impact & Next Steps
### Immediate Impact
- Turns a teacher's 5-minute lesson prep into **reusable visual cards, slides, and A4 handouts** across **English, Yorùbá, Igbo, and Hausa**.
- Respects teacher authority (`Approved` gate), low-bandwidth realities (offline mode + A4 print + `.pptx`), and privacy (files discarded in memory, zero pupil data).

### Next Steps & Ask
- Pilot VisualLearn next term with partner primary/secondary schools across Kwara State to refine local-language terminology and school-supplied JSON templates (`templates/*.json`).
- **Ask:** Partner schools and teacher champions in Kwara for classroom testing.

*Built at the Kwara AI Summit 2.0 AI Hackathon* · `https://visualearn-sigma.vercel.app`
