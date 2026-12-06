import { ImageResponse } from "next/og";
import { BREAKDOWNS, STUDIO } from "@/components/packages/data";

// The card a package link unfurls into in a DM or a text: the sheet itself,
// in miniature, on FZY's paper.

export const runtime = "edge";
export const alt = "Website packages from FZY Development";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image({ params }: { params: { slug: string } }) {
  const b = BREAKDOWNS[params.slug];
  const prices = b ? b.packages.map((p) => `$${String(p.price).replace(/\B(?=(\d{3})+(?!\d))/g, ",")}`).join("  ·  ") : "";
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#f2f1ed", padding: "56px 80px 0" }}>
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            background: "#ffffff",
            border: "1px solid rgba(20,20,20,0.10)",
            borderBottom: "0",
            padding: "56px 64px",
            color: "#141414",
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", borderBottom: "2px solid #141414", paddingBottom: 24 }}>
            <div style={{ fontSize: 64, fontWeight: 700, letterSpacing: "-0.05em", lineHeight: 0.8 }}>FZY</div>
            <div style={{ fontSize: 22, color: "#686864", letterSpacing: "0.12em" }}>{STUDIO.site}</div>
          </div>
          <div style={{ marginTop: 52, fontSize: 22, letterSpacing: "0.2em", color: "#686864" }}>
            {b ? `FOR ${b.client.business.toUpperCase()}` : ""}
          </div>
          <div style={{ marginTop: 14, fontSize: 80, fontWeight: 700, letterSpacing: "-0.045em", lineHeight: 1.02 }}>
            {b ? b.title : "Website packages"}
          </div>
          <div style={{ marginTop: "auto", display: "flex", fontSize: 32, color: "#3b3b38" }}>{prices}</div>
        </div>
      </div>
    ),
    size,
  );
}
