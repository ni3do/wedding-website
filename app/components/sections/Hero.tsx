'use client';

import Image from 'next/image';
import { weddingConfig } from '@/app/config/wedding.config';

export default function Hero() {
  const { couple, wedding } = weddingConfig;

  return (
    <section className="bg-cream flex min-h-screen flex-col">
      {/* Top half: Full-width couple photo */}
      <div className="relative h-[50vh] w-full">
        <Image
          src="/photos/wedding.jpg"
          alt={`${couple.partner1} and ${couple.partner2}`}
          fill
          priority
          className="object-cover"
        />
      </div>

      {/* Bottom half: Text content */}
      <div className="bg-cream flex flex-1 flex-col items-center justify-center px-4 py-8">
        <div className="space-y-6 text-center">
          {/* Tagline */}
          <p className="text-sage font-sans text-sm tracking-widest uppercase md:text-base">
            Join us in celebrating
          </p>

          {/* Couple Names */}
          <h1 className="text-charcoal font-serif text-4xl md:text-6xl lg:text-7xl">
            {couple.partner1}
            <span className="text-terracotta mx-2 md:mx-4">&</span>
            {couple.partner2}
          </h1>

          {/* Wedding Date */}
          <div className="space-y-1">
            <p className="text-charcoal/80 font-serif text-xl md:text-2xl">{wedding.displayDate}</p>
            <p className="text-charcoal/60 font-sans text-base md:text-lg">{wedding.location}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
