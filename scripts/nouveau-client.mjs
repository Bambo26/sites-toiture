// Crée la fiche d'un nouveau prospect à partir de la démo.
// Usage : npm run nouveau-client -- <slug> "<Nom de l'entreprise>" "<Ville>" "<04 90 12 34 56>"
import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs';

const [slug, nom, ville, tel] = process.argv.slice(2);
if (!slug || !/^[a-z0-9-]+$/.test(slug)) {
  console.error('Usage : npm run nouveau-client -- <slug-en-minuscules> "<Nom>" "<Ville>" "<Téléphone>"');
  process.exit(1);
}
const cible = `src/clients/${slug}.json`;
if (existsSync(cible)) { console.error(`${cible} existe déjà.`); process.exit(1); }

const c = JSON.parse(readFileSync('src/clients/atelier-veyrac.json', 'utf8'));
c.slug = slug;
c.maquette = true;
c.domaine = `${slug}.fr`;
c.email = `contact@${slug}.fr`;
c.logo = '';
c.photoHero = '';
c.anneeCreation = undefined;
c.realisations = c.realisations.map((r) => ({ ...r, avant: '', apres: '' }));
if (nom) {
  c.nom = nom;
  c.legal.raisonSociale = nom;
  c.initiales = nom.split(/\s+/).filter((m) => m.length > 2).slice(0, 2).map((m) => m[0].toUpperCase()).join('') || nom.slice(0, 2).toUpperCase();
}
if (ville) {
  c.ville = ville;
  c.zones = [ville, ...c.zones.filter((z) => z !== ville)];
  c.adresse = ville;
}
if (tel) {
  const chiffres = tel.replace(/\D/g, '');
  c.telAffiche = chiffres.replace(/(\d{2})(?=\d)/g, '$1 ').trim();
  c.telLien = '+33' + chiffres.replace(/^0/, '');
  if (/^0[67]/.test(chiffres)) c.whatsapp = '33' + chiffres.slice(1);
}
writeFileSync(cible, JSON.stringify(c, null, 2) + '\n');
mkdirSync(`public/clients/${slug}`, { recursive: true });
console.log(`✔ ${cible} créé (mode maquette).`);
console.log('  À compléter dans la fiche : codePostal, adresse, domaine, couleur du logo.');
console.log(`  Photos : public/clients/${slug}/  →  "/clients/${slug}/hero.jpg" dans la fiche.`);
console.log(`  Aperçu : npm run dev, puis http://localhost:4321/demo/${slug}/`);
