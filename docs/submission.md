# Kwara AI Summit 2.0 — Project Submission Fields

Use these exact verified fields when filling out the hackathon submission portal before **13:20 on Saturday 19 December**.

## 1. Project Name
VisualLearn

## 2. Title (36 / 80 characters max)
VisualLearn — Lesson Notes to Cards

## 3. One-Line Description (96 characters — for portal one-line field)
Turns teachers' lesson notes into source-checked picture cards in English, Yorùbá, Igbo, and Hausa.

## 4. Full Description (547 / 600 characters max)
VisualLearn turns any teacher's lesson note (pasted text, PDF, DOCX, PPTX, or handwritten photo) into illustrated, source-checked classroom cards that project on one screen, print 4-per-A4, or export to .pptx slides—with zero pupil phones needed. Long notes outline into editable key points first. Every card checks quotes against the teacher's note, starts unapproved until checked, works in English, Yorùbá, Igbo, and Hausa with Gemini read-aloud, and includes a built-in step-by-step guide and offline demo. Built at the Kwara AI Summit 2.0 AI Hackathon.

## 5. Links
- **Live Demo Link (public, no sign-in):** https://visualearn-sigma.vercel.app
- **Public GitHub Repository Link:** `https://github.com/<YOUR_GITHUB_USERNAME>/visualearn` *(replace after pushing to GitHub)*

## 6. AI Agents, Models & APIs Used
- **AI Coding Agent:** Antigravity (Google DeepMind agentic coding assistant, directed and verified step by step in `docs/agent-log.md`)
- **AI Models / APIs:**
  - Google Gemini API (`gemini-3.8-flash` primary, `gemini-3.5-flash-lite` fallback) for lesson card generation, document OCR, template structure extraction, and long-note outlining
  - Google Gemini TTS API (`gemini-3.8-flash-lite-tts`, `gemini-3.8-flash-tts`) for English, Yorùbá, Igbo, and Hausa voice playback
- **Stack & Open Source:** Next.js 16, React 19, TypeScript, Zod, `unpdf`, `mammoth`, `jszip`, `pptxgenjs`, `sharp`, `potrace`, Vitest, Vercel
