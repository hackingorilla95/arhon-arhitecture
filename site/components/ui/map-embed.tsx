"use client";

import { useState } from "react";
import { site } from "@/lib/site";

/** Google Maps sets third-party cookies, so it loads only after a click (GDPR). */
export function MapEmbed() {
  const [on, setOn] = useState(false);
  const q = encodeURIComponent(`${site.address.street}, ${site.address.district}, ${site.address.city}`);
  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden border border-[var(--line-soft)] bg-paper-2">
      {on ? (
        <iframe title="Harta biroului Arhon Arhitectură" src={`https://maps.google.com/maps?q=${q}&t=m&z=15&output=embed&iwloc=near`} className="absolute inset-0 h-full w-full" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
      ) : (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 p-6 text-center">
          <div className="grid-paper absolute inset-0" />
          <p className="font-mono relative text-[0.8rem] tracking-[0.1em]">
            {site.geo.lat.toFixed(4)}° N · {site.geo.lng.toFixed(4)}° E
          </p>
          <p className="relative max-w-xs text-[0.9rem] text-ink-soft">Harta Google se încarcă doar dacă alegi să o vezi (folosește cookie-uri terțe).</p>
          <div className="relative flex flex-wrap justify-center gap-2">
            <button type="button" onClick={() => setOn(true)} className="btn !min-h-11 !py-2">
              Afișează harta
            </button>
            <a href={`https://www.openstreetmap.org/?mlat=${site.geo.lat}&mlon=${site.geo.lng}#map=17/${site.geo.lat}/${site.geo.lng}`} target="_blank" rel="noopener noreferrer" className="btn !min-h-11 !py-2">
              OpenStreetMap
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
