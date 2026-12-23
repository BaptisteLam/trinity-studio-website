#!/usr/bin/env node
/**
 * IndexNow : prévient Bing, Yandex, Naver et Seznam (et, via l'index de Bing, les assistants qui s'y
 * appuient) des URLs nouvelles ou modifiées. Google n'utilise pas IndexNow : il passe par les sitemaps.
 *
 * Les URLs viennent des sitemaps (public/sitemap-*.xml), comparés à une révision git de référence :
 * seules sont envoyées les URLs absentes de cette révision ou dont le <lastmod> a changé.
 *
 * Usage :
 *   node scripts/indexnow.mjs --since HEAD~1     URLs nouvelles / modifiées depuis la révision (défaut)
 *   node scripts/indexnow.mjs --all              toutes les URLs des sitemaps
 *   options : --dry (n'envoie rien), --wait (attend que les nouvelles URLs répondent 200 en production)
 *
 * La clé est le fichier public/<clé>.txt (32 caractères hexadécimaux), servi à la racine du site.
 */
import { execFileSync } from 'node:child_process';
import { readFileSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const PUBLIC = join(ROOT, 'public');
const HOST = 'trinitystudio.fr';
const ENDPOINT = 'https://api.indexnow.org/IndexNow';
const MAX_PER_REQUEST = 10000;
const arg = (k, d) => { const i = process.argv.indexOf(k); return i > -1 ? (process.argv[i + 1]?.startsWith('--') || process.argv[i + 1] === undefined ? true : process.argv[i + 1]) : d; };
const ALL = process.argv.includes('--all');
const DRY = process.argv.includes('--dry');
const WAIT = process.argv.includes('--wait');
const SINCE = ALL ? null : String(arg('--since', 'HEAD~1'));

const keyFile = readdirSync(PUBLIC).find((f) => /^[a-f0-9]{32}\.txt$/.test(f));
if (!keyFile) { console.error('Aucun fichier de clé IndexNow (public/<32 hex>.txt).'); process.exit(1); }
const KEY = keyFile.replace(/\.txt$/, '');
if (readFileSync(join(PUBLIC, keyFile), 'utf8').trim() !== KEY) { console.error('Le contenu du fichier de clé doit être la clé elle-même.'); process.exit(1); }

/** { url → lastmod } d'un document sitemap (urlset). */
function parse(xml) {
  const m = new Map();
  for (const b of xml.matchAll(/<url>([\s\S]*?)<\/url>/g)) {
    const loc = b[1].match(/<loc>([^<]+)<\/loc>/)?.[1];
    if (loc) m.set(loc, b[1].match(/<lastmod>([^<]+)<\/lastmod>/)?.[1] ?? '');
  }
  return m;
}
const gitShow = (ref, file) => {
  try { return execFileSync('git', ['show', `${ref}:public/${file}`], { cwd: ROOT, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'], maxBuffer: 64 * 1024 * 1024 }); } catch { return null; }
};

const files = readdirSync(PUBLIC).filter((f) => /^sitemap-.*\.xml$/.test(f)).sort();
const urls = [];
for (const f of files) {
  const cur = parse(readFileSync(join(PUBLIC, f), 'utf8'));
  const old = SINCE ? parse(gitShow(SINCE, f) ?? '') : new Map();
  for (const [u, lm] of cur) if (!old.has(u) || old.get(u) !== lm) urls.push(u);
}
const list = [...new Set(urls)].filter((u) => new URL(u).host === HOST);
console.log(`IndexNow : ${list.length} URL(s) ${ALL ? '(toutes)' : `nouvelles ou modifiées depuis ${SINCE}`}`);
if (!list.length) process.exit(0);

if (WAIT) {
  // On attend que la production serve les nouvelles pages (déploiement Cloudflare Pages en cours).
  const probes = [list[0], list[Math.floor(list.length / 2)], list[list.length - 1]];
  for (let i = 0; i < 40; i++) {
    const ok = await Promise.all(probes.map((u) => fetch(u, { method: 'HEAD' }).then((r) => r.status === 200).catch(() => false)));
    if (ok.every(Boolean)) { console.log('Production à jour.'); break; }
    if (i === 39) console.warn('Production non confirmée après 20 min : envoi quand même.');
    else await new Promise((r) => setTimeout(r, 30000));
  }
}
if (DRY) { console.log(list.slice(0, 5).join('\n')); process.exit(0); }

let failed = 0;
for (let i = 0; i < list.length; i += MAX_PER_REQUEST) {
  const chunk = list.slice(i, i + MAX_PER_REQUEST);
  const res = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList: chunk }),
  });
  // 200 = reçu ; 202 = reçu, clé en cours de validation ; 4xx = problème (clé, format, quota).
  console.log(`  lot ${i / MAX_PER_REQUEST + 1} : ${chunk.length} URL → HTTP ${res.status}`);
  if (res.status !== 200 && res.status !== 202) { failed++; console.error(`    ${(await res.text()).slice(0, 200)}`); }
}
process.exit(failed ? 1 : 0);
