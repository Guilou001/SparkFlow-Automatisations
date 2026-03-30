/**
 * Post-build script: generates route-specific index.html files
 * with correct <title>, <meta>, and <link> tags for each route.
 *
 * This avoids full SSR complexity while giving crawlers
 * (social media, Bing, etc.) the right metadata per page.
 * Google executes JS anyway, but this covers non-JS crawlers.
 */
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const distDir = join(__dirname, '..', 'dist');

const BASE_URL = 'https://sparkflow-landing.vercel.app';

const routes = {
  '/roi': {
    title: 'Calculateur ROI | Sparkflow',
    desc: 'Estimez votre retour sur investissement avec la prospection automatisee B2B. Calculateur interactif gratuit.',
  },
  '/automations': {
    title: 'Automatisations & Etudes de cas | Sparkflow',
    desc: 'Decouvrez nos automatisations de prospection B2B et nos etudes de cas clients avec resultats concrets.',
  },
  '/training': {
    title: 'Formation IA & Sales | Sparkflow',
    desc: 'Formez votre equipe commerciale a l\'IA et a la prospection automatisee. Formations pratiques et sur mesure.',
  },
  '/blog': {
    title: 'Blog Prospection B2B | Sparkflow',
    desc: 'Articles et guides pratiques pour maitriser la prospection B2B, le cold email, LinkedIn et l\'automatisation.',
  },
  '/legal': {
    title: 'Mentions Legales | Sparkflow',
    desc: 'Mentions legales du site Sparkflow. Editeur, hebergement, propriete intellectuelle, droit applicable.',
  },
  '/privacy': {
    title: 'Politique de Confidentialite | Sparkflow',
    desc: 'Politique de confidentialite de Sparkflow. Protection des renseignements personnels conformement a la Loi 25 du Quebec.',
  },
};

const baseHtml = readFileSync(join(distDir, 'index.html'), 'utf-8');

for (const [route, meta] of Object.entries(routes)) {
  const routeDir = join(distDir, route.slice(1));
  if (!existsSync(routeDir)) {
    mkdirSync(routeDir, { recursive: true });
  }

  let html = baseHtml;

  // Replace title
  html = html.replace(
    /<title>[^<]*<\/title>/,
    `<title>${meta.title}</title>`
  );

  // Replace meta description
  html = html.replace(
    /<meta name="description" content="[^"]*"/,
    `<meta name="description" content="${meta.desc}"`
  );

  // Replace canonical
  html = html.replace(
    /<link rel="canonical" href="[^"]*"/,
    `<link rel="canonical" href="${BASE_URL}${route}"`
  );

  // Replace OG tags
  html = html.replace(
    /<meta property="og:url" content="[^"]*"/,
    `<meta property="og:url" content="${BASE_URL}${route}"`
  );
  html = html.replace(
    /<meta property="og:title" content="[^"]*"/,
    `<meta property="og:title" content="${meta.title}"`
  );
  html = html.replace(
    /<meta property="og:description" content="[^"]*"/,
    `<meta property="og:description" content="${meta.desc}"`
  );

  // Replace Twitter tags
  html = html.replace(
    /<meta name="twitter:title" content="[^"]*"/,
    `<meta name="twitter:title" content="${meta.title}"`
  );
  html = html.replace(
    /<meta name="twitter:description" content="[^"]*"/,
    `<meta name="twitter:description" content="${meta.desc}"`
  );

  writeFileSync(join(routeDir, 'index.html'), html);
  console.log(`  ✓ ${route}/index.html`);
}

console.log(`\n✅ Pre-rendered meta tags for ${Object.keys(routes).length} routes`);
