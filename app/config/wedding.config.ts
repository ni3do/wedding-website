// Wedding Configuration
// Centralized data for the wedding website — German edition.
// Edit these values to change copy across the site.

export interface TimelineEvent {
  time: string;
  title: string;
  detail?: string;
  emoji?: string;
}

export interface Venue {
  name: string;
  address: string;
  postal: string; // e.g. "8712 Stäfa"
  mapsUrl: string;
  appleMapsUrl?: string;
  directions?: string;
}

export interface WeddingConfig {
  couple: {
    partner1: string;
    partner2: string;
  };
  wedding: {
    isoDate: string; // ISO 8601 for calendar / countdown
    day: string; // "12"
    month: string; // "JUNI"
    year: string; // "2027"
    displayDate: string; // "12. Juni 2027"
    locationShort: string; // "STÄFA"
  };
  venue: Venue;
  timeline: TimelineEvent[];
  timelineNote?: string;
  dressCode: string;
  gifts: string;
  rsvp: {
    deadlineIso: string;
    deadlineDisplay: string;
    contactEmail: string;
  };
  contact: {
    email: string;
  };
}

export const weddingConfig: WeddingConfig = {
  couple: {
    partner1: 'Carmen',
    partner2: 'Simon',
  },

  wedding: {
    isoDate: '2027-06-12T14:00:00+02:00',
    day: '12',
    month: 'JUNI',
    year: '2027',
    displayDate: '12. Juni 2027',
    locationShort: 'STÄFA',
  },

  venue: {
    name: 'Moschti Stäfa',
    address: 'Mühlerain 13a',
    postal: '8712 Stäfa',
    mapsUrl: 'https://maps.google.com/?q=Moschti+St%C3%A4fa+M%C3%BChlerain+13a+8712+St%C3%A4fa',
    appleMapsUrl:
      'https://maps.apple.com/?q=Moschti+St%C3%A4fa&address=M%C3%BChlerain%2013a%2C%208712%20St%C3%A4fa',
    directions:
      'Wir feiern in der Moschti am Rande von Stäfa — eine ruhige, autofreie Lage mit grossem Garten und Blick auf den Zürichsee.',
  },

  timeline: [
    { time: '13:30', title: 'Empfang', detail: 'Ankunft der Gäste mit Sektempfang', emoji: '🥂' },
    { time: '14:00', title: 'Trauung', detail: 'Freie Zeremonie im Garten', emoji: '💒' },
    { time: '15:30', title: 'Apéro', detail: 'Apéro riche mit Seeblick', emoji: '🍾' },
    { time: '18:00', title: 'Abendessen', detail: 'Festliches Menü', emoji: '🍽️' },
    { time: '21:00', title: 'Party', detail: 'Tanz, Musik und feiern bis spät', emoji: '🎉' },
  ],
  timelineNote: 'Vorläufiger Ablauf — die genauen Zeiten folgen.',

  dressCode: 'Falls ihr euch festlich kleiden möchtet, passt das wunderbar zum Anlass.',

  gifts:
    'Euer Kommen ist unser grösstes Geschenk. Wer uns darüber hinaus eine Freude machen möchte, darf gerne mit einem kleinen Beitrag zu unserer Hochzeitsreise beitragen.',

  rsvp: {
    deadlineIso: '2027-04-15',
    deadlineDisplay: '15. April 2027',
    contactEmail: 'mail+wedding@siwachter.com',
  },

  contact: {
    email: 'mail+wedding@siwachter.com',
  },
};
