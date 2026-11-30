// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { readFileSync, existsSync } from 'node:fs';

// Le domaine du sitemap et des URL canoniques vient de la fiche du client construit (CLIENT=<slug>).
const slug = process.env.CLIENT;
let site = 'https://demo.example.fr';
if (slug) {
  const fiche = `./src/clients/${slug}.json`;
  if (!existsSync(fiche)) throw new Error(`Fiche introuvable : ${fiche}`);
  site = `https://${JSON.parse(readFileSync(fiche, 'utf8')).domaine}`;
}

export default defineConfig({
  site,
  trailingSlash: 'always',
  integrations: slug ? [sitemap({ filter: (page) => !page.includes('/merci/') })] : [],
});
