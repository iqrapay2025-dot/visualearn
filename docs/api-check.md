# Gemini API Verification (`ListModels`)

- **Checked at:** 2026-12-18 (local hackathon session)
- **Endpoint:** `GET https://generativelanguage.googleapis.com/v1beta/models` (authenticated via `x-goog-api-key` header from `.env.local`)
- **HTTP Status:** `200 OK`

## Verified Target Models

| Role | Model ID | Display Name | Supported Methods | Input / Output Token Limits |
|---|---|---|---|---|
| Primary | `gemini-3.8-flash` | Gemini 3.8 Flash | `generateContent`, `countTokens`, `createCachedContent`, `batchGenerateContent` | 1,048,576 / 65,536 |
| Fallback | `gemini-3.5-flash-lite` | Gemini 3.5 Flash Lite | `generateContent`, `countTokens`, `createCachedContent`, `batchGenerateContent` | 1,048,576 / 65,536 |

## Other Relevant Flash / TTS Models Observed
- `gemini-3.7-flash`, `gemini-3.6-flash`, `gemini-3.5-flash`, `gemini-2.5-flash`, `gemini-2.5-flash-lite`, `gemini-flash-latest`, `gemini-flash-lite-latest`
- Optional TTS models available: `gemini-3.8-flash-tts`, `gemini-3.8-flash-lite-tts`, `gemini-2.5-flash-preview-tts`
