import { weddingConfig } from '@/app/config/wedding.config';
import { Butterfly, CornerSprig, Bee } from '@/app/components/ui/Floral';

export default function Footer() {
  const { couple, wedding, contact } = weddingConfig;

  return (
    <footer className="relative overflow-hidden px-6 py-16 text-center">
      <Butterfly
        variant="rose"
        className="pointer-events-none absolute top-4 left-1/2 h-6 w-7 -translate-x-1/2 opacity-60"
      />
      <CornerSprig
        variant="lavender"
        className="pointer-events-none absolute top-2 left-2 h-20 w-20 opacity-50 sm:h-24 sm:w-24"
      />
      <CornerSprig
        mirrored
        variant="peach"
        className="pointer-events-none absolute top-2 right-2 h-20 w-20 opacity-50 sm:h-24 sm:w-24"
      />
      <Bee className="pointer-events-none absolute right-6 bottom-4 h-5 w-7 opacity-70" />
      <p className="font-script text-olive mt-6 text-3xl sm:text-4xl">
        {couple.partner1} & {couple.partner2}
      </p>
      <p className="font-display text-olive-soft mt-2 text-xs tracking-[0.3em]">
        {wedding.displayDate.toUpperCase()} · {wedding.locationShort}
      </p>
      <a
        href={`mailto:${contact.email}`}
        className="text-olive-soft hover:text-olive mt-6 inline-block text-xs tracking-[0.22em] uppercase underline-offset-4 hover:underline"
      >
        {contact.email}
      </a>
    </footer>
  );
}
