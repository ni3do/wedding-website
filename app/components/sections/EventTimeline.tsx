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
              <div key={index} className="relative pl-8">
                {/* Timeline line */}
                {index !== timeline.length - 1 && (
                  <div className="bg-terracotta/30 absolute top-5 bottom-0 left-[7px] w-0.5"></div>
                )}

                {/* Timeline dot */}
                <div className="bg-terracotta border-cream absolute top-1.5 left-0 h-4 w-4 rounded-full border-2"></div>

                {/* Time and title inline */}
                <div className="flex items-baseline gap-3">
                  <span className="text-terracotta font-sans text-base font-medium">
                    {event.time}
                  </span>
                  <span className="text-charcoal/40">—</span>
                  <h3 className="text-charcoal font-serif text-lg">{event.title}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
