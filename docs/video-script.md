# VisualLearn — 2-Minute Demo Video Script

**Target Duration:** 1 minute 50 seconds (strictly <= 2 minutes)  
**Resolution / Aspect:** 1920×1080 (16:9), crisp screen capture + clear voiceover  
**Attribution Rule:** Text only — *"Built at the Kwara AI Summit 2.0 AI Hackathon"* (no summit or partner logos)

---

### [0:00 – 0:20] Title & Problem
- **Visual:** Clean opening card (`VisualLearn` wordmark + traced open-book mark on `#14274E` navy -> cut to `/` home page showing Nigerian classroom hero image).
- **Voiceover:**
  > "In many Nigerian classrooms, forty pupils share one chalkboard or one screen—and none of them have phones. Teachers spend hours preparing visual aids, while general AI chatbots require prompt engineering and can invent facts outside the lesson."

### [0:20 – 0:55] Live Product Flow
- **Visual:** Click **Make cards** -> enter `/studio`. Click **Plants (Basic Science)** quick sample -> click **Make cards** -> show cards appearing with `From your note` quotes. Toggle **Approve all**, open **Present** mode, click **Next**, tap **Read aloud** briefly, exit, and hover **Print cards** + **Download .pptx**.
- **Voiceover:**
  > "Meet VisualLearn—free and open with no login needed. A teacher selects class level and subject, pastes a note or uploads a PDF, Word doc, PowerPoint, or photo, and gets illustrated classroom cards. Long notes let the teacher choose key points first. Every card checks a verbatim quote from the note, waits for teacher approval, projects full-screen, prints four per A4 sheet, exports to PowerPoint, and reads aloud in English, Yorùbá, Igbo, and Hausa."

### [0:55 – 1:30] How I Directed & Checked the AI Agent
- **Visual:** Quick split/scroll through `docs/agent-log.md`, `lib/validate.ts`, and `npm test` passing (`23/23` tests) + browser QA screenshot.
- **Voiceover:**
  > "I built VisualLearn solo using an AI coding agent—working in strict Plan, Build, Test, and Check steps logged in `docs/agent-log.md`. Instead of trusting the model blindly, I audited every checkpoint: removed broken links and cluttered floating buttons, replaced native inputs with custom accessible dropdowns, fixed mobile viewport overflow caught by browser QA, verified every Gemini endpoint in tests, and enforced server-side quote checking against prompt injections."

### [1:30 – 1:50] Impact, Next Steps & End Card
- **Visual:** Brief flash of `YO` / `IG` / `HA` language switcher -> final branded end card on Navy `#14274E`:
  - **VisualLearn** · `https://visualearn-sigma.vercel.app`
  - *"Built at the Kwara AI Summit 2.0 AI Hackathon"* (text only, zero logos)
- **Voiceover:**
  > "VisualLearn gives teachers classroom-ready cards in seconds—with pupils needing zero phones. Next, we are partnering with Kwara schools to pilot local-language decks and custom school templates. Try it live at visualearn-sigma.vercel.app."
