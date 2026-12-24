"use client";

import { useEffect, useState } from "react";
import { onAuthStateChanged, type User } from "firebase/auth";
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  serverTimestamp,
  setDoc,
  updateDoc,
  type Unsubscribe,
} from "firebase/firestore";
import {
  ADMIN_EMAIL,
  OperationType,
  auth,
  db,
  handleFirestoreError,
  signInWithGooglePopup,
  signOutUser,
} from "@/lib/firebase";
import { packages as defaultPackages, services as defaultServices, site as defaultSite } from "@/lib/site";
import { revalidatePublicSite } from "./actions";

type TabId = "products" | "profile" | "offerings" | "journal" | "bookings";

type ProductDoc = {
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
  published: boolean;
};

type OfferingDoc = {
  id: string;
  title: string;
  slug: string;
  kind: "service" | "package";
  serviceValue: string;
  summary: string;
  priceLabel: string;
  featured: boolean;
  sortOrder: number;
  published: boolean;
};

type JournalDoc = {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  body: string;
  publishedDate: string;
  published: boolean;
};

type BookingDoc = {
  id: string;
  name: string;
  email: string;
  phone: string;
  service: string;
  packageName: string;
  budget: string;
  songLink: string;
  message: string;
  status: "new" | "contacted" | "booked" | "closed";
  adminNotes: string;
};

function slugify(input: string) {
  return input
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 120) || "item";
}

