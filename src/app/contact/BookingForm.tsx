"use client";

import { useActionState } from "react";
import { useSearchParams } from "next/navigation";
import { packages } from "@/lib/site";
import { submitBooking, type BookingState } from "./actions";

const services = [
  "Music production",
  "Mixing",
  "Mastering",
  "Songwriting and composition",
  "Vocal recording",
  "Jingles and background scores",
  "Not sure yet",
];

const initial: BookingState = { status: "idle" };

function Label({ htmlFor, children, optional }: { htmlFor: string; children: React.ReactNode; optional?: boolean }) {
  return (
    <label htmlFor={htmlFor} className="mb-2 block text-[0.95rem]">
      {children}
      {optional && <span className="ml-1.5 text-sm text-muted">(optional)</span>}
    </label>
  );
}

function FieldError({ id, text }: { id: string; text?: string }) {
  if (!text) return null;
  return (
    <p id={id} className="mt-2 text-sm text-[#f0a08a]">
      {text}
    </p>
  );
}

export function BookingForm() {
  const params = useSearchParams();
  const preselected = params.get("package") ?? "";
  const [state, action, pending] = useActionState(submitBooking, initial);
  const fe = state.fieldErrors ?? {};

  if (state.status === "success") {
    return (
      <div className="surface p-10 md:p-14" role="status">
        <p className="display text-4xl">Thank you.</p>
        <p className="mt-4 text-muted">{state.message}</p>
      </div>
    );
  }

  return (
    <form action={action} className="surface grid gap-6 p-7 md:p-10" noValidate>
      {/* Honeypot field, hidden from people and screen readers */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="company">Company</label>
        <input id="company" name="company" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <Label htmlFor="name">Your name</Label>
          <input id="name" name="name" className="field" autoComplete="name" required aria-invalid={!!fe.name} aria-describedby={fe.name ? "name-error" : undefined} />
          <FieldError id="name-error" text={fe.name} />
        </div>
        <div>
          <Label htmlFor="email">Email</Label>
          <input id="email" name="email" type="email" className="field" autoComplete="email" required aria-invalid={!!fe.email} aria-describedby={fe.email ? "email-error" : undefined} />
          <FieldError id="email-error" text={fe.email} />
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <Label htmlFor="phone" optional>
            WhatsApp or phone
          </Label>
          <input id="phone" name="phone" type="tel" className="field" autoComplete="tel" placeholder="+91" />
        </div>
        <div>
          <Label htmlFor="service">Service</Label>
          <select id="service" name="service" className="field" defaultValue="" required aria-invalid={!!fe.service} aria-describedby={fe.service ? "service-error" : undefined}>
            <option value="" disabled>
              Choose a service
            </option>
            {services.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
          <FieldError id="service-error" text={fe.service} />
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <Label htmlFor="package" optional>
            Package
          </Label>
          <select id="package" name="package" className="field" defaultValue={preselected}>
            <option value="">No package yet</option>
            {packages.map((p) => (
              <option key={p.name} value={p.name}>
                {p.name}
              </option>
            ))}
          </select>
        </div>
        <div>
          <Label htmlFor="budget" optional>
            Budget
          </Label>
          <select id="budget" name="budget" className="field" defaultValue="">
            <option value="">Prefer not to say</option>
            <option>Under ₹10,000</option>
            <option>₹10,000 to ₹25,000</option>
            <option>₹25,000 to ₹50,000</option>
            <option>Above ₹50,000</option>
          </select>
        </div>
      </div>

      <div>
        <Label htmlFor="song_link" optional>
          Link to your demo
        </Label>
        <input id="song_link" name="song_link" type="url" className="field" placeholder="Drive, WeTransfer or YouTube link" />
      </div>

      <div>
        <Label htmlFor="message">About your song</Label>
        <textarea
          id="message"
          name="message"
          rows={5}
          className="field resize-y"
          placeholder="Genre, references you love, deadline, and anything else I should know."
          required
          aria-invalid={!!fe.message}
          aria-describedby={fe.message ? "message-error" : undefined}
        />
        <FieldError id="message-error" text={fe.message} />
      </div>

      {state.status === "error" && state.message && (
        <p role="alert" className="rounded-xl bg-[#f0a08a]/10 px-4 py-3 text-[0.95rem] text-[#f5c1b3]">
          {state.message}
        </p>
      )}

      <div className="flex flex-wrap items-center gap-4">
        <button type="submit" className="btn btn-gold disabled:opacity-60" disabled={pending} id="booking-submit">
          {pending ? "Sending request…" : "Send request"}
        </button>
        <p className="text-sm text-muted">Replies within two working days.</p>
      </div>
    </form>
  );
}
