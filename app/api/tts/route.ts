import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { LOCALES, type Locale } from "@/lib/i18n";
import { checkRateLimit } from "@/lib/rateLimit";

export const runtime = "nodejs";

const PRIMARY_TTS_MODEL = "gemini-3.8-flash-lite-tts";
const FALLBACK_TTS_MODEL = "gemini-3.8-flash-tts";
const NAIJALINGO_TTS_URL = "https://api.9jalingo.org/v1/audio/speech";
const NAIJALINGO_VOICE: Partial<Record<Locale, string>> = {
  yo: "adeola_yo",
  ig: "adaeze_ig",
  ha: "aisha_ha",
};

const TtsRequestSchema = z.object({
  text: z.string().trim().min(1).max(600),
  language: z.enum(LOCALES).default("en"),
});

const LANG_SPEECH_PROMPT: Record<Locale, string> = {
  en: "Speak warmly and clearly in Nigerian English at a steady teaching pace",
  yo: "Speak warmly and clearly in natural Yorùbá with proper Yorùbá tones and pronunciation",
  ig: "Speak warmly and clearly in natural Igbo with proper Igbo tones and pronunciation",
  ha: "Speak warmly and clearly in natural Hausa with proper Hausa pronunciation",
};

interface CachedAudio {
  bytes: Uint8Array;
  mimeType: string;
  provider: "9jalingo" | "gemini";
}

const ttsCache = new Map<string, CachedAudio>();

function getClientIp(req: NextRequest): string {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0]?.trim() || "unknown";
  }
  return req.headers.get("x-real-ip") || "local";
}

function wrapPcm16AsWav(pcm: Uint8Array, sampleRate = 24000, channels = 1): Uint8Array {
  const byteRate = sampleRate * channels * 2;
  const blockAlign = channels * 2;
  const header = new ArrayBuffer(44);
  const view = new DataView(header);

  const writeAscii = (offset: number, str: string) => {
    for (let i = 0; i < str.length; i++) {
      view.setUint8(offset + i, str.charCodeAt(i));
    }
  };

  writeAscii(0, "RIFF");
  view.setUint32(4, 36 + pcm.byteLength, true);
  writeAscii(8, "WAVE");
  writeAscii(12, "fmt ");
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true); // PCM
  view.setUint16(22, channels, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, byteRate, true);
  view.setUint16(32, blockAlign, true);
  view.setUint16(34, 16, true);
  writeAscii(36, "data");
  view.setUint32(40, pcm.byteLength, true);

  const out = new Uint8Array(44 + pcm.byteLength);
  out.set(new Uint8Array(header), 0);
  out.set(pcm, 44);
  return out;
}

async function requestNaijaLingoTts(
  apiKey: string,
  text: string,
  language: Locale
): Promise<CachedAudio> {
  const voice = NAIJALINGO_VOICE[language];
  if (!voice) {
    throw new Error(`No 9jaLingo voice configured for ${language}.`);
  }

  const res = await fetch(NAIJALINGO_TTS_URL, {
    method: "POST",
    headers: {
      "X-API-Key": apiKey,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      input: text,
      voice,
      lang: language,
      response_format: "wav",
    }),
    signal: AbortSignal.timeout(15000),
  });

  if (!res.ok) {
    const errText = await res.text().catch(() => "");
    throw new Error(`9jaLingo TTS HTTP ${res.status}: ${errText.slice(0, 140)}`);
  }

  const bytes = new Uint8Array(await res.arrayBuffer());
  if (bytes.byteLength <= 44) {
    throw new Error("9jaLingo TTS returned empty audio.");
  }

  return {
    bytes,
    mimeType: res.headers.get("content-type") || "audio/wav",
    provider: "9jalingo",
  };
}

