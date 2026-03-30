# Sparkflow — Landing Page

> Landing page B2B pour **Sparkflow**, agence spécialisée en génération de leads, automatisation outbound et prospection multicanale.

## Stack technique

| Technologie | Version |
|-------------|---------|
| React | 19 |
| TypeScript | 5.9 |
| Vite | 7.3 |
| Tailwind CSS | 4 |
| Framer Motion | 12 |

## Fonctionnalités

- Design inspiré Belkins (clean, corporate, premium)
- Bilingue FR / EN avec toggle instantané
- Sections : Hero, Social Proof, Services, Pipeline (funnel interactif), Stack technique & Portfolio, Formation, Fondateur, Témoignages, FAQ, Footer CTA
- Animations subtiles au scroll (Framer Motion)
- Marquee de logos clients (react-fast-marquee)
- Responsive mobile / tablette / desktop

## Installation

```bash
npm install
```

## Développement

```bash
npm run dev
```

## Build & Preview

```bash
npm run build
npm run preview
```

## Structure

```
src/
├── App.tsx              # Layout principal + gestion FR/EN
├── index.css            # Thème Tailwind v4 (@theme)
└── components/
    ├── Navbar.tsx
    ├── Hero.tsx
    ├── SocialProof.tsx
    ├── Features.tsx      # "Ce qui nous distingue" — grille 3×2
    ├── Pipeline.tsx      # Funnel interactif + étapes
    ├── TechStack.tsx     # Stack & projets portfolio
    ├── Training.tsx      # Section formation IA
    ├── Founder.tsx       # Section fondateur
    ├── Testimonials.tsx
    ├── FAQ.tsx
    └── Footer.tsx
```

## License

Proprietary — All rights reserved.
