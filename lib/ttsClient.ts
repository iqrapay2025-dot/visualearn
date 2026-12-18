import { LOCALE_META, type Locale } from "@/lib/i18n";

let activeAudio: HTMLAudioElement | null = null;
let activeAbort: AbortController | null = null;
let activeTimer: number | null = null;
const clientAudioCache = new Map<string, string>();

export function stopSpeaking(): void {
  if (activeTimer !== null && typeof window !== "undefined") {
    window.clearTimeout(activeTimer);
    activeTimer = null;
  }

  if (activeAbort) {
    activeAbort.abort();
    activeAbort = null;
  }

  if (activeAudio) {
    activeAudio.pause();
    activeAudio.currentTime = 0;
    activeAudio = null;
  }

  if (typeof window !== "undefined" && "speechSynthesis" in window) {
    window.speechSynthesis.cancel();
  }
}

function speakWithBrowserFallback(
  text: string,
  language: Locale,
  onStart: () => void,
  onEnd: () => void,
  onError: () => void
): boolean {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) {
    onError();
    return false;
  }

  const synth = window.speechSynthesis;
  synth.cancel();
  synth.resume?.();

  // Brief 60ms wait after cancel avoids Chromium dropping back-to-back speak() calls silently
  activeTimer = window.setTimeout(() => {
    activeTimer = null;
    try {
      const utterance = new SpeechSynthesisUtterance(text);
      const targetLang = LOCALE_META[language].speechLang;
      utterance.lang = targetLang;
      utterance.rate = 0.96;

      const voices = synth.getVoices();
      if (voices.length > 0) {
        const langPrefix = language.toLowerCase();
        const match =
          voices.find((v) => v.lang.toLowerCase() === targetLang.toLowerCase()) ||
          voices.find((v) => v.lang.toLowerCase().startsWith(langPrefix)) ||
          voices.find((v) => v.default) ||
          voices[0];
        if (match) utterance.voice = match;
      }

      utterance.onstart = () => onStart();
      utterance.onend = () => onEnd();
      utterance.onerror = () => onError();
      onStart();
      synth.speak(utterance);
    } catch {
      onError();
    }
  }, 60);

  return true;
}

export async function speakText(params: {
  text: string;
  language: Locale;
  onLoading?: () => void;
  onPlaying: () => void;
  onEnd: () => void;
  onError?: () => void;
}): Promise<void> {
  const { text, language, onLoading, onPlaying, onEnd, onError } = params;
  const cleanText = text.trim().slice(0, 600);
  if (!cleanText) {
    onEnd();
    return;
  }

  stopSpeaking();
  const cacheKey = `${language}:${cleanText}`;
  let blobUrl = clientAudioCache.get(cacheKey);

  if (!blobUrl) {
    onLoading?.();
    const controller = new AbortController();
    activeAbort = controller;

    try {
      const res = await fetch("/api/tts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: cleanText, language }),
        signal: controller.signal,
      });

      if (!res.ok) {
        throw new Error(`TTS HTTP ${res.status}`);
      }

      const blob = await res.blob();
      if (controller.signal.aborted) return;

      blobUrl = URL.createObjectURL(blob);
      if (clientAudioCache.size >= 30) {
        const firstKey = clientAudioCache.keys().next().value;
        if (firstKey) {
          const oldUrl = clientAudioCache.get(firstKey);
          if (oldUrl) URL.revokeObjectURL(oldUrl);
          clientAudioCache.delete(firstKey);
        }
      }
      clientAudioCache.set(cacheKey, blobUrl);
    } catch (err) {
      if (err instanceof DOMException && err.name === "AbortError") {
        return;
      }
      // Graceful offline/server fallback to browser Web Speech
      speakWithBrowserFallback(
        cleanText,
        language,
        onPlaying,
        onEnd,
        onError || onEnd
      );
      return;
    } finally {
      if (activeAbort === controller) activeAbort = null;
    }
  }

  try {
    const audio = new Audio(blobUrl);
    activeAudio = audio;
    audio.onended = () => {
      if (activeAudio === audio) activeAudio = null;
      onEnd();
    };
    audio.onerror = () => {
      if (activeAudio === audio) activeAudio = null;
      speakWithBrowserFallback(
        cleanText,
        language,
        onPlaying,
        onEnd,
        onError || onEnd
      );
    };
    await audio.play();
    onPlaying();
  } catch {
    // Autoplay/play rejection fallback to Web Speech
    speakWithBrowserFallback(
      cleanText,
      language,
      onPlaying,
      onEnd,
      onError || onEnd
    );
  }
}
