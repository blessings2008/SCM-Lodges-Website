# SCM Lodges Website

Website project for SCM Lodges, developed by Tambala Technologies.

## Project status

**Phase:** Foundation  
**Client requirements:** Awaiting confirmation  
**Design direction:** To be agreed  
**Content and media:** Awaiting SCM  
**Deployment:** Not configured

## Technology

- React
- Vite
- TypeScript
- CSS (responsive, mobile-first)

## Getting started

Requirements: Node.js 20 or later and npm.

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Project structure

```
public/                 Static public assets
src/
  components/           Reusable interface components
  pages/                Page-level views
  sections/             Page sections
  styles/               Global styles and design tokens
  assets/               Imported assets
docs/
  requirements.md       Confirmed scope and requirements
  client-content.md     Content and media checklist
  design-decisions.md   Approved design decisions
  deployment.md         Hosting and deployment notes
```

## Working principles

1. Confirm requirements with SCM before implementing business-specific features.
2. Do not invent room types, prices, amenities, policies, contact details or testimonials.
3. Keep client secrets and credentials out of Git.
4. Preserve accessibility, performance and responsive behaviour.
5. Record important scope and design decisions in `docs/`.

## Ownership

Developed by **Tambala Technologies** for SCM Lodges.