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
          backgroundColor: "#0b3d2c",
          color: "#f6f3ec",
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
              backgroundColor: "#7ee2b0",
            }}
          />
          <span style={{ fontSize: "24px", color: "#f2c14e", fontWeight: 600 }}>
            {profile.brand} · {profile.role}
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          <span style={{ fontSize: "88px", fontWeight: 700, lineHeight: 0.96, letterSpacing: "-0.03em" }}>
            {profile.name}
          </span>
          <span style={{ fontSize: "28px", color: "rgba(246, 243, 236, 0.82)", maxWidth: "820px" }}>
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
                backgroundColor: "rgba(255,255,255,0.08)",
                border: "1px solid rgba(242, 193, 78, 0.4)",
                fontSize: "20px",
                color: "#f2c14e",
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
