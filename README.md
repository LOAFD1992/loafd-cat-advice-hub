# Happy Cat Hub — by LOAFD

The UK's most comprehensive guide to calmer, happier cats. A standalone SEO content hub covering cat stress, anxiety, behaviour problems, and calming solutions.

## Overview

- **10 topic clusters** covering every major cat behaviour and welfare topic
- **40+ full articles** with real content, written for UK cat owners
- **SEO-optimised** — schema markup (Article, FAQPage, BreadcrumbList, Organization), meta titles, meta descriptions, sitemap, robots.txt
- **Guided article finder quiz** — helps users find relevant advice in two clicks
- **Mobile-first responsive design**
- **Soft LOAFD branding** — educational resource first, product mentions natural and minimal
- **Vet disclaimers** on all medically relevant content

## Tech Stack

- **Next.js 15** (App Router) with TypeScript
- **Tailwind CSS** for styling
- **Static site generation** — all pages pre-rendered at build time
- Content stored as typed TypeScript data (easy to migrate to a CMS later)

## Topic Clusters

1. Cat Stress & Anxiety
2. Litter Tray Problems & Spraying
3. Scratching & Destructive Behaviour
4. Cat Fighting & Multi-Cat Homes
5. New Cats, Kittens & Introductions
6. Life Changes, Moving House & New Family Members
7. Loud Noises, Fireworks, Visitors & Travel
8. Cat Calming Solutions, Pheromones & Diffusers
9. Indoor Cat Enrichment & Boredom
10. Senior Cats & Behaviour Changes

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Adding New Articles

1. Add article data to the relevant file in `src/data/articles/`
2. Add the slug to the cluster's `articles` array in `src/data/clusters.ts`
3. The page is automatically generated at `/{cluster-slug}/{article-slug}`

## Deployment

Designed for deployment on Vercel. Connect the GitHub repo and deploy — no configuration required.

## Future Integration with LOAFD Website

- All content is in `src/data/` — easy to migrate to a headless CMS
- Branding uses LOAFD colour palette and can inherit global LOAFD styles
- Internal links use relative paths — prefixable with a subdirectory if needed
