# Trinity Studio

**Website for a studio building custom web applications for small and mid-sized companies.**

[![Trinity Studio home page](docs/screenshot.png)](https://www.trinitystudio.fr)

**[View the live site](https://www.trinitystudio.fr)**

Trinity Studio builds business apps, CRMs, intranets and client portals. This repository contains its website, in French with an English version of some pages.

## Features

- Pages for services, industries, integrations and case studies
- Programmatic SEO: thousands of pages generated from structured data, then prerendered to static HTML
- Blog, glossary, comparison pages and downloadable templates
- Sitemaps, RSS, Atom and JSON feeds, structured data, `llms.txt`
- Lead forms, transactional emails and a small admin page

## Stack

React 18 · TypeScript · Vite · Tailwind CSS · shadcn/ui · Supabase Edge Functions · Cloudflare Pages

## Run locally

```bash
git clone https://github.com/BaptisteLam/trinity-studio-website.git
cd trinity-studio-website
npm install --legacy-peer-deps
cp .env.example .env   # add your Supabase keys
npm run dev
```

The database schema is not included in this repository.

© Trinity Studio. All rights reserved.
