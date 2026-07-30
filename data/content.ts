/**
 * ============================================================
 *  EDIT EVERYTHING HERE
 * ============================================================
 * This is the ONLY file you need to touch to make this website
 * yours. Replace names, photos, videos, music, timeline events,
 * the love letter, reasons, and colors right here.
 *
 * Photos & videos: drop files into /public/photos and
 * /public/videos, then reference them below as "/photos/1.jpg".
 * You can also use full https:// image URLs.
 * ============================================================
 */

export const site = {
  girlfriendName: "My Love",
  yourName: "Me",
  // Shown in the browser tab
  pageTitle: "Happy Girlfriend's Day",
};

export const hero = {
  headline: "Happy Girlfriend's Day",
  subtitle:
    "A little corner of the internet, built just to remind you how loved you are.",
  ctaLabel: "Begin Our Story",
};

// ---- Photo Gallery -------------------------------------------------
// width/height are only used as a hint for the masonry layout ratio.
export const gallery = [
  {
    src: "/photos/photo-1.jpg",
    alt: "Photo 1",
    caption: "ME and my Baccha💗",
  },
  {
    src: "/photos/photo-2.jpg",
    alt: "Photo 2",
    caption: "Apniii pheli trippp 🚌",
  },
  {
    src: "/photos/photo-3.png",
    alt: "Photo 3",
    caption: "Meraaa ladkaa 💪🏻",
  },
  {
    src: "/photos/photo-4.jpg",
    alt: "Photo 4",
    caption: "bs ye dekh kr baar barr pyarr hota h",
  },
  {
    src: "/photos/photo-5.jpg",
    alt: "Photo 5",
    caption: "cutie patootie😍",
  },
  {
    src: "/photos/photo-6.jpeg",
    alt: "Photo 6",
    caption: "Yrr kitnii sundrr h tuu jaanu😘🧿💗",
  },
  {
    src: "/photos/photo-7.jpeg",
    alt: "Photo 7",
    caption: "Yrrr kitniii pyarii lg rhii h😘😘😘",
  },
  {
    src: "/photos/photo-8.jpeg",
    alt: "Photo 8",
    caption: "Nazarr naa lgee mere bacche ko 🧿🧿",
  },
  {
    src: "/photos/photo-9.jpeg",
    alt: "Photo 9",
    caption: "I love you jaan💗🧿",
  },
  {
    src: "/photos/photo-10.jpeg",
    alt: "Photo 10",
    caption: "YE yaad h kb liye tha ??",
  },
  {
    src: "/photos/photo-11.png",
    alt: "Photo 11",
    caption: "Haayee ye teri aakhee<3 ",
  },
  {
    src: "/photos/photo-12.png",
    alt: "Photo 12",
    caption: "Perrfectooooo👌🏻",
  },
];

// ---- Video Memories -------------------------------------------------
export const videos = [
  {
    src: "/videos/video-1.mp4",
    poster: "/photos/photo-2.jpg",
    title: "The day i fell for you again.💗😘",
    description: "I loveee youu meri jaan meri babuu. Happpy girlfriend day baba💗",
  },
  {
    src: "/videos/video-2.mp4",
    poster: "/photos/photo-4.jpg",
    title: "The prettiest girl i have ever met",
    description: "Mera phela video jo maine edit kra tha😘.",
  },
];

// ---- Our Journey Timeline -------------------------------------------
export const timeline = [
  {
    icon: "heart",
    date: "The Beginning",
    title: "First Meeting",
    description:
      "From childhood to now, who knew the story would bring us here.",
    image: "/photos/photo-1.jpg",
  },
  {
    icon: "message-circle",
    date: "Shortly After",
    title: "First Conversation",
    description: "Hours felt like minutes. I didn't want it to end.",
  },
  {
    icon: "flower",
    date: "Our First Date",
    title: "First Online Date",
    description: "Nervous , laughter, and a feeling I trusted.",
    image: "/photos/photo-3.png",
  },
  {
    icon: "camera",
    date: "A Memory I Keep",
    title: "Favourite Memory",
    description: "The one I replay when I need to smile.",
    image: "/photos/photo-2.jpg",
  },
  {
    icon: "cake",
    date: "Your Special Day",
    title: "4-01-2008",
    description: "Celebrating the day the best person I know was born. 'baba tera koi photo nhi cake ke saat' ",
  },
  {
    icon: "globe",
    date: "Somewhere New",
    title: "Adventures",
    description: "Every place is better with you next to me.   ' pr kdrr gye hi nhi apn yrr' ",
    image: "/photos/photo-12.png",
  },
  {
    icon: "heart",
    date: "Right Now",
    title: "Today",
    description: "Still choosing you. Still grateful. Still falling.",
  },
];

