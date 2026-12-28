<h1 align="center">Suyambu Travels — Outstation Taxi & Vehicle Rentals</h1>

<p align="center">
  A cinematic, conversion-focused website built for <b>Suyambu Travels</b>, an outstation travel and vehicle rental business in Saravanampatti, Coimbatore.
</p>

<p align="center">
  <a href="https://suyambu-travels.vercel.app"><img alt="Live demo" src="https://img.shields.io/badge/Live_Demo-suyambu--travels.vercel.app-70a5fd?style=for-the-badge&logo=vercel&logoColor=white&labelColor=1a1b27"></a>
</p>

<p align="center">
  <img alt="React 19" src="https://img.shields.io/badge/React-19-70a5fd?style=for-the-badge&logo=react&logoColor=white&labelColor=1a1b27">
  <img alt="Vite" src="https://img.shields.io/badge/Vite-8-bf91f3?style=for-the-badge&logo=vite&logoColor=white&labelColor=1a1b27">
  <img alt="GSAP" src="https://img.shields.io/badge/GSAP-ScrollTrigger-70a5fd?style=for-the-badge&logo=greensock&logoColor=white&labelColor=1a1b27">
  <img alt="Lenis" src="https://img.shields.io/badge/Lenis-smooth_scroll-70a5fd?style=for-the-badge&labelColor=1a1b27">
</p>

<p align="center">
  <img src="public/assets/vehicles/innova-crysta.webp" alt="Innova Crysta" width="720">
</p>

---

## Table of Contents

