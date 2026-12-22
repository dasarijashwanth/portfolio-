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
          backgroundColor: "#ECEBE6",
          color: "#121212",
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
              backgroundColor: "#FF4518",
            }}
          />
          <span style={{ fontSize: "22px", color: "#5D5C57", fontWeight: 600, letterSpacing: "0.08em" }}>
            JASHWANTH DASARI · AI ENGINEER AT STYLECRAFTUS
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
          <span style={{ fontSize: "96px", fontWeight: 800, lineHeight: 0.94, letterSpacing: "-0.04em" }}>
            JASHU / DJ
          </span>
          <span style={{ fontSize: "28px", color: "#5D5C57", maxWidth: "860px" }}>
            Internal AI platforms, ML research, executive dashboards, and full-stack software built to ship.
          </span>
        </div>

        <div style={{ display: "flex", gap: "12px" }}>
          {["StyleCraft 360", "CraftLens", "DJ FinVault", "StyleCraft Pro", "StylecraftReach"].map((t) => (
            <div
              key={t}
              style={{
                padding: "10px 20px",
                borderRadius: "9999px",
                backgroundColor: "#121212",
                fontSize: "20px",
                color: "#ECEBE6",
              }}
            >
              {t}
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size }
  );
}
