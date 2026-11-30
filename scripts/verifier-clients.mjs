// Vérifie qu'une fiche est prête pour la mise en ligne (maquette: false).
// Usage : npm run verifier            → toutes les fiches
//         npm run verifier -- <slug>  → une seule
import { readFileSync, readdirSync, existsSync } from 'node:fs';

const seul = process.argv[2];
const fiches = readdirSync('src/clients').filter((f) => f.endsWith('.json') && (!seul || f === `${seul}.json`));
let erreurs = 0;
for (const f of fiches) {
  const c = JSON.parse(readFileSync(`src/clients/${f}`, 'utf8'));
  const pb = [];
  const photos = [c.logo, c.photoHero, ...(c.realisations ?? []).flatMap((r) => [r.avant, r.apres])].filter(Boolean);
  for (const p of photos) if (!existsSync(`public${p}`)) pb.push(`photo introuvable : public${p}`);
  if (!c.maquette) {
    if (/^0{3}/.test(c.legal.siret.replace(/\s/g, ''))) pb.push('SIRET d’exemple');
    if (/exemple/i.test(c.legal.assureurDecennale)) pb.push('assureur décennale d’exemple');
    if (/^(04 90 00 00 00|06 00 00 00 00)$/.test(c.telAffiche)) pb.push('numéro d’exemple');
    if ((c.realisations ?? []).some((r) => !r.avant || !r.apres)) pb.push('réalisation sans photo avant/après');
    if ((c.avis ?? []).some((a) => /^Client à /.test(a.auteur))) pb.push('avis d’exemple : remplacer par de vrais avis Google ou vider la liste');
    if (c.whatsapp === '33600000000') pb.push('numéro WhatsApp d’exemple');
    if (!/\d{5}/.test(c.adresse)) pb.push('adresse sans code postal');
    if (!c.legal.directeurPublication || /Veyrac/.test(c.legal.directeurPublication)) pb.push('directeur de publication à renseigner');
    if (c.slug === 'atelier-veyrac') pb.push('la démo ne doit pas passer en production');
  }
  console.log(`${pb.length ? '✖' : '✔'} ${f}${c.maquette ? ' (maquette)' : ' (production)'}`);
  pb.forEach((p) => console.log(`   - ${p}`));
  erreurs += pb.length;
}
process.exit(erreurs ? 1 : 0);
