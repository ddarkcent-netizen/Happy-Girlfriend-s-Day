# Happy Girlfriend's Day 💗

A cinematic, premium one-page love-story site built with Next.js 15,
TypeScript, Tailwind CSS, and Framer Motion.

## Run it locally

You'll need [Node.js 18.18+](https://nodejs.org).

```bash
npm install
npm run dev
```

Then open http://localhost:3000

## Make it yours — one file to edit

Everything you'd want to personalize lives in **`data/content.ts`**:

- Her name, the headline, and subtitle
- Photo gallery (drop images into `public/photos`)
- Videos (drop `.mp4` files into `public/videos`)
- The song for the music player (drop an `.mp3` into `public/audio`)
- Every "Our Journey" timeline event
- The love letter text
- The "Reasons I Love You" cards
- The secret surprise message
- The final "I Love You" ending text
- The footer line
- The 4 color themes (Pink, Rose, Dark Purple, Romantic Red)

You never need to touch component code to update content — just edit
that one file.

### Adding your own photos & videos

1. Put image files in `public/photos/` (jpg/png/webp all work).
2. Put video files in `public/videos/`.
3. Put your song in `public/audio/`.
4. Reference them in `data/content.ts` as `/photos/yourfile.jpg`,
   `/videos/yourfile.mp4`, `/audio/yourfile.mp3`. Full `https://` image
   URLs also work for photos.

The placeholder photos included are soft gradient blush/lavender
tiles so the gallery looks great even before you swap in real photos.

## Deploying

The easiest option is [Vercel](https://vercel.com) — connect the repo
(or drag-and-drop the folder in their dashboard) and it deploys in
about a minute, giving you a shareable link. Netlify also works.

## What's inside

- **Hero** — fullscreen cinematic opener with animated gradient,
  floating hearts, sparkles, and particles
- **Gallery** — masonry photo grid with glow-on-hover and a full
  keyboard/swipe-friendly lightbox
- **Video Memories** — hover-to-preview video cards with a fullscreen
  player
- **Our Journey** — a scroll-animated vertical timeline with a glowing
  progress thread
- **Love Letter** — typewriter-animated letter in a glass card
- **Reasons I Love You** — animated reasons grid
- **Secret Surprise** — a button that triggers confetti + a heart
  explosion and reveals a hidden message
- **Ending** — cinematic closing scene with stars and floating hearts
- Floating music player, 4-theme switcher, custom cursor with
  sparkle trail, scroll progress bar, and a heart-shaped loading
  screen — all built in

Enjoy building it — and Happy Girlfriend's Day. 🌸
