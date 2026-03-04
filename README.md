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

## Happy-path flow (interactive)

1. **Step 1 — Input**  
   User enters flight number, home address (ZIP), and departure date. SFO only. “Search by route” is hidden.

2. **Step 2 — Flight confirmation**  
   App fetches the matching flight (mock/cached or AeroDataBox when `AERODATABOX_API_KEY` is set). First match is auto-selected; user can edit and re-search.

3. **Step 3 — Preferences**  
   Transport fixed to Uber/Lyft, risk fixed to “Just Right.” Optional baggage/children toggles (cosmetic). **“Lock In My Departure Time”** calls the backend.

4. **Result panel**  
   Shows **“Leave at 6:12 AM”** (or computed time) with a confidence badge, then three cards:
   - **Home → Curb** (traffic + pickup buffer) — e.g. “Google Routes · updated 4:05 PM”
   - **Curb → TSA** (bag drop + TSA wait) — e.g. “MyTSA · updated 4:10 PM”
   - **TSA → Gate** (walking time) — “SFO terminal data”

## Backend API (Vercel serverless)

- **`GET /api/flights?number=UA542&date=YYYY-MM-DD`** — Returns matching flights for the demo (SFO). Use `AERODATABOX_API_KEY` for live data.
- **`POST /api/departure`** — Body: `{ flightNumber, homeZip, date, departureTime? }`. Calls traffic (Mapbox with `MAPBOX_ACCESS_TOKEN` or fallback), TSA (MyTSA-style feed or fallback), and returns leave-by time + three segments with source attribution. Fallbacks keep the demo working if a feed fails.

For **local dev with API**, run `vercel dev` so both the Vite app and `/api` routes run. On Vercel, the same repo serves the app and the API.

## Features

- **Fixed 375px container** — Centered phone-style viewport; touch-optimized (min 44×44px).
- **Wizard** — Step 1 → 2 → 3 → result; start over from result.
- **Source attribution** — Each journey segment shows where the number came from and “updated X”.
- **Mobile meta tags** — Viewport, `apple-mobile-web-app-capable`, status bar style, `apple-touch-icon` (see `index.html`).

## Tech stack

- React 19, TypeScript, Vite 5, Tailwind CSS 3, Framer Motion
- Vercel serverless: `api/flights.ts`, `api/departure.ts` (optional AeroDataBox, Mapbox, MyTSA; fallbacks for demo)
