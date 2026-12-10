# CrimeIQ — Crime Intelligence Platform (UI Prototype)

A scroll-driven, interactive **frontend UI prototype** for a Karnataka State Police crime intelligence dashboard and investigative storytelling experience, built with **Next.js (App Router)**, **Three.js / React Three Fiber**, **GSAP**, **Framer Motion**, **Leaflet**, and **Tailwind CSS v4**.

> **Scope Notice (UI-Only Project):**  
> This repository contains **only the frontend user interface and client-side visual interactions**. There is **no backend server, REST/GraphQL API, database, authentication system, or live AI/ML pipeline**—all crime incidents, case files, telemetry metrics, and analytical overlays are powered by local static/mock datasets.

---

## ✨ UI & Visual Features

- **🎬 Scroll-Driven 3D Storytelling (`1200vh` Timeline)**
  - Synchronized via GSAP `ScrollTrigger` (`ScrollManager.tsx`), driving a continuous normalized `scrollProgress` (`0` → `1`) across the hero experience.
  - Procedural 3D city blocks, roads, vehicles, and neon-lit buildings (`EnhancedCity.tsx`), flying 3D newsprint (`Newspaper3D.tsx`) with particle dissolution (`DissolutionParticles.tsx`), and 3D map transitions across India and Karnataka's 30 districts.
- **🧭 Glassmorphic HUD & Narrative Overlays**
  - Fixed glassmorphic navigation bar (`Navbar.tsx`), animated `<canvas>` coordinate grid (`GridOverlay.tsx`), and mock system telemetry badges (`StatusIndicators.tsx`).
  - Sequential narrative callouts (`NarrativeLine.tsx`), problem framing cards (`ChallengeOverlay.tsx`), floating district alert cards linked by animated SVG lines (`NotificationCards.tsx`, `DistrictConnectionLines.tsx`), typewriter title reveal (`KarnatakaTypewriter.tsx`), and multi-layer data legend/metric cards (`DataPanel.tsx`, `HeatParticles.tsx`).
- **🗺️ Interactive Crime Map (`Leaflet`)**
  - Smooth map fly-to transition from India to Karnataka using CartoDB Positron (`light_all`) tiles and a highlighted state boundary (`LeafletMap.tsx`).
  - Displays clickable color-coded crime markers from mock incident records (`IncidentData.ts`) alongside layered visualization dots (traffic, population density, weather, infrastructure, and administrative boundaries).
- **📁 Interactive 3D-Perspective Case Dossier**
  - Clicking any crime marker opens a physical-style multi-page case folder (`CaseFolder.tsx`) with 3D `rotateY` page-turn animations, FIR summaries, suspect profiles, evidence logs, witness statements, forensic notes, and timelines (`CaseData.ts`).
- **🗂️ Evidence Room & Simulated AI Pattern Sequence**
  - Closing the case folder transitions into an interactive evidence table (`EvidenceRoom.tsx`) containing 180 deterministically placed mock case folders (`INC-001`–`INC-180`) with stamps, photo previews, and dust particles.
  - Triggers a 4-stage simulated processing overlay (`AIThinkingOverlay.tsx`) followed by an auto-playing cinematic document-clustering animation (`InvestigationScene.tsx`).

---

## 🛠️ Tech Stack

| Category | Technologies Used |
| :--- | :--- |
| **Framework & Language** | Next.js `16.2.9` (App Router), React `19.2.4`, TypeScript `^5` |
| **Styling** | Tailwind CSS `^4` (`@tailwindcss/postcss`), custom CSS glassmorphism & dark theme (`#0a0a0f`) |
| **3D & WebGL** | Three.js `^0.184.0`, `@react-three/fiber` `^9.6.1`, `@react-three/drei` `^10.7.7` |
| **Animations** | GSAP `^3.15.0` (`ScrollTrigger`), `@gsap/react` `^2.1.2`, Framer Motion `^12.40.0` |
| **Maps** | Leaflet `^1.9.4` (CartoDB `light_all` basemap tiles) |
| **Graphics & Icons** | Custom inline SVGs, HTML5 `<canvas>`, and CSS 3D transforms (no external icon or chart libraries) |

---

## 📁 Project Structure

```text
CrimeIQ/
├── public/                     # Static SVG assets
├── src/
│   ├── app/
│   │   ├── globals.css         # Tailwind v4 import, dark theme variables, glass utilities
│   │   ├── layout.tsx          # Root layout, Inter & JetBrains Mono fonts, metadata
│   │   └── page.tsx            # Single-page entry (/) rendering ScrollManager + HeroSection
│   └── components/
│       ├── NextSection.tsx     # Standalone feature cards section component
│       ├── ScrollManager.tsx   # GSAP ScrollTrigger wrapper driving scrollProgress
│       ├── ui/                 # HUD & chrome components
│       │   ├── GridOverlay.tsx
│       │   ├── Navbar.tsx
│       │   ├── ScrollIndicator.tsx
│       │   └── StatusIndicators.tsx
│       └── hero/               # 3D scene, map, overlays, investigation UI & mock data
│           ├── HeroSection.tsx
│           ├── HeroCanvas.tsx
│           ├── CityScene.tsx
│           ├── EnhancedCity.tsx
│           ├── LeafletMap.tsx
│           ├── CaseFolder.tsx
│           ├── EvidenceRoom.tsx
│           ├── AIThinkingOverlay.tsx
│           ├── InvestigationScene.tsx
│           ├── CaseData.ts             # Mock CaseRecord dossier entries
│           ├── IncidentData.ts         # 22 mock crime incidents & district coordinates
│           ├── KarnatakaData.ts        # Karnataka district boundaries & labels
│           ├── IndiaMapData.ts         # India outline & state boundary coordinates
│           └── ...                     # 3D layers, particle systems & narrative overlays
├── next.config.ts              # Transpiles "three"
├── package.json
├── postcss.config.mjs
└── tsconfig.json
```

---

## ⚠️ What Is Mocked / Not Implemented

Because this project represents **UI work only**:
- **No Backend / APIs:** No `src/app/api` routes, server actions, or external data fetching exist.
- **Static Datasets:** Crime incidents (`IncidentData.ts`), case dossiers (`CaseData.ts`), district polygons (`KarnatakaData.ts`, `IndiaMapData.ts`), telemetry numbers, and AI processing counts are hardcoded in the client.
- **UI-Only Controls:** Top navigation items (`Platform`, `Solutions`, `Developers`, `About`) and action buttons (`Sign In`, `Get Started`, `Explore the platform`, `Watch the film`, `View Full Intelligence Report`) are presentational UI elements without backend flows or dedicated sub-pages.

---

## 🚀 Running Locally

### Prerequisites
- [Node.js](https://nodejs.org/) (v18+ recommended)

### Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/khushishah12/CrimeIQ.git
   cd CrimeIQ
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open in your browser**
   ```text
   http://localhost:3000
   ```

### Other Scripts

- `npm run build` — Create a production build
- `npm start` — Run the production build locally
- `npm run lint` — Run ESLint checks
