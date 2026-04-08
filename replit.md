# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.

## Project: LEO Digital Solution

### Architecture
- **Frontend**: React + Vite + Tailwind CSS + Framer Motion (artifacts/leo-digital)
- **API Server**: Express 5 + Nodemailer (artifacts/api-server)
- **Design Sandbox**: Mockup preview server (artifacts/mockup-sandbox)
- **Domain**: leodigitalsolution.com

### Features
- Bold Cuberto-inspired agency website with Syne/Inter typography
- Color accents: red, blue, green, yellow from lion logo
- Sections: Navbar, Hero, Partners Marquee, Services, Portfolio, Manifesto, Contact, Our Partners Grid, Footer
- Contact form sends emails via Gmail SMTP to leo.soemoe1988@gmail.com
- Portfolio showcases: CURI, The Mix By Su, The Mix Essential, ShweNote

### SEO
- Comprehensive meta tags (OG, Twitter Cards) in index.html
- Structured data: Organization, WebSite, WebPage, LocalBusiness, Service schemas
- robots.txt and sitemap.xml served as static files
- Async font loading pattern for performance
- Descriptive alt text on all images
- Canonical URL set to leodigitalsolution.com

### Version Control
- GitHub repo: Leo-Aung-TheFounder/leo-digital-solution
- Branches: main (development), staging (testing)

### Secrets
- GMAIL_APP_PASSWORD: Gmail app password for contact form email
- GITHUB_PAT: GitHub Personal Access Token for repo operations
- SESSION_SECRET: Session secret for API server
