import { MapPin, Navigation } from "lucide-react";

import { SITE } from "@/config/site";

const { lat, lng } = SITE.geo;

/** Keyless OpenStreetMap embed centred on the office, with a marker. */
const EMBED_SRC =
  `https://www.openstreetmap.org/export/embed.html` +
  `?bbox=${lng - 0.013}%2C${lat - 0.006}%2C${lng + 0.013}%2C${lat + 0.006}` +
  `&layer=mapnik&marker=${lat}%2C${lng}`;

/** Opens the location in the user's map app of choice. */
const DIRECTIONS_URL = `https://www.google.com/maps/search/?api=1&query=${lat}%2C${lng}`;

/**
 * Professional contact map: a real, interactive OpenStreetMap embed framed in a
 * branded card, with a floating address panel and a directions action. No API
 * key required; the tiles are desaturated slightly to sit within the palette.
 */
export function ContactMap() {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-line shadow-sm">
      <iframe
        title={`Mappa della sede di ${SITE.name} a Firenze`}
        src={EMBED_SRC}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="h-[360px] w-full grayscale-[0.25] contrast-[1.05] sm:h-[420px]"
      />

      {/* Floating address card — pointer-events isolated so the map stays usable. */}
      <div className="pointer-events-none absolute inset-0 flex items-end p-4 sm:items-start sm:p-6">
        <div className="pointer-events-auto w-full max-w-xs rounded-xl border border-line bg-white/95 p-5 shadow-md backdrop-blur-sm">
          <div className="flex items-center gap-2.5">
            <span className="grid size-9 place-items-center rounded-lg bg-primary-50 text-primary-600">
              <MapPin className="size-5" aria-hidden />
            </span>
            <p className="font-display text-base font-bold text-ink">
              {SITE.name}
            </p>
          </div>

          <address className="mt-3 text-sm leading-relaxed text-ink-soft not-italic">
            {SITE.address}
            <br />
            {SITE.hours}
          </address>

          <a
            href={DIRECTIONS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary-700 transition-colors hover:text-primary-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-500"
          >
            <Navigation className="size-4" aria-hidden />
            Ottieni indicazioni
          </a>
        </div>
      </div>
    </div>
  );
}
