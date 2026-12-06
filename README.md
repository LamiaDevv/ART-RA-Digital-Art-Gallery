# ARTÉRA — Digital Art Gallery
### Designed by Lamia Alshammari

An interactive digital art gallery designed to create an immersive way to explore a curated collection of artworks. ARTÉRA combines a calm editorial aesthetic, visual storytelling, and dedicated pages for discovering each piece.

## Overview

- An interactive gallery-style homepage.
- A curated collection of six artworks, each with its own title, story, and details.
- Dedicated artwork pages with navigation between pieces.
- Responsive layouts for desktop, tablet, and mobile screens.
- Artwork content organized in one place for easier updates.

## Tech Stack

- React
- TypeScript
- TanStack Start
- TanStack Router
- Vite
- Tailwind CSS
- Bun / npm

## Project Structure

```text
public/                     Public assets and site icon
src/
├── assets/                 Artwork images
├── components/ui/          UI components
├── lib/works.ts            Artwork data and stories
├── routes/
│   ├── index.tsx           Gallery homepage
│   └── works.$slug.tsx     Artwork detail page
├── styles.css              Global styles and visual identity
└── test/                   Project tests
package.json                Dependencies and scripts
vite.config.ts              Vite configuration
```

## Requirements

- Node.js 22 or later
- Bun (recommended) or npm

## Getting Started

1. Extract the project and open its folder in your terminal.
2. Install the dependencies:

```bash
bun install
```

Alternatively:

```bash
npm install
```

3. Start the development server:

```bash
bun run dev
```

Or:

```bash
npm run dev
```

4. Open the local URL displayed in your terminal.

## Production Build

```bash
bun run build
bun run preview
```

With npm:

```bash
npm run build
npm run preview
```

## Testing and Code Quality

```bash
bun run test
bun run lint
```

## Customizing the Artwork Collection

Artwork titles, descriptions, stories, and related data can be updated in `src/lib/works.ts`.

Artwork images are located in `src/assets/`. If you replace an image or change its filename, update the corresponding image reference in the artwork data file.

## Content Note

The artwork descriptions and stories included in this version are sample content intended for presentation. They can be replaced with final artwork and editorial text at any time.

---

**ARTÉRA**  
**Designed by Lamia Alshammari**  
**LAMIA ALSHAMMARI**
