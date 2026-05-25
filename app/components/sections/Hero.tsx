import { weddingConfig } from '@/app/config/wedding.config';
import {
  LavenderSprig,
  BlossomBranch,
  MeadowBand,
  Butterfly,
  PodSprig,
} from '@/app/components/ui/Floral';
import { SecretToggle } from '@/app/components/theme/SecretToggle';

export default function Hero() {
  const { couple, wedding } = weddingConfig;

  return (
    <section
      id="hero"
      className="paper relative flex min-h-[100svh] w-full flex-col items-center overflow-hidden px-6 pt-6 pb-44 sm:pb-56"
    >
      {/* Top corner lavender sprigs (mirror on the right) */}
      <LavenderSprig className="pointer-events-none absolute top-0 left-0 h-44 w-32 sm:h-56 sm:w-44" />
      <LavenderSprig
        mirrored
        className="pointer-events-none absolute top-0 right-0 h-44 w-32 sm:h-56 sm:w-44"
      />

      {/* Top center seed-pod sprigs — the elongated green pods on the invitation */}
      <PodSprig className="pointer-events-none absolute top-0 left-1/2 h-28 w-16 -translate-x-[60%] opacity-80 sm:h-36 sm:w-20" />
      <PodSprig
        mirrored
        className="pointer-events-none absolute top-0 left-1/2 h-28 w-16 translate-x-[10%] opacity-80 sm:h-36 sm:w-20"
      />

      {/* Mid blossom branches (mirror on the right) */}
      <BlossomBranch className="pointer-events-none absolute top-[28%] left-[-30px] h-28 w-44 sm:left-0 sm:h-32 sm:w-56" />
      <BlossomBranch
        mirrored
        className="pointer-events-none absolute top-[28%] right-[-30px] h-28 w-44 sm:right-0 sm:h-32 sm:w-56"
      />

      {/* Floating butterflies — small, off-center, like on the invitation */}
      <Butterfly
        variant="cornflower"
        className="pointer-events-none absolute top-[44%] left-6 h-7 w-8 opacity-80 sm:left-12"
      />
      <Butterfly
        variant="rose"
        className="pointer-events-none absolute top-[36%] right-12 h-6 w-7 opacity-80 sm:right-20"
      />

      {/* Center column */}
      <div className="bloom relative z-10 flex flex-1 flex-col items-center justify-center text-center">
        {/* HOCHZEITSFEIER */}
        <h1 className="font-display text-olive text-3xl leading-none tracking-[0.16em] sm:text-5xl">
          HOCHZEITSFEIER
        </h1>
        <div className="text-olive-soft mt-4 flex items-center justify-center gap-3 text-sm">
          <span className="divider-line" />
          <span aria-hidden className="text-olive-soft text-xs">
            ✿
          </span>
          <span className="divider-line" />
        </div>

        {/* Names */}
        <div className="mt-10 sm:mt-14">
          <h2 className="font-display text-olive text-[2rem] tracking-[0.22em] sm:text-5xl">
            {couple.partner1.toUpperCase()}
          </h2>
          <div className="text-olive-soft my-3 flex items-center justify-center gap-3">
            <span className="divider-line" />
            <span className="font-script text-2xl sm:text-3xl">and</span>
            <span className="divider-line" />
          </div>
          <h2 className="font-display text-olive text-[2rem] tracking-[0.22em] sm:text-5xl">
            {couple.partner2.toUpperCase()}
          </h2>
        </div>

        {/* Date row */}
        <div className="mt-10 flex items-center justify-center gap-4 sm:mt-14 sm:gap-8">
          <div className="flex flex-col items-center">
            <span className="divider-line mb-2" />
            <span className="font-display text-olive text-sm tracking-[0.3em] sm:text-base">
              {wedding.month}
            </span>
          </div>
          <span className="font-display text-olive text-4xl sm:text-5xl">{wedding.day}</span>
          <div className="flex flex-col items-center">
            <span className="divider-line mb-2" />
            <span className="font-display text-olive text-sm tracking-[0.3em] sm:text-base">
              {wedding.year}
            </span>
          </div>
        </div>
        <p className="font-display text-olive mt-4 text-sm tracking-[0.35em] sm:text-base">
          {wedding.locationShort}
        </p>

        {/* Note */}
        <p className="font-script text-olive-soft mt-10 max-w-xs text-2xl leading-snug sm:mt-14 sm:text-3xl">
          Weitere Informationen
          <br />
          findet ihr unten
        </p>

        {/* Scroll cue */}
        <a
          href="#schedule"
          aria-label="Zum Programm scrollen"
          className="text-olive-soft hover:text-olive mt-8 inline-flex flex-col items-center transition-colors"
        >
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="animate-bounce"
          >
            <path d="M12 5v14" />
            <path d="m19 12-7 7-7-7" />
          </svg>
        </a>
      </div>

      {/* Bottom meadow */}
      <MeadowBand className="pointer-events-none absolute bottom-0 left-0 h-40 w-full sm:h-52" />

      {/* Secret theme trigger — hovering over the meadow on the right.
          Small, hard to spot in the dense flowers, but clickable. */}
      <SecretToggle className="absolute right-[18%] bottom-[22%] z-20 h-5 w-7 opacity-80 sm:right-[20%] sm:bottom-[26%] sm:h-6 sm:w-8" />
    </section>
  );
}
