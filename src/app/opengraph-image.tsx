import { ImageResponse } from "next/og";

export const alt = "Mayank Manan — Music Producer & Artist";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 84px",
          background: "linear-gradient(135deg, #17120d 0%, #0d0a08 58%, #211810 100%)",
          color: "#f6f0e6",
          fontFamily: "Georgia, serif",
          position: "relative",
        }}
      >
        {/* Top studio header bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderBottom: "1px solid rgba(214, 174, 100, 0.28)",
            paddingBottom: "26px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
            <div
              style={{
                width: "14px",
                height: "14px",
                borderRadius: "999px",
                background: "#d6ae64",
              }}
            />
            <span
              style={{
                fontSize: "24px",
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                color: "#eed9a8",
                fontFamily: "sans-serif",
              }}
            >
              Studio Mastering &amp; Production Suite
            </span>
          </div>
          <span
            style={{
              fontSize: "22px",
              color: "#d0c6b7",
              fontFamily: "sans-serif",
            }}
          >
            @mayankmusic21
          </span>
        </div>

        {/* Center Artist Name & Tagline */}
        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              display: "flex",
              alignItems: "baseline",
              gap: "20px",
              fontSize: "104px",
              lineHeight: 0.95,
              letterSpacing: "-0.03em",
            }}
          >
            <span>Mayank</span>
            <span style={{ fontStyle: "italic", color: "#eed9a8" }}>Manan</span>
          </div>
          <div
            style={{
              fontSize: "34px",
              color: "#d0c6b7",
              maxWidth: "880px",
              lineHeight: 1.38,
              fontFamily: "sans-serif",
            }}
          >
            Original Hindi Singles · Lofi Sessions · Music Production, Mixing &amp; Mastering
          </div>
        </div>

        {/* Bottom Accent Bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(214, 174, 100, 0.28)",
            paddingTop: "26px",
            fontFamily: "sans-serif",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "16px",
              fontSize: "22px",
              color: "#eed9a8",
            }}
          >
            <span>Spotify Verified Artist</span>
            <span style={{ color: "rgba(214, 174, 100, 0.5)" }}>•</span>
            <span>Custom Song Production &amp; Mixing</span>
          </div>

          <div
            style={{
              padding: "12px 28px",
              borderRadius: "999px",
              background: "#d6ae64",
              color: "#0d0a08",
              fontSize: "22px",
              fontWeight: 700,
            }}
          >
            Listen &amp; Book a Session
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
