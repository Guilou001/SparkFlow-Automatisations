# DOM & Source Code Extraction Guide

Ce guide te montre comment inspecter efficacement le site original si du code HTML ou du contexte d'extraction est fourni, sans outils complexes.

## Extraction de la hiérarchie

Bien que de nombreux sites modernes minifient leurs identifiants ou classes CSS, la structure DOM sous-jacente reste précieuse.

1. **Repérage des sections :** Identifie vite les conteneurs sémantiques (`nav`, `header`, `section`, `footer`, `main`, `article`) dans le code HTML. 
2. **Copie des textes bruts :** Extraire les vrais textes depuis le code source plutôt que d'utiliser des "Lorem Ipsum". Ça aide grandement l'utilisateur et donne beaucoup d'impact et de réalisme au clone.
3. **Identification des SVG et Icônes :** Les icônes (`<svg>`) dans le DOM sont faciles à extraire :
   - Cherche les balises `<svg>` et l'attribut `viewBox` avec leurs paths `d=`.
   - Si tu veux du clonage exact (Pixel-Perfect), tu DOIS extraire le SVG complet d'origine et le reconstruire. N'utilise pas d'icônes tierces (Lucide, Heroicons) à la place, sauf si spécifiquement demandé.

## Typographie (Les polices)

Une grande partie de l'apparence premium vient des polices web.
- Regarde les balises `<head>` pour trouver du Google Fonts (ex: `<link href="https://fonts.googleapis.com/css2?family=...`).
- S'il y a des polices hébergées localement ou introuvables (`@font-face` pointant vers des woff2), cherche des indices sur leur nom et propose la Google Font "closest match" la plus pertinente (ex: Inter, Roboto, Outfit pour du sans-serif).

## Images et Médias

1. **Balises `<img>` et assets d'arrière-plan :** Cherche les attributs `src=` ou `srcset=`.
2. Demande à l'utilisateur de fournir un dossier local avec des assets s'il y a des images protégées dont les liens "cassent" en local en raison du CORS.
3. Utilise les images d'origine dans ton code pour que le rendu cloné puisse être comparé fiablement à l'original.
