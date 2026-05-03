import { ImageResponse } from "next/og";
import { isLocale } from "@/lib/locale";

export const runtime = "edge";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export const alt = "Agentica Studio — boutique web studio in Florence";

export default async function OpengraphImage({ params }: { params: { locale: string } }) {
  const locale = isLocale(params.locale) ? params.locale : "it";
  const headline =
    locale === "it"
      ? "Studio appena nato. Quello che vedi è il primo lavoro."
      : "Studio just opened. What you see is the first piece of work.";
  const sub = locale === "it" ? "Agentica Studio · Firenze · 2026" : "Agentica Studio · Florence · 2026";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          backgroundColor: "#0a0b0e",
          color: "#e9ecef",
          padding: "72px 88px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          fontFamily: "monospace",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 22, color: "#7a8088", letterSpacing: 2 }}>
          <span style={{ width: 12, height: 12, borderRadius: 999, backgroundColor: "#3fe0a6", display: "block" }} />
          <span style={{ color: "#3fe0a6" }}>LIVE</span>
          <span>·</span>
          <span>AGENTICA / STUDIO</span>
          <span>·</span>
          <span>v0.1.0 — 1ST BUILD</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <p
            style={{
              fontSize: 70,
              lineHeight: 1.02,
              letterSpacing: -2.5,
              fontWeight: 500,
              color: "#e9ecef",
              maxWidth: 980,
            }}
          >
            {headline}
          </p>
          <p style={{ fontSize: 22, color: "#7a8088", letterSpacing: 1 }}>{sub}</p>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 18, color: "#7a8088", letterSpacing: 2 }}>
          <span>FIRENZE 43.7696° N · 11.2558° E</span>
          <span style={{ color: "#3fe0a6" }}>agentica.studio</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
