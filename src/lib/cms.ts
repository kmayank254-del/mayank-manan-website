import "server-only";
import { connection } from "next/server";
import { getAdminDb } from "@/lib/firebase-admin";
import { packages as defaultPackages, services as defaultServices, site as defaultSite } from "@/lib/site";

export type PricingFaqItem = {
  question: string;
  answer: string;
};

export type PublicSiteSettings = {
  heroRole: string;
  heroIntro: string;
  aboutTitle: string;
  aboutStory: string[];
  studioQuote: string;
  spotifyUrl: string;
  instagramHandle: string;
  instagramUrl: string;
  youtubeUrl: string;
  appleMusicUrl: string;
  jiosaavnUrl: string;
  whatsappNumber: string;
  abTrackTitle: string;
  abBeforeUrl: string;
  abAfterUrl: string;
  pricingFaqs: PricingFaqItem[];
};

export type PublicProduct = {
  id: string;
  title: string;
  slug: string;
  category: "beat" | "sample_pack" | "service_package" | "release";
  summary: string;
  priceInr: number;
  quoteOnRequest: boolean;
  previewUrl: string;
  actionUrl: string;
  sortOrder: number;
};

export type PublicService = {
  slug: string;
  title: string;
  serviceValue: string;
  summary: string;
};

export type PublicPackage = {
  name: string;
  service: string;
  for: string;
  priceLabel: string;
  featured: boolean;
};

export type PublicPost = {
  slug: string;
  title: string;
  excerpt: string;
  body: string[];
  publishedDate: string;
};

export type PublicCmsSnapshot = {
  settings: PublicSiteSettings;
  services: PublicService[];
  packages: PublicPackage[];
  products: PublicProduct[];
  posts: PublicPost[];
};

const DEFAULT_SETTINGS: PublicSiteSettings = {
  heroRole: defaultSite.role,
  heroIntro:
    "Hindi songs and lofi versions, produced with care for the melody and the voice. I also produce, mix and master music for other artists.",
  aboutTitle: "Music producer and artist.",
  aboutStory: [
    "I release Hindi songs and lofi versions under my own name, and work with artists who want their songs produced, mixed or mastered.",
  ],
  studioQuote: "",
  spotifyUrl: defaultSite.spotify,
  instagramHandle: defaultSite.instagramHandle,
  instagramUrl: defaultSite.instagram,
  youtubeUrl: "",
  appleMusicUrl: "",
  jiosaavnUrl: "",
  whatsappNumber: "",
  abTrackTitle: "",
  abBeforeUrl: "",
  abAfterUrl: "",
  pricingFaqs: [],
};

function parseFaqBlocks(raw: string): PricingFaqItem[] {
  return raw
    .split(/\n\s*\n/)
    .map((block) => {
      const lines = block
        .split(/\r?\n/)
        .map((l) => l.trim())
        .filter(Boolean);
      if (lines.length < 2) return null;
      return {
        question: lines[0],
        answer: lines.slice(1).join(" "),
      };
    })
    .filter((item): item is PricingFaqItem => Boolean(item));
}

let cachedSnapshot: { data: PublicCmsSnapshot; expiresAt: number } | null = null;

export function invalidateCmsMemoryCache() {
  cachedSnapshot = null;
}

function buildFallbackSnapshot(): PublicCmsSnapshot {
  return {
    settings: DEFAULT_SETTINGS,
    services: defaultServices.map((s) => ({ ...s })),
    packages: defaultPackages.map((p) => ({
      name: p.name,
      service: p.service,
      for: p.for,
      priceLabel: "Quote on request",
      featured: p.featured,
    })),
    products: [],
    posts: [],
  };
}

