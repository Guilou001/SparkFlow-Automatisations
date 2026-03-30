# Visual Analysis Guide (Gemini Vision)

Ce guide explique comment utiliser tes capacités Vision (Antigravity/Gemini 3.1 Pro High) pour obtenir des résultats pixel-perfect lors du clonage de sites. 

## L'approche "Token Extraction"

Sépare l'analyse de l'image (capture d'écran ou site vu par un browser agent) en "couches" visuelles. Pose ces éléments comme fondation :

1. **Typographie Visuelle** : 
   - Quelles sont les familles de polices principales (Sans-serif géométrique, Grotesque, Serif classique) ? 
   - Estime l'échelle typographique (ex: `text-5xl` pour titres h1, `text-base` pour le corps).
2. **Couleurs de la marque (Design System)** :
   - Fond primaire (ex: `bg-white`, ou teintes très claires `bg-slate-50`).
   - Couleur de texte principale (souvent un gris très foncé type `text-slate-900` ou `text-gray-800`, rarement du `#000000` pur).
   - Couleurs d'accent (Boutons, CTA, liens).
   - Couleurs de bordure, dividers (`border-slate-200`).
3. **Bordures et Ombres** : 
   - Les éléments ont-ils des coins très arrondis (`rounded-full`), un rayon classique (`rounded-md`), ou sont-ils carrés ?
   - Ombres : Douces et diffuses (modern) ou nettes (brutalisme) ?
4. **Espacement et Grille** :
   - Padding des sections (approximations Tailwind, ex: `py-16`, `px-8`).
   - Largeur contrainte du container principal (ex: `max-w-6xl` ou `max-w-7xl`).
   - Gouttières (Gap) entre les éléments dans les listes ou grilles Flexbox/Grid.

## Guide pour la Comparaison

Si la reproduction de la maquette manque d'allure ("cheap" ou imparfait) :
- Compare les valeurs de `line-height` (hauteur de ligne) et `letter-spacing` (espacement des lettres). Ce sont les principales erreurs de clonage.

**Astuces de designers souvent rencontrées :**
- Tracking négatif sur les gros titres : `tracking-tight` pour les `text-5xl`.
- Inter-lignage réduit sur les gros titres : `leading-tight` ou `leading-none`.
- Inter-lignage aéré sur le texte de corps : `leading-relaxed`.
- La hiérarchie passe aussi par le contraste des gris (titre en `text-slate-900`, sous-titre en `text-slate-500`).
