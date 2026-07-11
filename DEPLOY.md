# Deploying to Vercel

This project is a standard Next.js 14 app — Vercel deploys it with **zero configuration**. Pick either path.

## Option A — Vercel CLI (fastest, ~1 min)

```bash
cd nextjs-portfolio
npm install
npx vercel          # first run: log in + accept the defaults
npx vercel --prod   # promote to your live production URL
```

The CLI prints your live link (e.g. `https://video-portfolio-xxxx.vercel.app`) when it finishes.

## Option B — GitHub + Vercel dashboard

1. Push this folder to a new GitHub repo.
2. Go to https://vercel.com/new and **Import** that repo.
3. Framework preset auto-detects **Next.js** — click **Deploy**.
4. Vercel gives you the live URL and redeploys on every push.

## What's included

- All 8 trailers are pre-bundled as self-contained files in `public/` and load at their routes (e.g. `/bloom-spot.html`). No build step needed for them.
- Thumbnails live in `public/`; content is in `app/data.js`.
- Dark mode, responsive layout, and every project card links to its trailer.

## Notes
- Nothing here needs environment variables or a database.
- To change any project, edit `app/data.js` and redeploy.
