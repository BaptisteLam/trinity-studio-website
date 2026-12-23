/**
 * Génère src/data/programmatic/_reference.json : référentiel de slugs partagé par
 * tous les rédacteurs de données et tous les builders (source de vérité des liens).
 * Exécution : bun scripts/programmatic/build-reference.ts
 */
import { writeFileSync } from 'node:fs';
import { ENTERPRISE_SOLUTIONS } from '@/data/seoEnterpriseSolutions';
import { B2B_INDUSTRIES } from '@/data/seoB2bIndustries';
import { SEO_CITIES } from '@/data/seoCities';
import { SEO_REGIONS, REGION_NAME_TO_SLUG } from '@/data/seoRegions';

const solutions = ENTERPRISE_SOLUTIONS.map((s) => ({
  slug: s.slug, name: s.name, shortName: s.shortName, category: s.category,
  priceRange: s.priceRange, duration: s.duration, audience: s.audience,
}));

const compMap = new Map<string, { slug: string; name: string; solutions: string[] }>();
for (const s of ENTERPRISE_SOLUTIONS) for (const c of s.competitors) {
  const e = compMap.get(c.slug) ?? { slug: c.slug, name: c.name, solutions: [] };
  e.solutions.push(s.slug); compMap.set(c.slug, e);
}

const industries = B2B_INDUSTRIES.map((i) => ({ slug: i.slug, name: i.name, nameLong: i.nameLong, tier: i.tier }));

const cities = SEO_CITIES.map((c) => ({
  slug: c.slug, name: c.name, prep: c.prep, region: c.region,
  regionSlug: REGION_NAME_TO_SLUG[c.region] ?? null,
  departement: c.departement, population: c.population, profile: c.profile,
  sectors: c.sectors, features: c.features,
}));

const regions = SEO_REGIONS.map((r) => ({ slug: r.slug, name: r.name, capital: r.capital, topSectors: r.topSectors }));

const sizes = [
  { slug: '10-49-salaries', label: '10 à 49 salariés', short: 'petite entreprise' },
  { slug: '50-249-salaries', label: '50 à 249 salariés', short: 'PME' },
  { slug: '250-salaries-et-plus', label: '250 salariés et plus', short: 'ETI' },
];

const E = (slug: string, name: string, category: string) => ({ slug, name, category });
const expertises = [
  E('react-native', 'React Native', 'mobile'), E('flutter', 'Flutter', 'mobile'),
  E('swift-ios', 'Swift / iOS', 'mobile'), E('kotlin-android', 'Kotlin / Android', 'mobile'),
  E('react', 'React', 'front'), E('nextjs', 'Next.js', 'front'), E('vuejs', 'Vue.js', 'front'), E('angular', 'Angular', 'front'),
  E('nodejs', 'Node.js', 'back'), E('python-django', 'Python / Django', 'back'), E('laravel', 'Laravel (PHP)', 'back'),
  E('symfony', 'Symfony (PHP)', 'back'), E('java-spring', 'Java / Spring', 'back'), E('dotnet', '.NET / C#', 'back'),
  E('go-golang', 'Go (Golang)', 'back'), E('nestjs', 'NestJS', 'back'),
  E('webflow', 'Webflow', 'cms-nocode'), E('wordpress-sur-mesure', 'WordPress sur-mesure', 'cms-nocode'),
  E('strapi-headless-cms', 'Strapi / CMS headless', 'cms-nocode'), E('low-code-retool-bubble', 'Low-code (Retool, Bubble)', 'cms-nocode'),
  E('python-data', 'Python pour la data', 'data-ia'), E('llm-rag-ia-generative', 'IA générative & RAG', 'data-ia'),
  E('data-engineering', 'Data engineering', 'data-ia'), E('power-bi-tableaux-de-bord', 'Power BI & tableaux de bord', 'data-ia'),
  E('devops-ci-cd', 'DevOps & CI/CD', 'cloud-devops'), E('aws', 'AWS', 'cloud-devops'), E('azure', 'Microsoft Azure', 'cloud-devops'),
  E('cloud-souverain-ovh-scaleway', 'Cloud souverain (OVHcloud, Scaleway)', 'cloud-devops'), E('kubernetes-docker', 'Docker & Kubernetes', 'cloud-devops'),
  E('odoo', 'Odoo', 'erp'), E('salesforce-dev', 'Salesforce (développement)', 'erp'),
  E('sap-business-one-integration', 'SAP Business One (intégration)', 'erp'), E('dolibarr', 'Dolibarr', 'erp'),
  E('api-rest-integration', 'API REST & intégration SI', 'integration'), E('n8n-automatisation', 'n8n (automatisation)', 'integration'),
  E('make-zapier-automatisation', 'Make & Zapier', 'integration'), E('rpa-automatisation-processus', 'RPA & automatisation de processus', 'integration'),
  E('cybersecurite-audit-applicatif', 'Cybersécurité applicative', 'securite-qualite'), E('tests-qa-automatises', 'Tests & QA automatisés', 'securite-qualite'),
  E('postgresql-modelisation-donnees', 'PostgreSQL & modélisation de données', 'securite-qualite'),
];

