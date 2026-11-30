# GEMINI.md — PROJECT DESIGN CONSTITUTION

> **Scope:** Mandatory design, architectural, and aesthetic rules for Mrigank Singh's portfolio console. Every future HTML, CSS, and JavaScript edit MUST comply with every rule below without exception.

---

## 1. TECH STACK & DEPLOYMENT CONSTRAINTS

- **Core Stack:** Pure vanilla **HTML5**, modern **CSS3** (CSS Custom Properties, CSS Grid, Flexbox, `clip-path`), and modular vanilla **ES6 JavaScript**.
- **Zero Dependencies:**
  - NO frontend frameworks (no React, Vue, Svelte, Angular).
  - NO CSS frameworks or utility libraries (no Tailwind CSS, Bootstrap, Bulma).
  - NO external UI/component/animation libraries (no GSAP, Three.js, Framer Motion, FontAwesome).
  - NO build step, bundler, or transpiler (no Vite, Webpack, Parcel, PostCSS).
- **Direct Execution:** All source files must execute directly from a static file server or **GitHub Pages** as-is.
- **Single Source of Truth:** All portfolio content, telemetry metadata, track catalogs, MAGI disciplines, external streaming/archive URLs, and studio/live/education ledger credits live exclusively in `data.js` (`window.PORTFOLIO_DATA`). Never hardcode duplicate portfolio entries inside HTML or UI scripts.

---

## 2. GEOGRAPHIC & CULTURAL POSITIONING

