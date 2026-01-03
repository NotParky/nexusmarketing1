# Nexus Prep Marketing Website

A professional multi-page corporate website for Nexus Prep, built with Next.js 14+, TypeScript, Tailwind CSS, and Framer Motion.

## Features

- **Glassmorphism Design**: Modern semi-transparent backgrounds with backdrop blur effects
- **Dark Mode Aesthetic**: Deep Space Navy (#0A0E17) background with Nexus Teal (#00F2FE) accents
- **Multi-Page Architecture**: 
  - Home page with hero section and executive summary
  - Product & Features page with three-pillar layout
  - The Journey page with interactive Leo timeline
  - Pricing & Plans page with comparison table
- **Responsive Design**: Mobile-first approach with Tailwind breakpoints
- **Smooth Animations**: Framer Motion animations throughout
- **Professional Typography**: Inter for body text, Space Grotesk for headings

## Getting Started

### Prerequisites

- Node.js 18+ and npm/yarn/pnpm

### Installation

1. Install dependencies:
```bash
npm install
# or
yarn install
# or
pnpm install
```

2. Run the development server:
```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
├── app/
│   ├── layout.tsx          # Root layout with fonts and global styles
│   ├── page.tsx            # Home page
│   ├── product/            # Product & Features page
│   ├── journey/            # The Journey (Leo timeline) page
│   ├── pricing/            # Pricing & Plans page
│   └── globals.css         # Global Tailwind styles
├── components/
│   ├── Navbar.tsx          # Sticky navigation bar
│   ├── Footer.tsx          # Footer component
│   ├── Hero.tsx            # Home page hero section
│   ├── ExecutiveSummary.tsx
│   ├── ThreePillarLayout.tsx
│   ├── WhyWeWin.tsx
│   ├── DiagnosticVisualization.tsx
│   ├── LeoTimeline.tsx
│   ├── PricingCards.tsx
│   ├── ComparisonTable.tsx
│   ├── InstitutionalCTA.tsx
│   └── ui/                 # Reusable UI components
└── lib/
    └── utils.ts            # Utility functions
```

## Design System

### Colors
- **Deep Space Navy**: `#0A0E17` (primary background)
- **Nexus Teal**: `#00F2FE` (primary actions/accent)
- **Slate Gray**: `#94A3B8` (secondary text)

### Typography
- **Inter**: Body text
- **Space Grotesk**: Headings

### Glassmorphism Pattern
Standard pattern: `bg-white/10 backdrop-blur-lg border border-white/10`

## Build

To create a production build:

```bash
npm run build
npm start
```

## License

Private project for Nexus Prep.

