# Kwara AI Summit 2.0 — Project Submission Fields

Use these exact verified fields when filling out the hackathon submission portal before **13:20 on Saturday 19 December**.

## 1. Project Name
VisualLearn

## 2. Title (36 / 80 characters max)
VisualLearn — Lesson Notes to Cards

## 3. One-Line Description (96 characters — for portal one-line field)
Turns teachers' lesson notes into source-checked picture cards in English, Yorùbá, Igbo, and Hausa.

## 4. Full Description (579 / 600 characters max)
VisualLearn turns any teacher's lesson note (pasted text, PDF, DOCX, PPTX, or handwritten photo) into illustrated, source-checked classroom cards that project on one screen, print 4-per-A4, or export to visual .pptx slides—with zero pupil phones needed. AI detects the subject and class level; long notes outline into editable key points first. Every card checks quotes against the note, starts unapproved until checked, works in English, Yorùbá, Igbo, and Hausa with 9jaLingo and Gemini read-aloud, and includes a step-by-step Teacher Guide. Built at the Kwara AI Summit 2.0 AI Hackathon.

## 5. Links
- **Live Demo Link (public, no sign-in):** https://visualearn-sigma.vercel.app/
- **Public GitHub Repository Link:** https://github.com/iqrapay2025-dot/visualearn
- **Demo Recording (<= 2 min):** https://drive.google.com/file/d/1uh7xFlIEhrjYUwfwPnio8WaLFuvEu33x/view?usp=sharing

## 6. AI Agents, Models & APIs Used
- **AI Coding Agent:** Antigravity (Google DeepMind agentic coding assistant, directed and verified step by step in `docs/agent-log.md`)
- **AI Models / APIs:**
  - Google Gemini API (`gemini-3.8-flash` primary, `gemini-3.5-flash-lite` fallback) for lesson card generation, AI subject/class detection, document OCR, template structure extraction, and long-note outlining
  - 9jaLingo TTS API (`https://api.9jalingo.org/v1/audio/speech`) for natural Yorùbá (`adeola_yo`), Igbo (`adaeze_ig`), and Hausa (`aisha_ha`) voice playback
  - Google Gemini TTS API (`gemini-3.8-flash-lite-tts`, `gemini-3.8-flash-tts`) for English voice playback and automatic fallback
- **Stack & Open Source:** Next.js 16, React 19, TypeScript, Zod, `unpdf`, `mammoth`, `jszip`, `pptxgenjs`, `sharp`, `potrace`, Vitest, Vercel
