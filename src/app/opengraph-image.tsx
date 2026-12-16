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
          backgroundColor: "#0b1120",
          color: "#f8fafc",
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
              backgroundColor: "#38bdf8",
            }}
          />
          <span style={{ fontSize: "24px", color: "#93c5fd", fontWeight: 600 }}>
            {profile.brand} · {profile.role}
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          <span style={{ fontSize: "88px", fontWeight: 700, lineHeight: 0.96, letterSpacing: "-0.03em" }}>
            {profile.name}
          </span>
          <span style={{ fontSize: "28px", color: "rgba(248, 250, 252, 0.78)", maxWidth: "820px" }}>
            Precision internal AI tools, executive dashboards &amp; full-stack products.
          </span>
        </div>

        <div style={{ display: "flex", gap: "14px" }}>
          {["StyleCraft 360", "CraftLens", "DJ FinVault", "StyleCraft Pro", "StylecraftReach"].map((t) => (
            <div
              key={t}
              style={{
                padding: "10px 20px",
                borderRadius: "9999px",
                backgroundColor: "rgba(37, 99, 235, 0.16)",
                border: "1px solid rgba(96, 165, 250, 0.4)",
                fontSize: "20px",
                color: "#bfdbfe",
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
