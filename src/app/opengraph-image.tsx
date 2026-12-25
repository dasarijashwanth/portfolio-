import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Jashwanth Dasari — AI Engineer & Data Scientist";
export const size = { width: 1200, height: 630 };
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
          backgroundColor: "#F8F7F4",
          color: "#111827",
          padding: "72px 84px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "12px", fontSize: "22px", color: "#4B5563" }}>
          <div style={{ width: "12px", height: "12px", borderRadius: "9999px", backgroundColor: "#142E96" }} />
          <span>~/jashu · AI Engineer at StylecraftUS</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          <span style={{ fontSize: "74px", fontWeight: 600, lineHeight: 1.04, letterSpacing: "-0.04em" }}>
            Turning messy operations
          </span>
          <span style={{ fontSize: "74px", fontWeight: 600, lineHeight: 1.04, letterSpacing: "-0.04em" }}>
            into sharp AI systems
          </span>
          <span
            style={{
              fontSize: "74px",
              fontWeight: 600,
              lineHeight: 1.08,
              letterSpacing: "-0.04em",
              backgroundColor: "#FDE087",
              padding: "0 14px",
              alignSelf: "flex-start",
            }}
          >
            that run themselves.
          </span>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", fontSize: "20px", color: "#4B5563" }}>
          <span>Dasari Jashwanth · M.S. Data Science, FAU (3.88 GPA)</span>
          <span>Boca Raton / Delray Beach, FL</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
