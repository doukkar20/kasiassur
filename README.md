# KASIASSUR

Site statique du cabinet de courtage en assurance KASIASSUR (kasiassur.fr), en français, anglais et espagnol.

## Contenu

- `index.html` : page d'accueil
- `styles.css`, `i18n.css` : design system, responsive
- `script.js` : menu, formulaire, animations GSAP
- `i18n.js` : traductions (le français de l'accueil est dans `index.html`)
- `vendor/` : GSAP 3.12.5 et ScrollTrigger, hébergés localement
- `mentions-legales.html`, `confidentialite.html` : pages légales

`politique-confidentialite.html` contient la politique de l'application KindCalc, pas celle de KASIASSUR.

## Lancement local

```powershell
npx serve .
```

## Formulaire de contact

Le sujet choisi détermine l'adresse : `contact@`, `gestion@` ou `reclamation@kasiassur.fr`.
L'envoi passe par `mailto:` : la messagerie du visiteur s'ouvre avec un message prérempli.

## Animations

Le bouclier s'assemble à l'arrivée, puis se reconstruit pièce par pièce dans la section Solutions.
Avec `prefers-reduced-motion`, ou si GSAP ne charge pas, tout le contenu s'affiche sans animation.
