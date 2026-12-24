import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { content } from "@/lib/content";

const { profile } = content();

export const alt = profile.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Drawn once at build time, so reading a file is fine even though Workers have no filesystem.
export default async function Image() {
  // A stretch of public/garden/flowers-winter.webp, as PNG because ImageResponse can't draw WebP.
  const garden = await readFile(join(process.cwd(), "app/og-garden.png"), "base64");
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#1b3a5c",
          color: "white",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", padding: "64px 72px 0" }}>
          <div style={{ fontSize: 36, opacity: 0.8 }}>{profile.name}</div>
          <div style={{ fontSize: 80, lineHeight: 1.1, letterSpacing: "-0.03em", marginTop: 28, whiteSpace: "pre-wrap" }}>
            {profile.headline}
          </div>
        </div>
        <img src={`data:image/png;base64,${garden}`} alt="" width={1200} height={240} />
      </div>
    ),
    size,
  );
}
