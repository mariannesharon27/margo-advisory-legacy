# Margo Advisory — Client Portal

A React rebuild of the Margo Advisory client enquiry portal, originally generated in Google AI Studio. Same UI, real source you can edit, deployable as a fully static site.

## Stack

| | |
|---|---|
| Framework | React 19 + TypeScript, built with Vite |
| Styling | Tailwind CSS v4 (CSS-first `@theme`, no `tailwind.config.js`) |
| Animation | framer-motion |
| Icons | lucide-react |
| Data | Firestore via the browser SDK — **no backend server** |
| Hosting | GitHub Pages |

## Running it

```bash
npm install
npm run dev
```

With no `.env.local`, the app runs in **local mode**: submissions go to `localStorage`, so the whole thing — including the Advisor Desk — is usable offline with nothing to configure.

## Layout

```
src/
  App.tsx                    shell, tab switching, survey-only detection
  types.ts                   SurveyData / Lead
  lib/
    leadStore.ts             LeadStore interface + Firestore and local adapters
    firebase.ts              lazy Firebase init (kept out of the initial chunk)
    validation.ts            field rules, age calc, section gating, progress
    options.ts               dropdown / chip option lists
  components/
    Header.tsx  Footer.tsx  TrustBar.tsx  Logo.tsx
    survey/                  SurveyForm, AdvisorCard, MilestoneNav, ui primitives
    console/                 AdvisorConsole (Google sign-in + lead table)
```

**All data access goes through `LeadStore`** (`src/lib/leadStore.ts`). Swapping Firestore for an API, a Google Sheet, or Formspree means writing one new adapter and changing the last line of that file — no component touches the network directly.

## Wiring up Firestore

1. Create a Firebase project and a **Firestore** database.
2. Enable **Google** as a sign-in provider under Authentication.
3. `cp .env.example .env.local` and fill in the config from Project Settings.
4. Set `VITE_ADVISOR_EMAIL` and change the matching address in `firestore.rules`.
5. Deploy the rules: `firebase deploy --only firestore:rules`.

The `VITE_FIREBASE_*` values are public — they ship in the bundle, as in every Firebase web app. Security comes from `firestore.rules`, not from hiding them.

### What the rules enforce

- **Anyone can create** a lead, but only a well-formed one: required fields present, lengths capped, email shaped like an email, and `status` forced to `New` so a submitter can't set their own triage state.
- **Only the advisor can read**, matched on a verified Google account email.
- **Updates are limited** to `status`, `isDeleted` and `advisorNotes` — the advisor triages, but can't rewrite what a client submitted.
- **No delete rule at all.** The console soft-deletes via `isDeleted`, so submissions stay auditable.

Set `VITE_RECAPTCHA_SITE_KEY` to turn on App Check, which rejects writes that don't come from your deployed origin. Recommended before you share the form publicly — an open `create` rule is otherwise a spam target.

## Deploying to GitHub Pages

Push to `main`. [.github/workflows/deploy.yml](.github/workflows/deploy.yml) builds and publishes.

One-time setup:

1. **Settings → Pages → Source: GitHub Actions**.
2. Add your `VITE_*` values under **Settings → Secrets and variables → Actions → Variables**. Skip this and the site deploys in local mode — the UI works, but nothing persists.
3. In Firebase, add `<user>.github.io` to **Authentication → Settings → Authorized domains**, or Google sign-in will be rejected.

`VITE_BASE` is set automatically to `/<repo>/`. Drop it from the workflow if you attach a custom domain.

## Survey-only mode

Any of these render the enquiry form with no navigation, for sharing a client-facing link:

```
?survey=only   ?mode=client   ?view=survey   /portal   /survey   #survey=only
```

## Fidelity

The UI was matched against the original deployment by automated pixel diff at 1440×2700 — **80 differing pixels out of 3,888,000 (0.002%)**, all font antialiasing. Header, hero, sidebar, all three form sections, trust bar and footer align exactly.

## Notes on what changed from the original

- **Auth.** The original gated the Advisor Desk behind a shared passcode, sent as a URL query parameter (`/api/leads?passcode=...`) with the hint printed next to the input. Query strings land in server logs, browser history and referrer headers, and this guards client PII. Replaced with Google sign-in restricted to one address.
- **Backend.** The original ran an Express-style API on Cloud Run. Firestore's browser SDK removes the server entirely, which is what makes static hosting possible.
- **Dead weight.** The original bundled the Firebase SDK without using it, and shipped a "Google Sheets Synchronizer" that simulated a sync rather than performing one. Neither is carried over.
