# Hyrebase prototype — deploy guide

This is a ready-to-run Vite + React project containing the Hyrebase prototype.

## Fastest option — Vercel (no install, no command line, ~2 minutes)

1. Go to https://vercel.com and sign up free (GitHub, Google, or email).
2. Click "Add New" → "Project" → "Deploy without Git" (or drag-and-drop the whole `hyrebase-deploy` folder onto the upload area if offered).
3. If it asks for a framework preset, choose **Vite**.
4. Click Deploy. In under a minute you'll get a live URL like `hyrebase-xyz.vercel.app` you can share with anyone.

## Alternative — Netlify Drop (even simpler, but build it first)

1. Run these two commands on your own computer (requires Node.js installed — https://nodejs.org):
   ```
   npm install
   npm run build
   ```
   This creates a `dist` folder.
2. Go to https://app.netlify.com/drop and drag the `dist` folder onto the page.
3. You'll get an instant public URL — no account required for a quick test link (create a free account to keep it permanently).

## Running it locally first (optional, to preview before deploying)

```
npm install
npm run dev
```
Then open the local URL it prints (usually http://localhost:5173).

## What's inside

- `src/App.jsx` — the full Hyrebase prototype (landing page, candidate dashboard, employer dashboard, brand switcher, salary tools, ATS, subscription plans)
- `src/main.jsx` — React entry point
- `index.html` — page shell
- `package.json` / `vite.config.js` — build configuration

## Notes

- This is a frontend-only prototype. There's no real backend, database, or payment processing — all data (jobs, applications, salary figures) is illustrative and resets on page reload.
- To make this a real production product, you'd next need: a backend (user accounts, job storage, real payments via Razorpay/Stripe), and real job board data (see earlier conversation about API partnerships and aggregators).
