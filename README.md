# Video Editing Portfolio — Next.js

A clean, minimal portfolio site for Sufyan Anis, built with **Next.js 14 (App Router)** and React. Same design as the HTML version, restructured as a runnable Next.js codebase.

## Run locally

```bash
cd nextjs-portfolio
npm install
npm run dev
```

Open http://localhost:3000

## Project structure

```
nextjs-portfolio/
├── app/
│   ├── layout.js          # <html>, fonts, metadata
│   ├── page.js            # the full portfolio page
│   ├── globals.css        # resets + base styles
│   ├── data.js            # ALL content lives here — edit this
│   └── components/
│       └── Thumb.js       # video thumbnail with play button
├── public/                # put your thumbnail images here
├── package.json
└── next.config.mjs
```

## Editing your content

Everything you'll change is in **`app/data.js`** — your name, tagline, projects, services, skills and testimonials.

### Adding video thumbnails
1. Drop an image into the `public/` folder, e.g. `public/highlands.jpg`.
2. In `data.js`, set the project's `image` to `'/highlands.jpg'`.

### Linking a card to the actual video
Set the project's `href`, e.g. `href: 'https://youtube.com/watch?v=...'`. The whole card becomes a link that opens in a new tab.

## Deploy
Push to GitHub and import into [Vercel](https://vercel.com) — it deploys Next.js with zero config.
