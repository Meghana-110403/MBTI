# Compass — MBTI Personality Test (React + Tailwind)

A fully frontend, no-backend MBTI-style personality test. Answers are scored in
the browser, and the results report downloads straight to the user's system as
a PDF (via `jspdf`) — nothing is ever sent to a server.

## Stack
- React 18 + Vite
- Tailwind CSS
- jsPDF (client-side PDF generation)

## Getting started

```bash
npm install
npm run dev
```

Open the printed local URL (usually `http://localhost:5173`).

## Build for production

```bash
npm run build
npm run preview   # optional: preview the production build locally
```

The production build is written to `dist/` — deploy that folder to any static
host (Vercel, Netlify, GitHub Pages, S3, etc.).

## Project structure

```
src/
  data/
    questions.js    # 28-question bank + axis metadata
    types.js        # written readings for all 16 MBTI types
  utils/
    scoring.js       # turns answers into a 4-letter type + axis strengths
    generatePDF.js    # builds and downloads the PDF report (jsPDF)
  components/
    Landing.jsx       # intro screen
    Quiz.jsx           # one-question-at-a-time flow with progress needle
    Loading.jsx        # brief "analyzing" transition
    Results.jsx        # full report UI + "Download PDF report" button
    RadarChart.jsx      # SVG radar chart of the four axes
    Compass.jsx          # animated compass hero graphic
  App.jsx              # view state machine wiring it all together
```

## How scoring works

Each question leans toward one letter of its axis (E, I, S, N, T, F, J, or P).
Users answer on a 5-point agree/disagree scale (-2 to +2). Per axis, agreeing
with a statement that leans toward the axis's "primary" letter (E, S, T, or J)
adds to that letter's score; agreeing with a statement leaning the other way
subtracts from it. Whichever letter ends up ahead wins that axis, and the
margin becomes the "preference strength" percentage shown in the report.

## Customizing

- **Add/edit questions** — `src/data/questions.js`
- **Edit the 16 type write-ups** — `src/data/types.js`
- **Change the PDF layout** — `src/utils/generatePDF.js`
- **Retheme colors/fonts** — `tailwind.config.js` (colors, fontFamily) and the
  Google Fonts `<link>` in `index.html`

## Note

This app is a self-reflection tool inspired by the Myers-Briggs framework. It
isn't a clinically validated psychometric instrument — the in-app copy makes
that clear to users as well.