export async function getPublicCms(): Promise<PublicCmsSnapshot> {
  await connection();

  const now = Date.now();
  if (cachedSnapshot && cachedSnapshot.expiresAt > now) {
    return cachedSnapshot.data;
  }

  const fallback = buildFallbackSnapshot();

  try {
    const db = getAdminDb();
    const [settingsDoc, offeringsSnap, productsSnap, postsSnap] = await Promise.all([
      db.collection("site_settings").doc("main").get(),
      db.collection("offerings").where("published", "==", true).get(),
      db.collection("products").where("published", "==", true).get(),
      db.collection("journal_posts").where("published", "==", true).get(),
    ]);

    let settings = DEFAULT_SETTINGS;
    if (settingsDoc.exists) {
      const d = settingsDoc.data();
      if (d && d.published === true) {
        const paragraphs = String(d.aboutStory ?? "")
          .split(/\n\s*\n/)
          .map((p) => p.trim())
          .filter(Boolean);
        settings = {
          heroRole: String(d.heroRole || DEFAULT_SETTINGS.heroRole),
          heroIntro: String(d.heroIntro || DEFAULT_SETTINGS.heroIntro),
          aboutTitle: String(d.aboutTitle || DEFAULT_SETTINGS.aboutTitle),
          aboutStory: paragraphs.length ? paragraphs : DEFAULT_SETTINGS.aboutStory,
          studioQuote: String(d.studioQuote ?? ""),
          spotifyUrl: String(d.spotifyUrl || DEFAULT_SETTINGS.spotifyUrl),
          instagramHandle: String(d.instagramHandle || DEFAULT_SETTINGS.instagramHandle),
          instagramUrl: String(d.instagramUrl || DEFAULT_SETTINGS.instagramUrl),
          youtubeUrl: String(d.youtubeUrl ?? ""),
          appleMusicUrl: String(d.appleMusicUrl ?? ""),
          jiosaavnUrl: String(d.jiosaavnUrl ?? ""),
          whatsappNumber: String(d.whatsappNumber ?? ""),
          abTrackTitle: String(d.abTrackTitle ?? ""),
          abBeforeUrl: String(d.abBeforeUrl ?? ""),
          abAfterUrl: String(d.abAfterUrl ?? ""),
          pricingFaqs: parseFaqBlocks(String(d.pricingFaqText ?? "")),
        };
      }
    }

    type RawOffering = Record<string, unknown> & { id: string };
    const rawOfferings: RawOffering[] = offeringsSnap.docs
      .map((doc): RawOffering => ({ ...(doc.data() as Record<string, unknown>), id: doc.id }))
      .sort((a, b) => Number(a.sortOrder ?? 0) - Number(b.sortOrder ?? 0));

    const customServices: PublicService[] = rawOfferings
      .filter((o) => o.kind === "service")
      .map((o) => ({
        slug: String(o.slug || o.id),
        title: String(o.title || ""),
        serviceValue: String(o.serviceValue || o.title || ""),
        summary: String(o.summary || ""),
      }))
      .filter((s) => s.title);

    const customPackages: PublicPackage[] = rawOfferings
      .filter((o) => o.kind === "package")
      .map((o) => ({
        name: String(o.title || ""),
        service: String(o.serviceValue || "Music production"),
        for: String(o.summary || ""),
        priceLabel: String(o.priceLabel || "Quote on request"),
        featured: Boolean(o.featured),
      }))
      .filter((p) => p.name);

    const products: PublicProduct[] = productsSnap.docs
      .map((doc) => {
        const d = doc.data();
        const cat = String(d.category || "beat");
        const validCat: PublicProduct["category"] =
          cat === "sample_pack" || cat === "service_package" || cat === "release" ? cat : "beat";
        return {
          id: doc.id,
          title: String(d.title || ""),
          slug: String(d.slug || doc.id),
          category: validCat,
          summary: String(d.summary || ""),
          priceInr: Number(d.priceInr ?? 0),
          quoteOnRequest: Boolean(d.quoteOnRequest),
          previewUrl: String(d.previewUrl ?? ""),
          actionUrl: String(d.actionUrl ?? ""),
          sortOrder: Number(d.sortOrder ?? 0),
        };
      })
      .filter((p) => p.title)
      .sort((a, b) => a.sortOrder - b.sortOrder);

    const posts: PublicPost[] = postsSnap.docs
      .map((doc) => {
        const d = doc.data();
        const paragraphs = String(d.body ?? "")
          .split(/\n\s*\n/)
          .map((p) => p.trim())
          .filter(Boolean);
        return {
          slug: String(d.slug || doc.id),
          title: String(d.title || ""),
          excerpt: String(d.excerpt || ""),
          body: paragraphs,
          publishedDate: String(d.publishedDate || "2026-12-22"),
        };
      })
      .filter((p) => p.title && p.body.length > 0)
      .sort((a, b) => (a.publishedDate < b.publishedDate ? 1 : -1));

    const snapshot: PublicCmsSnapshot = {
      settings,
      services: customServices.length > 0 ? customServices : fallback.services,
      packages: customPackages.length > 0 ? customPackages : fallback.packages,
      products,
      posts,
    };

    cachedSnapshot = { data: snapshot, expiresAt: now + 15_000 };
    return snapshot;
  } catch {
    return fallback;
  }
}
