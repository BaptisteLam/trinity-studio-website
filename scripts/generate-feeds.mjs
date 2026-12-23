/**
 * Trinity Studio — Génération RSS 2.0 + Atom 1.0 + JSON Feed 1.1
 *
 * Lit /src/data/blogArticles.ts et écrit dans /public :
 *   - rss.xml      (RSS 2.0, le plus universel)
 *   - atom.xml     (Atom 1.0, plus moderne, requis par certains agrégateurs)
 *   - feed.json    (JSON Feed 1.1)
 *
 * Pourquoi 3 formats ? Maximiser la découvrabilité (Google News, Feedly,
 * agents IA, lecteurs RSS classiques). Les feeds sont aussi un signal de
 * fraîcheur pour Google.
 *
 * Usage : node scripts/generate-feeds.mjs (intégré au prebuild)
 */

import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, '..');
const ORIGIN = 'https://trinitystudio.fr';
const TITLE = 'Trinity Studio — Création de site web & SEO';
const DESCRIPTION =
  'Articles, guides et conseils pour créer un site web qui rapporte des clients : design, performance, SEO, IA.';
const AUTHOR_NAME = 'Trinity Studio';
const AUTHOR_EMAIL = 'contact@trinitystudio.fr';
const LANG = 'fr-FR';

const BLOG_FILE = join(ROOT, 'src/data/blogArticles.ts');

function escapeXml(s) {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

// Extraction tolérante de title, slug, description, date, category, keywords
function extractArticles(src) {
  const re = /{\s*slug:\s*'([^']+)',\s*title:\s*'([^']*(?:\\'[^']*)*)',[^}]*?description:\s*'([^']*(?:\\'[^']*)*)',[^}]*?date:\s*'([^']+)',[^}]*?category:\s*'([^']+)',\s*keywords:\s*'([^']+)'/g;
  return [...src.matchAll(re)].map((m) => ({
    slug: m[1],
    title: m[2].replace(/\\'/g, "'"),
    description: m[3].replace(/\\'/g, "'"),
    date: m[4],
    category: m[5],
    keywords: m[6],
  }));
}

// Convertit "Avril 2026" / "1 mai 2026" en Date approchée (1er du mois si jour absent)
const FR_MONTHS = {
  janvier: 0, février: 1, mars: 2, avril: 3, mai: 4, juin: 5,
  juillet: 6, août: 7, septembre: 8, octobre: 9, novembre: 10, décembre: 11,
};
function parseFrDate(s) {
  const lower = s.toLowerCase().trim();
  const m = lower.match(/(?:(\d{1,2})\s+)?([a-zûéè]+)\s+(\d{4})/);
  if (!m) return new Date();
  const day = m[1] ? parseInt(m[1], 10) : 1;
  const month = FR_MONTHS[m[2]] ?? 0;
  return new Date(Date.UTC(parseInt(m[3], 10), month, day, 9, 0, 0));
}

const src = readFileSync(BLOG_FILE, 'utf-8');
const articles = extractArticles(src)
  .map((a) => ({ ...a, parsedDate: parseFrDate(a.date) }))
  .sort((a, b) => b.parsedDate - a.parsedDate);

if (!articles.length) throw new Error('Aucun article extrait pour les feeds');

const updated = articles[0].parsedDate.toISOString();
const updatedRfc822 = articles[0].parsedDate.toUTCString();

// ─── RSS 2.0 ─────────────────────────────────────────────────────────
const rssItems = articles.map((a) => `    <item>
      <title>${escapeXml(a.title)}</title>
      <link>${ORIGIN}/blog/${a.slug}</link>
      <guid isPermaLink="true">${ORIGIN}/blog/${a.slug}</guid>
      <description>${escapeXml(a.description)}</description>
      <category>${escapeXml(a.category)}</category>
      <pubDate>${a.parsedDate.toUTCString()}</pubDate>
    </item>`).join('\n');

const rss = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(TITLE)}</title>
    <link>${ORIGIN}/blog</link>
    <description>${escapeXml(DESCRIPTION)}</description>
    <language>${LANG}</language>
    <lastBuildDate>${updatedRfc822}</lastBuildDate>
    <atom:link href="${ORIGIN}/rss.xml" rel="self" type="application/rss+xml" />
${rssItems}
  </channel>
</rss>
`;

// ─── Atom 1.0 ────────────────────────────────────────────────────────
const atomEntries = articles.map((a) => `  <entry>
    <title>${escapeXml(a.title)}</title>
    <link href="${ORIGIN}/blog/${a.slug}" />
    <id>${ORIGIN}/blog/${a.slug}</id>
    <updated>${a.parsedDate.toISOString()}</updated>
    <published>${a.parsedDate.toISOString()}</published>
    <summary>${escapeXml(a.description)}</summary>
    <category term="${escapeXml(a.category)}" />
  </entry>`).join('\n');

const atom = `<?xml version="1.0" encoding="UTF-8"?>
<feed xmlns="http://www.w3.org/2005/Atom" xml:lang="${LANG}">
  <title>${escapeXml(TITLE)}</title>
  <subtitle>${escapeXml(DESCRIPTION)}</subtitle>
  <link href="${ORIGIN}/blog" />
  <link href="${ORIGIN}/atom.xml" rel="self" />
  <id>${ORIGIN}/</id>
  <updated>${updated}</updated>
  <author>
    <name>${escapeXml(AUTHOR_NAME)}</name>
    <email>${AUTHOR_EMAIL}</email>
  </author>
${atomEntries}
</feed>
`;

// ─── JSON Feed 1.1 ───────────────────────────────────────────────────
const jsonFeed = {
  version: 'https://jsonfeed.org/version/1.1',
  title: TITLE,
  home_page_url: `${ORIGIN}/blog`,
  feed_url: `${ORIGIN}/feed.json`,
  description: DESCRIPTION,
  language: LANG,
  authors: [{ name: AUTHOR_NAME, url: ORIGIN }],
  items: articles.map((a) => ({
    id: `${ORIGIN}/blog/${a.slug}`,
    url: `${ORIGIN}/blog/${a.slug}`,
    title: a.title,
    summary: a.description,
    content_text: a.description,
    date_published: a.parsedDate.toISOString(),
    tags: [a.category, ...a.keywords.split(',').map((k) => k.trim())],
  })),
};

writeFileSync(join(ROOT, 'public/rss.xml'), rss, 'utf-8');
writeFileSync(join(ROOT, 'public/atom.xml'), atom, 'utf-8');
writeFileSync(join(ROOT, 'public/feed.json'), JSON.stringify(jsonFeed, null, 2), 'utf-8');

console.log(`✓ Feeds générés : ${articles.length} articles → rss.xml + atom.xml + feed.json`);
