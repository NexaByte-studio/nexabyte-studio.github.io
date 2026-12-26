# NexByte Studio — Portfolio Website

A modern, responsive digital agency portfolio website built for **NexByte Studio** (*Build Beyond The Ordinary.*).

## Tech Stack

- **React 19** — component-based UI architecture
- **Vite 7** — fast development server and production bundler
- **TypeScript 5** — type-safe components and configuration data
- **Tailwind CSS v4** — utility-first styling with custom `@theme` brand tokens
- **Lucide React** — clean, lightweight SVG icons
- **Google Fonts** — `Space Grotesk` (headings) and `Inter` (body)

## Features Implemented

- **Sticky Glassmorphic Navigation** with scroll opacity transition, active section indicator, smooth scrolling, and responsive mobile drawer menu.
- **Hero Section** featuring an availability indicator, gradient display typography, dual CTAs, animated subtle digital grid, and a lightweight CSS/SVG abstract 3D-inspired geometric visual.
- **About Section** with studio positioning and three core value cards (*Innovation*, *Precision*, *Growth*).
- **Services Section** showcasing six capabilities, clearly marking *AI-Powered Solutions* and *Business Automation* as **Available on Request**.
- **Featured Projects Portfolio** with three clearly labelled **Demo Concept** projects (*Restaurant Website*, *Fitness & Gym Website*, *Business Website*), custom mockup visuals, tech stack tags, and an interactive preview modal that links directly to the contact form.
- **4-Step Process Section** (*Discover → Design → Develop → Deliver*) laid out horizontally on desktop and stacked cleanly on mobile.
- **Why Choose Us Section** highlighting genuine studio capabilities (*Modern Design*, *Responsive Development*, *Performance Focus*, *Clear Communication*).
- **Final Call-to-Action Section** directing visitors to the contact section.
- **Honest Contact Section** with thorough client-side validation and transparent static-site disclosure — validates enquiries locally and generates an **Email Draft (`mailto:`)**, **WhatsApp Enquiry (`wa.me`)**, or **Copy Brief** action (no fake backend submission).
- **Footer** with dynamic copyright year, navigation, social links, and a smooth back-to-top button.
- **Custom SVG Brand Logo Kit** in `public/brand/` (primary dark, primary light, icon dark, icon light) plus `public/favicon.svg`.
- **SEO & Accessibility** including Open Graph/Twitter metadata, `robots.txt`, `sitemap.xml`, semantic headings, skip-to-content link, image `alt` text, keyboard focus states, and full `prefers-reduced-motion` support.

## Project Structure

```text
nexbyte-studio/
├── index.html
├── package.json
├── tsconfig.json
├── tsconfig.app.json
├── vite.config.ts
├── README.md
├── public/
│   ├── favicon.svg
│   ├── robots.txt
│   ├── sitemap.xml
│   ├── brand/
│   │   ├── nexbyte-icon.svg
│   │   ├── nexbyte-icon-light.svg
│   │   ├── nexbyte-logo-dark.svg
│   │   └── nexbyte-logo-light.svg
│   └── images/
│       ├── business-demo.jpg
│       ├── fitness-demo.jpg
│       └── restaurant-demo.jpg
└── src/
    ├── App.tsx
    ├── index.css
    ├── main.tsx
    ├── components/
    │   ├── ContactSection.tsx
    │   ├── Footer.tsx
    │   ├── HeroVisual.tsx
    │   ├── Logo.tsx
    │   ├── Navbar.tsx
    │   ├── ProjectModal.tsx
    │   └── Reveal.tsx
    ├── data/
    │   └── siteData.ts
    └── hooks/
        └── useActiveSection.ts
```

## Running Locally

### Prerequisites

- **Node.js LTS** (includes `npm`)

### Commands

```bash
# 1. Navigate to the project folder
cd nexbyte-studio

# 2. Install dependencies
npm install

# 3. Start the local development server
npm run dev

# 4. Type-check and build for production
npm run build

# 5. Preview the production build locally
npm run preview
```

## Placeholders to Replace Before Launch

Edit **`src/data/siteData.ts`** (`STUDIO_CONTACT` object):

- `location` — replace if you want to list your city/country

Also update:

- `public/robots.txt` — replace `https://nexbytestudio.example/sitemap.xml` with your live domain.
- `public/sitemap.xml` — replace `https://nexbytestudio.example/` with your live domain.
- `src/data/siteData.ts` (`PROJECTS`) — replace demo concept projects with real client work and working URLs when available.

## Deploying

This is a static Vite + React site that builds cleanly into `dist/`. You can deploy it for free on:

- **Vercel**: Import repository → Framework preset: *Vite* → Build command: `npm run build` → Output directory: `dist`.
- **Netlify**: Import repository → Build command: `npm run build` → Publish directory: `dist`.
- **Cloudflare Pages**: Connect repository → Build command: `npm run build` → Build output directory: `dist`.

*(Optional)* If you later want server-side contact form submissions, connect a form backend such as Formspree, Resend, or a serverless API route inside `ContactSection.tsx`.
