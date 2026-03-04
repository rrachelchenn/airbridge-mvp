# AirBridge MVP — Unified Precision Departure Engine

Mobile-first web app (React + Tailwind CSS) that recommends when to leave for the airport based on live-style traffic, terminal security, and a user-selectable **Confidence Tier** (99% Safety Net, 92% Sweet Spot, 75% Risk Taker).

## Run locally

```bash
npm install
npm run dev
```

Then open the URL shown (e.g. `http://localhost:5173`) in a browser or device. Use DevTools device emulation at 375px width for the intended iPhone-style layout.

## Build

```bash
npm run build
npm run preview   # serve dist/
```

## Deploy to GitHub + Vercel

See **[DEPLOY.md](./DEPLOY.md)** for step-by-step: push to a new GitHub repo and deploy on Vercel (one-click after connecting the repo).

## Features

- **Fixed 375px container** — Centered phone-style viewport; all interactive elements are touch-optimized (min 44×44px).
- **Unified ETA logic** — `calculateDeparture(baseBoardingTime, tierId, breakdown)` applies tier buffers: 99% (+45 min), 92% (+20 min), 75% (+5 min).
- **Leave Now card** — Shows recommended departure time with a short pulse animation when the tier changes (Framer Motion).
- **Confidence Tier dock** — Sticky at the bottom (“thumb zone”) with three cards; tap (i) on a card to open a bottom-sheet with tier details.
- **Journey Blueprint** — Vertical, scrollable timeline: Traffic, TSA Security, Gate Walk, and Your buffer (Total Window = T + S + W + buffer).
- **Mobile meta tags** — Viewport, `apple-mobile-web-app-capable`, status bar style, and `apple-touch-icon` (see `index.html`).

## Tech stack

- React 19, TypeScript, Vite 5
- Tailwind CSS 3, Framer Motion
- No backend; ETA inputs and “live” variance are simulated in the client.
