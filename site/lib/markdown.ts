import { Marked } from "marked";
import redirects from "@/content/redirects.json";

/* Content markdown comes from our own build script (scraped + cleaned), never from users. */
const marked = new Marked({ gfm: true, breaks: false });
const OLD = new Map(redirects.map((r) => [r.from.replace(/\/$/, ""), r.to]));

export function md(src: string | null | undefined) {
  if (!src) return "";
  return (marked.parse(src) as string)
    /* links to the old site point at the new pages */
    .replace(/href="https?:\/\/(?:www\.)?arhon\.ro(\/[^"#?]*)?"/g, (_m, path: string = "/") => `href="${OLD.get(path.replace(/\/$/, "")) ?? path}"`)
    .replace(/<a href="(https?:\/\/[^"]+)"/g, '<a href="$1" target="_blank" rel="noopener noreferrer"');
}
