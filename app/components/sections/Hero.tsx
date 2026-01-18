'use client';

import Image from 'next/image';
import { weddingConfig } from '@/app/config/wedding.config';

export default function Hero() {
  const { couple, wedding } = weddingConfig;

  return (
    <section className="bg-cream flex min-h-screen flex-col">
      {/* Top half: Full-width couple photo */}
      <div className="relative h-[55vh] w-full sm:h-[50vh]">
        <Image
          src="/photos/wedding.jpg"
          alt={`${couple.partner1} and ${couple.partner2}`}
          fill
          priority
          className="object-cover object-top"
        />
      </div>

      {/* Bottom half: Text content */}
      <div className="bg-cream flex flex-1 flex-col items-center justify-center px-4 py-4 sm:py-6">
        <div className="space-y-3 text-center sm:space-y-4">
          {/* Tagline */}
          <p className="text-sage font-sans text-xs tracking-widest uppercase sm:text-sm md:text-base">
            Join us in celebrating
          </p>

          {/* Couple Names */}
          <h1 className="text-charcoal font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl">
            {couple.partner1}
            <span className="text-terracotta mx-2 md:mx-3">&</span>
            {couple.partner2}
          </h1>

          {/* Wedding Date */}
          <div className="space-y-1">
            <p className="text-charcoal/80 font-serif text-lg sm:text-xl md:text-2xl">
              {wedding.displayDate}
            </p>
            <p className="text-charcoal/60 font-sans text-sm sm:text-base md:text-lg">
              {wedding.location}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
