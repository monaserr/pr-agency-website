# Harlow & Verse — PR Agency Website

A clean, editorial public-relations agency website for **Harlow & Verse**, a fictional PR studio. Light cream palette, Fraunces/Inter serif-sans pairing, an arched hero photo collage, and a moving client wordmark marquee.

![Portfolio mockup](mockup.png)

## Stack

- **React 18** with component files in `src/components/` (Header, Hero, LogoMarquee, Services, Stats, Work, Testimonials, Team, Insights, Contact, Footer) and shared content in `src/data.js`
- **Vite 6** dev server and production build (`vite.config.js`, relative `base` so `dist/` works from any static folder)
- **Tailwind CSS 3** + PostCSS/Autoprefixer (`tailwind.config.js` holds the cream/pine/gold palette and fonts); custom CSS in `src/index.css` only for keyframe animation, the marquee, parallax layers and reduced-motion rules
- **CSS animation** (no animation library): staggered hero entrance, drifting floating cards, rotating stamp, pulsing live dot, gold underline draw, scroll-reveal via IntersectionObserver, gentle mouse parallax on the hero collage
- Fonts bundled locally with Fontsource variable packages (Fraunces + Inter) — the built site makes **no external requests at all**

## Features

- Sticky header with announcement bar, shrink/shadow on scroll, animated nav underlines and a mobile hamburger menu
- Hero photo collage: arched team photo with campaign quote, tilted newspaper "Weekend edition" card, floating stat/front-page cards, rotating EST. 2016 stamp, photo avatars
- Infinite logo marquee (invented fictional wordmarks, pauses on hover)
- Six service cards with deliverable lists and hover lift
- Animated results counters (IntersectionObserver + eased count-up)
- Case-study tabs (Hospitality / Consumer / Culture) with real photos, rendered from data
- Auto-advancing testimonial slider with arrows, dots and crossfade
- Team grid with real portrait photos, insights cards with photos, FAQ accordion
- Contact section with city photo and a validated enquiry form (front-end only, confirmation message)
- Footer credit: **Powered by [MNX](https://www.linkedin.com/in/mohamed-nasser-9588a533b)**
- Fully responsive — verified with zero horizontal overflow at 360 / 390 / 768 / 1280 / 1440 px; nav, tabs, slider and form all usable on mobile
- `prefers-reduced-motion`: CSS animation/transition off, counters set instantly, testimonial auto-advance and parallax disabled, marquee wraps statically
- Every photo sits on a CSS gradient fallback, so a missing file never leaves a broken-image hole

## How to run

```bash
npm install
npm run dev      # local development server
npm run build    # production build into dist/
npm run preview  # preview the production build
```

## Photos

13 real photos, downloaded from Unsplash (Unsplash License) and bundled locally in `public/images/` — no hotlinks. Each was visually checked for subject and framing before use.

| File | Subject | Source |
| --- | --- | --- |
| `hero-team.jpg` | Team planning around a table with sticky notes | https://images.unsplash.com/photo-1552664730-d307ca884978 |
| `hero-press.jpg` | Reader holding a broadsheet newspaper | https://images.unsplash.com/photo-1495020689067-958852a7765e |
| `case-hospitality.jpg` | Hotel pool terrace at dusk | https://images.unsplash.com/photo-1566073771259-6a8506099945 |
| `case-consumer.jpg` | Lit home-fragrance candle | https://images.unsplash.com/photo-1603006905003-be475563bc59 |
| `case-culture.jpg` | Crowd in a grand arched exhibition hall | https://images.unsplash.com/photo-1531058020387-3be344556be6 |
| `team-elena.jpg` | Portrait, woman in a grey blazer | https://images.unsplash.com/photo-1573496359142-b8d87734a5a2 |
| `team-marcus.jpg` | Portrait, man in a suit and glasses | https://images.unsplash.com/photo-1560250097-0b93528c311a |
| `team-sofia.jpg` | Portrait, smiling woman | https://images.unsplash.com/photo-1580489944761-15a19d654956 |
| `team-daniel.jpg` | Portrait, man in a beret with a camera | https://images.unsplash.com/photo-1531384441138-2736e62e0919 |
| `insight-strategy.jpg` | Hands sketching a plan beside laptops | https://images.unsplash.com/photo-1454165804606-c3d57bc86b40 |
| `insight-media.jpg` | Stack of folded newspapers | https://images.unsplash.com/photo-1504711434969-e33886168f5c |
| `insight-reputation.jpg` | Microphone before a blurred audience | https://images.unsplash.com/photo-1475721027785-f74eccf877e2 |
| `contact-city.jpg` | City skyline at dusk | https://images.unsplash.com/photo-1477959858617-67f85cf4f1df |

## Inspiration & honesty note

This is a **practice / redesign-study project** built by **Mohamed Nasser** to practise editorial layout, marquee animation, tabs, sliders and scroll-reveal techniques in React + Tailwind. It was **inspired by** the clean agency style of [Pomp & Circumstance PR](https://www.pompandcircumstancepr.com/).

It is **not affiliated** with that agency or any real company. The brand "Harlow & Verse", all copy, all client names in the marquee and case studies, team members, statistics and testimonials are **fictional and invented for practice** — no real branding, logos, copy or client work were copied. The people in the stock photos are models, not the fictional team members named beside them.

`mockup.png` is a portfolio mockup composed from real headless-Chromium screenshots of the built site (desktop browser frame + mobile phone frame).
