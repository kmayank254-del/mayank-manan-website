"use server";

import { getSupabase } from "@/lib/supabase";

export type BookingState = {
  status: "idle" | "success" | "error";
  message?: string;
  fieldErrors?: Partial<Record<"name" | "email" | "service" | "message", string>>;
};

const SERVICES = new Set([
  "Music production",
  "Mixing",
  "Mastering",
  "Songwriting and composition",
  "Vocal recording",
  "Jingles and background scores",
  "Not sure yet",
]);

function clean(value: FormDataEntryValue | null, max: number) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

export async function submitBooking(_prev: BookingState, formData: FormData): Promise<BookingState> {
  // Honeypot: real people never fill this hidden field
  if (clean(formData.get("company"), 200)) {
    return { status: "success", message: "Thanks! Your request has been sent." };
  }

  const name = clean(formData.get("name"), 120);
  const email = clean(formData.get("email"), 200);
  const phone = clean(formData.get("phone"), 30);
  const service = clean(formData.get("service"), 80);
  const packageName = clean(formData.get("package"), 80);
  const budget = clean(formData.get("budget"), 40);
  const message = clean(formData.get("message"), 4000);
  const songLink = clean(formData.get("song_link"), 500);

  const fieldErrors: BookingState["fieldErrors"] = {};
  if (name.length < 2) fieldErrors.name = "Enter your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) fieldErrors.email = "Enter a valid email address, like name@example.com.";
  if (!SERVICES.has(service)) fieldErrors.service = "Choose the service you need.";
  if (message.length < 10) fieldErrors.message = "Tell me a little about your song (at least 10 characters).";
  if (Object.keys(fieldErrors).length) {
    return { status: "error", message: "Check the highlighted fields and try again.", fieldErrors };
  }

  const supabase = getSupabase();
  if (!supabase) {
    return {
      status: "error",
      message: "Online booking is being set up. Please message on Instagram @mayankmusic21 for now.",
    };
  }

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

  if (error) {
    console.error("booking insert failed", error.message);
    return { status: "error", message: "Your request could not be sent. Try again in a minute." };
  }

  return { status: "success", message: "Request sent. You will hear back within two working days." };
}
