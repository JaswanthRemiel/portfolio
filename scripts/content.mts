// Snapshots details.md (and the poster files it points at) into lib/content.json before dev and build,
// because the Cloudflare Worker has no filesystem to read them from at request time.
import { readFileSync, writeFileSync } from "node:fs";
import { getContent } from "../lib/data.ts";

writeFileSync("lib/content.json", JSON.stringify(getContent(), null, 2) + "\n");
// The share image is drawn on request, so its artwork has to be in the bundle too.
writeFileSync("lib/og-garden.json", JSON.stringify(readFileSync("app/og-garden.png", "base64")) + "\n");
