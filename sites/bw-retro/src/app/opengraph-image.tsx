import { ImageResponse } from "next/og";

export const alt = "Abbas' Smoothies: legendary smoozies in downtown London, Ontario";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const stripes = ["#FFB21A", "#E0157A", "#E3263C", "#9CC65A"];
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#FFB21A", position: "relative", fontFamily: "sans-serif" }}>
        <div style={{ position: "absolute", right: 0, top: 0, bottom: 0, width: 420, display: "flex" }}>
          {stripes.map((c) => (
            <div key={c} style={{ flex: 1, background: c, borderLeft: "6px solid #16120e" }} />
          ))}
        </div>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", padding: 70, width: 780 }}>
          <div
            style={{
              display: "flex",
              alignSelf: "flex-start",
              background: "#16120e",
              color: "#fff6e6",
              borderRadius: 40,
              padding: "16px 40px",
              fontSize: 96,
              fontWeight: 900,
              letterSpacing: 2,
            }}
          >
            ABBAS
          </div>
          <div style={{ fontSize: 76, fontWeight: 900, color: "#16120e", marginTop: 34, lineHeight: 1 }}>Legendary Smoozies</div>
          <div style={{ fontSize: 34, fontWeight: 700, color: "#16120e", marginTop: 22, opacity: 0.8 }}>
            Za best in za west · 531 Richmond St, London ON · Open late
          </div>
        </div>
      </div>
    ),
    size,
  );
}
