'use client';

import { weddingConfig } from '@/app/config/wedding.config';
import Container from '@/app/components/layout/Container';
import SectionTitle from '@/app/components/layout/SectionTitle';

// Generate .ics calendar file content
function generateICSContent(): string {
  const { wedding, venues } = weddingConfig;
  const venue = venues[0];

  // Parse the wedding date
  const weddingDate = new Date(wedding.date);

  // Format date for ICS (YYYYMMDDTHHmmss)
  const formatICSDate = (date: Date): string => {
    return date.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
  };

  // End time is 2 hours after start
  const endDate = new Date(weddingDate.getTime() + 2 * 60 * 60 * 1000);

  const icsContent = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Wedding Site//Wedding Event//EN',
    'BEGIN:VEVENT',
    `DTSTART:${formatICSDate(weddingDate)}`,
    `DTEND:${formatICSDate(endDate)}`,
    `SUMMARY:${weddingConfig.couple.partner1} & ${weddingConfig.couple.partner2}'s Wedding`,
    `LOCATION:${venue.name}, ${venue.address}`,
    `DESCRIPTION:Join us for our wedding celebration!`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  return icsContent;
}

function handleAddToCalendar(): void {
  const icsContent = generateICSContent();
  const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);

  const link = document.createElement('a');
  link.href = url;
  link.download = 'wedding.ics';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

function handleGetDirections(address: string): void {
  const query = encodeURIComponent(address);
  // Use maps.google.com which opens native maps app on mobile
  window.open(`https://maps.google.com/?q=${query}`, '_blank');
}

export default function Location() {
  const venue = weddingConfig.venues[0];

  return (
    <section className="bg-terracotta/10 py-12" id="location">
      <Container>
        <SectionTitle title="Location" />

        <div className="space-y-6">
          {/* Venue Info */}
          <div className="text-center">
            <h3 className="text-charcoal mb-2 font-serif text-xl sm:text-2xl md:text-3xl">
              {venue.name}
            </h3>
            <p className="text-charcoal/70 font-sans text-sm sm:text-base">{venue.address}</p>
          </div>

          {/* Map */}
          <div className="relative aspect-video w-full overflow-hidden rounded-lg">
            <iframe
              src={venue.mapUrl}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0"
            ></iframe>
          </div>

          {/* Action Buttons - Stacked vertically */}
          <div className="flex flex-col gap-3">
            <button
              onClick={handleAddToCalendar}
              className="bg-terracotta hover:bg-deep-terracotta text-cream min-h-[44px] w-full rounded-full px-4 py-2.5 text-sm font-medium transition-colors sm:px-6 sm:py-3 sm:text-base"
            >
              Add to Calendar
            </button>
            <button
              onClick={() => handleGetDirections(venue.address)}
              className="bg-terracotta hover:bg-deep-terracotta text-cream min-h-[44px] w-full rounded-full px-4 py-2.5 text-sm font-medium transition-colors sm:px-6 sm:py-3 sm:text-base"
            >
              Get Directions
            </button>
          </div>
        </div>
      </Container>
    </section>
  );
}
