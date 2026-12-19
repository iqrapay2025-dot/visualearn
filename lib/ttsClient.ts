import { LOCALE_META, type Locale } from "@/lib/i18n";

let sharedCtx: AudioContext | null = null;
let activeSource: AudioBufferSourceNode | null = null;
let activeAudio: HTMLAudioElement | null = null;
let activeAbort: AbortController | null = null;
let activeTimer: number | null = null;
let requestNonce = 0;

// Cache raw WAV bytes so each replay can safely copy/decode without detached buffers
const clientBytesCache = new Map<string, ArrayBuffer>();
const inflightPrefetch = new Map<string, Promise<ArrayBuffer | null>>();

function storeCachedBytes(cacheKey: string, buf: ArrayBuffer): void {
  if (clientBytesCache.size >= 30) {
    const firstKey = clientBytesCache.keys().next().value;
    if (firstKey) clientBytesCache.delete(firstKey);
  }
  clientBytesCache.set(cacheKey, buf);
}

/**
 * Quietly warms the browser audio cache for the current or upcoming card/step
 * so tapping "Read aloud" plays right away instead of waiting for synthesis.
 */
export function prefetchSpeech(text: string, language: Locale): void {
  if (typeof window === "undefined") return;
  const cleanText = text.trim().slice(0, 600);
  if (!cleanText) return;

  const cacheKey = `${language}:${cleanText}`;
  if (clientBytesCache.has(cacheKey) || inflightPrefetch.has(cacheKey)) return;

  const task = fetch("/api/tts", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text: cleanText, language }),
  })
    .then(async (res) => {
      if (!res.ok) return null;
      const buf = await res.arrayBuffer();
      storeCachedBytes(cacheKey, buf);
      return buf;
    })
    .catch(() => null)
    .finally(() => {
      inflightPrefetch.delete(cacheKey);
    });

  inflightPrefetch.set(cacheKey, task);
}

function getOrUnlockAudioContext(): AudioContext | null {
  if (typeof window === "undefined") return null;
  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext })
      .webkitAudioContext;
  if (!AudioCtx) return null;

  if (!sharedCtx) {
    sharedCtx = new AudioCtx();
  }
  if (sharedCtx.state === "suspended") {
    void sharedCtx.resume().catch(() => {});
  }
  return sharedCtx;
}

export function stopSpeaking(): void {
  requestNonce += 1;

  if (activeTimer !== null && typeof window !== "undefined") {
    window.clearTimeout(activeTimer);
    activeTimer = null;
  }

  if (activeAbort) {
    activeAbort.abort();
    activeAbort = null;
  }

  if (activeSource) {
    try {
      activeSource.onended = null;
      activeSource.stop();
      activeSource.disconnect();
    } catch {
      // Ignore already stopped source
    }
    activeSource = null;
  }

  if (activeAudio) {
    try {
      activeAudio.pause();
      activeAudio.currentTime = 0;
    } catch {
      // Ignore audio pause errors
    }
    activeAudio = null;
  }

  if (typeof window !== "undefined" && "speechSynthesis" in window) {
    window.speechSynthesis.cancel();
  }
}

function speakWithBrowserFallback(
  text: string,
  language: Locale,
  onPlaying: () => void,
  onEnd: () => void,
  onError: () => void
): void {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) {
    onError();
    return;
  }

  const synth = window.speechSynthesis;
  synth.cancel();
  synth.resume?.();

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

      utterance.onstart = () => onPlaying();
      utterance.onend = () => onEnd();
      utterance.onerror = () => onError();
      onPlaying();
      synth.speak(utterance);
    } catch {
      onError();
    }
  }, 60);
}

async function playWithAudioContext(
  ctx: AudioContext,
  wavBytes: ArrayBuffer,
  myNonce: number,
  onPlaying: () => void,
  onEnd: () => void
): Promise<boolean> {
  if (ctx.state === "suspended") {
    await ctx.resume();
  }
  const decoded = await ctx.decodeAudioData(wavBytes.slice(0));
  if (myNonce !== requestNonce) return false;

  const source = ctx.createBufferSource();
  source.buffer = decoded;

  const gainNode = ctx.createGain();
  gainNode.gain.value = 1.0;
  source.connect(gainNode);
  gainNode.connect(ctx.destination);

  activeSource = source;
  source.onended = () => {
    if (activeSource === source) {
      activeSource = null;
      onEnd();
    }
  };
  source.start(0);
  onPlaying();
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
  const myNonce = requestNonce;

  // CRITICAL: Unlock Web AudioContext synchronously inside user's click handler before async fetch
  const ctx = getOrUnlockAudioContext();

  const cacheKey = `${language}:${cleanText}`;
  let wavBytes = clientBytesCache.get(cacheKey);

  if (!wavBytes && inflightPrefetch.has(cacheKey)) {
    onLoading?.();
    const pending = await inflightPrefetch.get(cacheKey);
    if (myNonce !== requestNonce) return;
    if (pending) {
      wavBytes = pending;
    }
  }

  if (!wavBytes) {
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

      const buf = await res.arrayBuffer();
      if (myNonce !== requestNonce || controller.signal.aborted) return;
      wavBytes = buf;
      storeCachedBytes(cacheKey, wavBytes);
    } catch (err) {
      if (err instanceof DOMException && err.name === "AbortError") {
        return;
      }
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

  if (myNonce !== requestNonce) return;

  // Path 1: Unlocked AudioContext playback (reliable across async fetches on Chrome/Edge/Safari/Mobile)
  if (ctx) {
    try {
      await playWithAudioContext(ctx, wavBytes, myNonce, onPlaying, onEnd);
      return;
    } catch {
      // Fall through to HTMLAudioElement fallback
    }
  }

  // Path 2: HTMLAudioElement blob playback
  try {
    const blobUrl = URL.createObjectURL(new Blob([wavBytes], { type: "audio/wav" }));
    const audio = new Audio(blobUrl);
    activeAudio = audio;
    audio.onended = () => {
      URL.revokeObjectURL(blobUrl);
      if (activeAudio === audio) activeAudio = null;
      onEnd();
    };
    audio.onerror = () => {
      URL.revokeObjectURL(blobUrl);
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
    speakWithBrowserFallback(
      cleanText,
      language,
      onPlaying,
      onEnd,
      onError || onEnd
    );
  }
}
