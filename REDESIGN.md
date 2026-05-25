# Wedding Site Redesign — Overview

A from-the-ground-up rebuild of the wedding site to match the watercolor
wildflower Save the Date invitation. German-language, mobile-first, intended
to be reached via a QR code on the printed invitation.

## Event

- **Couple:** Carmen & Simon
- **Date:** 12. Juni 2027
- **Location:** Moschti Stäfa — Mühlerain 13a, 8712 Stäfa

The previous April 2026 / Dielsdorf civil-ceremony content was replaced; that
event is treated as separate and no longer surfaced on this site.

## Design Decisions

### Visual direction

Pulled directly from the Save the Date image:

- **Palette** — cream parchment background (`#f3ece1`), olive-loden ink for
  body and headings (`#4d5236`), and the wildflower accent hues from the
  invitation: dusty rose, cornflower blue, lavender, peach, sage.
- **Typography**
  - Display: **Cormorant SC** (small-caps) for `SAVE THE DATE`, `CARMEN`,
    `SIMON`, section titles. Wide letter-spacing (`0.18em–0.22em`) matches
    the engraved feel of the invitation.
  - Serif: **Cormorant Garamond** for body and supporting text.
  - Script: **Allura** for the romantic accents (`the`, `and`,
    "der Tag", "die Kleidung", etc.) — same flow as
    _"Weitere Informationen folgen"_ on the card.
  - Sans: **Inter** for form inputs and small UI labels.
- **Florals** — built as inline SVG components (`app/components/ui/Floral.tsx`)
  so they scale crisply, theme via CSS variables, and add zero image weight.
  Four motifs:
  - `LavenderSprig` — top corners of the hero (mirror left/right)
  - `BlossomBranch` — pink cherry blossoms framing the mid hero
  - `MeadowBand` — dense wildflower meadow along the bottom of the hero
  - `Butterfly` — small accent in rose or cornflower variants
  - `FlowerDivider` — small 5-petal flower between two short rules; reused as
    a divider under every section title.
- **Layout** — single vertical scroll, content column capped at `max-w-md`
  (28rem) so it reads naturally on phones. Sections alternate between the base
  cream and a warmer cream tint to give gentle rhythm without losing the
  paper feel. A subtle two-color radial gradient (`.paper`) on the cream
  sections adds a hint of warmth without looking textured.

### Section list

| #   | Section   | Purpose                                                                                                |
| --- | --------- | ------------------------------------------------------------------------------------------------------ |
| 1   | Hero      | Full-screen Save the Date replica — couple, date, "Weitere Informationen findet ihr unten", scroll cue |
| 2   | Schedule  | Vertical timeline with placeholder times (marked preliminary)                                          |
| 3   | Location  | Moschti Stäfa card, Google + Apple Maps buttons, embedded OpenStreetMap                                |
| 4   | Dresscode | "Falls ihr euch festlich kleiden möchtet, passt das wunderbar zum Anlass."                             |
| 5   | Gifts     | Tasteful note welcoming a contribution to the honeymoon                                                |
| 6   | RSVP      | Form posting to `/api/rsvp`                                                                            |
| 7   | Footer    | Names, date, contact email                                                                             |

Accommodations were intentionally **omitted** per request (no need for guest
lodging).

### Content rules

- **Schedule** uses plausible Swiss-wedding placeholder times
  (13:30 Empfang → 14:00 Trauung → 15:30 Apéro → 18:00 Abendessen →
  21:00 Party) with a footnote _"Vorläufiger Ablauf — die genauen Zeiten
  folgen."_ Update `weddingConfig.timeline` in
  `app/config/wedding.config.ts` once finalized.
- All editable copy lives in `app/config/wedding.config.ts` — venue,
  dress code, gifts message, RSVP deadline, etc.

## RSVP — Backend

The RSVP form posts JSON to a Next.js API route which appends a sanitized
entry to a JSON file on a persistent volume. No database, no external
service, no email provider needed.

- **Route:** `app/api/rsvp/route.ts`
- **Storage path:** controlled by `RSVP_DATA_DIR` env var
  - Production (Docker): `/data` — mounted as a Dokploy/Docker volume
  - Development: `./data/` (gitignored)
- **File:** `${RSVP_DATA_DIR}/rsvps.json` — written atomically via a temp
  file + rename so a concurrent crash can't corrupt the store.
- **Validation:** all fields are trimmed + length-capped; `attending` is
  whitelisted to `yes` / `no`; `guests` is clamped to 0–10.
- **Spam:** hidden `company` honeypot field is silently accepted but not
  stored, so bots filling every field get a 200 and don't retry.
- **Admin export:** `GET /api/rsvp` returns every entry as JSON, gated by a
  Bearer token from `RSVP_ADMIN_TOKEN`. When the env var is unset, the
  endpoint returns 403.

  ```sh
  curl -H "Authorization: Bearer $RSVP_ADMIN_TOKEN" https://your.site/api/rsvp
  ```

### Dokploy / Docker deployment

`docker-compose.yml` was updated to:

- declare a named volume `rsvp-data`
- mount it at `/data`
- set `RSVP_DATA_DIR=/data`

To enable the admin export endpoint on the deployed site, add
`RSVP_ADMIN_TOKEN=<long random string>` to the service environment in
Dokploy and redeploy.

Backups: `/data/rsvps.json` is the entire source of truth — copy it off
the volume on whatever cadence feels right.

## Files

### New

- `app/api/rsvp/route.ts` — RSVP POST + admin GET
- `app/components/ui/Floral.tsx` — SVG floral ornaments
- `app/components/sections/Hero.tsx` — rewritten Save the Date hero
- `app/components/sections/Schedule.tsx` — timeline
- `app/components/sections/Location.tsx` — venue + map
- `app/components/sections/DressCode.tsx`
- `app/components/sections/Gifts.tsx`
- `app/components/sections/Rsvp.tsx` — form (client component)
- `app/components/sections/Footer.tsx`

### Updated

- `app/config/wedding.config.ts` — new schema, new event details
- `app/globals.css` — new palette + font tokens + form utility classes
- `app/layout.tsx` — new fonts (Cormorant SC, Cormorant Garamond, Allura,
  Inter), German locale, fresh metadata
- `app/page.tsx` — new section order
- `docker-compose.yml` — `rsvp-data` volume, env vars
- `.gitignore` — `/data/` excluded

### Stubbed (deprecated)

These were emptied to no-op placeholders because the sandbox couldn't
delete them. Safe to remove manually:

- `app/components/sections/EventTimeline.tsx`
- `app/components/sections/PhotoGallery.tsx`
- `app/components/layout/Container.tsx`
- `app/components/layout/SectionTitle.tsx`
- `app/components/ui/Button.tsx`

## Run / verify

```sh
# Dev server
npm run dev          # http://localhost:3000

# Quality gates (all currently pass)
npm run typecheck
npm run lint
npm run format:check
# or all three:
npm run validate

# Production build (validated on host; sandbox couldn't fetch SWC)
npm run build
```

## Open items for later

- Replace placeholder schedule times once the day-of plan is firm.
- Decide whether to swap the OpenStreetMap embed for a Google Maps embed
  (the latter is prettier but needs an API key).
- Add a favicon that matches the new palette (current `app/favicon.ico` is
  the original Next.js placeholder).
- Add Open Graph image — currently text-only OG; a 1200×630 PNG of the
  Save the Date would render nicely in chat previews.
- Optional: an admin page under `/admin` that reads the same JSON store
  with the token, so you don't need to `curl` to see RSVPs.
