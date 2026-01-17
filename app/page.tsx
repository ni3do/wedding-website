import Hero from '@/app/components/sections/Hero';
import EventTimeline from '@/app/components/sections/EventTimeline';
import Location from '@/app/components/sections/Location';
import PhotoGallery from '@/app/components/sections/PhotoGallery';

export default function Home() {
  return (
    <main className="scroll-smooth">
      <section id="hero">
        <Hero />
      </section>

      <section id="timeline">
        <EventTimeline />
      </section>

      <section id="location">
        <Location />
      </section>

      <section id="gallery">
        <PhotoGallery />
      </section>
    </main>
  );
}
