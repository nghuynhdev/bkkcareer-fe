import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/** iOS home-screen icon: the same R mark as icon.svg, full-bleed. */
export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#c8371c" }}>
        <svg width="132" height="132" viewBox="0 0 32 32">
          <path
            fill="#f6f2ea"
            fillRule="evenodd"
            d="M8.5 7h9.6a6.4 6.4 0 0 1 2.3 12.38L25 25.5h-5l-4.1-5.6h-3.1v5.6H8.5Zm4.3 3.7v5.6h5.1a2.8 2.8 0 0 0 0-5.6Z"
          />
        </svg>
      </div>
    ),
    size,
  );
}
