import { ImageResponse } from "next/og";
import { content } from "@/lib/content";

const { profile } = content();

export const alt = profile.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 80,
          background: "#1652d8",
          color: "white",
        }}
      >
        <div style={{ fontSize: 120, fontWeight: 700 }}>{profile.name}</div>
        <div style={{ fontSize: 44, marginTop: 24, opacity: 0.85 }}>{profile.description}</div>
      </div>
    ),
    size,
  );
}
