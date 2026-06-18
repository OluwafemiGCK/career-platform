# Career Guidance Platform — Nigeria

A React + Vite web app that matches Nigerian undergraduates, fresh graduates,
and job seekers to careers, courses, scholarships, and live job listings
based on their skills, interests, education, and the current labour market.

## What's included in this version

- **35 careers** spanning Technology, Engineering, Finance/Business, Law,
  Agriculture/Environment, Healthcare, Education, Media/Creative, Sciences,
  Logistics/Trades, Government/Social Sciences, and Hospitality — covering
  most common Nigerian undergraduate degree programmes.
- **Richer profile form**: skills, education, interests (28 options),
  experience level, NYSC status, preferred state (36 states + FCT), and
  salary expectation.
- **Location-aware job search links**: job board deep-links (MyJobMag,
  Jobberman, Indeed, LinkedIn, HotNigerianJobs) are filtered by the user's
  preferred state where supported.
- **Salary-aware matching**: the scoring engine considers whether a career's
  entry-level salary range overlaps with the user's stated expectation.

## Run locally

```bash
npm install
npm run dev
```

Open the URL shown (usually http://localhost:5173).

## Build for production

```bash
npm run build
npm run preview   # test the production build locally
```

## Deploy to Vercel (free)

1. Push this folder to a GitHub repo.
2. Go to vercel.com → "Add New Project" → import the repo.
3. Framework preset: **Vite** (auto-detected). Build command `npm run build`,
   output directory `dist` — Vercel detects these automatically.
4. Deploy. You'll get a public URL like `career-guidance.vercel.app`.

`vercel.json` is already included so client-side routing (React Router)
works correctly on refresh/deep links.

## How "current job listings" work (Phase 1)

Rather than storing scraped job postings (which go stale within days),
each career detail page has buttons that deep-link to **live searches** on:
- MyJobMag
- Jobberman
- Indeed Nigeria
- LinkedIn
- HotNigerianJobs

These are always current because the user lands on a live search results
page at click-time. Zero scraping, zero maintenance.

See `src/lib/jobBoards.js` to add/remove boards or change the search query
format per career (`jobSearchSlug` field in `src/data/careers.js`).

## Project structure

```
src/
  data/
    careers.js        — career definitions (skills, salary, courses, etc.)
    opportunities.js   — scholarships & internship programmes
  lib/
    matchEngine.js     — scoring algorithm that ranks careers per user profile
    jobBoards.js       — builds live job-search deep-links
  components/
    Chip.jsx           — toggle button used in the profile form
    Section.jsx        — labeled content section wrapper
  pages/
    ProfilePage.jsx     — user enters skills/interests/education ("/")
    ResultsPage.jsx     — ranked career matches ("/results")
    CareerDetailPage.jsx — full career detail + job links ("/career/:id")
  theme.js             — color palette / design tokens
  App.jsx              — routes
  main.jsx             — entry point
```

## Roadmap (Phase 2+)

1. **Expand the dataset** — add more careers per sector; refresh salary and
   demand data quarterly. `src/data/careers.js` is plain JS, easy to edit.
2. **Supabase backend** — move careers/opportunities into a Postgres database
   (Supabase free tier) so you can update content without redeploying.
3. **Scraper via GitHub Actions** — a scheduled (e.g. daily) GitHub Actions
   workflow scrapes/aggregates listings from job boards into Supabase. The
   frontend then reads live listings directly instead of (or alongside) the
   deep-links. This avoids needing an always-on server.
4. **LLM-based matching** — replace/augment `matchEngine.js` with an
   Anthropic API call for richer, free-text reasoning about fit.
5. **User accounts** — save profiles, track applications, bookmark careers.
6. **Localization** — Pidgin/Hausa/Yoruba/Igbo support.

## Design notes

Palette ("Pathway" theme): warm paper background, deep indigo-night text,
naira-green for growth/positive signals, and an "ember" orange (inspired by
Lagos transit route boards) for calls to action. See `src/theme.js`.
