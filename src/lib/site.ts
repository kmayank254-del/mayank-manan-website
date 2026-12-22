/**
 * Site content in one place.
 *
 * Content rules (agreed with Mayank, 22 Dec 2026):
 * - Only publish facts that are verified (Spotify catalogue, Instagram handle) or confirmed by Mayank.
 * - Unverified copy stays in DRAFT objects below and is never rendered.
 * - Prices are hidden ("Quote on request") until Mayank confirms real prices.
 */

export const site = {
  name: "Mayank Manan",
  role: "Music producer and artist",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://mayank-manan-397467625021.asia-southeast1.run.app",
  instagramHandle: "@mayankmusic21",
  instagram: "https://www.instagram.com/mayankmusic21/",
  spotifyArtistId: "4fsTDaHeTk9ZS5MBLwrLF7",
  spotify: "https://open.spotify.com/artist/4fsTDaHeTk9ZS5MBLwrLF7",
};

/** Journal is hidden until Mayank writes real posts. */
export const journalEnabled = false;

export const nav = [
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/products", label: "Products" },
  { href: "/music", label: "Music" },
  { href: "/pricing", label: "Pricing" },
  ...(journalEnabled ? [{ href: "/blog", label: "Journal" }] : []),
] as const;

export type Track = {
  id: string; // Spotify track ID
  title: string;
  artists: string[]; // as credited on Spotify
  durationMs: number;
};

/**
 * Verified from Spotify's public artist embed (top tracks) on 22 Dec 2026.
 * Spotify reorders top tracks over time; refresh this list when needed.
 */
export const tracksVerifiedOn = "2026-12-22";
export const tracks: Track[] = [
  { id: "1arSni2LyqUTpsqsu9eBwe", title: "Jhol - Lofi", artists: ["Mayank Manan"], durationMs: 262400 },
  { id: "6glm1gnZbqHsk9i9amMnB9", title: "Koi Si - Lofi", artists: ["Mayank Manan", "Yash Raj"], durationMs: 232909 },
  { id: "0JMNoXRim4laHA0q16I7TI", title: "Andaaz e Karam - Lofi", artists: ["Mayank Manan"], durationMs: 317812 },
  { id: "5AVxpu2KN9fVPKt83ceF2C", title: "Sajde - Lofi", artists: ["Mayank Manan"], durationMs: 380571 },
  { id: "6tesYQvEiTzC6HUDGRjm9Q", title: "Deewaniyat - lofi", artists: ["Mayank Manan"], durationMs: 210434 },
  { id: "2Xl8vHDCaLcDNoVujCQzwH", title: "Mera Dard Tum Na Samajh Sake - Lofi", artists: ["Mayank Manan"], durationMs: 185333 },
  { id: "7fA3IRGXUBYartxraXgFxE", title: "Missing You", artists: ["Mayank Manan", "Kishore Kakade", "Amit Shankar"], durationMs: 247777 },
  { id: "6lrdE84SCxW7CiMkWeHYd2", title: "ISHQ", artists: ["Mayank Manan", "Yash Raj"], durationMs: 259898 },
  { id: "4ZoWKAa5KJZRQJXzF9oHFR", title: "Sajnaa Ve", artists: ["Mayank Manan"], durationMs: 202666 },
  { id: "6MtYfHk0y1S2wqdfBGKpLu", title: "Mehroom", artists: ["Mayank Manan"], durationMs: 182168 },
];

export const trackUrl = (id: string) => `https://open.spotify.com/track/${id}`;
export const formatDuration = (ms: number) => {
  const s = Math.round(ms / 1000);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
};

/** Collaborators as credited on the verified Spotify tracks above. */
export const collaborators = Array.from(new Set(tracks.flatMap((t) => t.artists))).filter((a) => a !== "Mayank Manan");

/**
 * Service list. Descriptions explain what each service is, without claims about
 * equipment, turnaround or platforms. PENDING: Mayank to confirm which services he offers.
 */
