'use client';

import { useState, type FormEvent } from 'react';
import { weddingConfig } from '@/app/config/wedding.config';
import { FlowerDivider, CornerSprig } from '@/app/components/ui/Floral';

type Status = 'idle' | 'submitting' | 'success' | 'error';

export default function Rsvp() {
  const { rsvp } = weddingConfig;
  const [attending, setAttending] = useState<'yes' | 'no' | ''>('');
  const [status, setStatus] = useState<Status>('idle');
  const [errorMsg, setErrorMsg] = useState<string>('');

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === 'submitting') return;
    const form = e.currentTarget;
    const data = new FormData(form);

    setStatus('submitting');
    setErrorMsg('');

    const payload = {
      name: data.get('name'),
      attending: data.get('attending'),
      guests: data.get('guests'),
      email: data.get('email'),
      diet: data.get('diet'),
      message: data.get('message'),
      company: data.get('company'), // honeypot
    };

    try {
      const res = await fetch('/api/rsvp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const body = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        error?: string;
      };
      if (!res.ok || !body.ok) {
        setStatus('error');
        setErrorMsg(body.error ?? 'Etwas ist schiefgegangen.');
        return;
      }
      setStatus('success');
      form.reset();
      setAttending('');
    } catch {
      setStatus('error');
      setErrorMsg('Verbindung fehlgeschlagen. Bitte später erneut versuchen.');
    }
  }

  return (
    <section id="rsvp" className="paper relative overflow-hidden px-6 py-20 sm:py-28">
      <CornerSprig
        variant="rose"
        className="pointer-events-none absolute top-2 left-2 h-24 w-24 opacity-60 sm:h-32 sm:w-32"
      />
      <CornerSprig
        mirrored
        variant="cornflower"
        className="pointer-events-none absolute right-2 bottom-2 h-24 w-24 opacity-60 sm:h-32 sm:w-32"
      />
      <div className="mx-auto max-w-md">
        <div className="text-center">
          <p className="font-script text-olive-soft text-2xl sm:text-3xl">Eure Antwort</p>
          <h2 className="font-display text-olive mt-3 text-3xl tracking-[0.22em] sm:text-4xl">
            RSVP
          </h2>
          <FlowerDivider className="mt-6" />
          <p className="text-olive-soft mx-auto mt-6 max-w-sm font-serif text-sm leading-relaxed sm:text-base">
            Wir freuen uns über eure Rückmeldung bis spätestens{' '}
            <span className="text-olive italic">{rsvp.deadlineDisplay}</span>.
          </p>
        </div>

        {status === 'success' ? (
          <div className="border-line/70 bg-cream-soft mt-10 border px-6 py-10 text-center">
            <p className="font-script text-olive text-3xl sm:text-4xl">Danke!</p>
            <p className="text-olive-soft mt-3 font-serif text-sm sm:text-base">
              Eure Antwort ist bei uns angekommen. <br />
              Wir freuen uns auf euch.
            </p>
            <button
              type="button"
              onClick={() => setStatus('idle')}
              className="text-olive-soft hover:text-olive mt-6 text-xs tracking-[0.22em] uppercase underline-offset-4 hover:underline"
            >
              Weitere Antwort senden
            </button>
          </div>
        ) : (
          <form onSubmit={onSubmit} className="mt-10 space-y-5" noValidate>
            {/* Honeypot — hidden from real users */}
            <input
              type="text"
              name="company"
              autoComplete="off"
              tabIndex={-1}
              aria-hidden
              className="absolute h-0 w-0 opacity-0"
            />

            <div>
              <label
                htmlFor="rsvp-name"
                className="font-display text-olive mb-1.5 block text-xs tracking-[0.22em] uppercase"
              >
                Name(n)
              </label>
              <input
                id="rsvp-name"
                name="name"
                required
                maxLength={120}
                placeholder="z. B. Anna & Thomas Muster"
                className="field"
              />
            </div>

            <fieldset>
              <legend className="font-display text-olive mb-2 text-xs tracking-[0.22em] uppercase">
                Werdet ihr da sein?
              </legend>
              <div className="grid grid-cols-2 gap-2">
                {(['yes', 'no'] as const).map((v) => (
                  <label
                    key={v}
                    className={`border-line cursor-pointer border px-4 py-3 text-center text-sm tracking-[0.18em] uppercase transition-colors ${
                      attending === v
                        ? 'bg-olive text-cream border-olive'
                        : 'bg-cream-soft text-olive hover:bg-cream-warm'
                    }`}
                  >
                    <input
                      type="radio"
                      name="attending"
                      value={v}
                      required
                      className="sr-only"
                      checked={attending === v}
                      onChange={() => setAttending(v)}
                    />
                    {v === 'yes' ? 'Mit Freude' : 'Leider nicht'}
                  </label>
                ))}
              </div>
            </fieldset>

            {attending === 'yes' && (
              <div>
                <label
                  htmlFor="rsvp-guests"
                  className="font-display text-olive mb-1.5 block text-xs tracking-[0.22em] uppercase"
                >
                  Anzahl Personen
                </label>
                <input
                  id="rsvp-guests"
                  name="guests"
                  type="number"
                  min={1}
                  max={10}
                  defaultValue={1}
                  className="field"
                />
              </div>
            )}

            <div>
              <label
                htmlFor="rsvp-email"
                className="font-display text-olive mb-1.5 block text-xs tracking-[0.22em] uppercase"
              >
                E-Mail (optional)
              </label>
              <input
                id="rsvp-email"
                name="email"
                type="email"
                maxLength={160}
                placeholder="anna@example.com"
                className="field"
              />
            </div>

            {attending === 'yes' && (
              <div>
                <label
                  htmlFor="rsvp-diet"
                  className="font-display text-olive mb-1.5 block text-xs tracking-[0.22em] uppercase"
                >
                  Allergien / Ernährung
                </label>
                <textarea
                  id="rsvp-diet"
                  name="diet"
                  rows={2}
                  maxLength={600}
                  placeholder="z. B. vegetarisch, glutenfrei …"
                  className="field"
                />
              </div>
            )}

            <div>
              <label
                htmlFor="rsvp-message"
                className="font-display text-olive mb-1.5 block text-xs tracking-[0.22em] uppercase"
              >
                Nachricht an uns
              </label>
              <textarea
                id="rsvp-message"
                name="message"
                rows={3}
                maxLength={1200}
                placeholder="Ein paar Worte, ein Wunsch, ein Lied …"
                className="field"
              />
            </div>

            {status === 'error' && (
              <p className="text-rose-deep text-sm" role="alert">
                {errorMsg}
              </p>
            )}

            <button
              type="submit"
              disabled={status === 'submitting'}
              className="bg-olive text-cream hover:bg-olive-soft disabled:bg-olive/60 w-full px-5 py-3.5 text-xs tracking-[0.28em] uppercase transition-colors"
            >
              {status === 'submitting' ? 'Wird gesendet …' : 'Antwort senden'}
            </button>

            <p className="text-olive-muted text-center font-serif text-xs">
              Lieber direkt schreiben?{' '}
              <a
                href={`mailto:${rsvp.contactEmail}`}
                className="text-olive underline-offset-4 hover:underline"
              >
                {rsvp.contactEmail}
              </a>
            </p>
          </form>
        )}
      </div>
    </section>
  );
}