async function requestGeminiTts(
  apiKey: string,
  model: string,
  text: string,
  language: Locale
): Promise<CachedAudio> {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`;
  const prompt = `${LANG_SPEECH_PROMPT[language]}:\n${text}`;

  const res = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-goog-api-key": apiKey,
    },
    body: JSON.stringify({
      contents: [{ role: "user", parts: [{ text: prompt }] }],
      generationConfig: {
        responseModalities: ["AUDIO"],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: { voiceName: "Kore" },
          },
        },
      },
    }),
    signal: AbortSignal.timeout(14000),
  });

  if (!res.ok) {
    const errText = await res.text().catch(() => "");
    throw new Error(`TTS HTTP ${res.status}: ${errText.slice(0, 140)}`);
  }

  const data = (await res.json()) as {
    candidates?: Array<{
      content?: {
        parts?: Array<{
          inlineData?: { mimeType?: string; data?: string };
        }>;
      };
    }>;
  };

  const inline = data.candidates?.[0]?.content?.parts?.find((p) => p.inlineData?.data)?.inlineData;
  if (!inline?.data) {
    throw new Error("TTS response contained no audio.");
  }

  const rawBytes = new Uint8Array(Buffer.from(inline.data, "base64"));
  const mime = (inline.mimeType || "audio/wav").toLowerCase();

  if (mime.includes("wav")) {
    return { bytes: rawBytes, mimeType: "audio/wav", provider: "gemini" };
  }
  if (mime.includes("l16") || mime.includes("pcm")) {
    const rateMatch = mime.match(/rate=(\d+)/);
    const rate = rateMatch ? Number(rateMatch[1]) : 24000;
    return { bytes: wrapPcm16AsWav(rawBytes, rate), mimeType: "audio/wav", provider: "gemini" };
  }

  return { bytes: rawBytes, mimeType: inline.mimeType || "audio/wav", provider: "gemini" };
}

export async function POST(req: NextRequest) {
  const ip = getClientIp(req);
  const limit = checkRateLimit(`tts:${ip}`, 30, 60_000);
  if (!limit.allowed) {
    return NextResponse.json(
      { error: `Too many voice requests. Wait ${limit.retryAfterSeconds}s.` },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const parsed = TtsRequestSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Please provide text to read aloud." }, { status: 400 });
  }

  const { text, language } = parsed.data;
  const cacheKey = `${language}:${text}`;
  const cached = ttsCache.get(cacheKey);
  if (cached) {
    return new NextResponse(Buffer.from(cached.bytes), {
      status: 200,
      headers: {
        "Content-Type": cached.mimeType,
        "Cache-Control": "private, max-age=3600",
        "X-TTS-Provider": cached.provider,
      },
    });
  }

  const naijaLingoKey = process.env.NAIJALINGO_API_KEY?.trim();
  const geminiKey = process.env.GEMINI_API_KEY?.trim();
  if (!geminiKey && !(NAIJALINGO_VOICE[language] && naijaLingoKey)) {
    return NextResponse.json({ error: "TTS unavailable: key missing." }, { status: 500 });
  }

  try {
    let audio: CachedAudio | undefined;
    if (NAIJALINGO_VOICE[language] && naijaLingoKey) {
      try {
        audio = await requestNaijaLingoTts(naijaLingoKey, text, language);
      } catch {
        // Fall through to Gemini TTS fallback if available
      }
    }

    if (!audio) {
      if (!geminiKey) {
        return NextResponse.json({ error: "TTS unavailable: fallback key missing." }, { status: 500 });
      }
      try {
        audio = await requestGeminiTts(geminiKey, PRIMARY_TTS_MODEL, text, language);
      } catch {
        audio = await requestGeminiTts(geminiKey, FALLBACK_TTS_MODEL, text, language);
      }
    }

    if (ttsCache.size >= 40) {
      const oldestKey = ttsCache.keys().next().value;
      if (oldestKey) ttsCache.delete(oldestKey);
    }
    ttsCache.set(cacheKey, audio);

    return new NextResponse(Buffer.from(audio.bytes), {
      status: 200,
      headers: {
        "Content-Type": audio.mimeType,
        "Cache-Control": "private, max-age=3600",
        "X-TTS-Provider": audio.provider,
      },
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Could not generate voice audio.";
    return NextResponse.json({ error: message }, { status: 503 });
  }
}
