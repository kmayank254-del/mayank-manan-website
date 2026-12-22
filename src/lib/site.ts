/**
 * Site content in one place.
 * Items marked SAMPLE are placeholders until Mayank shares the real details.
 */

export const site = {
  name: "Mayank Manan",
  tagline: "Music production, mixing and mastering",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://mayankmanan.com", // SAMPLE domain
  instagram: "https://www.instagram.com/mayankmusic21/",
  spotifyArtistId: "4fsTDaHeTk9ZS5MBLwrLF7",
  spotify: "https://open.spotify.com/artist/4fsTDaHeTk9ZS5MBLwrLF7",
  city: "India", // SAMPLE: replace with studio city
};

export const nav = [
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/music", label: "Music" },
  { href: "/pricing", label: "Pricing" },
  { href: "/blog", label: "Journal" },
] as const;

/** Released songs by Mayank Manan */
export const songs = [
  { title: "Missing You", mood: "Late-night longing" },
  { title: "Sahara", mood: "Warm, hopeful" },
  { title: "Mehroom", mood: "Quiet heartbreak" },
  { title: "Last Wish", mood: "Slow-burn ballad" },
];

export const services = [
  {
    slug: "production",
    title: "Music production",
    summary:
      "From a voice-note idea to a finished track. Arrangement, sound design and programming built around your song, not a preset.",
    includes: ["Arrangement and composition", "Live and programmed instruments", "Reference-matched sound"],
  },
  {
    slug: "mixing",
    title: "Mixing",
    summary:
      "Balance, depth and space so every lyric lands. Vocals sit forward, the low end stays clean on phone speakers and car systems.",
    includes: ["Vocal tuning and editing", "Stem or multitrack mixing", "Two revision rounds"],
  },
  {
    slug: "mastering",
    title: "Mastering",
    summary:
      "Loud where it should be, open where it should breathe. Delivered ready for Spotify, YouTube, Apple Music and JioSaavn.",
    includes: ["Streaming-ready loudness", "WAV and MP3 delivery", "Album sequencing"],
  },
  {
    slug: "songwriting",
    title: "Songwriting and composition",
    summary:
      "Hindi and Hinglish toplines, melodies and hooks for artists, films and brands. Co-write sessions in person or online.",
    includes: ["Melody and hook writing", "Lyric polishing", "Demo vocal guide"],
  },
  {
    slug: "recording",
    title: "Vocal recording",
    summary:
      "Guided vocal sessions in a treated booth, with comping and tuning so your best take becomes the final take.",
    includes: ["Session direction", "Comping and cleanup", "Remote session support"],
  },
  {
    slug: "brand",
    title: "Jingles and background scores",
    summary:
      "Short, memorable music for reels, ads, podcasts and films, written to picture and delivered in every cut-down you need.",
    includes: ["15s, 30s and 60s edits", "Music to picture", "Usage-cleared originals"],
  },
];

/** The production process is a real sequence, so it is numbered on the page */
export const projectSteps = [
  { title: "Listen", text: "Share your demo, references and the feeling you want. A short call to lock the direction." },
  { title: "Build", text: "Arrangement and production take shape. You get a first draft within the agreed timeline." },
  { title: "Refine", text: "Revisions on what matters to you, then mixing so the song sounds finished everywhere." },
  { title: "Release", text: "Mastered files, stems and release-ready formats delivered for every platform." },
];

// SAMPLE pricing. Replace with real packages.
export const packages = [
  {
    name: "Mix and master",
    price: "₹6,999",
    unit: "per song",
    for: "You already have a recorded song and want it to sound release-ready.",
    features: ["Up to 40 stems", "Vocal tuning", "Two revision rounds", "Streaming master + WAV"],
    featured: false,
  },
  {
    name: "Single production",
    price: "₹24,999",
    unit: "per song",
    for: "You have lyrics or a melody and need the full song produced.",
    features: [
      "Arrangement and production",
      "Vocal recording session",
      "Mixing and mastering",
      "Three revision rounds",
      "Stems on delivery",
    ],
    featured: true,
  },
  {
    name: "EP or album",
    price: "Custom",
    unit: "3 songs or more",
    for: "A body of work with one consistent sound, from first idea to release.",
    features: ["Creative direction", "Production for every track", "Album sequencing", "Release planning call"],
    featured: false,
  },
];

