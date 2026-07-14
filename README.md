# Diet Builder — Web

React + Vite + TypeScript + Tailwind frontend for Diet Builder. Talks to the
[diet-app-api](../diet-app-api) backend, proxied under `/api` in dev.

## Setup

```
npm install
npm run dev
```

Runs on http://localhost:5173, proxying `/api/*` to `http://localhost:8080`
(the `diet-app-api` dev server — see that repo for setup).

## Structure

- `src/pages/` — one file per route (Today, Meals, Products, Week Template,
  Settings, Login)
- `src/lib/api.ts` — thin fetch wrapper for calling the API, with cookies
  included for session auth
- `src/App.tsx` — layout + route table

Pages are currently stubs (static UI, no data wired up) — see
[diet-app-api](../diet-app-api) for the schema and route shape they'll bind
to. Design/mechanics reference: [diet-app-mvp-spec.md](../diet-app-api/diet-app-mvp-spec.md).
