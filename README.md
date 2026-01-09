
# CashCrash
Neo‑brutalist personal finance dashboard — track spending, set a budget, and get loud alerts when you drift.

## Features
- Add / delete expenses with LocalStorage persistence
- Budget tracking with brutal warning banners ($70%+$) and over‑budget alerts
- "Clear all" recent expenses with undo via toast
- Category + monthly breakdown charts (Chart.js)
- Money burn‑rate indicator (spend pace vs time passed)
- Dark mode toggle (Sun/Moon)
- Neo‑brutalist UI: thick borders, hard shadows, punchy motion

## Tech stack
- React + Vite
- Tailwind CSS (custom theme)
- Zustand (state) + LocalStorage (persistence)
- Framer Motion (micro‑interactions)
- Chart.js + react-chartjs-2 (charts)
- Lucide (icons)

## Run locally
Prereqs: Node.js (LTS recommended)

```powershell
npm install
npm run dev
```

Build and preview:
```powershell
npm run build
npm run preview
```

## Future improvements
- Edit expense flow (inline edit + validation)
- Import/export (CSV) and backups
- Filters: date range, category, search
- Better chart theming for dark mode (ticks/labels/tooltips)
- More insights: recurring spend detection, monthly goals, anomaly alerts

Made with 💖 by Prashant A.