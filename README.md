# Sites toiture

Sites d'une page pour couvreurs, générés avec Astro à partir d'une fiche JSON par client.

## Démarrer

```bash
npm install
npm run dev          # http://localhost:4321/  et  /demo/<slug>/
```

Node 22 ou plus récent est nécessaire.

## Ajouter un prospect

```bash
npm run nouveau-client -- toitures-du-rhone "Toitures du Rhône" "Tarascon" "04 90 12 34 56"
```

Compléter ensuite `src/clients/toitures-du-rhone.json` (couleur, services, zones, note Google) et déposer logo et photos dans `public/clients/toitures-du-rhone/`.

## Mettre en ligne

**Site de démo (un seul, pour tous les aperçus)** : sur Netlify, « Add new site » > « Import from Git » > ce repo. Les réglages sont dans `netlify.toml`. Chaque prospect a son lien : `https://<site-demo>.netlify.app/demo/<slug>/`.

**Site d'un client** : nouveau site Netlify sur le même repo, avec la variable d'environnement `CLIENT=<slug>`, puis brancher son domaine. Avant : `npm run verifier -- <slug>`.

Les demandes de devis arrivent dans Netlify > Forms > `devis`. Activer la notification e-mail vers le client.

Détails, règles et workflow complet : voir `CLAUDE.md`.
