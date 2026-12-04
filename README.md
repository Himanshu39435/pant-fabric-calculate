# Pant Fabric Calculator
Frontend-only React + Vite + Tailwind app. Data is stored in LocalStorage. Auth is demo-only (not secure).
```
npm install && npm run dev     # develop
npm test                       # calculation tests
npm run build                  # outputs dist/
```
Vercel: import the repo (Framework: Vite, build `npm run build`, output `dist`). Netlify: same build command, publish dir `dist` (netlify.toml included).
First launch shows Owner setup. Settings > Load sample data adds employees `ramesh` / `sunil` (password `demo123`).
