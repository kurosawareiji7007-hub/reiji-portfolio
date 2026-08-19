import { ImageResponse } from "next/og";
import { portfolio, roleLine } from "@/data/portfolio";

export const alt = portfolio.site.title;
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
          background: "#07080d",
          padding: "72px",
          color: "#eef1f7",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 22,
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: "#6ee7f2",
          }}
        >
          {portfolio.location}
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              fontSize: 72,
            fontWeight: 600,
              letterSpacing: "-0.04em",
            }}
          >
            {portfolio.name}
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 18,
              fontSize: 28,
              color: "#8eb4ff",
            }}
          >
            {roleLine}
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 28,
              maxWidth: 900,
              fontSize: 26,
              lineHeight: 1.45,
              color: "#9096a8",
            }}
          >
            {portfolio.hero.statement}
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
