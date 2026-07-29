# Alvee Portfolio Website

<div align="center">

A modern, responsive portfolio built for **Alvi Hossain**, an ERP and B2B software sales professional based in Dhaka, Bangladesh.

**Turning conversations into long-term partnerships.**

[View Portfolio](#getting-started) · [Explore Features](#features) · [Contact](#contact)

</div>

---

## About the project

This portfolio presents Alvi's professional journey, software-sales expertise, selected projects, services, education, achievements, and contact information through a clean editorial interface.

The experience combines thoughtful typography, subtle motion, responsive portrait layouts, accessible navigation, SEO-friendly metadata, and server-side rendering.

## Features

- Responsive design for mobile, tablet, laptop, and large displays
- Animated floating navbar with active-route indicators
- Dedicated About, Education, Experience, Projects, Skills, Achievements, Services, and Contact pages
- Motion-driven page transitions and content reveals
- Reduced-motion support for accessibility
- Keyboard-friendly navigation and visible focus states
- Responsive, optimized portrait presentation
- Contact form with email-client integration
- Dynamic XML sitemap and crawler-friendly `robots.txt`
- Favicons, Apple touch icon, and web app manifest
- Custom 404 and application error states
- Production-ready SSR build

## Tech stack

| Area              | Technology                         |
| ----------------- | ---------------------------------- |
| Framework         | React 19 + TanStack Start          |
| Routing           | TanStack Router                    |
| Styling           | Tailwind CSS 4                     |
| Animation         | Motion                             |
| UI primitives     | Radix UI                           |
| Icons             | Lucide React                       |
| Data fetching     | TanStack Query                     |
| Tooling           | TypeScript, Vite, ESLint, Prettier |
| Deployment target | Cloudflare-compatible Nitro build  |

## Getting started

### Prerequisites

- Node.js 20 or later
- [pnpm](https://pnpm.io/)

### Installation

```bash
git clone https://github.com/AlveeCodeX/Alvee-Portfolio-Website.git
cd Alvee-Portfolio-Website
pnpm install
```

### Start the development server

```bash
pnpm dev
```

Open [http://localhost:8080](http://localhost:8080) in your browser.

## Available scripts

| Command          | Description                          |
| ---------------- | ------------------------------------ |
| `pnpm dev`       | Start the local development server   |
| `pnpm build`     | Create an optimized production build |
| `pnpm build:dev` | Build using development mode         |
| `pnpm preview`   | Preview the production build locally |
| `pnpm lint`      | Check the project with ESLint        |
| `pnpm format`    | Format the codebase with Prettier    |

## Project structure

```text
alvi-portfolio-v2/
├── public/                 # Favicons, manifest, CV, and public files
├── src/
│   ├── assets/             # Portraits and project images
│   ├── components/         # Shared layout, motion, and UI components
│   ├── hooks/              # Reusable React hooks
│   ├── lib/                # Profile data and shared utilities
│   ├── routes/             # TanStack file-based routes
│   ├── router.tsx          # Router configuration
│   └── styles.css          # Design tokens and global styles
├── package.json
└── vite.config.ts
```

## Quality checks

Before submitting changes, run:

```bash
pnpm lint
pnpm build
```

## Contact

**Alvi Hossain**  
ERP Software Sales Executive · Dhaka, Bangladesh

- Email: [hossainalve24@gmail.com](mailto:hossainalve24@gmail.com)
- LinkedIn: [linkedin.com/in/alvi-hossain](https://www.linkedin.com/in/alvi-hossain)

---

<div align="center">

Designed and crafted with care in Dhaka.

</div>
