// Snapshots details.md (and the poster files it points at) into lib/content.json before dev and build,
// because the Cloudflare Worker has no filesystem to read them from at request time.
import { writeFileSync } from "node:fs";
import { getContent } from "../lib/data.ts";

writeFileSync("lib/content.json", JSON.stringify(getContent(), null, 2) + "\n");