- [Overview](#overview)
- [Key Architectural Highlights](#key-architectural-highlights)
  - [1. Dual-Architecture Responsive Experience](#1-dual-architecture-responsive-experience)
  - [2. Library Ownership Boundaries](#2-library-ownership-boundaries)
  - [3. Engineering & Performance Enhancements](#3-engineering--performance-enhancements)
  - [4. Adaptive Performance Engine](#4-adaptive-performance-engine)
- [Fleet](#fleet)
- [Technology Stack](#technology-stack)
- [Project Structure](#project-structure)
- [Development & Build Scripts](#development--build-scripts)
- [Author](#author)

---

## Overview

Production-quality web application for **Suyambu Travels**, an outstation travel and vehicle rental business based in Saravanampatti, Coimbatore, Tamil Nadu.

The site presents the fleet, an interactive photo viewer and a short booking process, and routes every enquiry straight to the business by phone call or WhatsApp.

---

## Key Architectural Highlights

### 1. Dual-Architecture Responsive Experience

**Desktop (>= 1024px)** — full cinematic spatial scroll story:

| Section | Motion |
| --- | --- |
| **Hero** | Car photo viewer: tabs, swipe, arrow keys, pointer tilt |
| **Trust** | Split horizontal reveal & drift exit (`← →`) |
| **Signature Fleet** | Pinned horizontal canvas (`RIGHT → LEFT`): Dzire ← Crysta ← Hycross |
| **Booking Process** | Split-screen convergence & separation (`← →`) |
| **Travel CTA** | GPU-accelerated spatial depth expansion (`◎`) |
| **Footer** | Calm visual resting point (`↓`) |

**Mobile (<= 768px)** — conversion-first compact flow (**VIEW → CHOOSE → WHATSAPP**):

- **Photo Hero**: Same swipeable car viewer as desktop, with the page still free to scroll.
- **Horizontal Swipe Fleet**: Native CSS `scroll-snap-type: x mandatory` cards with interactive dot indicators.
- **Bottom Action Bar**: Direct one-tap Call (`tel:`) and WhatsApp access (`wa.me/`).

**Tablet (769–1023px)** — clean hybrid navigation overlay.

### 2. Library Ownership Boundaries

- **GSAP & ScrollTrigger**: Spatial section choreography, pinned horizontal canvas, scrub transitions.
- **Lenis**: Smooth scrolling, synced with ScrollTrigger.
- **Motion (`motion/react`)**: UI micro-interactions — buttons, navbar overlay and the booking panel drawer / bottom sheet.

### 3. Engineering & Performance Enhancements

- **Responsive Motion Control**: The booking panel animates `x` as a side drawer on desktop and `y` as a bottom sheet on mobile (driven by `useMediaQuery`).
- **Accessible Booking Panel**: Focus trap, `role="dialog"`, `aria-modal="true"`, closes on `Escape` and returns focus to the trigger.
- **Presence Unmounting (`AnimatePresence`)**: The closed booking drawer unmounts from the DOM so invisible controls cannot receive focus.
- **Lazy Booking Panel**: `BookingPanel` is loaded with `React.lazy()` + `<Suspense>` to keep it off the initial bundle.
- **Safe Body Scroll Locking (`useBodyScrollLock`)**: Reference-counted lock preventing scroll race conditions across overlays.
- **Idle Image Preloader**: Decodes horizontal fleet images in the background during idle time so panels are ready during scroll.
- **Reduced Motion Support**: `prefers-reduced-motion` drops devices to the `static` tier and disables text/route animations.
- **Zero Unsupported Claims**: Truthful business data (`8 Years`, `Coimbatore`, `+91 98426 51518`).

### 4. Adaptive Performance Engine

`src/adaptive/` classifies each device into one of four tiers and enables visual features accordingly:

| Tier | Smooth scroll | Cinematic GSAP |
| --- | :---: | :---: |
| `static` | – | – |
| `light` | – | reduced |
| `standard` | yes | yes |
| `high` | yes | yes |

- Classification combines capability detection, network detection (with a safe `unknown` fallback when `navigator.connection` is missing) and a one-time FPS probe; initial boot is capped at `standard` until the probe resolves.
- A long-task observer with a rolling window downgrades the tier only on sustained jank.
- Debug helper: `?perf=high|standard|light|static` forces a tier.

---

## Fleet

Vehicle data lives in `src/data/vehicles.js` and business details in `src/data/business.js`.

| Vehicle | Seats |
| --- | :---: |
| Swift Dzire | 4 |
| Innova Crysta | 7 |
| Innova Hycross | 7 |

---

## Technology Stack

| Area | Tools |
| --- | --- |
| **Framework** | React 19 + Vite |
| **Animations** | GSAP 3.15 + ScrollTrigger, Motion, Lenis 1.3 |
| **Icons & Styling** | Vanilla CSS design system tokens (`index.css`), SVG branding |
| **Linting** | Oxlint |
| **Hosting** | Vercel |

---

## Project Structure

```text
suyambu-travels/
├── src/
│   ├── adaptive/         # Adaptive performance engine (tiers, detection, FPS monitor)
│   ├── components/       # Shared UI (Navbar, BookingPanel, Button, RevealText, etc.)
│   ├── data/             # Shared business & vehicle datasets (business.js, vehicles.js)
│   ├── motion/           # Motion tokens
│   ├── sections/         # Desktop spatial sections (Hero, TrustIntro, SignatureFleet, etc.)
│   ├── sections/mobile/  # Mobile presentation sections (MobileFleetSwipe, etc.)
│   ├── utils/            # Utilities (whatsapp.js, useMediaQuery.js, useBodyScrollLock.js)
│   ├── App.jsx           # Root responsive layout switcher
│   ├── index.css         # Canonical CSS design system tokens
│   └── main.jsx
├── public/               # Static assets (hero, fleet, CTA images) & SVG favicon
├── package.json
└── README.md
```

---

## Development & Build Scripts

```bash
# Install dependencies
npm install

# Start local dev server
npm run dev

# Run Oxlint code linter
npm run lint

# Production build
npm run build

# Preview production build
npm run preview
```

---

## Author

Built by **Aadithya G** — [@aadithya5675-collab](https://github.com/aadithya5675-collab) — for Suyambu Travels, Coimbatore.
