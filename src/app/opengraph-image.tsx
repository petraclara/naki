import { ImageResponse } from "next/og";
import { business } from "@/config/business";

export const alt = "NAKI — Take Your Business Digital.";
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
          padding: "64px",
          background: "#1a3c34",
          color: "#f7f5f1",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 28,
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: "#d4a574",
            fontWeight: 600,
          }}
        >
          {business.name}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div
            style={{
              display: "flex",
              fontSize: 72,
              lineHeight: 1.05,
              fontWeight: 700,
              maxWidth: 900,
            }}
          >
            Take Your Business Digital.
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 28,
              lineHeight: 1.4,
              color: "#d7e0dc",
              maxWidth: 820,
            }}
          >
            Build your online presence. Digitize manual processes. Turn your
            data into better decisions.
          </div>
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 22,
            color: "#b7c7c1",
          }}
        >
          Digital solutions for growing businesses in Kenya
        </div>
      </div>
    ),
    { ...size },
  );
}