// ---- Love Letter ------------------------------------------------------
export const loveLetter = {
  title: "A Letter For You",
  body: `My love,

Jaan muje kuch bnana tha tere liye joo ki koi card mai naa hokr hmesa online hoga — something as thought-out as you deserve.

From the smallest moments to the big ones, being with you has made ordinary days feel extraordinary. Tu mere maan ko santi orr ek peace feeling lati h into my life I didn't know I was missing.

Thank you for your patience, your laughter, your softness, and your strength. Thank you for being exactly who you are.

Happy Girlfriend's Day. Here's to every chapter still unwritten.

Always yours,
Teraa sooruu`,
};

// ---- Reasons I Love You -------------------------------------------------
export const reasons = [
  { icon: "smile", text: "Your smile that changes my whole day" },
  { icon: "laugh", text: "Your laugh — the loud, unfiltered one" },
  { icon: "heart-handshake", text: "How endlessly kind you are" },
  { icon: "heart", text: "The way your hugs feel like home" },
  { icon: "sparkles", text: "Simply everything about you" },
  { icon: "coffee", text: "How you make quiet mornings feel special" },
  { icon: "message-heart", text: "The way you listen, really listen" },
  { icon: "star", text: "How you make me want to be better" },
];

// ---- Music Player -------------------------------------------------
export const music = {
  src: "/audio/our-song.mp3",
  title: "Our Song",
  artist: "Replace with your song",
};

// ---- Secret Surprise -------------------------------------------------
export const secretSurprise = {
  buttonLabel: "Open My Secret",
  message:
    "I've loved you quietly in a thousand small moments you never even noticed. This whole website is just my way of finally saying it out loud: you are the best part of my life.",
};

// ---- Final Ending -------------------------------------------------
export const ending = {
  headline: "I Love You",
  subtext: "Thank you for making my life beautiful.",
};

// ---- Footer -------------------------------------------------
export const footer = {
  text: "Made with love, especially for you.",
};

// ---- Colors / Themes -------------------------------------------------
// Each theme maps to CSS custom properties consumed in globals.css
export const themes = {
  pink: {
    label: "Pink",
    emoji: "🌸",
    "--theme-bg-1": "#3a1f33",
    "--theme-bg-2": "#241222",
    "--theme-accent-1": "#ff8fbb",
    "--theme-accent-2": "#ffd9e7",
    "--theme-accent-3": "#e8bfb8",
  },
  rose: {
    label: "Rose",
    emoji: "🌹",
    "--theme-bg-1": "#3d1a24",
    "--theme-bg-2": "#210f16",
    "--theme-accent-1": "#e8798f",
    "--theme-accent-2": "#f4c9b8",
    "--theme-accent-3": "#c68a7d",
  },
  darkPurple: {
    label: "Dark Purple",
    emoji: "🌙",
    "--theme-bg-1": "#251433",
    "--theme-bg-2": "#140a1e",
    "--theme-accent-1": "#b394e6",
    "--theme-accent-2": "#cdb9f0",
    "--theme-accent-3": "#8f6fc9",
  },
  romanticRed: {
    label: "Romantic Red",
    emoji: "❤️",
    "--theme-bg-1": "#3a1414",
    "--theme-bg-2": "#1f0a0a",
    "--theme-accent-1": "#ff6f6f",
    "--theme-accent-2": "#ffb3b3",
    "--theme-accent-3": "#d9807d",
  },
} as const;

export type ThemeKey = keyof typeof themes;
