"use server";

import { FieldValue } from "firebase-admin/firestore";
import { getAdminDb } from "@/lib/firebase-admin";
import { serviceOptions } from "@/lib/site";
import { getSupabase } from "@/lib/supabase";

export type BookingState = {
  status: "idle" | "success" | "error";
  message?: string;
  fieldErrors?: Partial<Record<"name" | "email" | "service" | "message", string>>;
};

const BASE_SERVICES = new Set<string>(serviceOptions);

function clean(value: FormDataEntryValue | null, max: number) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

export async function submitBooking(_prev: BookingState, formData: FormData): Promise<BookingState> {
  // Honeypot: real people never fill this hidden field
  if (clean(formData.get("company"), 200)) {
    return { status: "success", message: "Thanks! Your request has been received." };
  }

  const name = clean(formData.get("name"), 120);
  const email = clean(formData.get("email"), 200);
  const phone = clean(formData.get("phone"), 30);
  const service = clean(formData.get("service"), 80);
  const packageName = clean(formData.get("package"), 80);
  const budget = clean(formData.get("budget"), 60);
  const message = clean(formData.get("message"), 4000);
  const rawSongLink = clean(formData.get("song_link"), 490);
  const songLink =
    rawSongLink && !/^https?:\/\//i.test(rawSongLink) ? `https://${rawSongLink}` : rawSongLink;

  const fieldErrors: BookingState["fieldErrors"] = {};
  if (name.length < 2) fieldErrors.name = "Enter your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    fieldErrors.email = "Enter a valid email address, like name@example.com.";
  }
  if (!service || (service.length > 80 && !BASE_SERVICES.has(service))) {
    fieldErrors.service = "Choose the service you need.";
  }
  if (message.length < 10) {
    fieldErrors.message = "Tell me a little about your song (at least 10 characters).";
  }
  if (Object.keys(fieldErrors).length) {
    return { status: "error", message: "Check the highlighted fields and try again.", fieldErrors };
  }

  // Primary storage: Firestore Enterprise (mayank-manan-db) on Google Cloud
  try {
    const db = getAdminDb();
    await db.collection("booking_requests").add({
      name,
      email,
      phone,
      service,
      packageName,
      budget,
      songLink,
      message,
      status: "new",
      adminNotes: "",
      createdAt: FieldValue.serverTimestamp(),
      updatedAt: FieldValue.serverTimestamp(),
    });
    return { status: "success", message: "Request sent. Thank you for sharing your project details." };
  } catch (firestoreErr) {
    // Optional secondary fallback if Supabase env vars are configured locally
    const supabase = getSupabase();
    if (supabase) {
      const { error } = await supabase.from("booking_requests").insert({
        name,
        email,
        phone: phone || null,
        service,
        package: packageName || null,
        budget: budget || null,
        song_link: songLink || null,
        message,
      });
      if (!error) {
        return { status: "success", message: "Request sent. Thank you for sharing your project details." };
      }
    }
    console.error("booking write failed", firestoreErr);
    return {
      status: "error",
      message: "Your request could not be saved right now. Please try again or message on Instagram @mayankmusic21.",
    };
  }
}