const T = (slug: string, name: string, category: string, vendor: string) => ({ slug, name, category, vendor });
const tools = [
  T('sage-100', 'Sage 100', 'erp', 'Sage'), T('sage-x3', 'Sage X3', 'erp', 'Sage'), T('cegid', 'Cegid', 'erp', 'Cegid'),
  T('sap-business-one', 'SAP Business One', 'erp', 'SAP'), T('odoo', 'Odoo', 'erp', 'Odoo'),
  T('business-central', 'Microsoft Dynamics 365 Business Central', 'erp', 'Microsoft'), T('divalto', 'Divalto', 'erp', 'Divalto'), T('ebp', 'EBP', 'erp', 'EBP'),
  T('salesforce', 'Salesforce', 'crm', 'Salesforce'), T('hubspot', 'HubSpot', 'crm', 'HubSpot'), T('pipedrive', 'Pipedrive', 'crm', 'Pipedrive'), T('zoho-crm', 'Zoho CRM', 'crm', 'Zoho'),
  T('pennylane', 'Pennylane', 'compta', 'Pennylane'), T('quickbooks', 'QuickBooks', 'compta', 'Intuit'), T('sage-comptabilite', 'Sage Comptabilité', 'compta', 'Sage'),
  T('shopify', 'Shopify', 'ecommerce', 'Shopify'), T('prestashop', 'PrestaShop', 'ecommerce', 'PrestaShop'), T('woocommerce', 'WooCommerce', 'ecommerce', 'Automattic'), T('magento', 'Adobe Commerce (Magento)', 'ecommerce', 'Adobe'),
  T('stripe', 'Stripe', 'paiement', 'Stripe'), T('gocardless', 'GoCardless', 'paiement', 'GoCardless'), T('adyen', 'Adyen', 'paiement', 'Adyen'),
  T('payfit', 'PayFit', 'rh-paie', 'PayFit'), T('lucca', 'Lucca', 'rh-paie', 'Lucca'), T('silae', 'Silae', 'rh-paie', 'Silae'), T('factorial', 'Factorial', 'rh-paie', 'Factorial'),
  T('yousign', 'Yousign', 'signature', 'Yousign'), T('docusign', 'DocuSign', 'signature', 'DocuSign'),
  T('microsoft-365', 'Microsoft 365', 'collab', 'Microsoft'), T('google-workspace', 'Google Workspace', 'collab', 'Google'), T('slack', 'Slack', 'collab', 'Salesforce'),
  T('zendesk', 'Zendesk', 'ticketing', 'Zendesk'), T('jira', 'Jira', 'ticketing', 'Atlassian'), T('freshdesk', 'Freshdesk', 'ticketing', 'Freshworks'),
  T('power-bi', 'Power BI', 'bi', 'Microsoft'), T('metabase', 'Metabase', 'bi', 'Metabase'), T('looker-studio', 'Looker Studio', 'bi', 'Google'),
  T('brevo', 'Brevo', 'marketing', 'Brevo'), T('mailchimp', 'Mailchimp', 'marketing', 'Intuit'),
  T('sendcloud', 'Sendcloud', 'logistique', 'Sendcloud'), T('colissimo-api', 'Colissimo (API)', 'logistique', 'La Poste'),
  T('microsoft-entra-id', 'Microsoft Entra ID', 'identite', 'Microsoft'), T('okta', 'Okta', 'identite', 'Okta'),
  T('sharepoint', 'SharePoint', 'stockage', 'Microsoft'), T('google-drive', 'Google Drive', 'stockage', 'Google'),
];

