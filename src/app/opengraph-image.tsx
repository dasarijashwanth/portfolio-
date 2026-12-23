import { ImageResponse } from "next/og";
import { profile } from "@/data/portfolio";

export const runtime = "edge";
export const alt = `${profile.name} — ${profile.role}`;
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
          backgroundColor: "#000000",
          backgroundImage:
            "radial-gradient(circle at 82% 20%, rgba(142, 29, 57, 0.42), transparent 46%), radial-gradient(circle at 18% 85%, rgba(156, 201, 235, 0.18), transparent 42%)",
          color: "#f5f5f7",
          padding: "70px 80px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
          <div
            style={{
              width: "14px",
              height: "14px",
              borderRadius: "9999px",
              backgroundColor: "#d9486c",
            }}
          />
          <span style={{ fontSize: "24px", color: "#a1a1a6", fontWeight: 600 }}>
            {profile.brand} · {profile.role}
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
          <span style={{ fontSize: "88px", fontWeight: 700, lineHeight: 0.96, letterSpacing: "-0.04em" }}>
            {profile.name}
          </span>
          <span style={{ fontSize: "28px", color: "#a1a1a6", maxWidth: "840px" }}>
            AI systems, executive telemetry dashboards, and full-stack software built at Pro precision.
          </span>
        </div>

        <div style={{ display: "flex", gap: "14px" }}>
          {["StyleCraft 360", "CraftLens", "DJ FinVault", "StyleCraft Pro", "StylecraftReach"].map((t) => (
            <div
              key={t}
              style={{
                padding: "10px 20px",
                borderRadius: "9999px",
                backgroundColor: "rgba(255, 255, 255, 0.06)",
                border: "1px solid rgba(255, 255, 255, 0.16)",
                fontSize: "20px",
                color: "#f5f5f7",
              }}
            >
              {t}
            </div>
          ))}
        </div>
      </div>
    ),
    size
  );
}
