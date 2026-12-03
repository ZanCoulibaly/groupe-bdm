# Groupe BDM — site institutionnel

React 19 · TypeScript · Tailwind CSS v4 · Vite. Fond 3D animé en WebGL (aucune bibliothèque 3D à installer).

## Démarrer

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # vérification TypeScript + version de production dans dist/
npm run preview    # tester la version de production
```

`dist/` peut être déposé sur n'importe quel hébergement statique. Le site a plusieurs pages (React Router) : toutes les URL doivent renvoyer `index.html`.
C'est déjà prévu pour Netlify (`public/_redirects`), Vercel (`vercel.json`) et Apache/OVH (`public/.htaccess`).
Sur Nginx : `try_files $uri /index.html;`.

## Mise en ligne sur GitHub Pages

Le workflow `.github/workflows/deploy.yml` construit et publie le site à chaque envoi sur la branche `main`.

1. Créez un dépôt sur GitHub (ex. `groupe-bdm`) **sans** README ni .gitignore.
2. Dans le dépôt : **Settings › Pages › Build and deployment › Source = GitHub Actions**.
3. Envoyez le code :
   ```bash
   git remote add origin https://github.com/<compte>/groupe-bdm.git
   git push -u origin main
   ```
4. Suivez la publication dans l'onglet **Actions** ; le site est ensuite à `https://<compte>.github.io/groupe-bdm/`.

Le sous-dossier (`/groupe-bdm/`) est déduit du nom du dépôt : rien à modifier si vous le renommez.
Dans le code, les images de `public/` passent par `asset('/logo.png')` (src/asset.ts) pour fonctionner dans ce sous-dossier.

## Structure

```
src/
  data/content.ts         ← TOUT le contenu (textes, chiffres, banques, villes, actualités, coordonnées)
  components/Globe3D.tsx  ← globe 3D WebGL (génération animée, arcs depuis Bamako, parallaxe souris)
  App.tsx                 ← liste des pages (routes) et mise en page commune
  pages/*.tsx             ← une page par fichier (Accueil, Groupe, Banques, Métiers, Implantations,
                            Ambitions, Actualités, Contact, Investisseurs, Carrières, pages légales, 404)
  components/*.tsx        ← une section par fichier (Hero, Stats, About, Banks, Metiers, …),
                            réutilisées entre l'accueil et les pages dédiées
  hooks/useReveal.ts      ← apparition au défilement + compteurs animés
  index.css               ← charte (couleurs, polices) via @theme Tailwind
public/logo.png           ← logo
```

## Le fond 3D

- Un globe de ~4 000 points se **génère** à l'ouverture : les points apparaissent depuis l'Afrique vers l'extérieur.
- Les continents (Afrique, Europe, péninsule arabique) sont éclairés ; la zone UEMOA est plus lumineuse.
- Les villes du Groupe sont placées à leurs coordonnées réelles ; des arcs lumineux partent de Bamako
  vers les filiales, succursales, bureaux (Paris, Almería) et projets (Niamey, Cotonou, en doré).
- La souris fait légèrement pivoter le globe.
- Économie d'énergie : l'animation se met en pause hors écran et dans un onglet masqué.
- Accessibilité : si l'utilisateur a demandé à réduire les animations, le globe est affiché fixe.
- Sans WebGL, le dégradé de fond reste affiché.

Pour ajouter une ville : ajoutez une ligne dans `cities` (src/data/content.ts) avec sa latitude/longitude.

Page **Implantations › Où nous trouver** : chaque ville de `cities` devient une carte cliquable ; au clic, le globe vole jusqu'à elle
(zoom, onde lumineuse, arc depuis Bamako mis en avant) et un bouton ouvre sa position dans Google Maps.
L'URL garde la ville choisie (`/implantations?ville=Dakar`), ce qui permet de partager le lien. Échap revient à la vue d'ensemble.

**Logos** : par défaut, chaque carte affiche `public/logo.png`. Pour un logo propre à une entité, déposez le fichier dans
`public/logos/` puis ajoutez `logo: '/logos/bdu-ci.png'` à la ville correspondante dans `cities`.

## À compléter

- `contact.phone` et `contact.email` dans `src/data/content.ts`
  (le formulaire ouvre la messagerie avec le message pré-rempli ; pour un envoi direct, branchez une API dans `Contact.tsx`).
- `url` de chaque banque (le bouton « Visiter le site » apparaît automatiquement).
- Dates des actualités, chiffres à valider (sources publiques 2021–2024).
- `investors` et `careers` dans `src/data/content.ts` (documents financiers, offres d'emploi).
- Pages légales (`src/pages/LegalPages.tsx`) : remplacer les mentions [entre crochets], à faire valider par le juridique.
