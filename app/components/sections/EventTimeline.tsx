import { weddingConfig } from '@/app/config/wedding.config';
import Container from '@/app/components/layout/Container';
import SectionTitle from '@/app/components/layout/SectionTitle';

export default function EventTimeline() {
  const { timeline } = weddingConfig;

  return (
    <section className="bg-white py-12" id="timeline">
      <Container>
        <SectionTitle title="Our Special Day" />

        <div className="mx-auto max-w-md">
          <div className="space-y-4">
            {timeline.map((event, index) => (
              <div key={index} className="relative pl-6 sm:pl-8">
                {/* Timeline line */}
                {index !== timeline.length - 1 && (
                  <div className="bg-terracotta/30 absolute top-5 bottom-0 left-[5px] w-0.5 sm:left-[7px]"></div>
                )}

                {/* Timeline dot */}
                <div className="bg-terracotta border-cream absolute top-1.5 left-0 h-3 w-3 rounded-full border-2 sm:h-4 sm:w-4"></div>

                {/* Time and title inline */}
                <div className="flex items-baseline gap-2 sm:gap-3">
                  <span className="text-terracotta font-sans text-sm font-medium sm:text-base">
                    {event.time}
                  </span>
                  <span className="text-charcoal/40">—</span>
                  <h3 className="text-charcoal font-serif text-base sm:text-lg">{event.title}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
