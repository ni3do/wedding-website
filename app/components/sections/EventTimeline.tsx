import { weddingConfig } from '@/app/config/wedding.config';
import Container from '@/app/components/layout/Container';
import SectionTitle from '@/app/components/layout/SectionTitle';

export default function EventTimeline() {
  const { timeline } = weddingConfig;

  return (
    <section className="bg-white py-12" id="timeline">
      <Container>
        <SectionTitle title="Der Tagesablauf" />

        <div className="mx-auto max-w-sm">
          <div className="space-y-6">
            {timeline.map((event, index) => (
              <div key={index} className="bg-cream/50 flex items-center gap-4 rounded-xl px-5 py-4">
                {/* Emoji */}
                <span className="text-3xl" role="img" aria-hidden="true">
                  {event.emoji}
                </span>

                {/* Content */}
                <div className="flex-1">
                  <h3 className="text-charcoal font-serif text-lg">{event.title}</h3>
                  <p className="text-terracotta font-sans text-sm font-medium">{event.time} Uhr</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
