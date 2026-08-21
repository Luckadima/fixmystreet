# FixMyStreet React App

FixMyStreet is a global/generalized React + Vite civic-tech portfolio demo.

## Problem
Potholes, broken streetlights, illegal dumping, damaged signs, water leaks and other public-infrastructure problems are often reported inconsistently and residents may not know what happens after they complain.

## Solution
The demo allows people to:
- Browse nearby fictional infrastructure reports
- View issues on a live-style map
- Search by problem type or area
- Submit a new issue
- Receive a case number
- Track a report through Reported → Assigned → In Progress → Resolved
- Save issues to a watchlist
- View an operations dashboard for staff/contractors

## Important
All reports, locations, authorities, status updates and case data are fictional.

## Run
```bash
npm install
npm run dev
```

## Build
```bash
npm run build
```

The project already uses the safer Netlify-friendly build script:
```json
"build": "node ./node_modules/vite/bin/vite.js build"
```

## Netlify
- Base directory: blank
- Build command: `npm run build`
- Publish directory: `dist`
- Functions directory: blank
