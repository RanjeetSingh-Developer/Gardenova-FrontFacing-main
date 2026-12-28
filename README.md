# Gardenova — Smart Garden Care

The marketing landing page for **Gardenova**, the AI-powered gardening app
that plans, grows, and cares for your garden automatically.

Built with **React + Vite + Tailwind CSS + Framer Motion + lucide-react**.

## Tech stack

| Layer       | Choice                                  |
| ----------- | --------------------------------------- |
| Framework   | React 18 (Vite)                         |
| Styling     | Tailwind CSS 3.4 + custom Gardenova theme |
| Animations  | Framer Motion                           |
| Icons       | lucide-react + inline SVGs              |
| Fonts       | Plus Jakarta Sans (body) + Fraunces (display) |

## Sections (in order)

1. **Navbar** — sticky glass nav with logo and CTA
2. **Hero** — H1, sub-text, CTAs, store buttons, social proof + animated phone mockup
3. **Stats** — animated counters for waitlist, plant species, cities, setup time
4. **Why Gardenova** — 3 pillars (AI plant care, garden planner, step-by-step plan)
5. **AI Garden Vision** — crown feature, 3 steps, benefit list (dark theme)
6. **How It Works** — 3 steps + plant-health tracking strip
7. **Features** — 7-feature grid with the first one as a featured highlight tile
8. **For Plant Lovers** — 4 audience personas
9. **App Screenshots** — horizontal carousel of 5 phone mockups
10. **Testimonials** — 3 cards (one featured, dark)
11. **Blog Preview** — 3 latest posts + "View all" CTA
12. **Download CTA** — early-access waitlist with store buttons
13. **Footer** — logo, tagline, 3 columns, socials, languages, legal

## Run

```bash
npm install
npm run dev      # start at http://localhost:5173
npm run build    # production build into ./dist
npm run preview  # preview the production build
```

## Project structure

```
src/
├── App.jsx                 # composes all sections
├── main.jsx                # React entrypoint
├── index.css               # Tailwind + utility layers
├── assets/
│   └── logo.png            # brand logo
└── components/
    ├── common.jsx          # SectionHeader, store buttons, animation presets
    ├── Navbar.jsx
    ├── Hero.jsx
    ├── Stats.jsx
    ├── WhyGardenova.jsx
    ├── AIGardenVision.jsx
    ├── HowItWorks.jsx
    ├── Features.jsx
    ├── PlantLovers.jsx
    ├── AppScreenshots.jsx
    ├── Testimonials.jsx
    ├── BlogPreview.jsx
    ├── DownloadCTA.jsx
    ├── Footer.jsx
    └── PhoneMockup.jsx     # 5 in-app screen mockups (no image assets needed)
```

## Design system

- **Brand greens** are exposed as `leaf-50 … leaf-950` in `tailwind.config.js`,
  alongside `lime-{400,500,600}` accents and `cream` / `bone` neutrals.
- Reusable utility classes: `.container-x`, `.eyebrow`, `.h-display`,
  `.btn-primary`, `.btn-ghost`, `.btn-store`, `.card`, `.chip`, `.bg-mesh`.
- All animations use `framer-motion` with `whileInView` for performant
  scroll-triggered reveals.

## Replacing the in-app phone mockups

The phone screens in `PhoneMockup.jsx` are pure CSS/SVG so the page works
without any product screenshots. When real screenshots are ready, drop them
into `src/assets/screens/` and swap the `<PhoneMockup variant="…" />` calls
for `<img>` elements in `Hero.jsx`, `AIGardenVision.jsx`, `AppScreenshots.jsx`
and `DownloadCTA.jsx`.