export function AdminDashboard() {
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [browserOpenUrl, setBrowserOpenUrl] = useState<string | null>(null);
  const [tab, setTab] = useState<TabId>("products");
  const [notice, setNotice] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  // Firestore synced collections (attached strictly after verified admin sign-in)
  const [products, setProducts] = useState<ProductDoc[]>([]);
  const [offerings, setOfferings] = useState<OfferingDoc[]>([]);
  const [posts, setPosts] = useState<JournalDoc[]>([]);
  const [bookings, setBookings] = useState<BookingDoc[]>([]);

  // Site settings form state
  const [heroRole, setHeroRole] = useState(defaultSite.role);
  const [heroIntro, setHeroIntro] = useState(
    "Hindi songs and lofi versions, produced with care for the melody and the voice. I also produce, mix and master music for other artists."
  );
  const [aboutTitle, setAboutTitle] = useState("Music producer and artist.");
  const [aboutStory, setAboutStory] = useState(
    "I release Hindi songs and lofi versions under my own name, and work with artists who want their songs produced, mixed or mastered."
  );
  const [studioQuote, setStudioQuote] = useState("");
  const [spotifyUrl, setSpotifyUrl] = useState(defaultSite.spotify);
  const [instagramHandle, setInstagramHandle] = useState(defaultSite.instagramHandle);
  const [instagramUrl, setInstagramUrl] = useState(defaultSite.instagram);
  const [youtubeUrl, setYoutubeUrl] = useState("");
  const [appleMusicUrl, setAppleMusicUrl] = useState("");
  const [jiosaavnUrl, setJiosaavnUrl] = useState("");
  const [whatsappNumber, setWhatsappNumber] = useState("");
  const [abTrackTitle, setAbTrackTitle] = useState("");
  const [abBeforeUrl, setAbBeforeUrl] = useState("");
  const [abAfterUrl, setAbAfterUrl] = useState("");
  const [pricingFaqText, setPricingFaqText] = useState("");
  const [settingsPublished, setSettingsPublished] = useState(true);

  // Product editor state
  const [editingProductId, setEditingProductId] = useState<string | null>(null);
  const [prodTitle, setProdTitle] = useState("");
  const [prodCategory, setProdCategory] = useState<ProductDoc["category"]>("beat");
  const [prodSummary, setProdSummary] = useState("");
  const [prodPriceInr, setProdPriceInr] = useState("0");
  const [prodQuoteOnly, setProdQuoteOnly] = useState(false);
  const [prodPreviewUrl, setProdPreviewUrl] = useState("");
  const [prodActionUrl, setProdActionUrl] = useState("");
  const [prodSortOrder, setProdSortOrder] = useState("1");
  const [prodPublished, setProdPublished] = useState(true);

  // Offering editor state
  const [editingOfferingId, setEditingOfferingId] = useState<string | null>(null);
  const [offKind, setOffKind] = useState<OfferingDoc["kind"]>("package");
  const [offTitle, setOffTitle] = useState("");
  const [offServiceValue, setOffServiceValue] = useState("Music production");
  const [offSummary, setOffSummary] = useState("");
  const [offPriceLabel, setOffPriceLabel] = useState("Quote on request");
  const [offFeatured, setOffFeatured] = useState(false);
  const [offSortOrder, setOffSortOrder] = useState("1");
  const [offPublished, setOffPublished] = useState(true);

  // Journal editor state
  const [editingPostId, setEditingPostId] = useState<string | null>(null);
  const [postTitle, setPostTitle] = useState("");
  const [postExcerpt, setPostExcerpt] = useState("");
  const [postBody, setPostBody] = useState("");
  const [postDate, setPostDate] = useState("2026-12-22");
  const [postPublished, setPostPublished] = useState(false);

  const isAuthorizedAdmin = Boolean(user && user.email === ADMIN_EMAIL && user.emailVerified);

  useEffect(() => {
    const subs: Unsubscribe[] = [];
    const clearSubs = () => {
      while (subs.length) subs.pop()?.();
    };

    const unsubAuth = onAuthStateChanged(auth, (nextUser) => {
      clearSubs();
      setUser(nextUser);
      setAuthReady(true);

      if (!nextUser || nextUser.email !== ADMIN_EMAIL || !nextUser.emailVerified) {
        setProducts([]);
        setOfferings([]);
        setPosts([]);
        setBookings([]);
        return;
      }

      subs.push(
        onSnapshot(
          doc(db, "site_settings", "main"),
          (snap) => {
            if (!snap.exists()) return;
            const d = snap.data();
            setHeroRole(String(d.heroRole ?? defaultSite.role));
            setHeroIntro(String(d.heroIntro ?? ""));
            setAboutTitle(String(d.aboutTitle ?? ""));
            setAboutStory(String(d.aboutStory ?? ""));
            setStudioQuote(String(d.studioQuote ?? ""));
            setSpotifyUrl(String(d.spotifyUrl ?? defaultSite.spotify));
            setInstagramHandle(String(d.instagramHandle ?? defaultSite.instagramHandle));
            setInstagramUrl(String(d.instagramUrl ?? defaultSite.instagram));
            setYoutubeUrl(String(d.youtubeUrl ?? ""));
            setAppleMusicUrl(String(d.appleMusicUrl ?? ""));
            setJiosaavnUrl(String(d.jiosaavnUrl ?? ""));
            setWhatsappNumber(String(d.whatsappNumber ?? ""));
            setAbTrackTitle(String(d.abTrackTitle ?? ""));
            setAbBeforeUrl(String(d.abBeforeUrl ?? ""));
            setAbAfterUrl(String(d.abAfterUrl ?? ""));
            setPricingFaqText(String(d.pricingFaqText ?? ""));
            setSettingsPublished(Boolean(d.published));
          },
          (err) => handleFirestoreError(err, OperationType.GET, "site_settings/main")
        ),
        onSnapshot(
          collection(db, "products"),
          (snap) => {
            const list: ProductDoc[] = snap.docs
              .map((d) => {
                const v = d.data();
                return {
                  id: d.id,
                  title: String(v.title ?? ""),
                  slug: String(v.slug ?? d.id),
                  category: (v.category as ProductDoc["category"]) ?? "beat",
                  summary: String(v.summary ?? ""),
                  priceInr: Number(v.priceInr ?? 0),
                  quoteOnRequest: Boolean(v.quoteOnRequest),
                  previewUrl: String(v.previewUrl ?? ""),
                  actionUrl: String(v.actionUrl ?? ""),
                  sortOrder: Number(v.sortOrder ?? 0),
                  published: Boolean(v.published),
                };
              })
              .sort((a, b) => a.sortOrder - b.sortOrder);
            setProducts(list);
          },
          (err) => handleFirestoreError(err, OperationType.LIST, "products")
        ),
        onSnapshot(
          collection(db, "offerings"),
          (snap) => {
            const list: OfferingDoc[] = snap.docs
              .map((d): OfferingDoc => {
                const v = d.data();
                return {
                  id: d.id,
                  title: String(v.title ?? ""),
                  slug: String(v.slug ?? d.id),
                  kind: v.kind === "service" ? "service" : "package",
                  serviceValue: String(v.serviceValue ?? "Music production"),
                  summary: String(v.summary ?? ""),
                  priceLabel: String(v.priceLabel ?? "Quote on request"),
                  featured: Boolean(v.featured),
                  sortOrder: Number(v.sortOrder ?? 0),
                  published: Boolean(v.published),
                };
              })
              .sort((a, b) => a.sortOrder - b.sortOrder);
            setOfferings(list);
          },
          (err) => handleFirestoreError(err, OperationType.LIST, "offerings")
        ),
        onSnapshot(
          collection(db, "journal_posts"),
          (snap) => {
            const list: JournalDoc[] = snap.docs
              .map((d) => {
                const v = d.data();
                return {
                  id: d.id,
                  title: String(v.title ?? ""),
                  slug: String(v.slug ?? d.id),
                  excerpt: String(v.excerpt ?? ""),
                  body: String(v.body ?? ""),
                  publishedDate: String(v.publishedDate ?? "2026-12-22"),
                  published: Boolean(v.published),
                };
              })
              .sort((a, b) => (a.publishedDate < b.publishedDate ? 1 : -1));
            setPosts(list);
          },
          (err) => handleFirestoreError(err, OperationType.LIST, "journal_posts")
        ),
        onSnapshot(
          collection(db, "booking_requests"),
          (snap) => {
            const list: BookingDoc[] = snap.docs.map((d) => {
              const v = d.data();
              return {
                id: d.id,
                name: String(v.name ?? ""),
                email: String(v.email ?? ""),
                phone: String(v.phone ?? ""),
                service: String(v.service ?? ""),
                packageName: String(v.packageName ?? ""),
                budget: String(v.budget ?? ""),
                songLink: String(v.songLink ?? ""),
                message: String(v.message ?? ""),
                status: (v.status as BookingDoc["status"]) ?? "new",
                adminNotes: String(v.adminNotes ?? ""),
              };
            });
            setBookings(list);
          },
          (err) => handleFirestoreError(err, OperationType.LIST, "booking_requests")
        )
      );
    });

    return () => {
      clearSubs();
      unsubAuth();
    };
  }, []);

  async function flushPublicCache() {
    if (!auth.currentUser) return;
    try {
      const token = await auth.currentUser.getIdToken();
      await revalidatePublicSite(token);
    } catch {
      // Cache still expires automatically within 15s
    }
  }

  function flash(msg: string) {
    setErrorMsg(null);
    setNotice(msg);
  }

  async function handleSignIn() {
    setErrorMsg(null);
    try {
      const res = await signInWithGooglePopup();
      if (res.needsBrowserOpen) {
        setBrowserOpenUrl(res.needsBrowserOpen);
      }
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Sign-in failed.");
    }
  }

  async function handleSaveSettings(e: React.FormEvent) {
    e.preventDefault();
    if (!auth.currentUser) return;
    setBusy(true);
    setErrorMsg(null);
    try {
      await setDoc(doc(db, "site_settings", "main"), {
        heroRole: heroRole.trim().slice(0, 120),
        heroIntro: heroIntro.trim().slice(0, 600),
        aboutTitle: aboutTitle.trim().slice(0, 160),
        aboutStory: aboutStory.trim().slice(0, 5000),
        studioQuote: studioQuote.trim().slice(0, 500),
        spotifyUrl: spotifyUrl.trim().slice(0, 500),
        instagramHandle: instagramHandle.trim().slice(0, 80),
        instagramUrl: instagramUrl.trim().slice(0, 500),
        youtubeUrl: youtubeUrl.trim().slice(0, 500),
        appleMusicUrl: appleMusicUrl.trim().slice(0, 500),
        jiosaavnUrl: jiosaavnUrl.trim().slice(0, 500),
        whatsappNumber: whatsappNumber.trim().slice(0, 25),
        abTrackTitle: abTrackTitle.trim().slice(0, 140),
        abBeforeUrl: abBeforeUrl.trim().slice(0, 500),
        abAfterUrl: abAfterUrl.trim().slice(0, 500),
        pricingFaqText: pricingFaqText.trim().slice(0, 6000),
        published: settingsPublished,
        ownerId: auth.currentUser.uid,
        updatedAt: serverTimestamp(),
      });
      await flushPublicCache();
      flash(settingsPublished ? "Profile & bio published live." : "Profile saved as draft.");
    } catch (err) {
      try {
        handleFirestoreError(err, OperationType.WRITE, "site_settings/main");
      } catch (e) {
        setErrorMsg(e instanceof Error ? e.message : "Could not save profile.");
      }
    } finally {
      setBusy(false);
    }
  }

  function resetProductForm() {
    setEditingProductId(null);
    setProdTitle("");
    setProdCategory("beat");
    setProdSummary("");
    setProdPriceInr("0");
    setProdQuoteOnly(false);
    setProdPreviewUrl("");
    setProdActionUrl("");
    setProdSortOrder(String(products.length + 1));
    setProdPublished(true);
  }

  async function handleSaveProduct(e: React.FormEvent) {
    e.preventDefault();
    if (!auth.currentUser) return;
    const title = prodTitle.trim().slice(0, 140);
    const summary = prodSummary.trim().slice(0, 2000);
    if (title.length < 2 || summary.length < 5) {
      setErrorMsg("Enter a product title and short description.");
      return;
    }
    const priceNum = Math.max(0, Math.min(10_000_000, Math.round(Number(prodPriceInr) || 0)));
    const sortNum = Math.max(0, Math.min(9999, Math.round(Number(prodSortOrder) || 0)));
    const payload = {
      title,
      slug: slugify(title),
      category: prodCategory,
      summary,
      priceInr: prodQuoteOnly ? 0 : priceNum,
      quoteOnRequest: prodQuoteOnly,
      previewUrl: prodPreviewUrl.trim().slice(0, 500),
      actionUrl: prodActionUrl.trim().slice(0, 500),
      sortOrder: sortNum,
      published: prodPublished,
      updatedAt: serverTimestamp(),
    };
    setBusy(true);
    setErrorMsg(null);
    try {
      if (editingProductId) {
        await updateDoc(doc(db, "products", editingProductId), payload);
      } else {
        await addDoc(collection(db, "products"), {
          ...payload,
          ownerId: auth.currentUser.uid,
          createdAt: serverTimestamp(),
        });
      }
      await flushPublicCache();
      resetProductForm();
      flash("Product saved.");
    } catch (err) {
      try {
        handleFirestoreError(err, OperationType.WRITE, "products");
      } catch (e) {
        setErrorMsg(e instanceof Error ? e.message : "Could not save product.");
      }
    } finally {
      setBusy(false);
    }
  }

  async function handleDeleteDoc(col: string, id: string, label: string) {
    setBusy(true);
    setErrorMsg(null);
    try {
      await deleteDoc(doc(db, col, id));
      await flushPublicCache();
      flash(`${label} removed.`);
    } catch (err) {
      try {
        handleFirestoreError(err, OperationType.DELETE, `${col}/${id}`);
      } catch (e) {
        setErrorMsg(e instanceof Error ? e.message : "Delete failed.");
      }
    } finally {
      setBusy(false);
    }
  }

  function resetOfferingForm() {
    setEditingOfferingId(null);
    setOffKind("package");
    setOffTitle("");
    setOffServiceValue("Music production");
    setOffSummary("");
    setOffPriceLabel("Quote on request");
    setOffFeatured(false);
    setOffSortOrder(String(offerings.length + 1));
    setOffPublished(true);
  }

  async function handleSeedDefaultOfferings() {
    if (!auth.currentUser) return;
    setBusy(true);
    setErrorMsg(null);
    try {
      let order = 1;
      for (const s of defaultServices) {
        await setDoc(doc(db, "offerings", `svc-${s.slug}`), {
          title: s.title,
          slug: s.slug,
          kind: "service",
          serviceValue: s.serviceValue,
          summary: s.summary,
          priceLabel: "Quote on request",
          featured: false,
          sortOrder: order++,
          published: true,
          ownerId: auth.currentUser.uid,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      }
      for (const p of defaultPackages) {
        const slug = slugify(p.name);
        await setDoc(doc(db, "offerings", `pkg-${slug}`), {
          title: p.name,
          slug,
          kind: "package",
          serviceValue: p.service,
          summary: p.for,
          priceLabel: "Quote on request",
          featured: p.featured,
          sortOrder: order++,
          published: true,
          ownerId: auth.currentUser.uid,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      }
      await flushPublicCache();
      flash("Current services and pricing packages loaded for editing.");
    } catch (err) {
      try {
        handleFirestoreError(err, OperationType.WRITE, "offerings");
      } catch (e) {
        setErrorMsg(e instanceof Error ? e.message : "Could not seed defaults.");
      }
    } finally {
      setBusy(false);
    }
  }

  async function handleSaveOffering(e: React.FormEvent) {
    e.preventDefault();
    if (!auth.currentUser) return;
    const title = offTitle.trim().slice(0, 120);
    const summary = offSummary.trim().slice(0, 1500);
    if (title.length < 2 || summary.length < 5) {
      setErrorMsg("Enter a title and summary.");
      return;
    }
    const payload = {
      title,
      slug: slugify(title),
      kind: offKind,
      serviceValue: offServiceValue.trim().slice(0, 80) || title,
      summary,
      priceLabel: offPriceLabel.trim().slice(0, 60) || "Quote on request",
      featured: offFeatured,
      sortOrder: Math.max(0, Math.min(9999, Math.round(Number(offSortOrder) || 0))),
      published: offPublished,
      updatedAt: serverTimestamp(),
    };
    setBusy(true);
    setErrorMsg(null);
    try {
      if (editingOfferingId) {
        await updateDoc(doc(db, "offerings", editingOfferingId), payload);
      } else {
        await addDoc(collection(db, "offerings"), {
          ...payload,
          ownerId: auth.currentUser.uid,
          createdAt: serverTimestamp(),
        });
      }
      await flushPublicCache();
      resetOfferingForm();
      flash("Service / package saved.");
    } catch (err) {
      try {
        handleFirestoreError(err, OperationType.WRITE, "offerings");
      } catch (e) {
        setErrorMsg(e instanceof Error ? e.message : "Could not save offering.");
      }
    } finally {
      setBusy(false);
    }
  }

  function resetPostForm() {
    setEditingPostId(null);
    setPostTitle("");
    setPostExcerpt("");
    setPostBody("");
    setPostDate("2026-12-22");
    setPostPublished(false);
  }

  async function handleSavePost(e: React.FormEvent) {
    e.preventDefault();
    if (!auth.currentUser) return;
    const title = postTitle.trim().slice(0, 180);
    const excerpt = postExcerpt.trim().slice(0, 400);
    const body = postBody.trim().slice(0, 25000);
    if (title.length < 3 || excerpt.length < 5 || body.length < 10) {
      setErrorMsg("Enter a title, short summary and article text.");
      return;
    }
    const payload = {
      title,
      slug: slugify(title),
      excerpt,
      body,
      publishedDate: /^\d{4}-\d{2}-\d{2}$/.test(postDate) ? postDate : "2026-12-22",
      published: postPublished,
      updatedAt: serverTimestamp(),
    };
    setBusy(true);
    setErrorMsg(null);
    try {
      if (editingPostId) {
        await updateDoc(doc(db, "journal_posts", editingPostId), payload);
      } else {
        await addDoc(collection(db, "journal_posts"), {
          ...payload,
          ownerId: auth.currentUser.uid,
          createdAt: serverTimestamp(),
        });
      }
      await flushPublicCache();
      resetPostForm();
      flash(postPublished ? "Journal post published." : "Journal post saved as draft.");
    } catch (err) {
      try {
        handleFirestoreError(err, OperationType.WRITE, "journal_posts");
      } catch (e) {
        setErrorMsg(e instanceof Error ? e.message : "Could not save post.");
      }
    } finally {
      setBusy(false);
    }
  }

  async function handleUpdateBooking(item: BookingDoc, nextStatus: BookingDoc["status"], nextNotes: string) {
    setBusy(true);
    setErrorMsg(null);
    try {
      await updateDoc(doc(db, "booking_requests", item.id), {
        status: nextStatus,
        adminNotes: nextNotes.slice(0, 2000),
        updatedAt: serverTimestamp(),
      });
      flash("Booking updated.");
    } catch (err) {
      try {
        handleFirestoreError(err, OperationType.UPDATE, `booking_requests/${item.id}`);
      } catch (e) {
        setErrorMsg(e instanceof Error ? e.message : "Could not update booking.");
      }
    } finally {
      setBusy(false);
    }
  }

  if (!authReady) {
    return (
      <section className="container-site py-24">
        <p className="lede">Checking studio session…</p>
      </section>
    );
  }

  if (!user) {
    return (
      <section className="container-site py-20 md:py-28">
        <div className="surface max-w-xl p-8 md:p-12">
          <p className="text-gold-soft">Studio Admin</p>
          <h1 className="h-section mt-3">Sign in to manage your website.</h1>
          <p className="mt-4 text-muted">
            Add products, update prices, edit your bio and view client booking requests. Access is restricted to the
            verified studio Google account.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button type="button" onClick={handleSignIn} className="btn btn-gold" id="admin-google-signin">
              Sign in with Google
            </button>
            {browserOpenUrl && (
              <a
                href={browserOpenUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost"
              >
                Open in Browser to Sign In
              </a>
            )}
          </div>
          {errorMsg && (
            <p role="alert" className="mt-6 rounded-xl bg-[#f0a08a]/12 px-4 py-3 text-[#f7cbc0]">
              {errorMsg}
            </p>
          )}
        </div>
      </section>
    );
  }

  if (!isAuthorizedAdmin) {
    return (
      <section className="container-site py-20 md:py-28">
        <div className="surface max-w-xl p-8 md:p-12" role="alert">
          <h1 className="h-section">Access denied</h1>
          <p className="mt-4 text-muted">
            Signed in as <span className="text-ivory">{user.email}</span>. Only the studio owner account can edit this
            website.
          </p>
          <button type="button" onClick={signOutUser} className="btn btn-ghost mt-8">
            Sign out
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="container-site py-14 md:py-20">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-gold-soft">Studio Admin</p>
          <h1 className="h-section mt-1">Mayank Manan Control Room</h1>
          <p className="meta mt-1">Signed in as {user.email}</p>
        </div>
        <button type="button" onClick={signOutUser} className="btn btn-ghost">
          Sign out
        </button>
      </div>

      <div className="mt-8 flex flex-wrap gap-2 border-b border-line pb-4" role="tablist" aria-label="Admin sections">
        {(
          [
            ["products", `Products (${products.length})`],
            ["profile", "Profile & Bio"],
            ["offerings", `Services & Pricing (${offerings.length})`],
            ["journal", `Journal (${posts.length})`],
            ["bookings", `Bookings (${bookings.length})`],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={tab === id}
            onClick={() => {
              setTab(id);
              setNotice(null);
              setErrorMsg(null);
            }}
            className={`btn !min-h-0 !px-5 !py-2.5 ${tab === id ? "btn-gold" : "btn-ghost"}`}
          >
            {label}
          </button>
        ))}
      </div>

      {notice && (
        <p role="status" className="mt-6 rounded-xl bg-gold/15 px-5 py-3 text-gold-soft">
          {notice}
        </p>
      )}
      {errorMsg && (
        <p role="alert" className="mt-6 rounded-xl bg-[#f0a08a]/12 px-5 py-3 text-[#f7cbc0]">
          {errorMsg}
        </p>
      )}

      {/* TAB 1: PRODUCTS */}
      {tab === "products" && (
        <div className="mt-8 grid gap-10 lg:grid-cols-[1.1fr_1fr]">
          <form onSubmit={handleSaveProduct} className="surface grid gap-5 p-7 md:p-9">
            <h2 className="display text-3xl">{editingProductId ? "Edit product" : "Add a product"}</h2>
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="p-title" className="mb-1.5 block">
                  Title
                </label>
                <input
                  id="p-title"
                  className="field"
                  value={prodTitle}
                  onChange={(e) => setProdTitle(e.target.value)}
                  maxLength={140}
                  required
                  placeholder="Midnight Lofi Beat Pack Vol. 1"
                />
              </div>
              <div>
                <label htmlFor="p-cat" className="mb-1.5 block">
                  Category
                </label>
                <select
                  id="p-cat"
                  className="field bg-smoke"
                  value={prodCategory}
                  onChange={(e) => setProdCategory(e.target.value as ProductDoc["category"])}
                >
                  <option value="beat">Beat / Instrumental</option>
                  <option value="sample_pack">Sample Pack / Preset</option>
                  <option value="service_package">Studio Package</option>
                  <option value="release">Music Release</option>
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="p-summary" className="mb-1.5 block">
                Description
              </label>
              <textarea
                id="p-summary"
                rows={3}
                className="field"
                value={prodSummary}
                onChange={(e) => setProdSummary(e.target.value)}
                maxLength={2000}
                required
                placeholder="What is included, tempo/key, licensing or file formats."
              />
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="p-price" className="mb-1.5 block">
                  Price in INR (₹)
                </label>
                <input
                  id="p-price"
                  type="number"
                  min={0}
                  className="field disabled:opacity-50"
                  value={prodPriceInr}
                  disabled={prodQuoteOnly}
                  onChange={(e) => setProdPriceInr(e.target.value)}
                />
                <label className="mt-2 inline-flex items-center gap-2 text-[0.95rem] text-muted">
                  <input
                    type="checkbox"
                    checked={prodQuoteOnly}
                    onChange={(e) => setProdQuoteOnly(e.target.checked)}
                  />
                  Show “Quote on request” instead of price
                </label>
              </div>
              <div>
                <label htmlFor="p-order" className="mb-1.5 block">
                  Display order
                </label>
                <input
                  id="p-order"
                  type="number"
                  min={0}
                  className="field"
                  value={prodSortOrder}
                  onChange={(e) => setProdSortOrder(e.target.value)}
                />
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="p-preview" className="mb-1.5 block">
                  Audio / video preview URL (optional)
                </label>
                <input
                  id="p-preview"
                  type="url"
                  className="field"
                  value={prodPreviewUrl}
                  onChange={(e) => setProdPreviewUrl(e.target.value)}
                  placeholder="https://open.spotify.com/..."
                />
              </div>
              <div>
                <label htmlFor="p-action" className="mb-1.5 block">
                  Checkout link (optional; blank uses Contact form)
                </label>
                <input
                  id="p-action"
                  type="url"
                  className="field"
                  value={prodActionUrl}
                  onChange={(e) => setProdActionUrl(e.target.value)}
                  placeholder="https://rzp.io/..."
                />
              </div>
            </div>

            <label className="inline-flex items-center gap-2.5">
              <input
                type="checkbox"
                checked={prodPublished}
                onChange={(e) => setProdPublished(e.target.checked)}
              />
              Published on public website
            </label>

            <div className="flex flex-wrap gap-3">
              <button type="submit" disabled={busy} className="btn btn-gold">
                {editingProductId ? "Update product" : "Save product"}
              </button>
              {editingProductId && (
                <button type="button" onClick={resetProductForm} className="btn btn-ghost">
                  Cancel edit
                </button>
              )}
            </div>
          </form>

          <div className="space-y-4">
            <h2 className="display text-3xl">Your products</h2>
            {products.length === 0 ? (
              <p className="text-muted">No products added yet. Add your first beat, pack or package on the left.</p>
            ) : (
              <ul className="space-y-4">
                {products.map((item) => (
                  <li key={item.id} className="surface p-6">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="meta">
                          {item.published ? "Published" : "Draft"} · Order {item.sortOrder}
                        </p>
                        <h3 className="display text-2xl">{item.title}</h3>
                        <p className="mt-1 text-muted">{item.summary}</p>
                        <p className="mt-2 font-semibold text-gold-soft">
                          {item.quoteOnRequest ? "Quote on request" : `₹${item.priceInr.toLocaleString("en-IN")}`}
                        </p>
                      </div>
                    </div>
                    <div className="mt-4 flex flex-wrap gap-2">
                      <button
                        type="button"
                        className="btn btn-ghost !min-h-0 !px-4 !py-2"
                        onClick={() => {
                          setEditingProductId(item.id);
                          setProdTitle(item.title);
                          setProdCategory(item.category);
                          setProdSummary(item.summary);
                          setProdPriceInr(String(item.priceInr));
                          setProdQuoteOnly(item.quoteOnRequest);
                          setProdPreviewUrl(item.previewUrl);
                          setProdActionUrl(item.actionUrl);
                          setProdSortOrder(String(item.sortOrder));
                          setProdPublished(item.published);
                        }}
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        className="btn btn-ghost !min-h-0 !px-4 !py-2"
                        onClick={() => handleDeleteDoc("products", item.id, item.title)}
                      >
                        Delete
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      )}

      {/* TAB 2: PROFILE & BIO */}
      {tab === "profile" && (
        <form onSubmit={handleSaveSettings} className="surface mt-8 grid max-w-3xl gap-5 p-7 md:p-10">
          <h2 className="display text-3xl">Artist identity, bio and social links</h2>
          <div>
            <label htmlFor="s-role" className="mb-1.5 block">
              Hero role subtitle
            </label>
            <input
              id="s-role"
              className="field"
              value={heroRole}
              onChange={(e) => setHeroRole(e.target.value)}
              maxLength={120}
              required
            />
          </div>
          <div>
            <label htmlFor="s-intro" className="mb-1.5 block">
              Home hero intro paragraph
            </label>
            <textarea
              id="s-intro"
              rows={3}
              className="field"
              value={heroIntro}
              onChange={(e) => setHeroIntro(e.target.value)}
              maxLength={600}
              required
            />
          </div>
          <div>
            <label htmlFor="s-about-title" className="mb-1.5 block">
              About page heading
            </label>
            <input
              id="s-about-title"
              className="field"
              value={aboutTitle}
              onChange={(e) => setAboutTitle(e.target.value)}
              maxLength={160}
              required
            />
          </div>
          <div>
            <label htmlFor="s-story" className="mb-1.5 block">
              About story (separate paragraphs with a blank line)
            </label>
            <textarea
              id="s-story"
              rows={6}
              className="field"
              value={aboutStory}
              onChange={(e) => setAboutStory(e.target.value)}
              maxLength={5000}
              required
            />
          </div>
          <div>
            <label htmlFor="s-quote" className="mb-1.5 block">
              Artist quote (optional)
            </label>
            <input
              id="s-quote"
              className="field"
              value={studioQuote}
              onChange={(e) => setStudioQuote(e.target.value)}
              maxLength={500}
              placeholder="Leave blank if you do not want a quote displayed"
            />
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="s-spotify" className="mb-1.5 block">
                Spotify artist URL
              </label>
              <input
                id="s-spotify"
                type="url"
                className="field"
                value={spotifyUrl}
                onChange={(e) => setSpotifyUrl(e.target.value)}
                required
              />
            </div>
            <div>
              <label htmlFor="s-youtube" className="mb-1.5 block">
                YouTube URL (optional)
              </label>
              <input
                id="s-youtube"
                type="url"
                className="field"
                value={youtubeUrl}
                onChange={(e) => setYoutubeUrl(e.target.value)}
              />
            </div>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="s-igh" className="mb-1.5 block">
                Instagram handle
              </label>
              <input
                id="s-igh"
                className="field"
                value={instagramHandle}
                onChange={(e) => setInstagramHandle(e.target.value)}
                required
              />
            </div>
            <div>
              <label htmlFor="s-igu" className="mb-1.5 block">
                Instagram URL
              </label>
              <input
                id="s-igu"
                type="url"
                className="field"
                value={instagramUrl}
                onChange={(e) => setInstagramUrl(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-3">
            <div>
              <label htmlFor="s-whatsapp" className="mb-1.5 block">
                Business WhatsApp (optional)
              </label>
              <input
                id="s-whatsapp"
                type="tel"
                className="field"
                value={whatsappNumber}
                onChange={(e) => setWhatsappNumber(e.target.value)}
                maxLength={25}
                placeholder="+91 98765 43210"
              />
            </div>
            <div>
              <label htmlFor="s-apple" className="mb-1.5 block">
                Apple Music URL (optional)
              </label>
              <input
                id="s-apple"
                type="url"
                className="field"
                value={appleMusicUrl}
                onChange={(e) => setAppleMusicUrl(e.target.value)}
                placeholder="https://music.apple.com/..."
              />
            </div>
            <div>
              <label htmlFor="s-jiosaavn" className="mb-1.5 block">
                JioSaavn URL (optional)
              </label>
              <input
                id="s-jiosaavn"
                type="url"
                className="field"
                value={jiosaavnUrl}
                onChange={(e) => setJiosaavnUrl(e.target.value)}
                placeholder="https://www.jiosaavn.com/..."
              />
            </div>
          </div>

          <div className="rule my-2" />
          <div>
            <h3 className="display text-2xl">Before / After Audio A/B Comparison (optional)</h3>
            <p className="meta mt-1">
              Paste direct .mp3 / .wav URLs for a raw vocal/demo and the final master to display an interactive A/B toggle player on Homepage &amp; Services.
            </p>
            <div className="mt-4 grid gap-5 sm:grid-cols-3">
              <div>
                <label htmlFor="s-ab-title" className="mb-1.5 block">
                  Session / song label
                </label>
                <input
                  id="s-ab-title"
                  className="field"
                  value={abTrackTitle}
                  onChange={(e) => setAbTrackTitle(e.target.value)}
                  maxLength={140}
                  placeholder="Hindi Vocal Ballad — Mix & Master"
                />
              </div>
              <div>
                <label htmlFor="s-ab-before" className="mb-1.5 block">
                  A · Before (Raw audio URL)
                </label>
                <input
                  id="s-ab-before"
                  type="url"
                  className="field"
                  value={abBeforeUrl}
                  onChange={(e) => setAbBeforeUrl(e.target.value)}
                  placeholder="https://.../raw-demo.mp3"
                />
              </div>
              <div>
                <label htmlFor="s-ab-after" className="mb-1.5 block">
                  B · After (Mastered audio URL)
                </label>
                <input
                  id="s-ab-after"
                  type="url"
                  className="field"
                  value={abAfterUrl}
                  onChange={(e) => setAbAfterUrl(e.target.value)}
                  placeholder="https://.../final-master.mp3"
                />
              </div>
            </div>
          </div>

          <div className="rule my-2" />
          <div>
            <label htmlFor="s-faqs" className="mb-1.5 block">
              Pricing Page FAQs (optional — question on line 1, answer on line 2, blank line between items)
            </label>
            <textarea
              id="s-faqs"
              rows={6}
              className="field"
              value={pricingFaqText}
              onChange={(e) => setPricingFaqText(e.target.value)}
              maxLength={6000}
              placeholder={"How long does mixing and mastering take?\nWrite your real turnaround timeline here.\n\nWho keeps the master rights?\nWrite your real rights & split policy here."}
            />
          </div>

          <label className="inline-flex items-center gap-2.5">
            <input
              type="checkbox"
              checked={settingsPublished}
              onChange={(e) => setSettingsPublished(e.target.checked)}
            />
            Publish these profile details on the website
          </label>
          <div>
            <button type="submit" disabled={busy} className="btn btn-gold">
              Save profile & bio
            </button>
          </div>
        </form>
      )}

      {/* TAB 3: SERVICES & PRICING */}
      {tab === "offerings" && (
        <div className="mt-8 grid gap-10 lg:grid-cols-[1.1fr_1fr]">
          <form onSubmit={handleSaveOffering} className="surface grid gap-5 p-7 md:p-9">
            <h2 className="display text-3xl">
              {editingOfferingId ? "Edit service / package" : "Add service or pricing package"}
            </h2>
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="o-kind" className="mb-1.5 block">
                  Type
                </label>
                <select
                  id="o-kind"
                  className="field bg-smoke"
                  value={offKind}
                  onChange={(e) => setOffKind(e.target.value as OfferingDoc["kind"])}
                >
                  <option value="package">Pricing Package (/pricing)</option>
                  <option value="service">Studio Service (/services)</option>
                </select>
              </div>
              <div>
                <label htmlFor="o-title" className="mb-1.5 block">
                  Title
                </label>
                <input
                  id="o-title"
                  className="field"
                  value={offTitle}
                  onChange={(e) => setOffTitle(e.target.value)}
                  maxLength={120}
                  required
                  placeholder="Single production"
                />
              </div>
            </div>
            <div>
              <label htmlFor="o-summary" className="mb-1.5 block">
                Description
              </label>
              <textarea
                id="o-summary"
                rows={3}
                className="field"
                value={offSummary}
                onChange={(e) => setOffSummary(e.target.value)}
                maxLength={1500}
                required
              />
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="o-price" className="mb-1.5 block">
                  Price text (e.g. ₹14,999 or Quote on request)
                </label>
                <input
                  id="o-price"
                  className="field"
                  value={offPriceLabel}
                  onChange={(e) => setOffPriceLabel(e.target.value)}
                  maxLength={60}
                />
              </div>
              <div>
                <label htmlFor="o-svc" className="mb-1.5 block">
                  Linked booking service
                </label>
                <input
                  id="o-svc"
                  className="field"
                  value={offServiceValue}
                  onChange={(e) => setOffServiceValue(e.target.value)}
                  maxLength={80}
                />
              </div>
            </div>
            <div className="flex flex-wrap gap-6">
              <label className="inline-flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={offFeatured}
                  onChange={(e) => setOffFeatured(e.target.checked)}
                />
                Highlight card on Pricing page
              </label>
              <label className="inline-flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={offPublished}
                  onChange={(e) => setOffPublished(e.target.checked)}
                />
                Published
              </label>
            </div>
            <div className="flex flex-wrap gap-3">
              <button type="submit" disabled={busy} className="btn btn-gold">
                {editingOfferingId ? "Update item" : "Save item"}
              </button>
              {editingOfferingId && (
                <button type="button" onClick={resetOfferingForm} className="btn btn-ghost">
                  Cancel
                </button>
              )}
            </div>
          </form>

          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="display text-3xl">Configured items</h2>
              {offerings.length === 0 && (
                <button type="button" disabled={busy} onClick={handleSeedDefaultOfferings} className="btn btn-ghost">
                  Load current site defaults to edit
                </button>
              )}
            </div>
            {offerings.length === 0 ? (
              <p className="text-muted">
                Using built-in verified defaults right now. Click “Load current site defaults to edit” to customize any
                service or set real INR prices.
              </p>
            ) : (
              <ul className="space-y-3">
                {offerings.map((o) => (
                  <li key={o.id} className="surface p-5">
                    <p className="meta">
                      {o.kind === "package" ? "Pricing package" : "Service"} · {o.published ? "Published" : "Draft"}
                    </p>
                    <h3 className="display text-2xl">{o.title}</h3>
                    {o.kind === "package" && <p className="text-gold-soft">{o.priceLabel}</p>}
                    <p className="mt-1 text-muted">{o.summary}</p>
                    <div className="mt-3 flex gap-2">
                      <button
                        type="button"
                        className="btn btn-ghost !min-h-0 !px-4 !py-1.5"
                        onClick={() => {
                          setEditingOfferingId(o.id);
                          setOffKind(o.kind);
                          setOffTitle(o.title);
                          setOffServiceValue(o.serviceValue);
                          setOffSummary(o.summary);
                          setOffPriceLabel(o.priceLabel);
                          setOffFeatured(o.featured);
                          setOffSortOrder(String(o.sortOrder));
                          setOffPublished(o.published);
                        }}
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        className="btn btn-ghost !min-h-0 !px-4 !py-1.5"
                        onClick={() => handleDeleteDoc("offerings", o.id, o.title)}
                      >
                        Delete
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      )}

      {/* TAB 4: JOURNAL */}
      {tab === "journal" && (
        <div className="mt-8 grid gap-10 lg:grid-cols-[1.15fr_1fr]">
          <form onSubmit={handleSavePost} className="surface grid gap-5 p-7 md:p-9">
            <h2 className="display text-3xl">{editingPostId ? "Edit journal post" : "Write a journal post"}</h2>
            <p className="meta">
              Journal automatically appears on the website once at least one post is marked Published.
            </p>
            <div>
              <label htmlFor="j-title" className="mb-1.5 block">
                Headline
              </label>
              <input
                id="j-title"
                className="field"
                value={postTitle}
                onChange={(e) => setPostTitle(e.target.value)}
                maxLength={180}
                required
              />
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="j-date" className="mb-1.5 block">
                  Date
                </label>
                <input
                  id="j-date"
                  type="date"
                  className="field"
                  value={postDate}
                  onChange={(e) => setPostDate(e.target.value)}
                  required
                />
              </div>
              <div className="flex items-end pb-2">
                <label className="inline-flex items-center gap-2.5">
                  <input
                    type="checkbox"
                    checked={postPublished}
                    onChange={(e) => setPostPublished(e.target.checked)}
                  />
                  Published live
                </label>
              </div>
            </div>
            <div>
              <label htmlFor="j-excerpt" className="mb-1.5 block">
                Short summary
              </label>
              <input
                id="j-excerpt"
                className="field"
                value={postExcerpt}
                onChange={(e) => setPostExcerpt(e.target.value)}
                maxLength={400}
                required
              />
            </div>
            <div>
              <label htmlFor="j-body" className="mb-1.5 block">
                Article paragraphs (separate paragraphs with a blank line)
              </label>
              <textarea
                id="j-body"
                rows={8}
                className="field"
                value={postBody}
                onChange={(e) => setPostBody(e.target.value)}
                maxLength={25000}
                required
              />
            </div>
            <div className="flex gap-3">
              <button type="submit" disabled={busy} className="btn btn-gold">
                {editingPostId ? "Update post" : "Save post"}
              </button>
              {editingPostId && (
                <button type="button" onClick={resetPostForm} className="btn btn-ghost">
                  Cancel
                </button>
              )}
            </div>
          </form>

          <div className="space-y-4">
            <h2 className="display text-3xl">Saved posts</h2>
            {posts.length === 0 ? (
              <p className="text-muted">No posts yet. Journal stays hidden from visitors until you publish one.</p>
            ) : (
              <ul className="space-y-3">
                {posts.map((p) => (
                  <li key={p.id} className="surface p-5">
                    <p className="meta">
                      {p.published ? "Published" : "Draft"} · {p.publishedDate}
                    </p>
                    <h3 className="display text-2xl">{p.title}</h3>
                    <p className="mt-1 text-muted">{p.excerpt}</p>
                    <div className="mt-3 flex gap-2">
                      <button
                        type="button"
                        className="btn btn-ghost !min-h-0 !px-4 !py-1.5"
                        onClick={() => {
                          setEditingPostId(p.id);
                          setPostTitle(p.title);
                          setPostExcerpt(p.excerpt);
                          setPostBody(p.body);
                          setPostDate(p.publishedDate);
                          setPostPublished(p.published);
                        }}
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        className="btn btn-ghost !min-h-0 !px-4 !py-1.5"
                        onClick={() => handleDeleteDoc("journal_posts", p.id, p.title)}
                      >
                        Delete
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      )}

      {/* TAB 5: BOOKINGS INBOX */}
      {tab === "bookings" && (
        <div className="mt-8 space-y-5">
          <h2 className="display text-3xl">Client booking requests</h2>
          {bookings.length === 0 ? (
            <p className="text-muted">No booking requests submitted yet.</p>
          ) : (
            <ul className="space-y-4">
              {bookings.map((b) => (
                <li key={b.id} className="surface p-6 md:p-8">
                  <div className="flex flex-wrap items-baseline justify-between gap-4">
                    <div>
                      <h3 className="display text-2xl">{b.name}</h3>
                      <p className="meta">
                        {b.email}
                        {b.phone ? ` · ${b.phone}` : ""}
                      </p>
                    </div>
                    <select
                      aria-label={`Status for ${b.name}`}
                      className="field !w-auto bg-smoke"
                      value={b.status}
                      onChange={(e) =>
                        handleUpdateBooking(b, e.target.value as BookingDoc["status"], b.adminNotes)
                      }
                    >
                      <option value="new">New</option>
                      <option value="contacted">Contacted</option>
                      <option value="booked">Booked</option>
                      <option value="closed">Closed</option>
                    </select>
                  </div>
                  <p className="mt-3 text-gold-soft">
                    Service: {b.service}
                    {b.packageName ? ` · Package: ${b.packageName}` : ""}
                    {b.budget ? ` · Budget: ${b.budget}` : ""}
                  </p>
                  {b.songLink && (
                    <p className="mt-1">
                      <a href={b.songLink} target="_blank" rel="noopener noreferrer" className="link-quiet">
                        Open client demo link
                      </a>
                    </p>
                  )}
                  <p className="mt-4 whitespace-pre-wrap text-ivory">{b.message}</p>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </section>
  );
}
