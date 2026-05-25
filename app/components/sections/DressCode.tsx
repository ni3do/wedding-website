import { weddingConfig } from '@/app/config/wedding.config';
import { FlowerDivider } from '@/app/components/ui/Floral';

export default function DressCode() {
  const { dressCode } = weddingConfig;

  return (
    <section id="dresscode" className="bg-cream-warm/60 px-6 py-20 sm:py-28">
      <div className="mx-auto max-w-md text-center">
        <p className="font-script text-olive-soft text-2xl sm:text-3xl">Die Kleidung</p>
        <h2 className="font-display text-olive mt-3 text-3xl tracking-[0.22em] sm:text-4xl">
          DRESSCODE
        </h2>
        <FlowerDivider className="mt-6" />
        <p className="text-olive mx-auto mt-8 max-w-sm font-serif text-base leading-relaxed italic sm:text-lg">
          {dressCode}
        </p>
      </div>
    </section>
  );
}
