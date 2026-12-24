"use client";

import { useActionState, useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { packages, serviceOptions } from "@/lib/site";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { submitBooking, type BookingState } from "./actions";

const initial: BookingState = { status: "idle" };

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
  }
}

function resolveSelection(packageParam: string | null, serviceParam: string | null) {
  const trimmedPkg = packageParam ? packageParam.trim().slice(0, 80) : "";
  const pkgMatch = trimmedPkg
    ? packages.find((p) => p.name.toLowerCase() === trimmedPkg.toLowerCase())
    : undefined;
  const svcMatch = serviceParam
    ? serviceOptions.find((s) => s.toLowerCase() === serviceParam.trim().toLowerCase())
    : undefined;

  return {
    pkg: pkgMatch?.name ?? trimmedPkg,
    svc: svcMatch ?? pkgMatch?.service ?? "",
  };
}

function Label({ htmlFor, children, optional }: { htmlFor: string; children: React.ReactNode; optional?: boolean }) {
  return (
    <label htmlFor={htmlFor} className="mb-2 block text-[1rem] font-medium text-ivory">
      {children}
      {optional && <span className="ml-1.5 text-[0.95rem] font-normal text-muted">(optional)</span>}
    </label>
  );
}

function FieldError({ id, text }: { id: string; text?: string }) {
  if (!text) return null;
  return (
    <p id={id} className="mt-2 text-[0.95rem] text-[#f5b4a2]">
      {text}
    </p>
  );
}

export function BookingForm({ whatsappNumber = "" }: { whatsappNumber?: string }) {
  const params = useSearchParams();
  const queryKey = `${params.get("package") ?? ""}|${params.get("service") ?? ""}`;
  const resolved = resolveSelection(params.get("package"), params.get("service"));

  const [lastQueryKey, setLastQueryKey] = useState(queryKey);
  const [selectedPackage, setSelectedPackage] = useState(resolved.pkg);
  const [selectedService, setSelectedService] = useState(resolved.svc);
  const conversionFiredRef = useRef(false);

  // Sync controlled selects whenever URL query params change
  if (queryKey !== lastQueryKey) {
    setLastQueryKey(queryKey);
    setSelectedPackage(resolved.pkg);
    setSelectedService(resolved.svc);
  }

  const [state, action, pending] = useActionState(submitBooking, initial);
  const fe = state.fieldErrors ?? {};

  // Confirmed conversion tracking: fires ONLY after server validates & records the booking
  useEffect(() => {
    if (state.status !== "success" || conversionFiredRef.current) return;
    conversionFiredRef.current = true;
    const payload = {
      service: selectedService || "unspecified",
      package_name: selectedPackage || "none",
    };
    if (typeof window !== "undefined") {
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({ event: "booking_submitted", ...payload });
      window.gtag?.("event", "generate_lead", payload);
      window.fbq?.("track", "Lead", { content_name: payload.service, content_category: payload.package_name });
    }
  }, [state.status, selectedService, selectedPackage]);

  function handlePackageChange(nextPkg: string) {
    setSelectedPackage(nextPkg);
    const match = packages.find((p) => p.name === nextPkg);
    if (match && !selectedService) {
      setSelectedService(match.service);
    }
  }

  const whatsappUrl = buildWhatsAppUrl(whatsappNumber, {
    service: selectedService,
    packageName: selectedPackage,
  });

  if (state.status === "success") {
    return (
      <div className="console-deck p-10 md:p-14" role="status">
        <p className="text-[0.92rem] font-medium text-gold-soft">Request received</p>
        <p className="display mt-2 text-4xl text-ivory">Thank you.</p>
        <p className="mt-4 text-muted">{state.message}</p>
        {whatsappUrl && (
          <div className="mt-8 border-t border-ivory/10 pt-6">
            <p className="meta">Want to send a voice note directly right now?</p>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost mt-3"
            >
              Message on WhatsApp<span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
        )}
      </div>
    );
  }

  return (
    <form action={action} className="console-deck grid gap-6 p-7 md:p-10" noValidate>
      {/* Honeypot field, hidden from people and screen readers */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="company">Company</label>
        <input id="company" name="company" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <Label htmlFor="name">Your name</Label>
          <input
            id="name"
            name="name"
            className="field"
            autoComplete="name"
            required
            aria-invalid={!!fe.name}
            aria-describedby={fe.name ? "name-error" : undefined}
          />
          <FieldError id="name-error" text={fe.name} />
        </div>
        <div>
          <Label htmlFor="email">Email</Label>
          <input
            id="email"
            name="email"
            type="email"
            className="field"
            autoComplete="email"
            required
            aria-invalid={!!fe.email}
            aria-describedby={fe.email ? "email-error" : undefined}
          />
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
          <select
            id="service"
            name="service"
            className="field bg-smoke"
            value={selectedService}
            onChange={(e) => setSelectedService(e.target.value)}
            required
            aria-invalid={!!fe.service}
            aria-describedby={fe.service ? "service-error" : undefined}
          >
            <option value="" disabled>
              Choose a service
            </option>
            {serviceOptions.map((s) => (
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
            Project type
          </Label>
          <select
            id="package"
            name="package"
            className="field bg-smoke"
            value={selectedPackage}
            onChange={(e) => handlePackageChange(e.target.value)}
          >
            <option value="">No package selected</option>
            {packages.map((p) => (
              <option key={p.name} value={p.name}>
                {p.name}
              </option>
            ))}
            {selectedPackage && !packages.some((p) => p.name === selectedPackage) && (
              <option value={selectedPackage}>{selectedPackage}</option>
            )}
          </select>
        </div>
        <div>
          <Label htmlFor="budget" optional>
            Budget range
          </Label>
          <select id="budget" name="budget" className="field bg-smoke" defaultValue="">
            <option value="">Prefer not to say</option>
            <option value="Discuss after review">Discuss after demo review</option>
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
          placeholder="Genre, references you like, timeline, and what stage the song is at."
          required
          aria-invalid={!!fe.message}
          aria-describedby={fe.message ? "message-error" : undefined}
        />
        <FieldError id="message-error" text={fe.message} />
      </div>

      {state.status === "error" && state.message && (
        <p role="alert" className="rounded-xl bg-[#f0a08a]/12 px-4 py-3 text-[1rem] text-[#f7cbc0]">
          {state.message}
        </p>
      )}

      <div className="flex flex-wrap items-center gap-3">
        <button type="submit" className="btn btn-gold disabled:opacity-60" disabled={pending} id="booking-submit">
          {pending ? "Sending request…" : "Send request"}
        </button>
        {whatsappUrl && (
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-ghost"
            id="booking-whatsapp"
          >
            Chat on WhatsApp<span className="sr-only"> (opens in a new tab)</span>
          </a>
        )}
      </div>
    </form>
  );
}