export const services = [
  {
    slug: "production",
    title: "Music production",
    serviceValue: "Music production",
    summary: "Turning a song idea, melody or lyric into a finished, arranged track.",
  },
  {
    slug: "mixing",
    title: "Mixing",
    serviceValue: "Mixing",
    summary: "Balancing vocals and instruments so the song is clear, full and emotionally focused.",
  },
  {
    slug: "mastering",
    title: "Mastering",
    serviceValue: "Mastering",
    summary: "The final polish that prepares a mixed song for release on streaming platforms.",
  },
  {
    slug: "songwriting",
    title: "Songwriting and composition",
    serviceValue: "Songwriting and composition",
    summary: "Melodies, hooks and toplines written with you or for your project.",
  },
  {
    slug: "recording",
    title: "Vocal recording",
    serviceValue: "Vocal recording",
    summary: "Recording and editing vocal takes so your best performance becomes the final one.",
  },
  {
    slug: "brand",
    title: "Jingles and background scores",
    serviceValue: "Jingles and background scores",
    summary: "Original music for reels, ads, podcasts and films.",
  },
];

/** A real sequence, so it is numbered on the page. Describes the process, not promises. */
export const projectSteps = [
  { title: "Share", text: "Send your demo, lyrics or references and tell me how the song should feel." },
  { title: "Plan", text: "We agree on the direction, the deliverables and a timeline that suits the project." },
  { title: "Create", text: "Production, recording and mixing, with your feedback at each stage." },
  { title: "Deliver", text: "You receive the final files, ready for release." },
];

/**
 * Project types shown on the pricing page. Prices hidden until confirmed.
 * `service` pre-selects the matching service on the booking form.
 */
export const packages = [
  {
    name: "Mix and master",
    service: "Mixing",
    for: "You already have a recorded song and want it to sound release-ready.",
    featured: false,
  },
  {
    name: "Single production",
    service: "Music production",
    for: "You have lyrics or a melody and want the full song produced.",
    featured: true,
  },
  {
    name: "EP or album",
    service: "Music production",
    for: "A set of songs that should share one sound, from first idea to release.",
    featured: false,
  },
] as const;

export const serviceOptions = [...services.map((s) => s.serviceValue), "Not sure yet"];

/* ------------------------------------------------------------------ */
/* DRAFTS: not rendered anywhere. Kept so Mayank can edit and approve. */
/* ------------------------------------------------------------------ */

export const DRAFT_about = {
  status: "draft-unverified",
  quote:
    "Most of my songs start at 2 a.m. as a hum into my phone. My job is to keep that feeling alive all the way to the master.",
  story: [
    "Music started for me with a borrowed keyboard and a habit of humming melodies into my phone long after everyone else was asleep.",
    "My own releases are where I experiment: stripping arrangements back until only the feeling is left, and building them up again around the voice.",
  ],
};

export const DRAFT_prices = { status: "draft-unverified", mixAndMaster: "₹6,999", singleProduction: "₹24,999" };

export const DRAFT_faqs = [
  { q: "How long does a single take?", a: "5 to 7 days for a mix and master; 2 to 4 weeks for production." },
  { q: "How do payments work?", a: "50% to book, 50% before delivery. UPI and bank transfer." },
  { q: "Who owns the song?", a: "You keep the rights to your song and master." },
];

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  readMinutes: number;
  body: { heading?: string; text: string }[];
};

/** DRAFT journal posts (written as samples, not Mayank's real stories). Hidden while journalEnabled is false. */
export const posts: Post[] = [
  {
    slug: "release-ready-mix-checklist",
    title: "Is your mix release-ready? A five-minute checklist",
    excerpt: "Quick checks on the speakers your listeners actually use.",
    date: "2026-11-10",
    readMinutes: 5,
    body: [{ text: "DRAFT: replace with a real post." }],
  },
];

export function formatDate(iso: string) {
  return new Date(iso + "T00:00:00Z").toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}
