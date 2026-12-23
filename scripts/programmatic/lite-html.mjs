/**
 * Rendu HTML « léger » d'une page programmatique (sans React).
 *
 * Utilisé pour les pages servies par la Pages Function au-delà du budget de
 * fichiers statiques : le HTML brut reçu par Googlebot et les robots des
 * assistants IA (qui n'exécutent pas le JavaScript) contient déjà le titre, la
 * réponse citable, les sections principales, les chiffres, la FAQ et le maillage.
 * Côté navigateur, l'application React remplace ce contenu par la page complète
 * (estimateur, formulaire…).
 */

const SITE = 'https://trinitystudio.fr';
const OG_IMAGE = `${SITE}/uploads/e3c54182-b806-4948-8c03-e14452931ed7.webp`;

export const esc = (s) =>
  String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

const num = (n) => new Intl.NumberFormat('fr-FR').format(n).replace(/\u202f|\u00a0/g, ' ');
const h2 = (t) => (t ? `<h2>${esc(t)}</h2>` : '');
const p = (t) => `<p>${esc(t)}</p>`;
const table = (head, rows) =>
  `<table><thead><tr>${head.map((h) => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows
    .map((r) => `<tr>${r.map((c) => `<td>${esc(c)}</td>`).join('')}</tr>`)
    .join('')}</tbody></table>`;

function block(b) {
  switch (b.type) {
    case 'facts':
      return `<section>${h2(b.title)}${table(['', ''], b.rows).replace('<thead><tr><th></th><th></th></tr></thead>', '')}${b.note ? p(b.note) : ''}</section>`;
    case 'prose':
      return `<section>${h2(b.title)}${b.paragraphs.map(p).join('')}</section>`;
    case 'list': {
      const tag = b.ordered ? 'ol' : 'ul';
      return `<section>${h2(b.title)}${b.intro ? p(b.intro) : ''}<${tag}>${b.items.map((i) => `<li>${esc(i)}</li>`).join('')}</${tag}></section>`;
    }
    case 'cards':
      return `<section>${h2(b.title)}${b.intro ? p(b.intro) : ''}${b.items.map((c) => `<h3>${esc(c.title)}</h3>${p(c.text)}`).join('')}</section>`;
    case 'table':
      return `<section>${h2(b.title)}${b.caption ? p(b.caption) : ''}${table(b.head, b.rows)}${b.note ? p(b.note) : ''}</section>`;
    case 'steps':
      return `<section>${h2(b.title)}${b.intro ? p(b.intro) : ''}<ol>${b.steps.map((s) => `<li><strong>${esc(s.title)}</strong> : ${esc(s.text)}</li>`).join('')}</ol></section>`;
    case 'compare':
      return `<section>${h2(b.title)}${table(['Critère', b.left, b.right], b.rows.map((r) => [r.criterion, r.left, r.right]))}${b.note ? p(b.note) : ''}</section>`;
    case 'tco':
      return `<section>${h2(b.title)}${b.intro ? p(b.intro) : ''}${table(
        ['Coût cumulé', ...Array.from({ length: b.years }, (_, i) => `Année ${i + 1}`)],
        b.series.map((s) => [s.label, ...s.values.map((v) => `${num(v)} €`)]),
      )}${b.note ? p(b.note) : ''}</section>`;
    case 'faq':
      return `<section>${h2(b.title || 'Questions fréquentes')}${b.items.map((f) => `<h3>${esc(f.q)}</h3>${p(f.a)}`).join('')}</section>`;
    case 'links':
      return `<nav aria-label="${esc(b.title)}">${h2(b.title)}<ul>${b.items.map((l) => `<li><a href="${esc(l.href)}">${esc(l.label)}</a></li>`).join('')}</ul></nav>`;
    case 'callout':
      return `<aside>${b.title ? `<strong>${esc(b.title)}</strong> ` : ''}${esc(b.text)}</aside>`;
    case 'method':
      return `<section>${h2(b.title)}${b.paragraphs.map(p).join('')}</section>`;
    case 'roi':
      return `<section>${h2(b.title)}${b.intro ? p(b.intro) : ''}<p><a href="/contact">Obtenir un chiffrage détaillé</a></p></section>`;
    case 'quiz':
      return `<section>${h2(b.title)}${b.intro ? p(b.intro) : ''}<ol>${b.questions.map((q) => `<li>${esc(q.text)} (${q.options.map((o) => esc(o.label)).join(' / ')})</li>`).join('')}</ol><p><a href="/contact">Parler de mon projet</a></p></section>`;
    case 'finder':
      return `<section>${h2(b.title)}${b.intro ? p(b.intro) : ''}<p><a href="/contact">Obtenir un chiffrage détaillé</a></p></section>`;
    case 'estimator':
      return `<section>${h2(b.title)}${b.intro ? p(b.intro) : ''}<p><a href="/contact">Obtenir un chiffrage détaillé</a></p></section>`;
    default:
      return ''; // specbuilder : interactif uniquement
  }
}

const STYLE =
  'max-width:860px;margin:0 auto;padding:24px 16px 48px;font-family:Inter,system-ui,sans-serif;color:#0f172a;line-height:1.65';

/** Corps HTML léger (contenu de #root). */
export function liteBody(page) {
  const crumbs = page.breadcrumbs
    .map((c, i) => (i < page.breadcrumbs.length - 1 ? `<a href="${esc(c.url)}">${esc(c.name)}</a>` : `<span>${esc(c.name)}</span>`))
    .join(' › ');
  return `<article style="${STYLE}"><nav aria-label="Fil d'Ariane">${crumbs}</nav><p>${esc(page.eyebrow)}</p><h1>${esc(page.h1)}</h1><p><strong>Réponse rapide :</strong> ${esc(page.answer)}</p><p>Par Baptiste Lamidey, fondateur de Trinity Studio — mis à jour en ${esc(new Date(page.updated).toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' }))}.</p>${page.blocks
    .map(block)
    .join('')}<p><a href="/contact">Décrire mon projet et recevoir une estimation</a></p></article>`;
}

/** Balises <head> SEO complètes d'une page (title, description, canonical, OG, JSON-LD). */
export function liteHead(page) {
  const url = page.canonical;
  const robots = page.noIndex ? 'noindex, follow' : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';
  const ld = (page.schemas || [])
    .map((s) => `<script type="application/ld+json">${JSON.stringify(s).replace(/</g, '\\u003c')}</script>`)
    .join('');
  return (
    `<title>${esc(page.title)}</title>` +
    `<meta name="description" content="${esc(page.description)}">` +
    `<link rel="canonical" href="${esc(url)}">` +
    `<meta name="robots" content="${robots}">` +
    `<meta property="og:type" content="article">` +
    `<meta property="og:title" content="${esc(page.title)}">` +
    `<meta property="og:description" content="${esc(page.description)}">` +
    `<meta property="og:url" content="${esc(url)}">` +
    `<meta property="og:image" content="${OG_IMAGE}">` +
    `<meta property="og:site_name" content="Trinity Studio">` +
    `<meta property="og:locale" content="fr_FR">` +
    `<meta name="twitter:card" content="summary_large_image">` +
    ld
  );
}
