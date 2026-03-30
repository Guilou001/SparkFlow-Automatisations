---
name: site-replicator
description: >
  Système de workflow expert pour cloner et reproduire exactement ("pixel-perfect") un site web existant en utilisant l'analyse visuelle et le parsing DOM de Gemini 3.1 Pro High/Antigravity. À utiliser IMPÉRATIVEMENT lorsque l'utilisateur demande de "reproduire exactement", "cloner un site", "copier cette page", "faire pareil que ce site" ou demande la reproduction d'une landing page existante. Ne pas utiliser pour des migrations de backend ou de base de données.
---

# Site Replicator Assistant

## Instructions

Ce skill te guide pour cloner visuellement et techniquement un site web existant avec une précision pixel-perfect. L'objectif est de produire un code front-end (HTML/Tailwind, React, ou selon la stack de l'utilisateur) indiscernable de l'original.

1. **Analyser d'abord, coder ensuite** : N'écris aucune ligne de code avant d'avoir une compréhension complète de la palette de couleurs, de la typographie et de la grille du site cible.
2. **Utiliser une double approche** : Combine l'extraction par le code source (DOM) et l'analyse visuelle pour capter à la fois la structure et le rendu final (CSS, espacements).
3. **Être itératif** : Ne génère pas tout d'un seul coup. Construis composant par composant, et vérifie toujours visuellement.

## Workflow

Exécute précisément ces étapes l'une après l'autre :

1. **Extraction de contexte (Data Gathering)**
   - Récupère le code source de la page ou laisse l'utilisateur te fournir l'URL / capture d'écran.
   - S'il y a un composant dynamique, demande l'état initial et les états survolés.
   - Lis [references/dom-extraction.md](references/dom-extraction.md) pour les instructions concrètes d'extraction d'assets.

2. **Analyse visuelle avec Vision Models**
   - Utilise tes capacités Vision (Gemini 3.1 Pro High) pour extraire précisément les tokens de design : codes couleurs hexa, typographie (famille, graisse), rayons de bordure, ombres et marges.
   - Lis [references/vision-analysis.md](references/vision-analysis.md) pour apprendre à formuler tes analyses.

3. **Génération du Foundation System**
   - Dans le projet de destination, mets en place le système de base (ex: config `tailwind.config.js` avec les couleurs et polices trouvées, ou variables CSS globaux).
   - Assure-toi que les axes structurels (container sizes) correspondent à la cible.

4. **Codage des Composants (Top-to-Bottom)**
   - Nav, Hero banner, Sections, Footer.
   - Procède composant par composant. Valide la structure DOM avant d'appliquer les classes finales.

5. **Assurance Qualité (QA) Pixel-Perfect**
   - Une fois la page assemblée, compare le rendu final avec la cible.
   - Ajuste le responsive design et les micro-interactions.


## Constraints

- N'invente pas de couleurs ou de typographies. Si l'information manque, extrapole à partir des valeurs analysées.
- N'implémente pas de fausses requêtes API par défaut ; concentre-toi d'abord sur l'UI pure et les composants "dummy".
- Ne crée pas une page unique (Single-file) de 3000 lignes de React. Structure toujours en petits composants réutilisables.

## Resources

- [references/dom-extraction.md](references/dom-extraction.md) - Techniques pour extraire la structure, la typographie et les icônes du HTML/source.
- [references/vision-analysis.md](references/vision-analysis.md) - Guide d'interprétation visuelle pour maximiser l'efficacité de Gemini Vision sur les espacements et le pixel-perfect.
