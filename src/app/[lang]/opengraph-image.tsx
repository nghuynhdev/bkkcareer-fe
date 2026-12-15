import { ImageResponse } from "next/og";
import { jobRecords } from "@/data/jobs";

export const alt = "Rich and Fun is hiring in Bangkok";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/**
 * Social preview. Latin text only: the built-in OG font has no Thai/Chinese
 * glyphs, and fetching fonts at build time would make the build depend on the network.
 */
export default function OpengraphImage() {
  const count = String(jobRecords.length).padStart(2, "0");
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#f6f2ea", padding: 72, fontFamily: "sans-serif" }}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", flex: 1 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
            <div
              style={{ width: 72, height: 72, borderRadius: 18, background: "#c8371c", display: "flex", alignItems: "center", justifyContent: "center" }}
            >
              <svg width="54" height="54" viewBox="0 0 32 32">
                <path
                  fill="#f6f2ea"
                  fillRule="evenodd"
                  d="M8.5 7h9.6a6.4 6.4 0 0 1 2.3 12.38L25 25.5h-5l-4.1-5.6h-3.1v5.6H8.5Zm4.3 3.7v5.6h5.1a2.8 2.8 0 0 0 0-5.6Z"
                />
              </svg>
            </div>
            <span style={{ fontSize: 36, fontWeight: 700, color: "#16140f" }}>Rich and Fun Careers</span>
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontSize: 80, fontWeight: 800, color: "#16140f", lineHeight: 1.05 }}>TikTok Shop & KOL jobs</span>
            <span style={{ fontSize: 80, fontWeight: 800, color: "#c8371c", lineHeight: 1.05 }}>in central Bangkok</span>
          </div>
          <span style={{ fontSize: 30, color: "#5e584d" }}>PIER 111, near CentralWorld. Fresh graduates welcome.</span>
        </div>
        <div
          style={{
            width: 300,
            background: "#16140f",
            borderRadius: 36,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            color: "#f6f2ea",
          }}
        >
          <span style={{ fontSize: 180, fontWeight: 700, lineHeight: 1 }}>{count}</span>
          <span style={{ fontSize: 30, marginTop: 12, opacity: 0.75 }}>open roles</span>
        </div>
      </div>
    ),
    size,
  );
}
