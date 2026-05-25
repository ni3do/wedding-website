import { weddingConfig } from '@/app/config/wedding.config';
import { FlowerDivider, CornerSprig } from '@/app/components/ui/Floral';

export default function Gifts() {
  const { gifts } = weddingConfig;

  return (
    <section id="gifts" className="paper relative overflow-hidden px-6 py-20 sm:py-28">
      <CornerSprig
        variant="rose"
        className="pointer-events-none absolute top-2 right-2 h-24 w-24 opacity-60 sm:h-32 sm:w-32"
      />
      <CornerSprig
        mirrored
        variant="peach"
        className="pointer-events-none absolute bottom-2 left-2 h-24 w-24 opacity-60 sm:h-32 sm:w-32"
      />
      <div className="mx-auto max-w-md text-center">
        <p className="font-script text-olive-soft text-2xl sm:text-3xl">Unsere Wünsche</p>
        <h2 className="font-display text-olive mt-3 text-3xl tracking-[0.22em] sm:text-4xl">
          GESCHENKE
        </h2>
        <FlowerDivider className="mt-6" />
        <p className="text-olive mx-auto mt-8 max-w-sm font-serif text-base leading-relaxed italic sm:text-lg">
          {gifts}
        </p>
      </div>
    </section>
  );
}
