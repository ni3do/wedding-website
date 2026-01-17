# Mobile-First Redesign Spec

## Overview

Complete mobile-first redesign of the wedding site. Target device: iPhone standard (375-390px width).

---

## Phase 1: Cleanup & Preparation

### 1.1 Remove RSVP System

- [x] Delete `app/api/rsvp/route.ts`
- [x] Delete `app/components/sections/RSVPForm.tsx`
- [x] Delete `lib/db.ts`
- [x] Delete `prisma/` directory (schema + migrations)
- [x] Remove `@prisma/client` and `prisma` from `package.json`
- [x] Remove RSVP section from `app/page.tsx`

### 1.2 Remove Countdown Timer

- [x] Delete `app/components/ui/CountdownTimer.tsx`
- [x] Remove countdown from Hero section

### 1.3 Remove Desktop Navigation

- [ ] Simplify `Navigation.tsx` - remove nav links entirely
- [ ] Keep only minimal branding if needed, or remove component

### 1.4 Remove Footer

- [ ] Remove footer section from `app/page.tsx`

---

## Phase 2: Hero Section Redesign

### 2.1 Create Split Hero Layout

- [ ] Restructure `Hero.tsx` for split layout
- [ ] Top half: Full-width couple photo (user will provide path)
- [ ] Bottom half: Text content area

### 2.2 Hero Content

- [ ] Tagline: "Join us in celebrating" (or similar)
- [ ] Couple names: "Simon & Carmen"
- [ ] Wedding date
- [ ] Mobile-optimized typography (scale for 375px)

### 2.3 Hero Styling

- [ ] Remove scroll indicator animation
- [ ] Compact vertical spacing
- [ ] Ensure photo covers top half cleanly

---

## Phase 3: Timeline Section

### 3.1 Simplify Timeline Content

- [ ] Reduce to time + title only (remove descriptions)
- [ ] Keep vertical line with dot markers pattern

### 3.2 Mobile-Optimize Timeline

- [ ] Adjust left padding for mobile
- [ ] Ensure touch-friendly spacing
- [ ] Compact vertical spacing between events

---

## Phase 4: Location Section

### 4.1 Single Venue Layout

- [ ] Simplify to single venue card (remove grid)
- [ ] Venue name and address
- [ ] Embedded Google Map (responsive)

### 4.2 Action Buttons

- [ ] Add "Add to Calendar" button
  - Generate .ics file or use calendar URL scheme
  - Solid filled style (terracotta)
- [ ] Add "Get Directions" button
  - Link to Google Maps with venue coordinates
  - Opens in native maps app on mobile
  - Solid filled style (terracotta)

### 4.3 Button Placement

- [ ] Stack buttons vertically below map
- [ ] Full-width buttons for easy tapping (44px+ height)

---

## Phase 5: Gallery Section

### 5.1 Reduce Photo Count

- [ ] Select 3-4 best photos from current 6
- [ ] Update gallery array in component or config

### 5.2 Photo Display

- [ ] Full-width photos (edge-to-edge)
- [ ] Square aspect ratio (1:1 crop)
- [ ] Stacked vertically with spacing
- [ ] No tap interaction (remove any hover effects)

### 5.3 Gallery as Page End

- [ ] Remove any "back to top" or footer elements
- [ ] Gallery is the final section

---

## Phase 6: Global Styling Updates

### 6.1 Mobile-First CSS Refactor

- [ ] Audit all components for desktop-first patterns
- [ ] Flip breakpoint logic: base = mobile, `md:`/`lg:` = enhancements
- [ ] Target 375px as base width

### 6.2 Spacing

- [ ] Reduce section vertical padding (compact)
- [ ] Consistent horizontal padding (16-24px)

### 6.3 Typography

- [ ] Keep Playfair Display + Montserrat
- [ ] Ensure readable sizes at 375px
- [ ] Hero names: appropriately sized for mobile

### 6.4 Animations

- [ ] Remove scroll-triggered animations (`ScrollAnimationWrapper`)
- [ ] Keep only simple CSS fades
- [ ] Remove `animate-fade-in-up` and `animate-float` usage

### 6.5 Colors

