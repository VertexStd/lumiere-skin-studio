# Lumière Skin Studio

A luxury skincare studio website built with Next.js 15 (App Router), TypeScript, Tailwind CSS,
Framer Motion, shadcn/ui (Radix primitives), and React Hook Form.

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Build for production

```bash
npm run build
npm start
```

This has been verified to build cleanly with `npm run build`.

## Photography

All photography is real, licensed Unsplash imagery (free to use under the Unsplash License,
no attribution required) — served through `next/image` for optimisation and responsive
sizing. See `lib/images.ts` for the source photo IDs and their original Unsplash page links.
Swap in your studio's own photography by replacing the ids in `lib/images.ts` — every
component reads from that one file.

## Project structure

```
app/
  layout.tsx        Root layout, Google Fonts (Playfair Display + Inter), metadata
  page.tsx           Assembles all sections
  globals.css        Design tokens (colors, dark mode variables, keyframes)
components/
  ui/                 shadcn/ui primitives (Button, Input, Textarea, Label, Select, Accordion)
  Header.tsx          Sticky nav, mobile menu, theme toggle
  Hero.tsx            Hero with real photography + animated scan-ring motif
  Marquee.tsx         Scrolling treatment ticker
  About.tsx
  Gallery.tsx         Studio gallery grid (real photography)
  WhyChooseUs.tsx     Reasons grid + scanner graphic
  Treatments.tsx      Filterable treatment cards with Framer Motion hover (client component)
  Experts.tsx         Real portrait photography
  Journey.tsx         7-step client journey timeline
  Transformations.tsx Before/after section wrapper
  BeforeAfterSlider.tsx  Draggable before/after comparison (real photography)
  Testimonials.tsx    Auto-advancing carousel
  Membership.tsx      Pricing tiers
  Products.tsx        Real product photography
  FAQ.tsx             Accordion (shadcn/ui + Radix)
  Contact.tsx         Booking form (react-hook-form + shadcn/ui inputs)
  Footer.tsx
  WhatsAppButton.tsx  Floating chat button
  ThemeToggle.tsx     Dark/light mode switch
  Reveal.tsx          Scroll-reveal wrapper (Framer Motion whileInView)
lib/
  data.ts             All copy, content arrays, and image references — edit here to update content
  images.ts           Curated real photo IDs + a URL builder (img()) used across components
  utils.ts            cn() classname helper (shadcn convention)
```

## Things to wire up before launch

1. **Contact form** — `components/Contact.tsx` currently logs form data to the console.
   Connect `onSubmit` to Resend, EmailJS, or your booking API.
2. **Photography** — currently real Unsplash stock photography (see `lib/images.ts`). Replace
   with your studio's own editorial photography for a fully bespoke look — same `img()` helper,
   just point it at your own asset URLs or local files in `/public`.
3. **Google Maps** — replace the placeholder block in `Contact.tsx` with a real embed
   or the Google Maps JS API using your studio's place ID.
4. **WhatsApp / phone / email** — replace placeholder numbers in `WhatsAppButton.tsx`,
   `Contact.tsx`, and `Footer.tsx` with your real studio contact details.
5. **Instagram feed** — add a feed embed (e.g. via Instagram Graph API or a service
   like SnapWidget) wherever you'd like it — a good spot is above the footer.

## Tech stack

- Next.js 15 (App Router) + TypeScript
- Tailwind CSS (custom design tokens in `tailwind.config.ts`)
- Framer Motion for scroll reveals and hover interactions
- shadcn/ui components (Button, Input, Textarea, Label, Select, Accordion) built on Radix UI
- React Hook Form for the booking form
- lucide-react for icons
- next/image with remote Unsplash photography
- Dark/light mode via a class-based Tailwind strategy, toggled and persisted to localStorage