export const faqs = [
  {
    q: "Can we work together online?",
    a: "Yes. Most projects run remotely: you send your files or a voice note, and we review drafts over calls and shared links.",
  },
  {
    q: "Who owns the song?",
    a: "You keep the rights to your song and master. Production credits and any royalty share are agreed in writing before work begins.",
  },
  {
    q: "How long does a single take?",
    a: "A mix and master usually takes 5 to 7 days. A full production takes 2 to 4 weeks depending on revisions and recording.",
  },
  {
    q: "How do payments work?",
    a: "50% to book the slot, 50% before final delivery. UPI and bank transfer are accepted.",
  },
];

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  date: string; // ISO date
  readMinutes: number;
  image: string;
  body: { heading?: string; text: string }[];
};

// SAMPLE journal posts. Later these can move to Supabase.
export const posts: Post[] = [
  {
    slug: "making-of-sahara",
    title: "The making of Sahara",
    excerpt: "How a two-line voice note turned into a song about holding on, and the one guitar part that almost did not make it.",
    date: "2026-11-28",
    readMinutes: 4,
    image: "/images/writing-desk.jpg",
    body: [
      {
        text: "Sahara started as a voice note recorded at 2 a.m. Two lines, no chords, just the melody hummed over a ceiling fan. Most songs begin like that: a feeling that arrives before the words do.",
      },
      {
        heading: "Finding the sound",
        text: "The first arrangement was big: strings, pads, a wide drum loop. It sounded expensive and felt empty. Stripping it back to a fingerpicked guitar and a soft kick let the vocal carry the song, which is what it wanted from the start.",
      },
      {
        heading: "The part that almost got cut",
        text: "The guitar hook in the second chorus was recorded as a scratch take. Every polished re-record lost something, so the scratch take stayed. Sometimes the first honest version is the final version.",
      },
    ],
  },
  {
    slug: "release-ready-mix-checklist",
    title: "Is your mix release-ready? A five-minute checklist",
    excerpt: "Before you upload to Spotify or YouTube, run your song through these quick checks on the speakers your listeners actually use.",
    date: "2026-11-10",
    readMinutes: 5,
    image: "/images/studio-console.jpg",
    body: [
      {
        text: "Most listeners will hear your song on a phone speaker or cheap earphones first. A mix that only sounds good in the studio is not finished yet.",
      },
      {
        heading: "Phone speaker test",
        text: "Play the chorus on your phone at half volume. Can you understand every word? Is the bass still felt, even if it is not heard? If the vocal disappears, it needs more presence, not more volume.",
      },
      {
        heading: "Car and earphone test",
        text: "Cars exaggerate low end; earphones exaggerate harshness. If your song survives both without fatigue, it is close.",
      },
      {
        heading: "Loudness without losing life",
        text: "Streaming platforms turn loud songs down. Mastering for clarity and punch matters more than squeezing out the last decibel.",
      },
    ],
  },
  {
    slug: "writing-hindi-hooks",
    title: "Writing Hindi hooks that stay with people",
    excerpt: "Short words, open vowels and one image repeated with intent. Notes from co-writing sessions with independent artists.",
    date: "2026-10-22",
    readMinutes: 3,
    image: "/images/vocal-booth.jpg",
    body: [
      {
        text: "A hook is the line someone sings back to you after hearing it once. In Hindi, the words that stick are often the simplest ones, sung on open vowels that are easy to hold.",
      },
      {
        heading: "One image, repeated",
        text: "Mehroom works because the hook returns to one feeling and lets the verses explain it. Resist the urge to say something new in every line of the chorus.",
      },
      {
        heading: "Sing it before you write it",
        text: "Hum the melody first, then find words that fit its shape. Lyrics forced onto a melody usually sound forced to the listener too.",
      },
    ],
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
