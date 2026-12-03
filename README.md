# A Little Date for Us ♡

A personal, interactive website that invites someone on a romantic dinner date,
and quietly turns into a birthday surprise on **16 December 2026**.

Built with Next.js 14 (App Router) · TypeScript · Tailwind CSS · Framer Motion · Lucide.

## The journey

**Before the birthday date → Invitation mode**

1. **Secret code**: the invitation starts locked.
2. **Envelope**, then a short **story** (3 chapters with a stamp, a U-turn and a button that plays hard to get) ending with a drive-off into the real questions.
3. **The date**: accept the suggested day or pick another in the calendar.
4. **Dinner as a tournament**: 8 dishes, 7 head-to-head duels. The winner and runner-up are her answer, and every duel is recorded.
5. **Where should tonight happen?**: a little map; tapping a destination drives the car there.
6. **Anything else I should know?**: four optional fields.
7. **Make it official**: rate the driver (stars) and sign with a finger or mouse.
8. **Confirmation**: a boarding-pass style ticket (download as PNG, or add to calendar), a countdown, and her message.

Her answers are saved in `localStorage` and emailed to you quietly; when she returns she lands on her ticket.

**On / after the birthday date → Birthday mode** (a different, warm "dusk" world)

1. "Today is not just another day..." → "Today is YOUR day! ♡"
2. The cake with flickering candles, glow, floating particles
3. The birthday card (message editable in config)
4. Make a wish: blow out the candles with the button **or** the microphone (optional, falls back gracefully) → flames go out with smoke, confetti + fireworks
5. "One more thing..." → final message → "With love, always. ♡"

## Secret code, story and "first instinct"

- **Secret code**: the invitation starts locked. Change `access.codes` (and `access.hint`) in `src/config/site.ts`. It's a playful gate, not real security.
- **Story**: three short chapters in `src/config/story.ts` (stamp, car U-turn, button that dodges / reacts), then a "seatbelt on" drive-off into the real questions.
- **Driver replies**: every food and mood has a `reaction` line in `site.ts`.
- **First instinct**: the page tells her she only gets one go, and her answers are locked after sending. Behind the scenes her *first* taps and first "Next" choices are recorded once and never overwritten, and are included in the email next to her final answers. This works per browser: another device or cleared browser data counts as a fresh start.
- **Host view**: open the site with `?key=<preview.key>` to see email status and an edit button.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
```

## Edit everything in two files

| File | What's in it |
| --- | --- |
| `src/config/site.ts` | Invitation date, **birthday date**, timezone, date-picker limit, preview key, all invitation copy, food list, atmosphere list, calendar event settings |
| `src/config/birthday.ts` | Every line of the birthday experience, including the card message (each string in `paragraphs` is a paragraph) |

### How the date switching works

- "Today" is computed in `siteConfig.timezone` (`Asia/Ho_Chi_Minh`) with `Intl`, not from the visitor's device timezone, so it flips at midnight in Vietnam wherever she is.
- `today >= birthdayDate` → birthday mode. Anything earlier → invitation. It is re-evaluated on every load and when the tab regains focus, so it never depends on session state, and later revisits still show the birthday.
- The birthday code and every birthday message live in a separately lazy-loaded chunk, so nothing birthday-related is downloaded or rendered before the day. The page title and metadata don't hint at it either.

> Honest caveat: this is a front-end-only site, so someone who changes their device clock/timezone, or reads the JS bundle, could see the birthday. For a surprise for one person that is a reasonable trade-off; if you ever need real secrecy, serve the birthday content from a server route that checks the date.

### Testing the birthday before the day

Set a private key in `siteConfig.preview.key`, then open:

```
https://your-site.vercel.app/?preview=birthday&key=YOUR_KEY
https://your-site.vercel.app/?preview=invitation&key=YOUR_KEY
```

Before sending her the link, change the key to something only you know, or set `preview.enabled` to `false`.

To reset your own saved answers while testing: DevTools → Application → Local Storage → delete `a-little-date-for-us:v1` (or bump the key in config).

## Project structure

```
src/
  app/                 layout (fonts, metadata) · page · global styles
  config/              site.ts · birthday.ts          ← edit these
  lib/                 date.ts · mode.ts · storage.ts · ics.ts · types.ts
  hooks/               useExperienceMode · useBlowDetector (microphone)
  components/
    ExperienceSwitcher.tsx   chooses invitation vs birthday
    ui/                      Button · StepFrame · FloatingHearts · HeartBurst · Loader
    invitation/              Envelope · DateStep · Calendar · FoodStep · AtmosphereStep · ExtraStep · Confirmation
    birthday/                BirthdayExperience · Cake (SVG) · Celebration (confetti + fireworks canvas)
```

## Design system

Cream `#F1E9DD` · Milk coffee `#D8C4AD` · Mocha `#514034` · Caramel `#A77B55` · Champagne `#E9D6BD` · Muted `#8C7968`.
Headings: Cormorant Garamond. Body: Manrope. Colours/fonts are defined in `tailwind.config.ts`.

## Accessibility & performance

- Respects `prefers-reduced-motion` (ambient particles and canvas show are disabled; transitions shortened).
- Semantic buttons, `aria-pressed` / `role="radio"` states, live regions, visible focus rings, 44px+ touch targets.
- The confetti/fireworks canvas only runs while particles exist (DPR capped at 2, particle cap 520).
- Failures are handled softly: blocked `localStorage`, denied microphone, and unavailable clipboard each show a friendly message instead of breaking.

## Deploy to GitHub Pages

The repo includes `.github/workflows/deploy.yml` (static export, base path `/danh-cho-em`).

1. On GitHub: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
2. Push to `main` (or run the workflow manually in the **Actions** tab).
3. The site goes live at `https://passion-infinity.github.io/danh-cho-em/`.

If you rename the repo, update `repo` in `next.config.mjs`.

## Deploy to Vercel

1. Push this repository to GitHub.
2. Go to <https://vercel.com/new>, **Import** the repository.
3. Framework preset is detected as **Next.js**. Leave the build settings as they are (`npm run build`).
4. Click **Deploy**. Every push to the main branch redeploys automatically.
5. Optional: add a custom domain under *Project → Settings → Domains*.

Or with the CLI: `npm i -g vercel && vercel --prod`.

No environment variables are needed. Answers are stored in the visitor's browser (`localStorage`). To receive her answers on your side, add an API route / form service later and call it from `submit()` in `src/components/invitation/InvitationExperience.tsx`.