const R = (slug: string, name: string) => ({ slug, name });
const regulations = [
  R('rgpd', 'RGPD'), R('nis2', 'Directive NIS2'), R('hds', 'Hébergement de données de santé (HDS)'), R('dora', 'DORA'),
  R('ai-act', 'AI Act (règlement européen sur l\'IA)'), R('rgaa', 'RGAA (accessibilité)'), R('qualiopi', 'Qualiopi'),
  R('iso-27001', 'ISO/IEC 27001'), R('facturation-electronique', 'Facturation électronique obligatoire (France)'),
  R('dsp2', 'DSP2'), R('eidas', 'eIDAS (signature électronique)'), R('cyber-resilience-act', 'Cyber Resilience Act'),
  R('bpf-gmp', 'Bonnes pratiques de fabrication pharmaceutiques (BPF / GMP)'), R('haccp-tracabilite', 'HACCP et traçabilité alimentaire'),
  R('secnumcloud-rgs', 'SecNumCloud et RGS'),
];

// Associations de familles d'outils qui ont un sens métier (les seules pour lesquelles
// on génère des pages « intégration A + B »). Ordre canonique : [a, b] avec a avant b.
const toolCategoryPairs: [string, string][] = [
  ['erp', 'crm'], ['erp', 'compta'], ['erp', 'ecommerce'], ['erp', 'paiement'], ['erp', 'logistique'],
  ['erp', 'bi'], ['erp', 'rh-paie'], ['erp', 'signature'], ['erp', 'ticketing'], ['erp', 'stockage'],
  ['crm', 'compta'], ['crm', 'marketing'], ['crm', 'signature'], ['crm', 'ticketing'], ['crm', 'bi'],
  ['crm', 'collab'], ['crm', 'ecommerce'], ['crm', 'paiement'],
  ['compta', 'paiement'], ['compta', 'rh-paie'], ['compta', 'ecommerce'], ['compta', 'bi'], ['compta', 'signature'],
  ['ecommerce', 'paiement'], ['ecommerce', 'logistique'], ['ecommerce', 'marketing'], ['ecommerce', 'bi'],
  ['rh-paie', 'signature'], ['rh-paie', 'collab'], ['rh-paie', 'identite'], ['rh-paie', 'bi'],
  ['ticketing', 'collab'], ['ticketing', 'bi'], ['collab', 'identite'], ['collab', 'stockage'], ['collab', 'signature'],
  ['marketing', 'bi'], ['identite', 'stockage'], ['logistique', 'bi'], ['paiement', 'bi'],
];
const catOf = new Map(tools.map((t) => [t.category, 0]));
const toolPairCount = toolCategoryPairs.reduce((n, [a, b]) => n + tools.filter((t) => t.category === a).length * tools.filter((t) => t.category === b).length, 0);

const out = {
  generatedFrom: 'src/data/* (bun scripts/programmatic/build-reference.ts)',
  asOf: '2026-09',
  solutions, industries, cities, regions, sizes, expertises, tools, regulations, toolCategoryPairs,
  competitors: [...compMap.values()],
};
writeFileSync('src/data/programmatic/_reference.json', JSON.stringify(out, null, 1));
console.log(JSON.stringify({
  solutions: solutions.length, industries: industries.length, cities: cities.length, regions: regions.length,
  citiesWithoutRegionSlug: cities.filter((c) => !c.regionSlug).length,
  expertises: expertises.length, tools: tools.length, regulations: regulations.length, competitors: compMap.size, toolCategoryPairs: toolCategoryPairs.length, toolPairPages: toolPairCount,
}));

// ── Fichiers allégés : lus par les agents rédacteurs (le référentiel complet pèse ~127 Ko) ──
const slim = {
  asOf: out.asOf,
  solutions: solutions.map((s) => ({ slug: s.slug, name: s.name, priceRange: s.priceRange, duration: s.duration })),
  industries: industries.map((i) => ({ slug: i.slug, name: i.name })),
  regions: regions.map((r) => ({ slug: r.slug, name: r.name })),
  sizes, expertises, tools, regulations, toolCategoryPairs,
  competitors: out.competitors,
};
writeFileSync('src/data/programmatic/_slugs.json', JSON.stringify(slim));
writeFileSync('src/data/programmatic/_cities-lite.json', JSON.stringify(cities.map((c) => [c.slug, c.name, c.regionSlug ?? 'outre-mer', c.departement, c.population])));
