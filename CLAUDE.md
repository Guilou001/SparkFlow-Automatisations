# CLAUDE.md — Sparkflow Automatisations

## Projet

Landing page B2B pour **Sparkflow**, agence d'automatisation sur mesure et intégration IA.
Repo : `Guilou001/SparkFlow-Automatisations` | Branche : `main` | URL live : https://sparkflow-landing.vercel.app

## Déploiement — IMPORTANT

Le site est déployé automatiquement sur **Vercel** à chaque push sur `main`.
**Après CHAQUE modification de code**, exécuter immédiatement :

```bash
git add <fichiers modifiés>
git commit -m "<description courte>"
git push origin main
```

Un changement = un commit + push. Ne jamais regrouper.

## Commandes

```bash
npm run dev       # Smart dev server (port 5174, tue zombies, fallback auto)
npm run dev:raw   # Vite brut sans vérifications
npm run build     # tsc -b && vite build && prerender SEO meta tags
npm run lint      # ESLint 9 flat config
npm run preview   # Preview du build production
```

## Stack

React 19 + TypeScript strict + Vite 7 + Tailwind CSS v4 + Framer Motion 12
Pas de state management externe — `useState` local uniquement.

## Architecture

SPA React Router v7. Routes : `/`, `/roi`, `/automations`, `/training`, `/blog`, `/legal`, `/privacy`.
Les routes secondaires sont lazy-loaded (`React.lazy`).

```
src/
  App.tsx           # Routeur + lang toggle + SEO (React Helmet Async)
  main.tsx          # Point d'entrée
  index.css         # Design tokens Tailwind v4 (@theme)
  components/       # 1 composant = 1 fichier
scripts/
  dev.mjs           # Smart dev server (port check + zombie killer)
  prerender-meta.mjs # Pré-rendu SEO meta tags par route (post-build)
public/             # Assets statiques (logos, images, sitemap, robots.txt)
```

## Règles critiques

### Bilingue FR/EN — TOUJOURS maintenir les deux langues

Chaque composant texte utilise un objet `content` avec clés `FR` et `EN`.
La langue est passée en prop `lang: 'FR' | 'EN'` depuis App.tsx.

```typescript
const content = {
  FR: { title: '...', subtitle: '...' },
  EN: { title: '...', subtitle: '...' },
};
// Usage : content[lang].title
```

**Toute modification de texte DOIT être faite dans les deux langues.**

### Styles

- Tailwind CSS v4 utility-first, **mobile-first** (breakpoints : `sm:`, `md:`, `lg:`, `xl:`)
- Classes conditionnelles : `clsx()` + `twMerge()`
- Design tokens définis dans `index.css` via `@theme` (couleurs `spark`, `navy`, `surface`, etc.)
- Pas de CSS modules, pas de styled-components

### Animations (Framer Motion)

- Scroll-triggered : `whileInView` avec `viewport={{ once: true }}`
- Pattern d'entrée : `initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}`
- Transitions staggered pour les listes

### TypeScript

- `strict: true` — pas de `any`, typage explicite obligatoire
- Props texte : toujours inclure `lang: Lang`
- Images statiques dans `public/`, jamais dans `src/`

## SEO & Analytics

- **React Helmet Async** : meta tags dynamiques par route et par langue (hreflang)
- **Prerender** : `scripts/prerender-meta.mjs` génère des `index.html` avec meta tags pour chaque route (crawlers non-JS)
- **Schema.org** : structured data ProfessionalService + WebSite dans `index.html`
- **Umami** : analytics privacy-first (pas de cookies, RGPD + Loi 25 conforme)
- **HubSpot** : CRM + tracking leads
- **Vercel Analytics** : Core Web Vitals

## Sécurité

CSP et headers de sécurité configurés dans `vercel.json`. Si tu ajoutes un script ou iframe externe, **mets à jour la CSP** dans `vercel.json`.

## Gotchas

- Le port dev est **5174** (pas 5173) pour éviter les collisions
- `npm run build` inclut un post-step de prerender SEO — ne pas sauter cette étape
- Le fichier `Comparison.backup.tsx` est un backup, ne pas le modifier
- Les taux de conversion devise dans `Offers.tsx` sont hardcodés (EUR/USD/CAD)
- HubSpot ID : `343111040` — ne pas changer sans vérification
- Umami Website ID : `3b265452-06c1-4813-afdf-eb101b0bcf85`
