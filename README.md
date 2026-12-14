# Lumad Lingua — Mansaka Language Preservation Platform

Official landing page and distribution portal for **Lumad Lingua**, an interactive, gamified platform dedicated to preserving and teaching the indigenous Mansaka language of Davao de Oro through on-device speech analysis, serpentine curriculum maps, and real-time PvP duels.

## Overview

This web portal showcases the Lumad Lingua ecosystem and provides direct access to:

- **Android APK Download (`v1.0.0`)** — Direct release download (`Giverola_LumadLingua.apk`) with step-by-step installation guidance and system requirements.
- **Website Version** — Instant browser access at [lumad-lingua-app.vercel.app](https://lumad-lingua-app.vercel.app/).
- **Admin & Educator Dashboard Portal** — Classroom roster, join code, and analytics portal at [lumad-lingua-admin-educator.vercel.app](https://lumad-lingua-admin-educator.vercel.app/).
- **Interactive Showcase & Walkthrough** — Module screenshots (Learning Path, Acoustic Lab, Gamification, Dictionary), embedded demo video, FAQ accordion, user manual downloads, and legal documentation (Privacy Policy & Terms of Service).

## Core Modules Highlighted

- **Serpentine Curriculum Map:** Progressive stage checkpoints, lesson stars, and unit mastery tracking.
- **On-Device ML Pronunciation Lab:** 16-bit PCM signal processing, Sakoe-Chiba DTW alignment, HMM Viterbi scoring, and dual pitch contour analysis running locally offline.
- **Mansaka Dictionary & Bookmarks:** Searchable offline lexicon with category filters and adjustable playback speeds (`1.0x`, `0.75x`, `0.5x`).
- **Lingua Duels PvP Arena:** Real-time Firestore matchmaking with a 20-second AI rival fallback and speed-bonus scoring.
- **Ancestral Rewards Shop:** Crystal rewards, Streak Freezes, XP Boosters, and Paratina Silver & Dagmay Woven cultural avatar frames.
- **Educator Classrooms:** Class join code enrollment and student progress analytics.

## Tech Stack

- **Framework:** React 19 + TypeScript
- **Build Tool:** Vite 8
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`)
- **Animations:** Motion (`motion/react`) with `prefers-reduced-motion` support
- **Icons:** Lucide React

## Project Structure

```text
├── index.html                  # HTML entry point & fonts
├── metadata.json               # Application metadata
├── package.json                # Dependencies & scripts
├── public/
│   └── assets/                 # Images, mascot GIF, and PDF user manual
├── src/
│   ├── App.tsx                 # Main landing page, modals, and portal links
│   ├── index.css               # Global styles and Tailwind import
│   ├── main.tsx                # React root mount
│   └── components/
│       ├── DemoWalkthroughMotion.tsx
│       └── LegalPages.tsx      # Privacy Policy & Terms of Service views
└── vite.config.ts              # Vite configuration
```

## Getting Started

### Prerequisites

- Node.js 18+ (or Bun)

### Installation & Local Development

```bash
# Install dependencies
npm install

# Start the development server on port 3000
npm run dev
```

### Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Starts the Vite dev server on `http://localhost:3000` |
| `npm run build` | Builds the production bundle into `dist/` |
| `npm run preview` | Previews the production build locally |
| `npm run lint` | Runs TypeScript type-checking (`tsc --noEmit`) |
| `npm run clean` | Removes `dist/` and temporary build output |

## Development Team

- **Aires Jhoy Giverola** — Project Lead
- **Marvin Ken Tumando** — UI/UX Designer
- **Kathy Claire Laureto** — Backend

## Links

- **Facebook Page:** [Lumad Lingua on Facebook](https://www.facebook.com/profile.php?id=61577513325563)
- **Android APK Release:** [Giverola_LumadLingua.apk](https://github.com/marvinkentumando/Lumad-Lingua-Landing-Page/releases/download/Lumad_Lingua/Giverola_LumadLingua.apk)
- **Website App:** [lumad-lingua-app.vercel.app](https://lumad-lingua-app.vercel.app/)
- **Admin & Educator Portal:** [lumad-lingua-admin-educator.vercel.app](https://lumad-lingua-admin-educator.vercel.app/)
