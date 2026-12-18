# VisualLearn Agent Log

## Checkpoint 1 — Plan Approval
- **Human request:** Provided `VisualLearn-agent-brief.md`, confirmed hackathon started, asked for plan + assumptions + questions first.
- **Agent action:** Presented 10-step MVP-first plan, assumptions, risks, and 3 questions (folder location, logo filename/rights, deployment choice).
- **Human decision:** Approved plan; chose recommended workspace root (`c:\Users\hp\Desktop\websites folder\visualearn`), confirmed using `logo.jpg`, chose Vercel deployment.

## Task 1 — Scaffold Next.js + TypeScript & Env Setup
- **Prerequisites verified:** `node v24.10.0`, `npm 11.21.3`, `git 2.51.0.windows.2`.
- **Action:** Temporarily moved `logo.jpg` out to scaffold into `.` cleanly with `create-next-app` (`--ts --eslint --app --no-tailwind --no-src-dir --import-alias "@/*" --use-npm --no-react-compiler --yes`), moved original logo to `assets/logo-original.jpg` (gitignored), created `.env.local` (gitignored) and `.env.example`, updated `.gitignore` (`.env*`, `!.env.example`, `VisualLearn-agent-brief.md`, `assets/logo-original.jpg`), checked package versions via `npm view` (`@google/genai@3.11.1`, `zod@4.6.7`, `sharp@0.35.6`, `vitest@5.1.2`, `@vitest/coverage-v8@5.1.2`, `potrace@2.1.8`).
- **Install notes:** Initial `create-next-app` `npm install` hit network `ECONNRESET`; completed base install with retry flags (`335 packages`), upgraded `@types/node` to `^24` to satisfy `vitest@5.1.2` peer dependency, and installed all dependencies (`110 packages`). Added `typecheck` and `test` scripts in `package.json`.
## Task 2 — Gemini API & Model Verification
- **Command:** `GET https://generativelanguage.googleapis.com/v1beta/models` (with `x-goog-api-key` from `.env.local`).
- **Result:** HTTP 200 OK. Confirmed both `gemini-3.8-flash` (primary) and `gemini-3.5-flash-lite` (fallback) exist and support `generateContent`. Logged in `docs/api-check.md` (no secrets).

## Task 3 — Logo Tracing & Approval (Section 19)
- **Action:** Kept `assets/logo-original.jpg` untouched and gitignored (`736x552`). Cropped tightly to the central open-book mark (`215, 225, 306x102`) to exclude the bottom-right watermark, upscaled 4x with `sharp`, and traced both the main bars and the 3 page-fold shadow accents using `potrace` (`alphaMax: 0.65`, `optTolerance: 0.15`). Rendered side-by-side comparison at `logo-comparison.png`.
- **Human decision:** Jumah reviewed `logo-comparison.png` and approved the traced mark ("traced mark looks good").

## Tasks 11, 12, 13 & 19 — Brand Tokens, Icons, OG Image, and SEO
- **Action:** Saved `public/logo-mark.svg`, `components/Logo.tsx` (`<Logo />` + `<Wordmark />`), `public/favicon.svg`, `public/site.webmanifest`, generated `public/favicon.ico`, `public/apple-touch-icon.png`, `public/icon-192.png`, `public/icon-512.png` via `sharp`. Added `app/opengraph-image.tsx`, `app/sitemap.ts`, `app/robots.ts`, `Lexend`/`Nunito` fonts + Metadata/JSON-LD in `app/layout.tsx`, and brand/motion/print CSS variables in `app/globals.css`. Removed default Next.js placeholder SVGs.

## Task 3 — `/api/cards`, Quote Validation, Rate Limit & Unit Tests
- **Action:** Created `lib/constants.ts` (levels, 14 NERDC subjects, 3 sample notes, offline Road Safety sample cards), `lib/validate.ts` (Zod schemas, case-insensitive/whitespace-normalized `quoteExistsInNote`, `validateAndFilterCards` capping at 8 and requiring >=2 grounded cards), `lib/rateLimit.ts` (10 req/min/IP), `lib/prompts.ts` (prompt-injection boundary), `lib/gemini.ts` (`gemini-3.8-flash` primary with 1s/2s/4s 429 backoff + `gemini-3.5-flash-lite` fallback), `app/api/cards/route.ts`, and `tests/validate.test.ts` (7 unit tests).
- **Testing:** Ran `npm test` (7/7 passed) and `npm run typecheck` (caught `LayoutProps` in `app/layout.tsx`, fixed to `React.ReactNode`).
