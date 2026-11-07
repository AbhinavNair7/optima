import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Laive Health — bloodwork scored against an optimal range.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "80px",
          background:
            "linear-gradient(135deg, #fafaf9 0%, #f5f5f4 50%, #f0f0ee 100%)",
          fontFamily: "system-ui, -apple-system, sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            fontSize: "28px",
            fontWeight: 600,
            color: "#0a0a0a",
            letterSpacing: "-0.02em",
          }}
        >
          <div
            style={{
              width: "12px",
              height: "12px",
              borderRadius: "999px",
              background: "#0a0a0a",
            }}
          />
          Laive Health
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
          <div
            style={{
              fontSize: "76px",
              fontWeight: 600,
              letterSpacing: "-0.035em",
              lineHeight: 1.02,
              color: "#0a0a0a",
              maxWidth: "900px",
            }}
          >
            See where your bloodwork should be, not just where it is.
          </div>
          <div
            style={{
              fontSize: "28px",
              color: "#525252",
              lineHeight: 1.35,
              maxWidth: "850px",
            }}
          >
            Every marker scored against an optimal range. Grouped into four
            outcomes that matter.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            gap: "16px",
            fontSize: "20px",
            color: "#525252",
            letterSpacing: "-0.01em",
          }}
        >
          <span>Live Longer</span>
          <span style={{ color: "#a3a3a3" }}>·</span>
          <span>Move Freely</span>
          <span style={{ color: "#a3a3a3" }}>·</span>
          <span>Think Sharper</span>
          <span style={{ color: "#a3a3a3" }}>·</span>
          <span>Look Better</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
