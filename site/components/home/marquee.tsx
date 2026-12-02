import { MarqueeMotion } from "./marquee-motion";

/**
 * Where the work stands: project locations in the display face. The row runs on
 * its own, flips direction with the scroll, and the width axis opens up with
 * scroll speed (condensed at rest, wide when you move fast).
 * Server markup; motion in MarqueeMotion.
 */
export function Marquee({ words }: { words: string[] }) {
  const row = (
    <span className="flex shrink-0 items-center">
      {words.map((w) => (
        <span key={w} className="flex items-center">
          <span className="px-[0.35em]">{w}</span>
          <span className="font-mono mx-[0.4em] text-[0.3em] text-accent">◆</span>
        </span>
      ))}
    </span>
  );
  return (
    <section id="marquee" className="overflow-hidden border-y border-[var(--line-soft)] bg-paper py-8 md:py-12" aria-label="Locațiile proiectelor">
      <p className="sr-only">Proiecte în: {words.join(", ")}.</p>
      <div data-mq-track aria-hidden="true" className="marquee-track font-display text-[clamp(3rem,9vw,8.5rem)] leading-none font-semibold whitespace-nowrap [--wdth:82]">
        {row}
        {row}
      </div>
      <MarqueeMotion />
    </section>
  );
}
