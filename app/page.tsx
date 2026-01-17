import Navigation from '@/app/components/layout/Navigation';
import Hero from '@/app/components/sections/Hero';
import EventTimeline from '@/app/components/sections/EventTimeline';
import Location from '@/app/components/sections/Location';
import PhotoGallery from '@/app/components/sections/PhotoGallery';

export default function Home() {
  return (
    <>
      <Navigation />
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

        {/* Footer */}
        <footer className="bg-charcoal text-cream py-8">
          <div className="mx-auto max-w-7xl px-6 text-center md:px-12 lg:px-24">
            <p className="font-sans text-sm">Made with love for our special day</p>
          </div>
        </footer>
      </main>
    </>
  );
}
