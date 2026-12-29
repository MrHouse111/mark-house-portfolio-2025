# Dusan Balesevic - Engineering & Deep-Tech R&D Portfolio (`dusan-balesevic.vercel.app`)

Source repository powering the statically exported engineering portfolio, strategic partner hub, and technical dossier hosted at **[https://dusan-balesevic.vercel.app](https://dusan-balesevic.vercel.app)**.

Built on **Next.js 14 (`output: 'export'`)**, **React 18**, and **Tailwind CSS**, combining an instant-loading bilingual (`SR | EN`) React engineering portfolio with standalone zero-dependency B2B static surfaces under unified edge routing.

---

## 1. Live Production Endpoints

| Route | Purpose & Architecture |
| :--- | :--- |
| **[`/`](https://dusan-balesevic.vercel.app)** | Main bilingual (`SR / EN`) Engineering & R&D Portfolio: Non-linear multi-domain AI correlation research, Meta Bug Bounty recognition (`#122212540058251853`), 4-pillar technical domain matrix, 6 dedicated public GitHub repositories, and 11 Google Builders Hub (Premium Tier) badges. |
| **[`/staklopati/`](https://dusan-balesevic.vercel.app/staklopati/)** | **StaKlopati Partner Hub:** Product architecture overview, interactive 4-tab mobile app simulator (Restaurants, Google-approved zero-registration Device-ID City Chat & DM Inbox, background Streaming Radio, Local Job Classifieds), unit-economics revenue calculator, and Stage 2 multi-modal Delivery Hub concept. |
| **`/partner-dossier/`** | Unindexed (`noindex, nofollow`) executive technical memorandum tailored for direct R&D and strategic partnership evaluation. |

---

## 2. Engineering & Performance Design

1. **Zero-Backend Static Edge Export (`next.config.js`):**
   - Configured with `output: 'export'` and `trailingSlash: true` so every route compiles down to pure static HTML, CSS, and minimal JS chunks (`~97 KB` First Load JS on `/`, `0 KB` framework bundle on `/staklopati/`).
2. **Core Web Vitals & LCP Discipline:**
   - Above-the-fold hero portrait uses explicit dimensions, `fetchpriority="high"`, and `decoding="async"` without lazy-load deferral to eliminate Largest Contentful Paint (`LCP`) waterfalls.
   - Below-the-fold credential and architectural assets use native `loading="lazy"` with intrinsic aspect-ratio reservation (`CLS = 0`).
3. **Accessible Progressive Form Controls:**
   - Interactive financial projection sliders implement CSS `accent-color` paired with `@supports not (accent-color: ...)` progressive track/thumb fallbacks and `@media (forced-colors: active)` high-contrast boundaries.
4. **Zero-Secret Static Codebase:**
   - Strictly client-safe static codebase with zero embedded API tokens, zero server-side runtime dependencies, and deterministic builds.

---

## 3. Repository Structure

```text
mark-house-portfolio-2025/
|-- README.md                                 # Architecture & build documentation
|-- next.config.js                            # Static HTML export configuration
|-- tailwind.config.js                        # Graphite & steel engineering color tokens
|-- postcss.config.js                         # Tailwind & Autoprefixer pipeline
|-- package.json                              # Build scripts & minimal dependency tree
|-- src/
|   |-- pages/
|   |   |-- _app.js                           # Global stylesheet entry
|   |   `-- index.js                          # Bilingual (SR/EN) Engineering & R&D Portfolio
|   `-- styles/
|       `-- globals.css                       # Base typography & surface rules
`-- public/
    |-- dusan-balesevic.jpg                   # Optimized hero portrait
    |-- google-developer-badges.jpg           # Verified 11 Google Builders Hub badges
    |-- staklopati/                           # Standalone StaKlopati Partner Hub & simulator
    |   |-- index.html
    |   |-- styles.css
    |   |-- app.js
    |   |-- staklopati-logo.jpg
    |   `-- staklopati-drone-hub.jpg
    `-- partner-dossier/                      # Unindexed executive R&D memorandum
        `-- index.html
```

---

## 4. Local Build & Verification

### Prerequisites

- **Node.js** `>= 18.x`
- `npm` `>= 9.x`

### Single-Shot Production Static Build

```bash
git clone https://github.com/MrHouse111/mark-house-portfolio-2025.git
cd mark-house-portfolio-2025
npm install
npm run build
```

The static export is emitted into the `out/` directory, ready for zero-configuration deployment on Vercel, Cloudflare Pages, Netlify, or any static CDN.

---

## Author

**Dusan Balesevic**  
AI & Security Systems Engineer (Developer & Security Handle: `Mark House` / `@MrHouse111`)  
- Live Portfolio: [https://dusan-balesevic.vercel.app](https://dusan-balesevic.vercel.app)  
- Contact: [dusanbalesevic7@gmail.com](mailto:dusanbalesevic7@gmail.com)
