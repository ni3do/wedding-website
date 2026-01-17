'use client';

import { weddingConfig } from '@/app/config/wedding.config';
import Container from '@/app/components/layout/Container';

export default function Hero() {
  const { couple, wedding } = weddingConfig;

  return (
    <section className="from-cream via-cream to-dark-cream relative flex min-h-screen items-center justify-center overflow-hidden bg-gradient-to-br">
      {/* Decorative elements */}
      <div className="bg-sage/10 animate-float absolute top-20 left-10 h-32 w-32 rounded-full blur-3xl"></div>
      <div
        className="bg-terracotta/10 animate-float absolute right-10 bottom-20 h-40 w-40 rounded-full blur-3xl"
        style={{ animationDelay: '1s' }}
      ></div>

      <Container className="relative z-10">
        <div className="space-y-8 text-center">
          {/* Couple Names */}
          <div className="space-y-4">
            <p className="text-sage font-sans text-lg tracking-widest uppercase md:text-xl">
              Join us in celebrating
            </p>
            <h1 className="text-charcoal font-serif text-6xl md:text-8xl lg:text-9xl">
              {couple.partner1}
              <span className="text-terracotta mx-4">&</span>
              {couple.partner2}
            </h1>
          </div>

          {/* Wedding Date */}
          <div className="space-y-2">
            <p className="text-charcoal/80 font-serif text-2xl md:text-3xl">
              {wedding.displayDate}
            </p>
            <p className="text-charcoal/60 font-sans text-lg md:text-xl">
              {wedding.displayTime} • {wedding.location}
            </p>
          </div>

          {/* Scroll Indicator */}
          <div className="pt-12">
            <a
              href="#timeline"
              className="text-charcoal/50 hover:text-terracotta inline-block transition-colors"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector('#timeline')?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              <svg
                className="mx-auto h-6 w-6 animate-bounce"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 14l-7 7m0 0l-7-7m7 7V3"
                />
              </svg>
              <span className="mt-2 block font-sans text-sm tracking-wider uppercase">Scroll</span>
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
