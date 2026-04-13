# Hero Scroll Animation — ITZFIZZ

A scroll-driven hero section animation built with Next.js, Tailwind CSS, and GSAP.

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## Tech Stack

- **Next.js 14** (App Router)
- **React 18**
- **Tailwind CSS** — layout & responsive utilities
- **GSAP 3 + ScrollTrigger** — all animations

---

## Animation Architecture

### 1. Entrance Animation (`gsap.fromTo`)
Runs once on page load:

| Element | From | To | Timing |
|---|---|---|---|
| Headline letters | `yPercent: 120, opacity: 0` | natural position | stagger 0.03s, expo.out |
| Car | `xPercent: 60, scale: 0.85, opacity: 0` | natural | 1.4s expo.out, delay 0.5s |
| Stats | `y: 40, opacity: 0` | natural | stagger 0.12s, delay 0.8s |
| Tagline | `opacity: 0, y: 20` | natural | 1s, delay 1.2s |

### 2. Scroll-Driven Animation (`ScrollTrigger` with `scrub`)
Tied to scroll progress — not time-based.

| Element | Animation | scrub |
|---|---|---|
| Car | `xPercent: -55, scale: 0.78, rotate: -3` | 1.2s lag |
| Headline letters | Fade + lift upward | true |
| Stats | Float upward + fade | true |
| Overlay | Radial darken | true |

`scrub: 1.2` gives the car animation a **1.2-second lag** — this is what creates the smooth, inertial quality rather than snapping to scroll position.

### 3. Mouse Parallax
On `mousemove` over the hero, the car tilts in 3D (`rotateX` + `rotateY`) using `perspective: 1000px`. Uses `requestAnimationFrame` to avoid firing on every pixel.

### Performance
- All animations use `transform` properties — no layout-triggering properties (no `top`, `left`, `width`, etc.)
- `will-change: transform, opacity` applied to animated elements
- Scroll listener uses RAF throttling via GSAP's internal optimisations
- GSAP is dynamically imported (`async import`) to keep initial bundle lean

---

## File Structure

```
src/
  app/
    globals.css       # CSS variables, font imports, base reset
    layout.js         # Root layout
    page.js           # Composes HeroSection + ContentSection
  components/
    HeroSection.js    # Main hero + all GSAP logic
    HeroSection.module.css
    ContentSection.js # Below-fold scroll-reveal content
    ContentSection.module.css
```

---
