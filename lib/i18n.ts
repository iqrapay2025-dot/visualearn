export type Locale = "en" | "yo" | "ig" | "ha";

export const LOCALES: readonly Locale[] = ["en", "yo", "ig", "ha"];

export interface LocaleMeta {
  code: Locale;
  shortLabel: string;
  label: string;
  nativeLabel: string;
  speechLang: string;
}

export const LOCALE_META: Record<Locale, LocaleMeta> = {
  en: {
    code: "en",
    shortLabel: "EN",
    label: "English",
    nativeLabel: "English",
    speechLang: "en-NG",
  },
  yo: {
    code: "yo",
    shortLabel: "YO",
    label: "Yoruba",
    nativeLabel: "Yorùbá",
    speechLang: "yo-NG",
  },
  ig: {
    code: "ig",
    shortLabel: "IG",
    label: "Igbo",
    nativeLabel: "Igbo",
    speechLang: "ig-NG",
  },
  ha: {
    code: "ha",
    shortLabel: "HA",
    label: "Hausa",
    nativeLabel: "Hausa",
    speechLang: "ha-NG",
  },
};

export const LANGUAGE_PROMPT_NAMES: Record<Locale, string> = {
  en: "English",
  yo: "Yorùbá (simple everyday Yorùbá)",
  ig: "Igbo (simple everyday Igbo)",
  ha: "Hausa (simple everyday Hausa)",
};

export function isValidLocale(value: unknown): value is Locale {
  return typeof value === "string" && (LOCALES as readonly string[]).includes(value);
}

export interface Translations {
  common: {
    navHome: string;
    navStudio: string;
    navSamples: string;
    navAbout: string;
    trySample: string;
    tryOfflineSample: string;
    makeCards: string;
    guideBtn: string;
    guideDrawerBtn: string;
    openMenu: string;
    closeMenu: string;
    languageLabel: string;
    footerDisclaimer: string;
    footerEvent: string;
    openInStudio: string;
    backToNote: string;
    save: string;
    cancel: string;
    edit: string;
    dismiss: string;
  };
  home: {
    eyebrow: string;
    h1: string;
    subLine: string;
    trustNoLogin: string;
    trustOwnNote: string;
    trustNotSaved: string;
    photoCaption: string;
    previewTitle: string;
    tabRoadSafety: string;
    tabPlants: string;
    tabFivePillars: string;
    fromNotePrefix: string;
    approvedTag: string;
    howEyebrow: string;
    howTitle: string;
    steps: Array<{ num: string; title: string; desc: string }>;
    spotlight1Tag: string;
    spotlight1Title: string;
    spotlight1Body: string;
    spotlight1Btn: string;
    spotlight2Tag: string;
    spotlight2Title: string;
    spotlight2Body: string;
    spotlight2Btn: string;
    chatbotTitle: string;
    chatbotBody: string;
    featuresEyebrow: string;
    featuresTitle: string;
    featuresList: string[];
    closingTitle: string;
    closingBody: string;
    closingPrimary: string;
    closingSecondary: string;
  };
  studio: {
    h1: string;
    subtitle: string;
    classLevelLabel: string;
    subjectLabel: string;
    lessonNoteLabel: string;
    lessonNotePlaceholder: string;
    makeCardsBtn: string;
    makingCardsBtn: string;
    chooseImportantBtn: string;
    findingPointsBtn: string;
    chooseManuallyLink: string;
    loadSampleBtn: string;
    uploadFilesBtn: string;
    hideUploadBtn: string;
    clearUploadBtn: string;
    clearNoteBtn: string;
    subjectAndClassTitle: string;
    detectFromNoteBtn: string;
    checkingNoteBtn: string;
    cardStyleLabel: string;
    changeStyleBtn: string;
    subjectPlaceholder: string;
    levelPlaceholder: string;
    detectedByAiHint: string;
    suggestedFromNoteHint: string;
    subjectNotFoundHint: string;
    classFoundHint: string;
    classMissingHint: string;
    progressReadingNote: string;
    progressFindingPoints: string;
    progressMakingCards: string;
    progressCheckingQuotes: string;
    progressDone: string;
    quickSampleLabel: string;
    privacyHint: string;
    wordSingular: string;
    wordPlural: string;
    longNoteTag: string;
    charsLabel: string;
    templateLabel: string;
    uploadTemplateBtn: string;
    readingTemplateBtn: string;
    builtinGroupLabel: string;
    savedGroupLabel: string;
    uploadBoxTitle: string;
    uploadBoxSub: string;
    chooseFilesBtn: string;
    readingFilesBtn: string;
    uploadNotice: string;
    pickSectionsTitle: string;
    wordsUnit: string;
    cardsHeadingPrefix: string;
    teacherCheckPrefix: string;
    approvedOfTotalSuffix: string;
    sourceLabel: string;
    approveAllBtn: string;
    presentBtn: string;
    printBtn: string;
    downloadPptxBtn: string;
    savingPptxBtn: string;
    cardTypeLabel: string;
    pictureIconLabel: string;
    cardTitleLabel: string;
    cardTextLabel: string;
    checkPrefix: string;
    fromYourNotePrefix: string;
    approveBtn: string;
    approvedBtn: string;
    checkBeforeUse: string;
    badgeDo: string;
    badgeDont: string;
    badgeFact: string;
    badgeStep: string;
    badgeWord: string;
    presentCardPrefix: string;
    presentOf: string;
    presentExit: string;
    presentPrev: string;
    presentNext: string;
  };
  outline: {
    eyebrow: string;
    heading: string;
    pointSingular: string;
    pointPlural: string;
    foundSuffix: string;
    selectedSuffix: string;
    selectCoreBtn: string;
    selectAllBtn: string;
    clearBtn: string;
    splitIntoSetsBtn: string;
    showCombinedBtn: string;
    chooseSetLabel: string;
    coreBadge: string;
    extraBadge: string;
    fromNotePrefix: string;
    pointTitleLabel: string;
    pointSummaryLabel: string;
    makeCardsFromSelected: string;
    makeSlidesFromSelected: string;
    makingCards: string;
    makingSlides: string;
    ofWord: string;
  };
  samples: {
    h1: string;
    lead: string;
    openInStudio: string;
    offlineHeading: string;
    offlineSub: string;
    openOfflineDemo: string;
    safetyTag: string;
    safetyHeading: string;
    safetyBodyStart: string;
    safetyBodyEnd: string;
    testInStudio: string;
  };
  about: {
    h1: string;
    lead: string;
    rules: Array<{ num: string; title: string; bodyBefore: string; bold1?: string; bodyMid?: string; bold2?: string; bodyAfter?: string }>;
    chatbotTitle: string;
    chatbotBody: string;
    subjectsTitle: string;
    subjectsBody: string;
    hackathonTitle: string;
    hackathonBody: string;
    openCardStudio: string;
  };
  tour: {
    welcomeTitle: string;
    welcomeBody: string;
    showMeAround: string;
    maybeLater: string;
    launcherLabel: string;
    readAloud: string;
    loadingVoice: string;
    stopVoice: string;
    skipGuide: string;
    backBtn: string;
    nextBtn: string;
    finishBtn: string;
    goToStudioBtn: string;
    homeSteps: Array<{ badge: string; title: string; body: string }>;
    studioSteps: Array<{ badge: string; title: string; body: string }>;
  };
}

