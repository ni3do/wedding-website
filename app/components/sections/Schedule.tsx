import { weddingConfig } from '@/app/config/wedding.config';
import { FlowerDivider, CornerSprig } from '@/app/components/ui/Floral';

export default function Schedule() {
  const { timeline, timelineNote, wedding } = weddingConfig;

  return (
    <section id="schedule" className="paper relative overflow-hidden px-6 py-20 sm:py-28">
      <CornerSprig
        variant="cornflower"
        className="pointer-events-none absolute top-2 left-2 h-24 w-24 opacity-60 sm:h-32 sm:w-32"
      />
      <CornerSprig
        mirrored
        variant="lavender"
        className="pointer-events-none absolute right-2 bottom-2 h-24 w-24 opacity-60 sm:h-32 sm:w-32"
      />
      <div className="mx-auto max-w-md">
        <div className="text-center">
          <p className="font-script text-olive-soft text-2xl sm:text-3xl">Der Tag</p>
          <h2 className="font-display text-olive mt-3 text-3xl tracking-[0.22em] sm:text-4xl">
            ABLAUF
          </h2>
          <p className="text-olive-soft mt-3 font-serif text-sm italic">{wedding.displayDate}</p>
          <FlowerDivider className="mt-6" />
        </div>

        <ol className="mt-12 flex flex-col items-center gap-6">
          {timeline.map((item, i) => (
            <li key={`${item.time}-${i}`} className="flex flex-col items-center text-center">
              <div className="border-line/70 bg-cream-soft inline-flex items-center gap-3 rounded-full border px-5 py-2.5 shadow-sm">
                {item.emoji && (
                  <span aria-hidden className="text-lg leading-none">
                    {item.emoji}
                  </span>
                )}
                <span className="font-display text-olive text-sm tracking-[0.2em] sm:text-base">
                  {item.time}
                </span>
                <span aria-hidden className="bg-line h-3 w-px" />
                <span className="font-display text-olive text-sm tracking-[0.22em] sm:text-base">
                  {item.title.toUpperCase()}
                </span>
              </div>
              {item.detail && (
                <p className="text-olive-soft mt-2 max-w-xs font-serif text-sm italic sm:text-base">
                  {item.detail}
                </p>
              )}
            </li>
          ))}
        </ol>

        {timelineNote && (
          <p className="text-olive-muted mt-4 text-center font-serif text-xs italic sm:text-sm">
            {timelineNote}
          </p>
        )}
      </div>
    </section>
  );
}
