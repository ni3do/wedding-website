import Hero from '@/app/components/sections/Hero';
import Schedule from '@/app/components/sections/Schedule';
import Location from '@/app/components/sections/Location';
import DressCode from '@/app/components/sections/DressCode';
import Gifts from '@/app/components/sections/Gifts';
import Rsvp from '@/app/components/sections/Rsvp';
import Footer from '@/app/components/sections/Footer';

export default function Home() {
  return (
    <main className="bg-cream text-olive">
      <Hero />
      <Schedule />
      <Location />
      <DressCode />
      <Gifts />
      <Rsvp />
      <Footer />
    </main>
  );
}