- [ ] Keep current palette:
  - Cream: `#FBF7F4`
  - Dark cream: `#F5EDE5`
  - Terracotta: `#C17767`
  - Deep terracotta: `#A85F4F`
  - Sage: `#8B9A7F`
  - Charcoal: `#2C2C2C`
  - Gold: `#D4AF37`

### 6.6 Section Titles

- [ ] Keep gold divider line pattern
- [ ] Mobile-appropriate font sizes

---

## Phase 7: Final Cleanup

### 7.1 Remove Unused Components

- [ ] Delete `ScrollAnimationWrapper.tsx` if no longer used
- [ ] Delete `CountdownTimer.tsx`
- [ ] Clean up any orphaned imports

### 7.2 Remove Unused Dependencies

- [ ] Remove Prisma packages
- [ ] Remove Zod if only used for RSVP
- [ ] Run `npm prune` or reinstall

### 7.3 Update Configuration

- [ ] Clean up `wedding.config.ts` (remove RSVP-related config if any)
- [ ] Update any references to removed sections

### 7.4 Testing

- [ ] Test on iPhone Safari (375px)
- [ ] Test on Chrome mobile emulator
- [ ] Verify all buttons work (calendar, directions)
- [ ] Check all images load correctly

---

## Design Reference

### Page Structure (top to bottom)

```
┌─────────────────────────┐
│      COUPLE PHOTO       │
│      (full-width)       │
├─────────────────────────┤
│   Join us in celebrating│
│     Simon & Carmen      │
│      July 15, 2025      │
├─────────────────────────┤
│        TIMELINE         │
│  ● 3:00 PM - Ceremony   │
│  ● 4:00 PM - Cocktails  │
│  ● 5:30 PM - Reception  │
├─────────────────────────┤
│        LOCATION         │
│      [Google Map]       │
│   Venue Name & Address  │
│   [Add to Calendar]     │
│   [Get Directions]      │
├─────────────────────────┤
│        GALLERY          │
│   ┌─────────────────┐   │
│   │   Photo 1 (1:1) │   │
│   └─────────────────┘   │
│   ┌─────────────────┐   │
│   │   Photo 2 (1:1) │   │
│   └─────────────────┘   │
│   ┌─────────────────┐   │
│   │   Photo 3 (1:1) │   │
│   └─────────────────┘   │
└─────────────────────────┘
```

### Button Specs

- Style: Solid filled, terracotta background
- Height: Minimum 44px (touch target)
- Width: Full-width on mobile
- Border radius: Rounded (current style)
- Text: White, Montserrat font

### Spacing

- Section padding: `py-12` (48px) - compact
- Horizontal padding: `px-4` or `px-6` (16-24px)
- Between elements: `gap-4` (16px)

---

## Files to Modify

| File                                        | Action                                |
| ------------------------------------------- | ------------------------------------- |
| `app/page.tsx`                              | Remove RSVP, footer, reorder sections |
| `app/components/sections/Hero.tsx`          | Split layout, remove countdown        |
| `app/components/sections/EventTimeline.tsx` | Simplify to time+title                |
| `app/components/sections/Location.tsx`      | Single venue, add buttons             |
| `app/components/sections/PhotoGallery.tsx`  | 3-4 square photos, stacked            |
| `app/components/layout/Navigation.tsx`      | Remove or simplify                    |
| `app/globals.css`                           | Remove unused animations              |
| `app/config/wedding.config.ts`              | Clean up unused config                |

## Files to Delete

| File                                           | Reason                |
| ---------------------------------------------- | --------------------- |
| `app/api/rsvp/route.ts`                        | RSVP removed          |
| `app/components/sections/RSVPForm.tsx`         | RSVP removed          |
| `app/components/ui/CountdownTimer.tsx`         | Countdown removed     |
| `app/components/ui/ScrollAnimationWrapper.tsx` | Animations simplified |
| `lib/db.ts`                                    | Database removed      |
| `prisma/` (entire directory)                   | Database removed      |

---

## Notes

- Hero photo: User will provide path
- Keep `docker-compose.yml` and `Dockerfile` but they may need updating after Prisma removal
- The site should work as a static site after RSVP removal (no server-side database needed)
