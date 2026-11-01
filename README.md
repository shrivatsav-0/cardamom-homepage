# Cardamom Homepage

Official homepage for [Cardamom](https://github.com/shrivatsav-0/cardamom) — Private, offline-first digital wallet and document organizer for Android.

Built with [Astro](https://astro.build/) and [Bun](https://bun.sh/).

## Features

- **Static Site Generation (SSG)**: Blazing-fast pre-rendered static HTML with zero JavaScript runtime overhead.
- **Header & Footer Branding**: Responsive pill header navigation and footer featuring the Cardamom logo.
- **Screenshot Grid**: 2-row × 4-column layout showcasing high-resolution app mockups with touch-friendly responsive scrolling.
- **Dedicated Legal Pages**: Full Privacy Policy (`/privacy`) and Terms of Service (`/terms`) with legacy hash link redirection.
- **Theme Support**: Seamless light/dark mode honoring system color scheme and CSS custom properties.
- **Self-Hosted Font**: Decoupled Google Sans Flex (GSF) variable font preloaded for fast rendering without external requests.

## Getting Started

### Prerequisites

- [Bun](https://bun.sh/) (v1.0+) or [Node.js](https://nodejs.org/) (v18+)

### Development

```bash
# Install dependencies
bun install

# Start local dev server
bun run dev
```

### Production Build

```bash
# Build static site to dist/
bun run build

# Preview production build locally
bun run preview
```

## License

Distributed under the Apache License 2.0. See [Cardamom repository](https://github.com/shrivatsav-0/cardamom) for full license terms.
