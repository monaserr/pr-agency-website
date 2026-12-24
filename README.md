# Harlow & Verse — PR Agency Website

A clean, editorial public-relations agency website for **Harlow & Verse**, a fictional PR studio. Light cream palette, serif/sans pairing, an arched hero illustration built in pure CSS, and a moving client wordmark marquee.

![Portfolio mockup](mockup.png)

## Features

- Sticky header with announcement bar and mobile hamburger menu
- Hero with CSS-only arch illustration, floating stat cards and rotating stamp
- Infinite logo marquee (invented fictional wordmarks, pauses on hover)
- Six service cards with deliverable lists and hover lift
- Animated results counters (IntersectionObserver + eased count-up)
- Case-study tabs (Hospitality / Consumer / Culture) rendered from JS data
- Auto-advancing testimonial slider with arrows and dots
- Team grid with CSS-gradient portraits
- Insights cards + FAQ accordion
- Contact form with front-end validation and confirmation message
- Staggered hero entrance (copy rises in sequence, arch art scales in, gold underline draws itself), drifting sun, slowly rotating stamp, pulsing live-dot, gentle mouse parallax on the hero cards
- Animated nav underlines, button shine sweep, service-icon / portrait / insight-arrow hover motion, header shrink + shadow on scroll
- Testimonial crossfade and case-study fade on every switch (not just first load)
- Staggered scroll-reveal animations, fully responsive
- `prefers-reduced-motion`: all CSS animation/transition off, counters set instantly, testimonial auto-advance and parallax disabled, logo marquee wraps statically; content stays visible even with JavaScript off

## Tech

- Semantic HTML5, modern CSS (custom properties, grid, keyframe animations)
- Vanilla JavaScript — no frameworks, no build step
- Google Fonts (Fraunces + Inter) with system-font fallbacks
- All visuals are original CSS/SVG-style shapes and gradients — no stock photos, no hotlinked assets

## How to run

Open `index.html` in any modern browser. That's it — no server or install needed. (An internet connection is only needed for the Google Fonts; the site falls back gracefully without it.)

## Inspiration & honesty note

This is a **practice / redesign-study project** built by **Mohamed Nasser** to practise editorial layout, marquee animation, tabs, sliders and scroll-reveal techniques. It was **inspired by** the clean agency style of [Pomp & Circumstance PR](https://www.pompandcircumstancepr.com/).

It is **not affiliated** with that agency or any real company. The brand "Harlow & Verse", all copy, all client names in the marquee and case studies, team members, statistics and testimonials are **fictional and invented for practice** — no real branding, logos, copy, images or client work were copied.

`mockup.png` is a portfolio mockup composed from a real screenshot of this built site in a browser frame.
