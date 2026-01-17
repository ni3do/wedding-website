import { weddingConfig } from '@/app/config/wedding.config';
import Container from '@/app/components/layout/Container';
import SectionTitle from '@/app/components/layout/SectionTitle';
import Card from '@/app/components/ui/Card';
import ScrollAnimationWrapper from '@/app/components/ui/ScrollAnimationWrapper';

export default function EventTimeline() {
  const { timeline } = weddingConfig;

  return (
    <section className="bg-white py-16 md:py-24" id="timeline">
      <Container>
        <SectionTitle title="Our Special Day" subtitle="Join us for an unforgettable celebration" />

        <div className="mx-auto max-w-4xl">
          <div className="space-y-8">
            {timeline.map((event, index) => (
              <ScrollAnimationWrapper key={index} delay={index * 100}>
                <div className="relative pl-8 md:pl-16">
                  {/* Timeline line */}
                  {index !== timeline.length - 1 && (
                    <div className="bg-terracotta/30 absolute top-12 bottom-0 left-3 w-0.5 md:left-7"></div>
                  )}

                  {/* Timeline dot */}
                  <div className="bg-terracotta border-cream absolute top-4 left-0 h-6 w-6 rounded-full border-4 shadow-md md:left-4"></div>

                  <Card>
                    <div className="flex flex-col gap-4 md:flex-row md:items-center">
                      {/* Icon */}
                      <div className="text-4xl">{event.icon}</div>

                      <div className="flex-1">
                        <div className="flex flex-col md:flex-row md:items-baseline md:gap-4">
                          <h3 className="text-charcoal font-serif text-2xl">{event.title}</h3>
                          <span className="text-terracotta font-sans text-lg">{event.time}</span>
                        </div>
                        <p className="text-charcoal/70 mt-2 font-sans">{event.description}</p>
                      </div>
                    </div>
                  </Card>
                </div>
              </ScrollAnimationWrapper>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
