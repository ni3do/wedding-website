import { weddingConfig } from '@/app/config/wedding.config';
import { FlowerDivider, CornerSprig } from '@/app/components/ui/Floral';

export default function Location() {
  const { venue } = weddingConfig;

  return (
    <section
      id="location"
      className="bg-cream-warm/60 relative overflow-hidden px-6 py-20 sm:py-28"
    >
      <CornerSprig
        variant="peach"
        className="pointer-events-none absolute top-2 right-2 h-24 w-24 opacity-60 sm:h-32 sm:w-32"
      />
      <CornerSprig
        mirrored
        variant="rose"
        className="pointer-events-none absolute bottom-2 left-2 h-24 w-24 opacity-60 sm:h-32 sm:w-32"
      />
      <div className="mx-auto max-w-md">
        <div className="text-center">
          <p className="font-script text-olive-soft text-2xl sm:text-3xl">Der Ort</p>
          <h2 className="font-display text-olive mt-3 text-3xl tracking-[0.22em] sm:text-4xl">
            LOCATION
          </h2>
          <FlowerDivider className="mt-6" />
        </div>

        <div className="border-line/70 bg-cream-soft mt-10 border px-6 py-8 text-center">
          <h3 className="font-display text-olive text-xl tracking-[0.22em] sm:text-2xl">
            {venue.name.toUpperCase()}
          </h3>
          <p className="text-olive-soft mt-4 font-serif text-base sm:text-lg">
            {venue.address}
            <br />
            {venue.postal}
          </p>

          {venue.directions && (
            <p className="text-olive-soft mt-6 font-serif text-sm leading-relaxed italic sm:text-base">
              {venue.directions}
            </p>
          )}

          <div className="mt-7 flex flex-col items-stretch gap-2 sm:flex-row sm:justify-center">
            <a
              href={venue.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="border-olive text-olive hover:bg-olive hover:text-cream inline-flex items-center justify-center gap-2 border px-5 py-2.5 text-xs tracking-[0.22em] uppercase transition-colors"
            >
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden
              >
                <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
              Google Maps
            </a>
            {venue.appleMapsUrl && (
              <a
                href={venue.appleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="border-olive/50 text-olive-soft hover:border-olive hover:text-olive inline-flex items-center justify-center gap-2 border px-5 py-2.5 text-xs tracking-[0.22em] uppercase transition-colors"
              >
                Apple Maps
              </a>
            )}
          </div>
        </div>

        {/* OpenStreetMap embed — no API key required */}
        <div className="border-line/70 mt-6 aspect-[4/3] w-full overflow-hidden border">
          <iframe
            title={`Karte ${venue.name}`}
            src="https://www.openstreetmap.org/export/embed.html?bbox=8.7236%2C47.2315%2C8.7436%2C47.2395&layer=mapnik&marker=47.2355%2C8.7336"
            className="h-full w-full"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  );
}
