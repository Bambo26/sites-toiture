# Sites toiture — offre « Site Devis Express »

Sites d'une page pour couvreurs et entreprises de rénovation de toiture (Arles, Tarascon, Nîmes, Avignon, Salon).
Un seul code Astro, **une fiche JSON par client**. Le propriétaire est Joé (indépendant à Arles), qui parle français : réponds et commente en français.

## Commandes

| Commande | Effet |
| --- | --- |
| `npm run dev` | Serveur local, aperçus sur `http://localhost:4321/demo/<slug>/` |
| `npm run build` | Site de démo : la démo à la racine + `/demo/<slug>/` pour chaque fiche (tout en noindex) |
| `npm run build-client -- <slug>` | Site de production d'un client dans `dist/` (sitemap, JSON-LD, formulaire Netlify actif) |
| `npm run nouveau-client -- <slug> "<Nom>" "<Ville>" "<Tél>"` | Crée `src/clients/<slug>.json` à partir de la démo, en mode maquette |
| `npm run verifier [-- <slug>]` | Contrôle qu'une fiche est prête à passer en production |

Toujours lancer `npm run build` puis `npm run verifier` après une modification, et corriger avant de rendre la main.

## Architecture

- `src/clients/*.json` : les fiches. Le type est `Client` dans `src/lib/clients.ts` (validation au build : champs requis, couleur `#rrggbb`, `telLien` en `+33…`, pas de SIRET d'exemple hors maquette).
- `src/views/` : les pages (Accueil, MentionsLegales, Confidentialite, Merci), qui prennent `c` (la fiche) et `base` (`''` en production, `/demo/<slug>` en aperçu).
- `src/pages/*.astro` : site du client choisi par la variable `CLIENT` (défaut : `atelier-veyrac`).
- `src/pages/demo/[slug]/` : aperçus de prospection, générés seulement quand `CLIENT` n'est pas défini.
- `src/components/` : une section par fichier. Les liens internes passent toujours par `base`.
- `public/clients/<slug>/` : photos et logo du client, référencés dans la fiche par `/clients/<slug>/fichier.jpg`.
- Thème : `src/styles/global.css`. La couleur principale `--terra` vient du champ `couleur` de la fiche.

## Nouveau prospect (objectif : 15 minutes)

1. `npm run nouveau-client -- <slug> "<Nom>" "<Ville>" "<Tél>"`.
2. Dans la fiche : `couleur` (reprendre celle du logo ou du camion), `activite`, `services` (garder ceux qu'il fait vraiment), `zones`, `noteGoogle`, `nbAvisGoogle`.
3. Logo et une photo de chantier dans `public/clients/<slug>/` si on les a (depuis sa fiche Google, avec son accord avant mise en ligne).
4. `npm run build`, vérifier `/demo/<slug>/` sur ordinateur et téléphone (360 px de large), puis déployer le site de démo et envoyer le lien.

## Passage en production (après acompte)

1. `"maquette": false`, puis remplir les vraies infos : `legal` (SIRET, forme, assureur décennale, directeur de publication, RGE), `adresse` avec code postal, `email`, `domaine`, `whatsapp`.
2. Vraies photos avant/après dans `realisations`, vrais avis Google dans `avis` (texte et prénom tels quels) ou liste vide.
3. `npm run verifier -- <slug>` doit passer sans erreur.
4. Netlify : nouveau site sur ce repo, variable d'environnement `CLIENT=<slug>`, domaine du client, notification e-mail du formulaire `devis` vers l'adresse du client (Site configuration > Notifications > Form submission notifications).

## Règles à ne jamais enfreindre

- **Jamais d'avis, de chiffres, de certifications ou de réalisations inventés** sur un site de production. En maquette, ils sont signalés comme exemples (bandeau + mentions « exemple »).
- **Pas de photo d'un autre artisan** ni de banque d'images présentée comme un chantier du client.
- Mentions légales et page confidentialité obligatoires (LCEN, RGPD) : ne pas les retirer.
- **Aucun cookie ni traceur** (pas de Google Analytics, pas de Google Fonts en CDN : les polices sont auto-hébergées via `@fontsource`). Si un client veut des statistiques, proposer Netlify Analytics ou un outil sans cookie, et mettre à jour la page confidentialité.
- Pas d'`aggregateRating` dans le JSON-LD (avis auto-déclarés, ignorés par Google).
- Le site doit rester utilisable à 360 px, avec la barre Appeler / WhatsApp / Devis en bas sur mobile.
- Ne jamais pousser une fiche de démo (`atelier-veyrac`) en production.

## À vérifier avant le premier client réel

- Adresse de l'hébergeur dans `src/lib/hebergeur.ts` (à confirmer sur netlify.com).
- Envoi réel du formulaire sur un site Netlify de test, pièces jointes comprises (limite 8 Mo).

## Plus tard (offre automatisation)

Idées d'options payantes une fois les premiers sites en ligne : réponse automatique aux demandes de devis, relance du devis à J+7, demande d'avis Google après chantier. Ne rien coder tant que ce n'est pas vendu.
