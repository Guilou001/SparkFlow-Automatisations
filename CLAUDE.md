# CLAUDE.md — Sparkflow Landing Page

## Projet

Landing page B2B pour **Sparkflow**, agence de generation de leads B2B automatisee.
Depot GitHub prive : `Guilou001/Sparkflow-Landing` | Branche principale : `main`

## Deploiement — REGLE OBLIGATOIRE

Le site est deploye automatiquement sur **Vercel** via le push sur `main`.
**Apres CHAQUE modification de code**, executer immediatement :

```bash
git add .
git commit -m "<description courte et claire du changement>"
git push origin main
```

Ne jamais regrouper plusieurs modifications sans push. Un changement = un commit + push.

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
npm run dev      # Serveur de dev (Vite)
npm run build    # TypeScript check + build production (tsc -b && vite build)
npm run lint     # ESLint
npm run preview  # Preview du build de production
```

## Architecture

SPA React avec routage par etat (`view` dans App.tsx). Pas de React Router.

```
src/
  App.tsx              # Routeur principal (state view + lang)
  main.tsx             # Point d'entree React
  index.css            # Theme Tailwind v4 (variables CSS)
  components/
    Navbar.tsx          # Navigation sticky + menu mobile + toggle langue
    Hero.tsx            # Section hero avec stats
    SocialProof.tsx     # Bandeau logos clients (marquee)
    Comparison.tsx      # Tableau comparatif
    Pipeline.tsx        # Funnel interactif en 4 etapes
    ClientRoadmap.tsx   # Parcours client timeline
    Offers.tsx          # Grille tarifaire (3 plans, multi-devise, toggle mensuel/annuel)
    Features.tsx        # Differenciateurs
    Founder.tsx         # Bio fondateur
    Testimonials.tsx    # Temoignages clients
    FAQ.tsx             # Accordeon FAQ
    Footer.tsx          # Footer + CTA
    ROICalculator.tsx   # Calculateur ROI interactif (sliders)
    TechStack.tsx       # Automatisations + etudes de cas avec filtrage
    Training.tsx        # Offre formation IA & Sales
    Blog.tsx            # Articles
    LegalNotice.tsx     # Mentions legales
    PrivacyPolicy.tsx   # Politique de confidentialite
public/                 # Images statiques (logos, phases, profil)
```

### Routage (App.tsx)

```typescript
type View = 'home' | 'roi' | 'automations' | 'training' | 'blog' | 'legal' | 'privacy';
```

La navigation se fait via `setView()`. Les ancres (#services, #methode, #offres, #faq) declenchent un scroll smooth sur la page home.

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
- **ROICalculator.tsx** : Sliders avec calcul en temps reel
- **Pipeline.tsx** : Cartes expandables + funnel visuel
- **TechStack.tsx** : Filtrage par categorie + modales d'etudes de cas

## Regles de code

- TypeScript strict (`strict: true` dans tsconfig)
- Pas de state management externe — `useState` local uniquement
- Pas de `any` — typer explicitement
- ESLint 9 flat config avec plugins TS + React
- Un composant = un fichier dans `src/components/`
- Les props incluent toujours `lang: Lang` pour les composants avec du texte
- Les images statiques vont dans `public/`