- **Authentic Identity:** Mrigank Singh operates out of **Mumbai and Gurgaon (Sector 53), India** (with formal training at A.R. Rahman's K.M. Music Conservatory in Chennai and Global Music Institute in Greater Noida). Never include Tokyo or Japanese-studio positioning or Japanese section subtitles.
- **Typographic Title Graphic Only:** Retain the katakana **`ミリガンク`** strictly as a bold Evangelion-inspired graphic title element alongside **`MRIGANK SINGH`** in the HUD and Hero title card. All section headers, telemetry stamps, and engineering descriptions remain in English technical nomenclature.

---

## 3. STRICT ANTI-SLOP BAN

The following patterns are **strictly forbidden** anywhere in the codebase:

1. **Zero Rounded Corners:** Never use `border-radius` above `0px`. Every container, card, button, input, meter, and frame MUST have razor-sharp `90deg` corners or intentional `45deg` chamfered `clip-path` cuts (`polygon(...)`).
2. **No Drop Shadows:** Never use `box-shadow` or `text-shadow` for soft elevation, neon glow, or floating cards. Depth is communicated solely through contrast planes, crisp hairlines, and hard inversion states.
3. **No Glassmorphism:** Never use `backdrop-filter: blur(...)` or frosted translucent cards.
4. **No Soft Gradients:** Never use decorative linear/radial gradients on cards, buttons, or backgrounds. Only hard-edged repeating `45deg` linear stripes are permitted for thin NERV hazard accents.
5. **No SaaS / Template Layouts:** Never build floating card grids, centered hero marketing clichés, pill badges, or generic icon-grid feature boxes.

---

## 4. VISUAL DIRECTION & EVANGELION FUI TELEMETRY

- **Aesthetic Fusion:** **Kon Ichikawa** high-contrast cinema title cards × **NERV / Neon Genesis Evangelion** Unit-01 / Unit-02 / Pattern Blue FUI acoustic telemetry × **Teenage Engineering** precision hardware consoles.
- **1px Architectural Hairlines:** Divide asymmetric editorial grids with crisp `1px` borders:
  - Dark (`OVERDRIVE`) mode hairline: `rgba(157, 78, 221, 0.24)` on `#07060D` midnight obsidian.
  - Light (`ANALOG`) mode hairline: `rgba(74, 29, 150, 0.20)` on `#F2EFE9` archival paper.
- **Registration & Telemetry Markers:**
  - Place subtle `+` registration crosshairs at key grid intersections and corner anchors.
  - Render non-interactive background FUI schematics (ASCII electric guitar technical blueprint, hexagonal NERV honeycomb, Entry-Plug sync wave, AT-Field reticle) strictly behind foreground modules using crisp multi-tone `--eva-purple-bright`, `--eva-blue`, and `--eva-red` vector strokes at muted contrast (`opacity: 0.08` desktop, `0.04` mobile) so foreground text stays 100% legible.
  - Use restrained `45deg` diagonal NERV hazard stripes strictly as thin structural dividers (`5px–6px`) along seams in Unit-02 Crimson (`--eva-red`).
- **Hard State Inversions & 3-Frame EVA Impact:** Interactive hover/active states on SEELE monoliths and buttons trigger a crisp `70ms` 3-frame chromatic impact split snapping cleanly between **`--eva-blue`** (`#00B4D8`) and **`--eva-red`** (`#E60012`) before locking into bold **`--eva-purple`** (`#5E2CA5`) or **`--eva-red`** inverted active states.
- **MAGI Triad Color-Coding:**
  - `MELCHIOR-01` → Unit-02 Crimson (`#E60012`)
  - `BALTHASAR-02` → Pattern Blue (`#00B4D8`)
  - `CASPER-03` → Unit-01 Purple (`#8A4FFF`)

---

## 5. COLOR SYSTEM (EVANGELION UNIT-01 / UNIT-02 / PATTERN BLUE)

Define and consume all palette tokens via CSS custom properties in `:root` (`OVERDRIVE`) and `[data-theme="analog"]` (`ANALOG`):

### `OVERDRIVE` Mode (`:root` — Nocturnal NERV / Unit-01 Console)

| Token | Value | Semantic Role |
| :--- | :--- | :--- |
| `--bg-void` | `#07060D` | **Unit-01 Midnight Obsidian** — primary dark canvas |
| `--bg-elevated` | `#100E1C` | **Dark Violet-Slate** — console panels, rack modules & monoliths |
| `--paper` | `#F2EFE9` | **Archival Off-White** — primary light ink |
| `--eva-purple` | `#5E2CA5` | **Unit-01 Armor Violet** — active monolith blocks, MAGI header bars & structural fills |
| `--eva-purple-bright` | `#9D4EDD` | **Electric Telemetry Violet** — crisp borders, ASCII guitar schematic tint & active outlines |
| `--eva-red` | `#E60012` | **Unit-02 / Emergency Crimson** — `■ STUDIO ONLINE` / `ACTIVE_SIGNAL` badges, diagonal hazard stripes, `dB` meter needle & high-impact hover inversions |
| `--eva-blue` | `#00B4D8` | **Pattern Blue / Entry-Plug Cyan** — frequency/BPM telemetry readouts, dual-wave oscilloscope lines & interactive filter states |
| `--eva-acid` | `#9EFF00` | **Unit-01 Acid Green** — strictly reserved as a thin secondary harmonic accent |
| `--hairline` | `rgba(157, 78, 221, 0.24)` | **Violet-Tinted Architectural Gridline** — crisp `1px` console borders |

### `ANALOG` Mode (`[data-theme="analog"]` — Archival Blueprint Dossier)

| Token | Value | Semantic Role |
| :--- | :--- | :--- |
| `--bg-void` | `#F2EFE9` | **Warm Unbleached Gallery Paper** — primary light canvas |
| `--bg-elevated` | `#E6E1F0` | **Lavender-Grey Archival Card Tint** — surface panels & monoliths |
| `--paper` | `#0B0914` | **Deep Sumi-Indigo** — primary ink |
| `--eva-purple` | `#4A1D96` | **Deep Unit-01 Indigo-Purple** — active monolith blocks & primary accents |
| `--eva-red` | `#C8001A` | **NERV Stamp Crimson** — alerts, hazard stripes, `dB` needle & hover inversions |
| `--eva-blue` | `#005F99` | **Technical Blueprint Cobalt Blue** — telemetry readouts, dual-wave lines & filter states |
| `--hairline` | `rgba(74, 29, 150, 0.20)` | **Archival Indigo Hairline** — crisp `1px` architectural borders |

Derived structural tokens (such as `--hairline-strong`, `--ink-on-purple`, `--ink-on-blue`, `--ink-on-red`) must anchor directly to these core values and guarantee high-contrast legibility in both themes.

---

## 6. TYPOGRAPHY

- **Google Fonts:** Load strictly:
  - `Shippori Mincho` — weights `700`, `800`
  - `Bodoni Moda` — weights `700`, `900`
  - `JetBrains Mono` — weights `400`, `500`, `700`
- **Evangelion Matisse EB Display Title Cards:**
  - Font stack: `'Shippori Mincho', 'Bodoni Moda', serif`
  - Scale: `clamp(4rem, 11vw, 10.5rem)` (responsive clamping for mobile viewports so multi-word titles never overflow)
  - Letter spacing: `-0.04em`
  - Line height: `0.88`
  - Vertical compression/stretch: `transform: scaleY(1.16)`–`1.18` (applied with sufficient layout spacing so stretched lines never collide)
- **Technical Telemetry & Micro-Labels:**
  - Font stack: `'JetBrains Mono', monospace`
  - Size: `10px`–`11px`
  - Transform: `text-transform: uppercase`
  - Used for all timestamps, BPMs, musical keys, time signatures, channel IDs, coordinates, status flags, and table headers.

---

## 7. RESPONSIVE ARCHITECTURE & MOBILE EXCELLENCE

- **Desktop (`1024px+`) — Studio Mixing Console:**
  - Multi-column asymmetric grid architecture with persistent telemetry headers, SEELE monolith deck, sticky MAGI inspector, and MAGI triad matrix.
- **Mobile (`<768px`) — Field Recorder Mode:**
  - Collapses cleanly into a single-column vertical hardware stack with zero horizontal overflow.
  - **Zero Hover Dependencies:** Every interactive trigger, track selector, and telemetry control must be directly tappable (with inline accordion drawers) and legible without requiring `:hover`.
  - **Bottom Thumb-Zone Controls:** Primary transport/playback/navigation controls dock cleanly within the bottom thumb zone for ergonomic one-handed field-recorder operation.
