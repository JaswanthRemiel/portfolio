import { getContent, type Content } from "./data";
import built from "./content.json";

// Dev re-reads details.md on every render; production uses the snapshot from `npm run build` (no filesystem on Workers).
export const content = (): Content => (process.env.NODE_ENV === "development" ? getContent() : (built as Content));