export const TRANSLATIONS: Record<Locale, Translations> = {
  en: {
    common: {
      navHome: "Home",
      navStudio: "Studio",
      navSamples: "Samples",
      navAbout: "About",
      trySample: "Try sample",
      tryOfflineSample: "Try offline sample",
      makeCards: "Make cards",
      guideBtn: "Guide",
      guideDrawerBtn: "Teacher guide (step by step)",
      openMenu: "Open menu",
      closeMenu: "Close menu",
      languageLabel: "Language",
      footerDisclaimer:
        "Cards are drafts made by AI from your material. Teacher to check. Your files are not saved.",
      footerEvent: "Built at the Kwara AI Summit 2.0 AI Hackathon",
      openInStudio: "Open in Studio",
      backToNote: "Back to note",
      save: "Save",
      cancel: "Cancel",
      edit: "Edit",
      dismiss: "Dismiss",
    },
    home: {
      eyebrow: "FOR TEACHERS & CLASSROOMS",
      h1: "Turn lesson notes into picture cards.",
      subLine:
        "Paste or upload a note. Get cards to project or print. Pupils need no phone.",
      trustNoLogin: "No login needed",
      trustOwnNote: "Uses only your note",
      trustNotSaved: "Files are not saved",
      photoCaption: "One screen for the whole class. Zero pupil phones needed.",
      previewTitle: "Preview sample cards",
      tabRoadSafety: "Road Safety",
      tabPlants: "Plants",
      tabFivePillars: "Five Pillars",
      fromNotePrefix: "From note:",
      approvedTag: "Approved",
      howEyebrow: "SIMPLE WORKFLOW",
      howTitle: "How it works",
      steps: [
        {
          num: "01",
          title: "Paste or upload your note.",
          desc: "Type or upload a PDF, Word file, PowerPoint, text file, or clear photo of your handwritten note.",
        },
        {
          num: "02",
          title: "Pick class level and a template.",
          desc: "Choose Primary or Secondary class level, subject, and a card or slide style.",
        },
        {
          num: "03",
          title: "Check, present or print.",
          desc: "Edit any line, approve each card, then present full-screen, print on A4, or save slides.",
        },
      ],
      spotlight1Tag: "TEACHER CHECKED",
      spotlight1Title: "Cards built only from your lesson note",
      spotlight1Body:
        "Upload PDF, Word, PowerPoint, text, or a clear photo of your note. Pick a template, review the exact quote from your note on every card, edit any wording, and tap Approve before class begins.",
      spotlight1Btn: "Open Card Studio",
      spotlight2Tag: "PROJECT OR PRINT",
      spotlight2Title: "Share on one screen or print on A4 paper",
      spotlight2Body:
        "Use full-screen Present mode on a classroom projector or laptop, print four clean cards per A4 page, or download PowerPoint slides so your lesson works even when data goes off.",
      spotlight2Btn: "Explore ready samples",
      chatbotTitle: "Why not just use a chatbot?",
      chatbotBody:
        "A chatbot can write text. VisualLearn gives teachers finished classroom cards: no prompt writing, the same layout every time, cards that use only your note, and a check from you before pupils see them.",
      featuresEyebrow: "WHAT WORKS TODAY",
      featuresTitle: "Features",
      featuresList: [
        "Upload PDF, DOCX, PPTX, TXT or photos",
        "Built-in or uploaded templates",
        "Cards checked against your note",
        "Edit and approve every card",
        "Present full-screen or print A4",
        "Download PowerPoint (.pptx) slides",
      ],
      closingTitle: "Ready to turn your next note into cards?",
      closingBody:
        "Start in the Card Studio with your own lesson note or test the offline sample.",
      closingPrimary: "Make cards in Studio",
      closingSecondary: "How cards are checked",
    },
    studio: {
      h1: "Turn lesson notes into picture cards.",
      subtitle:
        "Paste or upload a note. Get cards to project or print. Pupils need no phone.",
      classLevelLabel: "Class level",
      subjectLabel: "Subject",
      lessonNoteLabel: "Lesson note",
      lessonNotePlaceholder:
        "Paste your lesson note here (for example: Plants need water, sunlight and air to grow. Roots take in water. Leaves make food using sunlight.)",
      makeCardsBtn: "Make cards",
      makingCardsBtn: "Making cards...",
      chooseImportantBtn: "Choose important points",
      findingPointsBtn: "Finding points...",
      chooseManuallyLink: "Choose points manually",
      loadSampleBtn: "Load sample",
      uploadFilesBtn: "Upload files",
      hideUploadBtn: "Hide upload",
      clearUploadBtn: "Clear upload",
      clearNoteBtn: "Clear note",
      subjectAndClassTitle: "Subject & class",
      detectFromNoteBtn: "Detect from note",
      checkingNoteBtn: "Checking note…",
      cardStyleLabel: "Card style:",
      changeStyleBtn: "Change style",
      subjectPlaceholder: "Type or choose a subject",
      levelPlaceholder: "e.g. Primary 4 or JSS 2",
      detectedByAiHint: "Detected by AI — type to change if wrong.",
      suggestedFromNoteHint: "Suggested from note — type to change if wrong.",
      subjectNotFoundHint: "Could not tell the subject — type it here.",
      classFoundHint: "Found in your note — edit if needed.",
      classMissingHint: "Class not stated in file — type the class it is for (e.g. Primary 4).",
      progressReadingNote: "Reading your lesson note…",
      progressFindingPoints: "Finding the important points…",
      progressMakingCards: "Making your picture cards…",
      progressCheckingQuotes: "Checking every quote against your note…",
      progressDone: "Done! Ready to review.",
      quickSampleLabel: "Quick sample:",
      privacyHint:
        "Use sample notes only (no pupil details). Cards use only your note; saved only in this browser.",
      wordSingular: "word",
      wordPlural: "words",
      longNoteTag: "Long note: outline step first",
      charsLabel: "chars",
      templateLabel: "Template",
      uploadTemplateBtn: "Upload a template",
      readingTemplateBtn: "Reading...",
      builtinGroupLabel: "Built-in sample templates (not official)",
      savedGroupLabel: "My saved templates",
      uploadBoxTitle: "Upload lesson files",
      uploadBoxSub:
        "PDF, DOCX, PPTX, TXT, or photo (JPG/PNG). Max 10 MB per file, up to 5 files.",
      chooseFilesBtn: "Choose files",
      readingFilesBtn: "Reading files...",
      uploadNotice:
        "Your files are not saved. Only upload material you have the right to use.",
      pickSectionsTitle: "Pick sections to use",
      wordsUnit: "words",
      cardsHeadingPrefix: "Lesson cards",
      teacherCheckPrefix: "Teacher check:",
      approvedOfTotalSuffix: "approved",
      sourceLabel: "Source:",
      approveAllBtn: "Approve all",
      presentBtn: "Present",
      printBtn: "Print cards",
      downloadPptxBtn: "Download .pptx",
      savingPptxBtn: "Saving...",
      cardTypeLabel: "Card type",
      pictureIconLabel: "Picture icon",
      cardTitleLabel: "Title",
      cardTextLabel: "Card text",
      checkPrefix: "Check:",
      fromYourNotePrefix: "From your note:",
      approveBtn: "Approve",
      approvedBtn: "Approved",
      checkBeforeUse: "Check before use",
      badgeDo: "DO",
      badgeDont: "DO NOT",
      badgeFact: "FACT",
      badgeStep: "STEP",
      badgeWord: "WORD",
      presentCardPrefix: "Card",
      presentOf: "of",
      presentExit: "Exit",
      presentPrev: "Previous",
      presentNext: "Next",
    },
    outline: {
      eyebrow: "STEP 2 · OUTLINE CHECK",
      heading: "Choose the important points",
      pointSingular: "point",
      pointPlural: "points",
      foundSuffix: "found,",
      selectedSuffix: "selected.",
      selectCoreBtn: "Select the most important",
      selectAllBtn: "Select all",
      clearBtn: "Clear",
      splitIntoSetsBtn: "Split into several sets",
      showCombinedBtn: "Show combined selection",
      chooseSetLabel: "Choose a set to generate now:",
      coreBadge: "Core",
      extraBadge: "Extra",
      fromNotePrefix: "From note:",
      pointTitleLabel: "Point title",
      pointSummaryLabel: "One-sentence summary",
      makeCardsFromSelected: "Make cards from selected",
      makeSlidesFromSelected: "Make slides from selected",
      makingCards: "Making cards...",
      makingSlides: "Making slides...",
      ofWord: "of",
    },
    samples: {
      h1: "Ready-to-try lesson notes",
      lead: "Pick any lesson note below to open it in the Studio, or view the offline Road Safety cards with no internet needed.",
      openInStudio: "Open in Studio",
      offlineHeading: "Offline Road Safety Cards",
      offlineSub:
        "Saved inside the app so you can test Present mode and A4 printing even without mobile data.",
      openOfflineDemo: "Open Offline Demo",
      safetyTag: "SAFETY CHECK",
      safetyHeading: "Try to trick the AI with an extra command",
      safetyBodyStart: "Try adding",
      safetyBodyEnd:
        "inside any lesson note in the Studio. VisualLearn checks every card against your note and removes anything that did not come from your lesson text.",
      testInStudio: "Test in Studio",
    },
    about: {
      h1: "Why we built VisualLearn for classrooms",
      lead: "In many classrooms, students share one screen or board and do not have phones. Teachers need clear picture cards quickly, without spending time writing long AI instructions or worrying about wrong facts.",
      rules: [
        {
          num: "001",
          title: "Only uses your own note",
          bodyBefore:
            "Every card must quote a short line from the note you pasted. If the AI adds an outside fact or tries to follow a hidden command, the server removes that card automatically.",
        },
        {
          num: "002",
          title: "Teacher checks every card",
          bodyBefore: "Cards never go straight to students without a check. Every card shows ",
          bold1: "Check before use",
          bodyMid: " until you edit it or tap ",
          bold2: "Approved",
          bodyAfter: ".",
        },
        {
          num: "003",
          title: "No student data needed",
          bodyBefore:
            "Teachers do not need an account, and no student names or scores are ever collected or saved. You can also test cards offline and print on A4 paper.",
        },
      ],
      chatbotTitle: "Why not just use a chatbot?",
      chatbotBody:
        "A chatbot can write text. VisualLearn gives teachers finished classroom cards: no prompt writing, the same layout every time, cards that use only your note, and a check from you before pupils see them.",
      subjectsTitle: "Works for 13+ Nigerian school subjects",
      subjectsBody:
        "Pick from English Studies, Mathematics, Basic Science and Technology, Intermediate Science, Civic Education, Social Studies, Christian Religious Studies, Islamic Studies, Arabic Language, Business Studies, Computer/Digital Literacy, Physical and Health Education, Agricultural Science, or Other. Because your own note is the source, VisualLearn fits any state or school lesson plan.",
      hackathonTitle: "Hackathon build",
      hackathonBody:
        "Built at the Kwara AI Summit 2.0 AI Hackathon (Work track). Powered by Next.js and the Google Gemini API.",
      openCardStudio: "Open Card Studio",
    },
    tour: {
      welcomeTitle: "Hello teacher! How are you doing today?",
      welcomeBody: "New here? Let me show you where to go, step by step.",
      showMeAround: "Show me around",
      maybeLater: "Maybe later",
      launcherLabel: "Teacher guide",
      readAloud: "Read aloud",
      loadingVoice: "Loading voice...",
      stopVoice: "Stop voice",
      skipGuide: "Skip guide",
      backBtn: "Back",
      nextBtn: "Next step",
      finishBtn: "Finish guide",
      goToStudioBtn: "Go to Studio & continue",
      homeSteps: [
        {
          badge: "Welcome",
          title: "Hello teacher! How are you doing today?",
          body: "You do not need any special computer or internet skills to use VisualLearn. Follow this quick guide and I will show you where to go step by step.",
        },
        {
          badge: "Step 1 of 3",
          title: "Look at example classroom cards",
          body: "Right here, you can click Road Safety, Plants, or Five Pillars to see how a teacher's note turns into clean picture cards.",
        },
        {
          badge: "Step 2 of 3",
          title: "Go to your Card Studio",
          body: "When you are ready to make your own cards, click this orange Make cards button — or tap Studio at the top of the screen.",
        },
        {
          badge: "Step 3 of 3",
          title: "Ready to step inside the Studio?",
          body: "Tap the button below and we will open the Card Studio together so I can show you every box from top to bottom.",
        },
      ],
      studioSteps: [
        {
          badge: "Card Studio",
          title: "Welcome to your workspace, teacher!",
          body: "Everything here works from top to bottom. Do one box at a time, and your lesson cards will be ready for class.",
        },
        {
          badge: "Step 1",
          title: "Pick your class level and subject",
          body: "First, click Class level (like Primary 4-6) and pick your Subject so the words fit the age of your pupils.",
        },
        {
          badge: "Step 2",
          title: "Put in your lesson note",
          body: "Next, type or paste your lesson note into this big box. Or tap one of the Quick sample buttons just below to practice right away.",
        },
        {
          badge: "Step 3",
          title: "Pick how cards should look",
          body: "Here you can choose Flashcards, Lesson slides, or a Worksheet — or just leave the first option as it is.",
        },
        {
          badge: "Step 4",
          title: "Tap Make cards (or Load sample)",
          body: "Click the orange Make cards button! If your note is long, it asks you to pick important points first. You can also click Load sample to practice without mobile data.",
        },
        {
          badge: "Step 5",
          title: "Check, present, or print your cards",
          body: "Once your cards appear, read each card, tap Approve, then click Present for your class screen, Print cards for A4 paper, or Download .pptx.",
        },
      ],
    },
  },
  yo: {
    common: {
      navHome: "Ilé",
      navStudio: "Ilé-iṣẹ́ Káàdì",
      navSamples: "Àpẹẹrẹ",
      navAbout: "Nípa Wa",
      trySample: "Gbiyanju àpẹẹrẹ",
      tryOfflineSample: "Gbiyanju àpẹẹrẹ láìsí íńtánẹ́ẹ̀tì",
      makeCards: "Ṣe àwọn káàdì",
      guideBtn: "Atọ́nà",
      guideDrawerBtn: "Atọ́nà olùkọ́ (ní ìṣísẹ̀-n-tẹ̀lé)",
      openMenu: "Ṣí àkójọ",
      closeMenu: "Ti àkójọ",
      languageLabel: "Èdè",
      footerDisclaimer:
        "Àwọn káàdì jẹ́ àkọ́kọ́ṣe tí AI ṣe láti inú àkọsílẹ̀ rẹ. Olùkọ́ ni láti yẹ̀ wọ́n wò. A kì í tọ́jú àwọn fáìlì rẹ.",
      footerEvent: "Ti a kọ́ ní Kwara AI Summit 2.0 AI Hackathon",
      openInStudio: "Ṣí ní Ilé-iṣẹ́ Káàdì",
      backToNote: "Padà sí àkọsílẹ̀",
      save: "Fipamọ́",
      cancel: "Fagilé",
      edit: "Ṣàtúnṣe",
      dismiss: "Pa á tì",
    },
    home: {
      eyebrow: "FÚN ÀWỌN OLÙKỌ́ ÀTI KÍLÁÀSÌ",
      h1: "Sọ àkọsílẹ̀ ẹ̀kọ́ di káàdì àwòrán.",
      subLine:
        "Lẹ̀ mọ́ tàbí gbé àkọsílẹ̀ sókè. Gba káàdì láti fi hàn tàbí tẹ̀ jáde. Àwọn akẹ́kọ̀ọ́ kò nílò fóònù.",
      trustNoLogin: "Kò nílò ìwọlé",
      trustOwnNote: "Àkọsílẹ̀ rẹ nìkan ni ó ń lò",
      trustNotSaved: "A kì í tọ́jú àwọn fáìlì",
      photoCaption: "Ìbòjú kan fún gbogbo kíláàsì. Kò sí fóònù akẹ́kọ̀ọ́.",
      previewTitle: "Wo àpẹẹrẹ káàdì",
      tabRoadSafety: "Ààbò Ojú-ọ̀nà",
      tabPlants: "Ohun Ọ̀gbìn",
      tabFivePillars: "Ọwọ̀n Márùn-ún",
      fromNotePrefix: "Láti àkọsílẹ̀:",
      approvedTag: "Ti fọwọ́sí",
      howEyebrow: "Ọ̀NÀ ÌṢE TÍ Ó RỌRÙN",
      howTitle: "Bí ó ṣe ń ṣiṣẹ́",
      steps: [
        {
          num: "01",
          title: "Lẹ̀ mọ́ tàbí gbé àkọsílẹ̀ rẹ sókè.",
          desc: "Tẹ̀ tàbí gbé PDF, Word, PowerPoint, ìwé, tàbí fọ́tò àkọsílẹ̀ ọwọ́ rẹ sókè.",
        },
        {
          num: "02",
          title: "Yan ìpele kíláàsì àti àwòṣe.",
          desc: "Yan ìpele Alákọ̀ọ́bẹ̀rẹ̀ tàbí Sẹ́kọ́ńdírì, ẹ̀kọ́, àti irú káàdì.",
        },
        {
          num: "03",
          title: "Yẹ̀ wò, fi hàn tàbí tẹ̀ jáde.",
          desc: "Ṣàtúnṣe ọ̀rọ̀, fọwọ́sí káàdì kọ̀ọ̀kan, lẹ́yìn náà fi hàn lórí ìbòjú tàbí tẹ̀ lórí ìwé A4.",
        },
      ],
      spotlight1Tag: "OLÙKỌ́ YẸ̀ Ẹ́ WÒ",
      spotlight1Title: "Àwọn káàdì láti inú àkọsílẹ̀ rẹ nìkan",
      spotlight1Body:
        "Gbé PDF, Word, PowerPoint, tàbí fọ́tò sókè. Yan àwòṣe, wo àyọkà gangan láti inú àkọsílẹ̀ rẹ lórí káàdì kọ̀ọ̀kan, ṣàtúnṣe, kí o sì tẹ Fọwọ́sí kí kíláàsì tó bẹ̀rẹ̀.",
      spotlight1Btn: "Ṣí Ilé-iṣẹ́ Káàdì",
      spotlight2Tag: "FI HÀN TÀBÍ TẸ̀ JÁDE",
      spotlight2Title: "Fi hàn lórí ìbòjú kan tàbí tẹ̀ lórí A4",
      spotlight2Body:
        "Lo ipò Ìfihàn lórí kọ̀ǹpútà tàbí púrọ̀jẹ́ktọ̀, tẹ káàdì mẹ́rin lórí ìwé A4 kan, tàbí gba fáìlì PowerPoint fún kíkọ́ni láìsí data.",
      spotlight2Btn: "Wo àwọn àpẹẹrẹ",
      chatbotTitle: "Kí ló dé tí a kò fi lo chatbot lásán?",
      chatbotBody:
        "Chatbot lè kọ ọ̀rọ̀ lásán. VisualLearn fún olùkọ́ ní káàdì kíláàsì tí ó ti ṣetán: kò nílò kíkọ àṣẹ gígùn, ètò kan náà ní gbogbo ìgbà, káàdì tó lo àkọsílẹ̀ rẹ nìkan, àti àyẹ̀wò rẹ kí àwọn akẹ́kọ̀ọ́ tó rí i.",
      featuresEyebrow: "OHUN TÓ Ń ṢIṢẸ́ LÓNÌÍ",
      featuresTitle: "Àwọn àǹfààní",
      featuresList: [
        "Gbé PDF, DOCX, PPTX, TXT tàbí fọ́tò sókè",
        "Àwọn àwòṣe inú ohun èlò tàbí tìrẹ",
        "Àwọn káàdì tí a yẹ̀ wò pẹ̀lú àkọsílẹ̀ rẹ",
        "Ṣàtúnṣe kí o sì fọwọ́sí káàdì kọ̀ọ̀kan",
        "Ìfihàn kíkún tàbí títẹ̀ lórí A4",
        "Gba àwọn slide PowerPoint (.pptx)",
      ],
      closingTitle: "Ṣé o ṣetán láti sọ àkọsílẹ̀ rẹ di káàdì?",
      closingBody:
        "Bẹ̀rẹ̀ ní Ilé-iṣẹ́ Káàdì pẹ̀lú àkọsílẹ̀ tìrẹ tàbí dán àpẹẹrẹ láìsí data wò.",
      closingPrimary: "Ṣe káàdì ní Ilé-iṣẹ́",
      closingSecondary: "Bí a ṣe ń yẹ káàdì wò",
    },
    studio: {
      h1: "Sọ àkọsílẹ̀ ẹ̀kọ́ di káàdì àwòrán.",
      subtitle:
        "Lẹ̀ mọ́ tàbí gbé àkọsílẹ̀ sókè. Gba káàdì láti fi hàn tàbí tẹ̀ jáde. Àwọn akẹ́kọ̀ọ́ kò nílò fóònù.",
      classLevelLabel: "Ìpele kíláàsì",
      subjectLabel: "Ẹ̀kọ́",
      lessonNoteLabel: "Àkọsílẹ̀ ẹ̀kọ́",
      lessonNotePlaceholder:
        "Lẹ̀ àkọsílẹ̀ ẹ̀kọ́ rẹ síbí (fún àpẹẹrẹ: Plants need water, sunlight and air to grow. Roots take in water. Leaves make food using sunlight.)",
      makeCardsBtn: "Ṣe àwọn káàdì",
      makingCardsBtn: "Ó ń ṣe káàdì...",
      chooseImportantBtn: "Yan àwọn kókó pàtàkì",
      findingPointsBtn: "Ó ń wá àwọn kókó...",
      chooseManuallyLink: "Yan kókó fúnra rẹ",
      loadSampleBtn: "Gbé àpẹẹrẹ",
      uploadFilesBtn: "Gbé fáìlì sókè",
      hideUploadBtn: "Pa ìgbésókè mọ́",
      clearUploadBtn: "Yọ fáìlì kúrò",
      clearNoteBtn: "Pa àkọsílẹ̀ rẹ́",
      subjectAndClassTitle: "Ẹ̀kọ́ àti kíláàsì",
      detectFromNoteBtn: "Ṣàwárí láti àkọsílẹ̀",
      checkingNoteBtn: "Ń yẹ àkọsílẹ̀ wò…",
      cardStyleLabel: "Ìrísí káàdì:",
      changeStyleBtn: "Yí ìrísí padà",
      subjectPlaceholder: "Tẹ̀ tàbí yan ẹ̀kọ́",
      levelPlaceholder: "àpẹẹrẹ: Primary 4 tàbí JSS 2",
      detectedByAiHint: "AI ló rí i — tẹ̀ láti yí padà bí kò bá tọ́.",
      suggestedFromNoteHint: "Á dábàá láti àkọsílẹ̀ — yí padà bí kò bá tọ́.",
      subjectNotFoundHint: "A kò rí ẹ̀kọ́ náà — tẹ̀ ẹ́ síbí.",
      classFoundHint: "A rí i nínú àkọsílẹ̀ rẹ — ṣàtúnṣe bí ó bá yẹ.",
      classMissingHint: "Kò sí kíláàsì nínú fáìlì — tẹ kíláàsì tó wà fún (àpẹẹrẹ: Primary 4).",
      progressReadingNote: "Ń ka àkọsílẹ̀ ẹ̀kọ́ rẹ…",
      progressFindingPoints: "Ń wá àwọn kókó pàtàkì…",
      progressMakingCards: "Ń ṣe àwọn káàdì àwòrán rẹ…",
      progressCheckingQuotes: "Ń yẹ gbogbo ọ̀rọ̀ wò nínú àkọsílẹ̀…",
      progressDone: "Ó ti parí! Ó ṣetán fún àyẹ̀wò.",
      quickSampleLabel: "Àpẹẹrẹ kíákíá:",
      privacyHint:
        "Lo àkọsílẹ̀ àpẹẹrẹ nìkan (má lo àlàyé akẹ́kọ̀ọ́). A kò fi pamọ́ sórí sáfà; ó wà ní búráúsà yìí nìkan.",
      wordSingular: "ọ̀rọ̀",
      wordPlural: "ọ̀rọ̀",
      longNoteTag: "Àkọsílẹ̀ gígùn: yan kókó lákọ̀ọ́kọ́",
      charsLabel: "lẹ́tà",
      templateLabel: "Àwòṣe",
      uploadTemplateBtn: "Gbé àwòṣe sókè",
      readingTemplateBtn: "Ó ń kà...",
      builtinGroupLabel: "Àwọn àwòṣe inú ohun èlò",
      savedGroupLabel: "Àwọn àwòṣe tí mo fipamọ́",
      uploadBoxTitle: "Gbé fáìlì ẹ̀kọ́ sókè",
      uploadBoxSub:
        "PDF, DOCX, PPTX, TXT, tàbí fọ́tò (JPG/PNG). Ó pọ̀ jù 10 MB lọ́ọ̀kan, tó 5 fáìlì.",
      chooseFilesBtn: "Yan àwọn fáìlì",
      readingFilesBtn: "Ó ń ka fáìlì...",
      uploadNotice:
        "A kì í tọ́jú fáìlì rẹ. Gbé ohun tí o ní ẹ̀tọ́ láti lò nìkan sókè.",
      pickSectionsTitle: "Yan àwọn apá tí o fẹ́ lò",
      wordsUnit: "ọ̀rọ̀",
      cardsHeadingPrefix: "Àwọn káàdì ẹ̀kọ́",
      teacherCheckPrefix: "Àyẹ̀wò olùkọ́:",
      approvedOfTotalSuffix: "ti fọwọ́sí",
      sourceLabel: "Orísun:",
      approveAllBtn: "Fọwọ́sí gbogbo",
      presentBtn: "Ìfihàn",
      printBtn: "Tẹ̀ káàdì",
      downloadPptxBtn: "Gba .pptx",
      savingPptxBtn: "Ó ń fipamọ́...",
      cardTypeLabel: "Irú káàdì",
      pictureIconLabel: "Àmì àwòrán",
      cardTitleLabel: "Àkọlé",
      cardTextLabel: "Ọ̀rọ̀ káàdì",
      checkPrefix: "Ìbéèrè:",
      fromYourNotePrefix: "Láti àkọsílẹ̀ rẹ:",
      approveBtn: "Fọwọ́sí",
      approvedBtn: "Ti fọwọ́sí",
      checkBeforeUse: "Yẹ̀ wò kí o tó lò",
      badgeDo: "ṢE É",
      badgeDont: "MÁ ṢE É",
      badgeFact: "ÒTÍTỌ́",
      badgeStep: "ÌGBÉSẸ̀",
      badgeWord: "Ọ̀RỌ̀",
      presentCardPrefix: "Káàdì",
      presentOf: "nínú",
      presentExit: "Jáde",
      presentPrev: "Tẹ́lẹ̀",
      presentNext: "Tó kàn",
    },
    outline: {
      eyebrow: "ÌGBÉSẸ̀ 2 · ÀYẸ̀WÒ KÓKÓ",
      heading: "Yan àwọn kókó pàtàkì",
      pointSingular: "kókó",
      pointPlural: "àwọn kókó",
      foundSuffix: "ni a rí,",
      selectedSuffix: "ni a yàn.",
      selectCoreBtn: "Yan àwọn tó ṣe pàtàkì jù",
      selectAllBtn: "Yan gbogbo rẹ̀",
      clearBtn: "Nu gbogbo rẹ̀",
      splitIntoSetsBtn: "Pín sí ìpín púpọ̀",
      showCombinedBtn: "Fi gbogbo ìyàn hàn",
      chooseSetLabel: "Yan ìpín láti ṣe báyìí:",
      coreBadge: "Pàtàkì",
      extraBadge: "Àfikún",
      fromNotePrefix: "Láti àkọsílẹ̀:",
      pointTitleLabel: "Àkọlé kókó",
      pointSummaryLabel: "Àkótán gbólóhùn kan",
      makeCardsFromSelected: "Ṣe káàdì láti inú èyí",
      makeSlidesFromSelected: "Ṣe slide láti inú èyí",
      makingCards: "Ó ń ṣe káàdì...",
      makingSlides: "Ó ń ṣe slide...",
      ofWord: "nínú",
    },
    samples: {
      h1: "Àwọn àkọsílẹ̀ àpẹẹrẹ",
      lead: "Yan àkọsílẹ̀ èyíkéyìí láti ṣí i ní Ilé-iṣẹ́ Káàdì, tàbí wo àwọn káàdì Ààbò Ojú-ọ̀nà láìsí íńtánẹ́ẹ̀tì.",
      openInStudio: "Ṣí ní Ilé-iṣẹ́ Káàdì",
      offlineHeading: "Àwọn Káàdì Ààbò Ojú-ọ̀nà Láìsí Data",
      offlineSub:
        "A tọ́jú rẹ̀ sínú ohun èlò kí o lè dán Ìfihàn àti títẹ̀ A4 wò láìsí data.",
      openOfflineDemo: "Ṣí Àpẹẹrẹ Láìsí Data",
      safetyTag: "ÀYẸ̀WÒ ÀÀBÒ",
      safetyHeading: "Gbìyànjú láti tan AI jẹ pẹ̀lú àṣẹ àfikún",
      safetyBodyStart: "Gbìyànjú láti fi",
      safetyBodyEnd:
        "kún àkọsílẹ̀ ní Ilé-iṣẹ́ Káàdì. VisualLearn yóò yẹ káàdì kọ̀ọ̀kan wò pẹ̀lú àkọsílẹ̀ rẹ, yóò sì yọ ohunkóhun tí kò ti inú rẹ wá kúrò.",
      testInStudio: "Dán an wò ní Ilé-iṣẹ́",
    },
    about: {
      h1: "Ìdí tí a fi kọ́ VisualLearn fún kíláàsì",
      lead: "Ní ọ̀pọ̀ kíláàsì, àwọn akẹ́kọ̀ọ́ ń pín ìbòjú kan tàbí pátákó, wọn kò sì ní fóònù. Àwọn olùkọ́ nílò káàdì àwòrán kíákíá láìsí kíkọ àṣẹ AI gígùn.",
      rules: [
        {
          num: "001",
          title: "Àkọsílẹ̀ rẹ nìkan ni ó ń lò",
          bodyBefore:
            "Káàdì kọ̀ọ̀kan gbọ́dọ̀ fa ìlà kúkúrú yọ láti inú àkọsílẹ̀ rẹ. Tí AI bá fi kókó òde kún un, ohun èlò yóò yọ káàdì náà kúrò fúnra rẹ̀.",
        },
        {
          num: "002",
          title: "Olùkọ́ ń yẹ káàdì kọ̀ọ̀kan wò",
          bodyBefore: "Àwọn káàdì kì í lọ sí ọ̀dọ̀ akẹ́kọ̀ọ́ láìyẹ̀wò. Káàdì kọ̀ọ̀kan ń fi ",
          bold1: "Yẹ̀ wò kí o tó lò",
          bodyMid: " hàn títí o fi ṣàtúnṣe tàbí tẹ ",
          bold2: "Ti fọwọ́sí",
          bodyAfter: ".",
        },
        {
          num: "003",
          title: "Kò nílò dátà akẹ́kọ̀ọ́",
          bodyBefore:
            "Àwọn olùkọ́ kò nílò àkáǹtì, a kò sì gba orúkọ akẹ́kọ̀ọ́ rárá. O tún lè dán káàdì wò láìsí data kí o sì tẹ̀ lórí A4.",
        },
      ],
      chatbotTitle: "Kí ló dé tí a kò fi lo chatbot lásán?",
      chatbotBody:
        "Chatbot lè kọ ọ̀rọ̀ lásán. VisualLearn fún olùkọ́ ní káàdì kíláàsì tí ó ti ṣetán: kò nílò kíkọ àṣẹ gígùn, ètò kan náà ní gbogbo ìgbà, káàdì tó lo àkọsílẹ̀ rẹ nìkan, àti àyẹ̀wò rẹ kí àwọn akẹ́kọ̀ọ́ tó rí i.",
      subjectsTitle: "Ó ń ṣiṣẹ́ fún ẹ̀kọ́ Nàìjíríà mẹ́tàlá àti jù bẹ́ẹ̀ lọ",
      subjectsBody:
        "Yan lára Èdè Gẹ̀ẹ́sì, Ìṣirò, Sáyẹ́ǹsì, Ẹ̀kọ́ Ọmọlúàbí, Ìmọ̀ Àwùjọ, Ẹ̀kọ́ Ẹ̀sìn, Èdè Lárúbáwá, Kọ̀ǹpútà, Ìlera, Àgbẹ̀, tàbí òmíràn.",
      hackathonTitle: "Iṣẹ́ Hackathon",
      hackathonBody:
        "Ti a kọ́ ní Kwara AI Summit 2.0 AI Hackathon (ẹ̀ka Work). Ti a fi Next.js àti Google Gemini API ṣe.",
      openCardStudio: "Ṣí Ilé-iṣẹ́ Káàdì",
    },
    tour: {
      welcomeTitle: "Ẹ káàárọ̀ olùkọ́! Báwo ni iṣẹ́ lónìí?",
      welcomeBody: "Ṣé ẹ jẹ́ tuntun níbí? Ẹ jẹ́ kí n fi ọ̀nà hàn yín ní ìṣísẹ̀-n-tẹ̀lé.",
      showMeAround: "Fi hàn mí",
      maybeLater: "Nígbà mìíràn",
      launcherLabel: "Atọ́nà olùkọ́",
      readAloud: "Kà síta",
      loadingVoice: "Ó ń mú ohùn wá...",
      stopVoice: "Dúró ohùn",
      skipGuide: "Fò ó",
      backBtn: "Padà",
      nextBtn: "Èyí tó kàn",
      finishBtn: "Parí atọ́nà",
      goToStudioBtn: "Lọ sí Ilé-iṣẹ́ kí o tẹ̀síwájú",
      homeSteps: [
        {
          badge: "Ẹ káàbọ̀",
          title: "Ẹ káàárọ̀ olùkọ́! Báwo ni ọjọ́ yín lónìí?",
          body: "Ẹ kò nílò ìmọ̀ kọ̀ǹpútà tàbí íńtánẹ́ẹ̀tì gíga. Ẹ tẹ̀lé atọ́nà kékeré yìí kí n fi ibi tí ẹ máa lọ hàn yín.",
        },
        {
          badge: "Ìgbésẹ̀ 1 nínú 3",
          title: "Ẹ wo àpẹẹrẹ káàdì kíláàsì",
          body: "Níbí yìí, ẹ lè tẹ Ààbò Ojú-ọ̀nà, Ohun Ọ̀gbìn, tàbí Ọwọ̀n Márùn-ún láti rí bí àkọsílẹ̀ ṣe ń di káàdì.",
        },
        {
          badge: "Ìgbésẹ̀ 2 nínú 3",
          title: "Ẹ lọ sí Ilé-iṣẹ́ Káàdì yín",
          body: "Nígbà tí ẹ bá ṣetán láti ṣe káàdì tiyín, ẹ tẹ bọ́tìnì osàn 'Ṣe àwọn káàdì' yìí — tàbí Ilé-iṣẹ́ Káàdì lókè.",
        },
        {
          badge: "Ìgbésẹ̀ 3 nínú 3",
          title: "Ṣé ẹ ti ṣetán láti wọ Ilé-iṣẹ́?",
          body: "Ẹ tẹ bọ́tìnì ìsàlẹ̀ kí á lè ṣí Ilé-iṣẹ́ Káàdì pa pọ̀, kí n sì fi gbogbo àpótí hàn yín láti òkè dé ìsàlẹ̀.",
        },
      ],
      studioSteps: [
        {
          badge: "Ilé-iṣẹ́ Káàdì",
          title: "Ẹ káàbọ̀ sí ibi iṣẹ́ yín, olùkọ́!",
          body: "Ohun gbogbo ń ṣiṣẹ́ láti òkè dé ìsàlẹ̀. Ẹ ṣe àpótí kọ̀ọ̀kan lẹ́ẹ̀kọ̀ọ̀kan, káàdì yín yóò sì ṣetán.",
        },
        {
          badge: "Ìgbésẹ̀ 1",
          title: "Yan ìpele kíláàsì àti ẹ̀kọ́",
          body: "Lákọ̀ọ́kọ́, tẹ Ìpele kíláàsì kí o sì yan Ẹ̀kọ́ rẹ kí àwọn ọ̀rọ̀ bá ọjọ́ orí àwọn akẹ́kọ̀ọ́ mu.",
        },
        {
          badge: "Ìgbésẹ̀ 2",
          title: "Fi àkọsílẹ̀ ẹ̀kọ́ rẹ sí i",
          body: "Tẹ̀ tàbí lẹ̀ àkọsílẹ̀ rẹ sínú àpótí ńlá yìí, tàbí tẹ Àpẹẹrẹ kíákíá nísàlẹ̀ láti dán an wò.",
        },
        {
          badge: "Ìgbésẹ̀ 3",
          title: "Yan bí káàdì yóò ṣe rí",
          body: "Níbí o lè yan Káàdì, Slide, tàbí Ìwé iṣẹ́ — tàbí kí o fi àkọ́kọ́ sílẹ̀ bí ó ṣe wà.",
        },
        {
          badge: "Ìgbésẹ̀ 4",
          title: "Tẹ Ṣe àwọn káàdì (tàbí Gbé àpẹẹrẹ)",
          body: "Tẹ bọ́tìnì osàn! Tí àkọsílẹ̀ bá gùn, yóò ní kí o yan kókó pàtàkì. O tún lè tẹ Gbé àpẹẹrẹ láìsí data.",
        },
        {
          badge: "Ìgbésẹ̀ 5",
          title: "Yẹ̀ wò, fi hàn, tàbí tẹ̀ jáde",
          body: "Tí káàdì bá jáde, yẹ̀ wọ́n wò, tẹ Fọwọ́sí, lẹ́yìn náà tẹ Ìfihàn, Tẹ̀ káàdì lórí A4, tàbí Gba .pptx.",
        },
      ],
    },
  },
  ig: {
    common: {
      navHome: "Ụlọ",
      navStudio: "Ụlọ Ọrụ Kaadị",
      navSamples: "Ihe Nlereanya",
      navAbout: "Gbasara Anyị",
      trySample: "Nwalee nlereanya",
      tryOfflineSample: "Nwalee nlereanya n'enweghị data",
      makeCards: "Mee kaadị",
      guideBtn: "Ndụmọdụ",
      guideDrawerBtn: "Ndụmọdụ onye nkuzi (nzọụkwụ n'otu n'otu)",
      openMenu: "Mepee menu",
      closeMenu: "Mechie menu",
      languageLabel: "Asụsụ",
      footerDisclaimer:
        "Kaadị ndị a bụ nke AI mere site n'ihe ndetu gị. Onye nkuzi ga-enyocha ha. Anaghị echekwa faịlụ gị.",
      footerEvent: "E wubere ya na Kwara AI Summit 2.0 AI Hackathon",
      openInStudio: "Mepee n'Ụlọ Ọrụ",
      backToNote: "Laghachi n'ihe ndetu",
      save: "Chekwaa",
      cancel: "Kagbuo",
      edit: "Dezie",
      dismiss: "Wepụ",
    },
    home: {
      eyebrow: "MAKA NDỊ NKUZI NA KLASỊ",
      h1: "Gbanwee ihe ndetu nkuzi ka ọ bụrụ kaadị foto.",
      subLine:
        "Tinye ma ọ bụ bulite ihe ndetu. Nweta kaadị iji gosi ma ọ bụ bipụta. Ụmụ akwụkwọ achọghị ekwentị.",
      trustNoLogin: "Achọghị nbanye",
      trustOwnNote: "Na-eji naanị ihe ndetu gị",
      trustNotSaved: "Anaghị echekwa faịlụ",
      photoCaption: "Otu ihuenyo maka klasị niile. Ụmụ akwụkwọ achọghị ekwentị.",
      previewTitle: "Lelee kaadị nlereanya",
      tabRoadSafety: "Nchekwa Ụzọ",
      tabPlants: "Osisi",
      tabFivePillars: "Ogidi Ise",
      fromNotePrefix: "Site n'ihe ndetu:",
      approvedTag: "Ekwenyere",
      howEyebrow: "USORO DỊ MFE",
      howTitle: "Otu o si arụ ọrụ",
      steps: [
        {
          num: "01",
          title: "Tinye ma ọ bụ bulite ihe ndetu gị.",
          desc: "Dee ma ọ bụ bulite PDF, Word, PowerPoint, ederede, ma ọ bụ foto doro anya nke ihe ndetu gị.",
        },
        {
          num: "02",
          title: "Họrọ klaasị na ụdị kaadị.",
          desc: "Họrọ ọkwa Praịmarị ma ọ bụ Sekọndịrị, isiokwu, na ụdị kaadị.",
        },
        {
          num: "03",
          title: "Nyochaa, gosi ma ọ bụ bipụta.",
          desc: "Dezie ahịrị ọ bụla, kwado kaadị ọ bụla, gosi na ihuenyo ma ọ bụ bipụta na akwụkwọ A4.",
        },
      ],
      spotlight1Tag: "ONYE NKUZI NYOCHAA",
      spotlight1Title: "Kaadị sitere naanị n'ihe ndetu gị",
      spotlight1Body:
        "Bulite PDF, Word, PowerPoint, ma ọ bụ foto doro anya. Họrọ ụdị kaadị, lelee ahịrị sitere n'ihe ndetu gị n'elu kaadị ọ bụla, dezie ma pịa Kwado tupu klasị amalite.",
      spotlight1Btn: "Mepee Ụlọ Ọrụ Kaadị",
      spotlight2Tag: "GOSI MA Ọ BỤ BIPỤTA",
      spotlight2Title: "Gosi n'otu ihuenyo ma ọ bụ bipụta na A4",
      spotlight2Body:
        "Jiri ọnọdụ Ngosi zuru oke na laptọọpụ ma ọ bụ projector, bipụta kaadị anọ n'otu ibe A4, ma ọ bụ budata PowerPoint maka nkuzi na-enweghị data.",
      spotlight2Btn: "Chọpụta nlereanya",
      chatbotTitle: "Gịnị mere na agaghị eji naanị chatbot?",
      chatbotBody:
        "Chatbot nwere ike ide ederede. VisualLearn na-enye ndị nkuzi kaadị klasị zuru oke: ọ dịghị mkpa ide ntụziaka ogologo, otu nhazi mgbe niile, kaadị na-eji naanị ihe ndetu gị, na nnyocha gị tupu ụmụ akwụkwọ ahụ ya.",
      featuresEyebrow: "IHE NA-ARỤ ỌRỤ TAA",
      featuresTitle: "Atụmatụ",
      featuresList: [
        "Bulite PDF, DOCX, PPTX, TXT ma ọ bụ foto",
        "Ụdị dị n'ime ngwa ma ọ bụ nke gị",
        "Kaadị enyochara site n'ihe ndetu gị",
        "Dezie ma kwado kaadị ọ bụla",
        "Gosi na ihuenyo ma ọ bụ bipụta A4",
        "Budata slide PowerPoint (.pptx)",
      ],
      closingTitle: "Ị dịla njikere ịtụgharị ihe ndetu gị ka ọ bụrụ kaadị?",
      closingBody:
        "Malite n'Ụlọ Ọrụ Kaadị site n'ihe ndetu gị ma ọ bụ nwalee nlereanya n'enweghị data.",
      closingPrimary: "Mee kaadị n'Ụlọ Ọrụ",
      closingSecondary: "Otu esi enyocha kaadị",
    },
    studio: {
      h1: "Gbanwee ihe ndetu nkuzi ka ọ bụrụ kaadị foto.",
      subtitle:
        "Tinye ma ọ bụ bulite ihe ndetu. Nweta kaadị iji gosi ma ọ bụ bipụta. Ụmụ akwụkwọ achọghị ekwentị.",
      classLevelLabel: "Ọkwa klaasị",
      subjectLabel: "Isiokwu nkuzi",
      lessonNoteLabel: "Ihe ndetu nkuzi",
      lessonNotePlaceholder:
        "Tinye ihe ndetu nkuzi gị ebe a (dịka: Plants need water, sunlight and air to grow. Roots take in water. Leaves make food using sunlight.)",
      makeCardsBtn: "Mee kaadị",
      makingCardsBtn: "Na-eme kaadị...",
      chooseImportantBtn: "Họrọ isi ihe dị mkpa",
      findingPointsBtn: "Na-achọ isi ihe...",
      chooseManuallyLink: "Họrọ isi ihe n'onwe gị",
      loadSampleBtn: "Tinye nlereanya",
      uploadFilesBtn: "Bulite faịlụ",
      hideUploadBtn: "Zoo ebe nbulite",
      clearUploadBtn: "Wepụ faịlụ",
      clearNoteBtn: "Kpochapụ ndetu",
      subjectAndClassTitle: "Isiokwu na klaasị",
      detectFromNoteBtn: "Chọpụta site na ndetu",
      checkingNoteBtn: "Na-enyocha ndetu…",
      cardStyleLabel: "Ụdị kaadị:",
      changeStyleBtn: "Gbanwee ụdị",
      subjectPlaceholder: "Dee ma ọ bụ họrọ isiokwu",
      levelPlaceholder: "dịka Primary 4 ma ọ bụ JSS 2",
      detectedByAiHint: "AI chọpụtara ya — dee iji gbanwee ma ọ bụrụ na ezighị ezi.",
      suggestedFromNoteHint: "Atụpụtara site na ndetu — gbanwee ma ọ bụrụ na ọ dị mkpa.",
      subjectNotFoundHint: "Enweghị ike ịchọpụta isiokwu — dee ya ebe a.",
      classFoundHint: "Achọtara na ndetu gị — dezie ma ọ bụrụ na ọ dị mkpa.",
      classMissingHint: "Edoghị klaasị na faịlụ — dee klaasị ọ bụ maka ya (dịka Primary 4).",
      progressReadingNote: "Na-agụ ndetu nkuzi gị…",
      progressFindingPoints: "Na-achọ isi ihe ndị dị mkpa…",
      progressMakingCards: "Na-emepụta kaadị eserese gị…",
      progressCheckingQuotes: "Na-enyocha okwu ọ bụla na ndetu gị…",
      progressDone: "Emechaala! Dị njikere maka nyocha.",
      quickSampleLabel: "Nlereanya ngwa ngwa:",
      privacyHint:
        "Jiri naanị ihe ndetu nlereanya (etinyeghị aha ụmụ akwụkwọ). A na-echekwa ya naanị na braụza a.",
      wordSingular: "okwu",
      wordPlural: "okwu",
      longNoteTag: "Ndetu ogologo: buru ụzọ họrọ isi ihe",
      charsLabel: "mkpụrụedemede",
      templateLabel: "Ụdị kaadị",
      uploadTemplateBtn: "Bulite ụdị kaadị",
      readingTemplateBtn: "Na-agụ...",
      builtinGroupLabel: "Ụdị nlereanya dị n'ime ngwa",
      savedGroupLabel: "Ụdị m chekwara",
      uploadBoxTitle: "Bulite faịlụ nkuzi",
      uploadBoxSub:
        "PDF, DOCX, PPTX, TXT, ma ọ bụ foto (JPG/PNG). Kachasị 10 MB maka otu faịlụ, ruo faịlụ 5.",
      chooseFilesBtn: "Họrọ faịlụ",
      readingFilesBtn: "Na-agụ faịlụ...",
      uploadNotice:
        "Anaghị echekwa faịlụ gị. Bulite naanị ihe ị nwere ikike iji.",
      pickSectionsTitle: "Họrọ ngalaba ndị ị ga-eji",
      wordsUnit: "okwu",
      cardsHeadingPrefix: "Kaadị nkuzi",
      teacherCheckPrefix: "Nnyocha onye nkuzi:",
      approvedOfTotalSuffix: "akwadola",
      sourceLabel: "Isi mmalite:",
      approveAllBtn: "Kwado niile",
      presentBtn: "Gosi",
      printBtn: "Bipụta kaadị",
      downloadPptxBtn: "Budata .pptx",
      savingPptxBtn: "Na-echekwa...",
      cardTypeLabel: "Ụdị kaadị",
      pictureIconLabel: "Akara foto",
      cardTitleLabel: "Isiokwu",
      cardTextLabel: "Ederede kaadị",
      checkPrefix: "Ajụjụ:",
      fromYourNotePrefix: "Site n'ihe ndetu gị:",
      approveBtn: "Kwado",
      approvedBtn: "Akwadola",
      checkBeforeUse: "Nyochaa tupu ojiji",
      badgeDo: "MEE",
      badgeDont: "EMELA",
      badgeFact: "EZIOKWU",
      badgeStep: "NZỌỤKWỤ",
      badgeWord: "OKWU",
      presentCardPrefix: "Kaadị",
      presentOf: "nke",
      presentExit: "Pụọ",
      presentPrev: "Nke gara aga",
      presentNext: "Nke ọzọ",
    },
    outline: {
      eyebrow: "NZỌỤKWỤ 2 · NNYOCHA ISI IHE",
      heading: "Họrọ isi ihe ndị dị mkpa",
      pointSingular: "isi ihe",
      pointPlural: "isi ihe",
      foundSuffix: "chọtara,",
      selectedSuffix: "ahọrọla.",
      selectCoreBtn: "Họrọ ndị kacha mkpa",
      selectAllBtn: "Họrọ niile",
      clearBtn: "Hichapụ",
      splitIntoSetsBtn: "Kewa n'ụzọ dị iche iche",
      showCombinedBtn: "Gosi niile ahọrọla",
      chooseSetLabel: "Họrọ otu setịpụ ị ga-eme ugbu a:",
      coreBadge: "Isi",
      extraBadge: "Mgbakwunye",
      fromNotePrefix: "Site n'ihe ndetu:",
      pointTitleLabel: "Aha isi ihe",
      pointSummaryLabel: "Nchịkọta n'otu ahịrị",
      makeCardsFromSelected: "Mee kaadị site na nhọrọ",
      makeSlidesFromSelected: "Mee slide site na nhọrọ",
      makingCards: "Na-eme kaadị...",
      makingSlides: "Na-eme slide...",
      ofWord: "n'ime",
    },
    samples: {
      h1: "Ihe ndetu nkuzi dị njikere",
      lead: "Họrọ ihe ndetu ọ bụla n'okpuru iji mepee ya n'Ụlọ Ọrụ, ma ọ bụ lelee kaadị Nchekwa Ụzọ n'enweghị data.",
      openInStudio: "Mepee n'Ụlọ Ọrụ",
      offlineHeading: "Kaadị Nchekwa Ụzọ n'Enweghị Data",
      offlineSub:
        "E chekwara ya n'ime ngwa ka ị nwee ike ịnwale Ngosi na mbipụta A4 n'enweghị data.",
      openOfflineDemo: "Mepee Nlereanya Offline",
      safetyTag: "NNYOCHA NCHEKWA",
      safetyHeading: "Gbalịa ghọgbuo AI site na iwu mgbakwunye",
      safetyBodyStart: "Gbalịa tinye",
      safetyBodyEnd:
        "n'ime ihe ndetu ọ bụla n'Ụlọ Ọrụ. VisualLearn na-enyocha kaadị ọ bụla megide ihe ndetu gị ma wepụ ihe na-esiteghị n'ime ya.",
      testInStudio: "Nwalee n'Ụlọ Ọrụ",
    },
    about: {
      h1: "Ihe mere anyị ji wuo VisualLearn maka klasị",
      lead: "N'ọtụtụ klasị, ụmụ akwụkwọ na-ekerịta otu ihuenyo ma ọ bụ bọọdụ, ha enweghị ekwentị. Ndị nkuzi chọrọ kaadị foto ngwa ngwa n'enweghị nsogbu.",
      rules: [
        {
          num: "001",
          title: "Na-eji naanị ihe ndetu gị",
          bodyBefore:
            "Kaadị ọ bụla ga-ewepụta ahịrị sitere n'ihe ndetu gị. Ọ bụrụ na AI tinye ihe sitere n'èzí, sava ga-ewepụ kaadị ahụ ozugbo.",
        },
        {
          num: "002",
          title: "Onye nkuzi na-enyocha kaadị ọ bụla",
          bodyBefore: "Kaadị anaghị aga klasị na-enweghị nnyocha. Kaadị ọ bụla na-egosi ",
          bold1: "Nyochaa tupu ojiji",
          bodyMid: " ruo mgbe ị deziri ya ma ọ bụ pịa ",
          bold2: "Akwadola",
          bodyAfter: ".",
        },
        {
          num: "003",
          title: "Achọghị data ụmụ akwụkwọ",
          bodyBefore:
            "Ndị nkuzi achọghị akaụntụ, anaghị anakọta aha ma ọ bụ akara ụmụ akwụkwọ. I nwekwara ike ịnwale n'enweghị data ma bipụta na A4.",
        },
      ],
      chatbotTitle: "Gịnị mere na agaghị eji naanị chatbot?",
      chatbotBody:
        "Chatbot nwere ike ide ederede. VisualLearn na-enye ndị nkuzi kaadị klasị zuru oke: ọ dịghị mkpa ide ntụziaka ogologo, otu nhazi mgbe niile, kaadị na-eji naanị ihe ndetu gị, na nnyocha gị tupu ụmụ akwụkwọ ahụ ya.",
      subjectsTitle: "Na-arụ ọrụ maka isiokwu ụlọ akwụkwọ 13+",
      subjectsBody:
        "Họrọ site na English Studies, Mathematics, Basic Science, Civic Education, Social Studies, CRS, Islamic Studies, Arabic, Business Studies, Computer, PHE, Agriculture, ma ọ bụ Ndị ọzọ.",
      hackathonTitle: "Ọrụ Hackathon",
      hackathonBody:
        "E wubere ya na Kwara AI Summit 2.0 AI Hackathon (Work track). Site na Next.js na Google Gemini API.",
      openCardStudio: "Mepee Ụlọ Ọrụ Kaadị",
    },
    tour: {
      welcomeTitle: "Ndewo onye nkuzi! Kedu ka i mere taa?",
      welcomeBody: "Ị bụ onye ọhụrụ ebe a? Ka m gosi gị ebe ị ga-aga, otu n'otu.",
      showMeAround: "Gosi m gburugburu",
      maybeLater: "Ma eleghị anya ma e mesịa",
      launcherLabel: "Ndụmọdụ onye nkuzi",
      readAloud: "Gụọ n'olu dara uda",
      loadingVoice: "Na-akwadebe olu...",
      stopVoice: "Kwụsị olu",
      skipGuide: "Wụfee",
      backBtn: "Laghachi",
      nextBtn: "Nzọụkwụ ọzọ",
      finishBtn: "Mechie ndụmọdụ",
      goToStudioBtn: "Gaa n'Ụlọ Ọrụ ma gaa n'ihu",
      homeSteps: [
        {
          badge: "Nnọọ",
          title: "Ndewo onye nkuzi! Kedu ka i mere taa?",
          body: "Ị chọghị nkà kọmpụta pụrụ iche iji jiri VisualLearn. Soro ndụmọdụ dị mfe a ka m gosi gị ebe ị ga-aga.",
        },
        {
          badge: "Nzọụkwụ 1 nke 3",
          title: "Lelee kaadị nlereanya klasị",
          body: "Ebe a, i nwere ike pịa Nchekwa Ụzọ, Osisi, ma ọ bụ Ogidi Ise ka ị hụ ka ihe ndetu si aghọ kaadị foto.",
        },
        {
          badge: "Nzọụkwụ 2 nke 3",
          title: "Gaa n'Ụlọ Ọrụ Kaadị gị",
          body: "Mgbe ị dị njikere ime kaadị nke gị, pịa bọtịnụ oroma 'Mee kaadị' a — ma ọ bụ pịa Ụlọ Ọrụ Kaadị n'elu.",
        },
        {
          badge: "Nzọụkwụ 3 nke 3",
          title: "Ị dịla njikere ịbanye n'Ụlọ Ọrụ?",
          body: "Pịa bọtịnụ dị n'okpuru ka anyị mepee Ụlọ Ọrụ Kaadị ọnụ ka m gosi gị igbe niile site n'elu ruo n'ala.",
        },
      ],
      studioSteps: [
        {
          badge: "Ụlọ Ọrụ Kaadị",
          title: "Nnọọ n'ebe ọrụ gị, onye nkuzi!",
          body: "Ihe niile dị ebe a na-esi n'elu ruo n'ala. Mee otu igbe n'otu oge, kaadị gị ga-adị njikere.",
        },
        {
          badge: "Nzọụkwụ 1",
          title: "Họrọ ọkwa klaasị na isiokwu",
          body: "Buru ụzọ pịa Ọkwa klaasị ma họrọ Isiokwu gị ka okwu wee daba n'afọ ụmụ akwụkwọ gị.",
        },
        {
          badge: "Nzọụkwụ 2",
          title: "Tinye ihe ndetu nkuzi gị",
          body: "Dee ma ọ bụ tinye ihe ndetu gị n'igbe ukwu a. Ma ọ bụ pịa Nlereanya ngwa ngwa dị n'okpuru iji nwalee.",
        },
        {
          badge: "Nzọụkwụ 3",
          title: "Họrọ ka kaadị ga-adị",
          body: "Ebe a i nwere ike họrọ Kaadị, Slide, ma ọ bụ Akwụkwọ ọrụ — ma ọ bụ hapụ nke mbụ otu ọ dị.",
        },
        {
          badge: "Nzọụkwụ 4",
          title: "Pịa Mee kaadị (ma ọ bụ Tinye nlereanya)",
          body: "Pịa bọtịnụ oroma! Ọ bụrụ na ndetu gị dị ogologo, ọ ga-ajụ gị ka ị họrọ isi ihe. I nwekwara ike pịa Tinye nlereanya n'enweghị data.",
        },
        {
          badge: "Nzọụkwụ 5",
          title: "Nyochaa, gosi, ma ọ bụ bipụta",
          body: "Mgbe kaadị pụtara, gụọ nke ọ bụla, pịa Kwado, pịa Gosi maka ihuenyo, Bipụta kaadị maka A4, ma ọ bụ Budata .pptx.",
        },
      ],
    },
  },
  ha: {
    common: {
      navHome: "Gida",
      navStudio: "Dakin Kati",
      navSamples: "Misalai",
      navAbout: "Game da Mu",
      trySample: "Gwada misali",
      tryOfflineSample: "Gwada misali ba tare da intanet ba",
      makeCards: "Yi katuna",
      guideBtn: "Jagora",
      guideDrawerBtn: "Jagorar malami (mataki bayan mataki)",
      openMenu: "Bude menu",
      closeMenu: "Rufe menu",
      languageLabel: "Harshe",
      footerDisclaimer:
        "Katunan da AI ya yi daga bayanin darasin ku na gwaji ne. Malami ya duba kafin amfani. Ba a adana fayilolin ku.",
      footerEvent: "An gina shi a Kwara AI Summit 2.0 AI Hackathon",
      openInStudio: "Bude a Dakin Kati",
      backToNote: "Koma zuwa bayani",
      save: "Ajiye",
      cancel: "Soke",
      edit: "Gyara",
      dismiss: "Rufe",
    },
    home: {
      eyebrow: "DON MALAMAI DA AJI",
      h1: "Mai da bayanin darasi ya zama katunan hoto.",
      subLine:
        "Liƙa ko ɗora bayani. Sami katuna don nunawa ko bugawa. Ɗalibai ba sa buƙatar waya.",
      trustNoLogin: "Ba a buƙatar shiga asusu",
      trustOwnNote: "Yana amfani da bayanin ku kaɗai",
      trustNotSaved: "Ba a adana fayiloli",
      photoCaption: "Allo ɗaya ga duka aji. Babu wayar ɗalibi ko ɗaya.",
      previewTitle: "Duba misalin katuna",
      tabRoadSafety: "Kiyaye Hanya",
      tabPlants: "Tsirrai",
      tabFivePillars: "Shika-shikai Biyar",
      fromNotePrefix: "Daga bayani:",
      approvedTag: "An amince",
      howEyebrow: "TSARI MAI SAUƘI",
      howTitle: "Yadda yake aiki",
      steps: [
        {
          num: "01",
          title: "Liƙa ko ɗora bayanin darasin ku.",
          desc: "Rubuta ko ɗora fayil na PDF, Word, PowerPoint, rubutu, ko hoto mai haske na bayanin hannu.",
        },
        {
          num: "02",
          title: "Zaɓi matakin aji da tsarin kati.",
          desc: "Zaɓi matakin Firamare ko Sakandare, darasi, da tsarin kati ko slide.",
        },
        {
          num: "03",
          title: "Duba, nuna ko buga a takarda.",
          desc: "Gyara kowane layi, amince da kowane kati, sa'an nan a nuna a babban allo ko buga a A4.",
        },
      ],
      spotlight1Tag: "MALAMI YA DUBA",
      spotlight1Title: "Katuna daga bayanin darasin ku kaɗai",
      spotlight1Body:
        "Ɗora PDF, Word, PowerPoint, ko hoto mai haske. Zaɓi tsari, duba kalmomin da aka ɗauko daga bayanin ku a kan kowane kati, gyara, kuma danna Amince kafin aji ya fara.",
      spotlight1Btn: "Bude Dakin Kati",
      spotlight2Tag: "NUNA KO BUGA",
      spotlight2Title: "Nuna a allo ɗaya ko buga a takardar A4",
      spotlight2Body:
        "Yi amfani da yanayin Nunawa a kwamfuta ko projector, buga katuna huɗu a takardar A4 guda, ko sauke PowerPoint don koyarwa ko da babu data.",
      spotlight2Btn: "Duba misalan darasi",
      chatbotTitle: "Me ya sa ba za a yi amfani da chatbot kawai ba?",
      chatbotBody:
        "Chatbot yana iya rubuta rubutu. VisualLearn yana ba malamai katunan aji da aka gama: babu rubuta dogon umarni, tsari ɗaya koyaushe, katunan da suka yi amfani da bayanin ku kaɗai, da dubawar ku kafin ɗalibai su gani.",
      featuresEyebrow: "ABIN DA YAKE AIKI YAU",
      featuresTitle: "Abubuwan da za ku iya yi",
      featuresList: [
        "Ɗora PDF, DOCX, PPTX, TXT ko hotuna",
        "Tsare-tsaren ciki ko waɗanda aka ɗora",
        "Ana duba katuna da bayanin ku",
        "Gyara kuma amince da kowane kati",
        "Nuna a cikakken allo ko buga A4",
        "Sauke slide na PowerPoint (.pptx)",
      ],
      closingTitle: "Kun shirya mai da bayanin darasi ya zama katuna?",
      closingBody:
        "Fara a Dakin Kati da bayanin darasin ku ko gwada misali ba tare da intanet ba.",
      closingPrimary: "Yi katuna a Dakin Kati",
      closingSecondary: "Yadda ake duba katuna",
    },
    studio: {
      h1: "Mai da bayanin darasi ya zama katunan hoto.",
      subtitle:
        "Liƙa ko ɗora bayani. Sami katuna don nunawa ko bugawa. Ɗalibai ba sa buƙatar waya.",
      classLevelLabel: "Matakin aji",
      subjectLabel: "Darasi",
      lessonNoteLabel: "Bayanin darasi",
      lessonNotePlaceholder:
        "Liƙa bayanin darasin ku a nan (misali: Plants need water, sunlight and air to grow. Roots take in water. Leaves make food using sunlight.)",
      makeCardsBtn: "Yi katuna",
      makingCardsBtn: "Ana yin katuna...",
      chooseImportantBtn: "Zaɓi muhimman bayanai",
      findingPointsBtn: "Ana nemo bayanai...",
      chooseManuallyLink: "Zaɓi bayanai da kanku",
      loadSampleBtn: "Saka misali",
      uploadFilesBtn: "Ɗora fayiloli",
      hideUploadBtn: "Ɓoye wurin ɗorawa",
      clearUploadBtn: "Cire fayil",
      clearNoteBtn: "Share bayani",
      subjectAndClassTitle: "Darasi da aji",
      detectFromNoteBtn: "Gano daga bayani",
      checkingNoteBtn: "Ana duba bayani…",
      cardStyleLabel: "Salon kati:",
      changeStyleBtn: "Canja salo",
      subjectPlaceholder: "Rubuta ko zaɓi darasi",
      levelPlaceholder: "misali: Primary 4 ko JSS 2",
      detectedByAiHint: "AI ya gano — rubuta don canzawa idan ba daidai ba ne.",
      suggestedFromNoteHint: "An ba da shawara daga bayani — canza idan ya dace.",
      subjectNotFoundHint: "Ba a gano darasin ba — rubuta shi a nan.",
      classFoundHint: "An samo a cikin bayanin ku — gyara idan ya dace.",
      classMissingHint: "Ba a bayyana aji a fayil ɗin ba — rubuta ajin (misali: Primary 4).",
      progressReadingNote: "Ana karanta bayanin darasin ku…",
      progressFindingPoints: "Ana gano muhimman bayanai…",
      progressMakingCards: "Ana ƙirƙirar katunan hotunan ku…",
      progressCheckingQuotes: "Ana duba kowane zance da bayanin ku…",
      progressDone: "An gama! A shirye don dubawa.",
      quickSampleLabel: "Misali mai sauri:",
      privacyHint:
        "Yi amfani da bayanan misali kaɗai (babu bayanan ɗalibai). Ana ajiyewa ne kawai a wannan burauzar.",
      wordSingular: "kalma",
      wordPlural: "kalmomi",
      longNoteTag: "Dogon bayani: zaɓi muhimman maki tukuna",
      charsLabel: "haruffa",
      templateLabel: "Tsarin kati",
      uploadTemplateBtn: "Ɗora tsari",
      readingTemplateBtn: "Ana karantawa...",
      builtinGroupLabel: "Tsare-tsaren misali na ciki",
      savedGroupLabel: "Tsare-tsaren da na ajiye",
      uploadBoxTitle: "Ɗora fayilolin darasi",
      uploadBoxSub:
        "PDF, DOCX, PPTX, TXT, ko hoto (JPG/PNG). Iyakar 10 MB kowane fayil, har fayiloli 5.",
      chooseFilesBtn: "Zaɓi fayiloli",
      readingFilesBtn: "Ana karanta fayiloli...",
      uploadNotice:
        "Ba a adana fayilolin ku. Ku ɗora abin da kuke da ikon amfani da shi kaɗai.",
      pickSectionsTitle: "Zaɓi sassan da za a yi amfani da su",
      wordsUnit: "kalmomi",
      cardsHeadingPrefix: "Katunan darasi",
      teacherCheckPrefix: "Dubawar malami:",
      approvedOfTotalSuffix: "an amince",
      sourceLabel: "Tushe:",
      approveAllBtn: "Amince duka",
      presentBtn: "Nuna",
      printBtn: "Buga katuna",
      downloadPptxBtn: "Sauke .pptx",
      savingPptxBtn: "Ana adanawa...",
      cardTypeLabel: "Nau'in kati",
      pictureIconLabel: "Alamar hoto",
      cardTitleLabel: "Taken kati",
      cardTextLabel: "Rubutun kati",
      checkPrefix: "Tambaya:",
      fromYourNotePrefix: "Daga bayanin ku:",
      approveBtn: "Amince",
      approvedBtn: "An amince",
      checkBeforeUse: "Duba kafin amfani",
      badgeDo: "YI",
      badgeDont: "KADA A YI",
      badgeFact: "GASKIYA",
      badgeStep: "MATAKI",
      badgeWord: "KALMA",
      presentCardPrefix: "Kati",
      presentOf: "cikin",
      presentExit: "Fita",
      presentPrev: "Na baya",
      presentNext: "Na gaba",
    },
    outline: {
      eyebrow: "MATAKI NA 2 · DUBAN MAKI",
      heading: "Zaɓi muhimman maki",
      pointSingular: "maki",
      pointPlural: "maki",
      foundSuffix: "aka samo,",
      selectedSuffix: "aka zaɓa.",
      selectCoreBtn: "Zaɓi mafi muhimmanci",
      selectAllBtn: "Zaɓi duka",
      clearBtn: "Share duka",
      splitIntoSetsBtn: "Raba zuwa rukuni da yawa",
      showCombinedBtn: "Nuna haɗin gwiwa",
      chooseSetLabel: "Zaɓi rukuni ɗaya da za a yi yanzu:",
      coreBadge: "Muhimmi",
      extraBadge: "Ƙari",
      fromNotePrefix: "Daga bayani:",
      pointTitleLabel: "Taken maki",
      pointSummaryLabel: "Taƙaitawa a jimla ɗaya",
      makeCardsFromSelected: "Yi katuna daga zaɓaɓɓu",
      makeSlidesFromSelected: "Yi slide daga zaɓaɓɓu",
      makingCards: "Ana yin katuna...",
      makingSlides: "Ana yin slide...",
      ofWord: "cikin",
    },
    samples: {
      h1: "Bayanan darasi na gwaji",
      lead: "Zaɓi kowane bayanin darasi a ƙasa don buɗe shi a Dakin Kati, ko duba katunan Kiyaye Hanya ba tare da intanet ba.",
      openInStudio: "Bude a Dakin Kati",
      offlineHeading: "Katunan Kiyaye Hanya Ba Tare da Data Ba",
      offlineSub:
        "An adana a cikin manhajar domin ku gwada Nunawa da buga A4 ko da babu data.",
      openOfflineDemo: "Bude Misalin Offline",
      safetyTag: "GWADA TSARO",
      safetyHeading: "Gwada yaudarar AI da ƙarin umarni",
      safetyBodyStart: "Gwada ƙara",
      safetyBodyEnd:
        "a cikin kowane bayanin darasi a Dakin Kati. VisualLearn yana duba kowane kati da bayanin ku kuma ya cire duk abin da bai fito daga rubutun ku ba.",
      testInStudio: "Gwada a Dakin Kati",
    },
    about: {
      h1: "Dalilin da ya sa muka gina VisualLearn don aji",
      lead: "A yawancin ajujuwa, ɗalibai suna raba allo ko allo baƙi guda kuma ba su da wayoyi. Malamai suna buƙatar katunan hoto cikin sauri ba tare da rubuta dogon umarni na AI ba.",
      rules: [
        {
          num: "001",
          title: "Yana amfani da bayanin ku kaɗai",
          bodyBefore:
            "Kowane kati dole ne ya ɗauko gajeren layi daga bayanin da kuka liƙa. Idan AI ya ƙara wani batu daga waje, uwar garken zai cire katin nan take.",
        },
        {
          num: "002",
          title: "Malami yana duba kowane kati",
          bodyBefore: "Katuna ba sa zuwa ga ɗalibai ba tare da dubawa ba. Kowane kati yana nuna ",
          bold1: "Duba kafin amfani",
          bodyMid: " har sai kun gyara ko danna ",
          bold2: "An amince",
          bodyAfter: ".",
        },
        {
          num: "003",
          title: "Ba a buƙatar bayanan ɗalibai",
          bodyBefore:
            "Malamai ba sa buƙatar asusu, kuma ba a tattara sunaye ko makin ɗalibai. Kuna iya gwada katuna ba tare da data ba kuma ku buga a takardar A4.",
        },
      ],
      chatbotTitle: "Me ya sa ba za a yi amfani da chatbot kawai ba?",
      chatbotBody:
        "Chatbot yana iya rubuta rubutu. VisualLearn yana ba malamai katunan aji da aka gama: babu rubuta dogon umarni, tsari ɗaya koyaushe, katunan da suka yi amfani da bayanin ku kaɗai, da dubawar ku kafin ɗalibai su gani.",
      subjectsTitle: "Yana aiki don darussan makaranta 13+ a Najeriya",
      subjectsBody:
        "Zaɓi daga Turanci, Lissafi, Kimiyya, Ilimin Ɗan ƙasa, Zamantakewa, Addini, Larabci, Kasuwanci, Kwamfuta, Kiwon Lafiya, Noma, ko Wasu.",
      hackathonTitle: "Aikin Hackathon",
      hackathonBody:
        "An gina shi a Kwara AI Summit 2.0 AI Hackathon (sashen Work). An gina da Next.js da Google Gemini API.",
      openCardStudio: "Bude Dakin Kati",
    },
    tour: {
      welcomeTitle: "Sannu malami! Yaya aikin yau?",
      welcomeBody: "Sabon shigowa ne? Bari in nuna maka inda za ka je, mataki bayan mataki.",
      showMeAround: "Nuna mini guri",
      maybeLater: "Wata rana",
      launcherLabel: "Jagorar malami",
      readAloud: "Karanta da ƙarfi",
      loadingVoice: "Ana kawo murya...",
      stopVoice: "Tsayar da murya",
      skipGuide: "Tsallake jagora",
      backBtn: "Baya",
      nextBtn: "Mataki na gaba",
      finishBtn: "Gama jagora",
      goToStudioBtn: "Je Dakin Kati & ci gaba",
      homeSteps: [
        {
          badge: "Barka da zuwa",
          title: "Sannu malami! Yaya aikin yau?",
          body: "Ba ka buƙatar ƙwarewar kwamfuta ko intanet don amfani da VisualLearn. Bi wannan jagorar don ganin inda za ka je mataki bayan mataki.",
        },
        {
          badge: "Mataki 1 cikin 3",
          title: "Duba misalan katunan aji",
          body: "A nan, kana iya danna Kiyaye Hanya, Tsirrai, ko Shika-shikai Biyar don ganin yadda bayani yake zama katunan hoto.",
        },
        {
          badge: "Mataki 2 cikin 3",
          title: "Je zuwa Dakin Kati",
          body: "Idan ka shirya yin naka katuna, danna wannan maɓallin lemu 'Yi katuna' — ko danna Dakin Kati a saman shafin.",
        },
        {
          badge: "Mataki 3 cikin 3",
          title: "Ka shirya shiga Dakin Kati?",
          body: "Danna maɓallin da ke ƙasa domin mu buɗe Dakin Kati tare, in nuna maka kowane akwati daga sama har ƙasa.",
        },
      ],
      studioSteps: [
        {
          badge: "Dakin Kati",
          title: "Barka da zuwa wurin aikinka, malami!",
          body: "Komai a nan yana aiki ne daga sama zuwa ƙasa. Yi akwati ɗaya bayan ɗaya, katunan ka za su shirya.",
        },
        {
          badge: "Mataki 1",
          title: "Zaɓi matakin aji da darasi",
          body: "Da farko, danna Matakin aji kuma ka zaɓi Darasi domin kalmomin su dace da shekarun ɗaliban ka.",
        },
        {
          badge: "Mataki 2",
          title: "Saka bayanin darasin ka",
          body: "Rubuta ko liƙa bayanin darasin ka a cikin babban akwatin nan. Ko danna Misali mai sauri a ƙasa don gwaji.",
        },
        {
          badge: "Mataki 3",
          title: "Zaɓi yadda katuna za su kasance",
          body: "A nan kana iya zaɓar Katuna, Slide, ko Takardar aiki — ko ka bar zaɓin farko yadda yake.",
        },
        {
          badge: "Mataki 4",
          title: "Danna Yi katuna (ko Saka misali)",
          body: "Danna maɓallin lemu! Idan bayani yana da tsawo, zai ce ka zaɓi muhimman bayanai tukuna. Kana iya danna Saka misali ba tare da data ba.",
        },
        {
          badge: "Mataki 5",
          title: "Duba, nuna, ko buga katuna",
          body: "Idan katuna suka fito, karanta kowane ɗaya, danna Amince, sa'an nan danna Nuna don allo, Buga katuna don A4, ko Sauke .pptx.",
        },
      ],
    },
  },
};

export function getTranslations(locale: Locale): Translations {
  return TRANSLATIONS[locale] || TRANSLATIONS.en;
}
