# CLAUDE.md — Sparkflow Automatisations

## Projet

Landing page pour **Sparkflow**, agence d'automatisation sur mesure et integration IA.
Depot GitHub public : `Guilou001/SparkFlow-Automatisations` | Branche principale : `main`

## Deploiement — REGLE OBLIGATOIRE

Le site est deploye automatiquement sur **Vercel** via le push sur `main`.
**Apres CHAQUE modification de code**, executer immediatement :

```bash
git add .
git commit -m "<description courte et claire du changement>"
git push origin main
```

Ne jamais regrouper plusieurs modifications sans push. Un changement = un commit + push.
Cela garantit que Vercel deploie automatiquement chaque modification.

## Stack technique

| Outil            | Version | Role                        |
|------------------|---------|-----------------------------|
| React            | 19.2    | Framework UI                |
| TypeScript       | ~5.9    | Typage statique             |
| Vite             | 7.3     | Bundler & serveur dev       |
| Tailwind CSS     | 4.2     | Styles (utility-first)      |
| Framer Motion    | 12.34   | Animations                  |
| Lucide React     | 0.575   | Icones                      |
| react-slick      | 0.31    | Carrousel                   |
| react-fast-marquee | 1.6   | Defilement horizontal       |
| clsx + tailwind-merge | -  | Gestion conditionnelle des classes |

## Commandes

```bash
npm run dev      # Serveur de dev (smart: verifie port, tue zombies, fallback auto)
npm run dev:raw  # Vite brut sans vérifications
npm run build    # TypeScript check + build production (tsc -b && vite build)
npm run lint     # ESLint
npm run preview  # Preview du build de production
```

### Serveur de dev (scripts/dev.mjs)

Le script `npm run dev` fait automatiquement :
1. Verifie si le port 5174 est libre
2. Si occupe par un process zombie Vite/Node → le tue proprement (SIGTERM puis SIGKILL)
3. Si occupe par un autre process → essaye le port suivant (5175, 5176...)
4. Lance Vite sur le port libre trouve
5. Intercepte SIGINT/SIGTERM pour un shutdown propre sans zombies

Port par defaut : **5174** (pour eviter les collisions avec le port Vite standard 5173)

## Architecture

SPA React avec React Router. Routes : `/`, `/roi`, `/automations`, `/training`, `/blog`, `/legal`, `/privacy`.

```
src/
  App.tsx              # Routeur principal (React Router + lang + SEO)
  main.tsx             # Point d'entree React
  index.css            # Theme Tailwind v4 (variables CSS)
  components/
    Navbar.tsx          # Navigation sticky + menu mobile + toggle langue
    Hero.tsx            # Section hero avec stats automatisation
    SocialProof.tsx     # Bandeau logos clients (marquee)
    Comparison.tsx      # 6 differenciateurs automatisation
    Pipeline.tsx        # Pipeline d'automatisation en 4 etapes + funnel impact
    ClientRoadmap.tsx   # Parcours client 5 semaines (timeline interactive)
    Offers.tsx          # Grille tarifaire (Starter 750€, Business 1450€, Enterprise)
    Features.tsx        # Differenciateurs
    Founder.tsx         # Bio fondateur
    Testimonials.tsx    # Temoignages clients automatisation
    FAQ.tsx             # Accordeon FAQ automatisation
    Footer.tsx          # Footer + CTA
    ROICalculator.tsx   # Calculateur ROI automatisation (heures economisees)
    TechStack.tsx       # 9 etudes de cas avec filtrage par categorie
    Training.tsx        # Formations IA & Automatisation
    Blog.tsx            # Articles
    CalBooking.tsx      # Reservation Cal.com
    LegalNotice.tsx     # Mentions legales
    PrivacyPolicy.tsx   # Politique de confidentialite
scripts/
  dev.mjs              # Smart dev server (port check + zombie killer)
  prerender-meta.mjs   # Pre-rendu SEO des meta tags par route
public/                # Images statiques (logos, phases, profil)
```

## Patterns et conventions

### Bilingue FR/EN

Chaque composant definit un objet `content` avec cles `FR` et `EN`. La langue est passee en prop `lang: 'FR' | 'EN'` depuis App.tsx.

```typescript
type Lang = 'FR' | 'EN';
const content = {
  FR: { title: '...', description: '...' },
  EN: { title: '...', description: '...' },
};
// Usage : content[lang].title
```

**Toujours maintenir les deux langues** lors de l'ajout ou la modification de contenu.

### Animations (Framer Motion)

- Animations declenchees au scroll : `whileInView` avec `viewport={{ once: true }}`
- Animations d'entree : `initial` + `animate` avec transitions staggered
- Pattern standard : `initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}`

### Styles

- **Utility-first** avec Tailwind CSS v4
- **Mobile-first** : commencer par le mobile, ajouter les breakpoints (`sm:`, `md:`, `lg:`, `xl:`)
- Utiliser `clsx()` et `twMerge()` pour les classes conditionnelles
- Pas de CSS modules ni styled-components

### Design system (index.css)

| Token CSS              | Valeur                       | Usage               |
|------------------------|------------------------------|----------------------|
| `--color-spark`        | `#EA580C`                    | Orange principal     |
| `--color-spark-hover`  | `#C2410C`                    | Orange hover         |
| `--color-spark-light`  | `#FFF7ED`                    | Fond orange clair    |
| `--color-navy`         | `#0F172A`                    | Bleu fonce           |
| `--color-navy-light`   | `#1E293B`                    | Bleu fonce secondaire|
| `--color-surface`      | `#F8FAFC`                    | Fond de surface      |
| `--color-text`         | `#0F172A`                    | Texte principal      |
| `--color-text-muted`   | `#64748B`                    | Texte secondaire     |
| `--color-border`       | `#E2E8F0`                    | Bordures             |
| `--font-sans`          | `Inter, ui-sans-serif, ...`  | Police principale    |

Classes Tailwind correspondantes : `text-spark`, `bg-navy`, `text-text-muted`, etc.

### Composants interactifs

- **Offers.tsx** : Switcher devise (EUR/USD/CAD) avec taux de conversion + toggle mensuel/annuel (-20%)
- **ROICalculator.tsx** : Sliders avec calcul ROI basé sur heures économisées
- **Pipeline.tsx** : Pipeline automatisation en 4 étapes + funnel impact
- **TechStack.tsx** : 9 etudes de cas avec filtrage par categorie (Sales, Marketing, HR, Finance, Operations)

## Regles de code

- TypeScript strict (`strict: true` dans tsconfig)
- Pas de state management externe — `useState` local uniquement
- Pas de `any` — typer explicitement
- ESLint 9 flat config avec plugins TS + React
- Un composant = un fichier dans `src/components/`
- Les props incluent toujours `lang: Lang` pour les composants avec du texte
- Les images statiques vont dans `public/`
