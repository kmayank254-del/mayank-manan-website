"use client";

import { useState } from "react";

export function CoverThumb({
  src,
  title,
  size = 64,
  priority = false,
}: {
  src: string;
  title: string;
  size?: number;
  priority?: boolean;
}) {
  const [failed, setFailed] = useState(false);
  const initials = title
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? "")
    .join("");

  if (failed || !src) {
    return (
      <div
        style={{ width: size, height: size }}
        className="grid shrink-0 place-items-center rounded-xl border border-ivory/12 bg-ember text-gold-soft"
        aria-hidden="true"
      >
        <span className="display text-xl">{initials || "MM"}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={`Cover art for ${title}`}
      width={size}
      height={size}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      onError={() => setFailed(true)}
      style={{ width: size, height: size }}
      className="shrink-0 rounded-xl border border-ivory/12 bg-ember object-cover shadow-[0_10px_24px_-12px_rgba(0,0,0,0.8)]"
    />
  );
}
