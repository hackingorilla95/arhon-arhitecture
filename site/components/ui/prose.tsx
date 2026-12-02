import { md } from "@/lib/markdown";

/** Rendered markdown from our own content files. */
export function Prose({ source, className = "" }: { source: string | null | undefined; className?: string }) {
  return <div className={`prose-arhon ${className}`} dangerouslySetInnerHTML={{ __html: md(source) }} />;
}
