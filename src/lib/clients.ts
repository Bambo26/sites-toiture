// Chargement des fiches clients (src/clients/*.json) et validation minimale.
// Une fiche = un site. Le client construit est choisi par la variable d'environnement CLIENT.

export interface Service { icone: string; titre: string; texte: string; urgent?: boolean }
export interface Realisation { titre: string; lieu: string; duree?: string; avant?: string; apres?: string }
export interface Avis { texte: string; auteur: string }
export interface Question { q: string; r: string }

export interface Client {
  slug: string;
  /** true = démo de prospection : bandeau « maquette », noindex, formulaire inactif */
  maquette: boolean;
  nom: string;
  initiales: string;
  activite: string;
  metiers: string;
  ville: string;
  codePostal: string;
  adresse: string;
  domaine: string;
  telAffiche: string;
  telLien: string;
  whatsapp: string;
  email: string;
  horaires: string;
  couleur: string;
  logo?: string;
  photoHero?: string;
  accroche: string;
  intro: string;
  anneeCreation?: number;
  rayonKm: number;
  legal: {
    raisonSociale: string;
    forme: string;
    siret: string;
    directeurPublication: string;
    assureurDecennale: string;
    rge: boolean;
  };
  services: Service[];
  zones: string[];
  realisations: Realisation[];
  noteGoogle?: string;
  nbAvisGoogle?: number;
  lienAvisGoogle?: string;
  avis: Avis[];
  faq: Question[];
}

const REQUIS: (keyof Client)[] = [
  'slug', 'nom', 'initiales', 'activite', 'ville', 'codePostal', 'adresse', 'domaine',
  'telAffiche', 'telLien', 'whatsapp', 'email', 'couleur', 'accroche', 'intro',
  'legal', 'services', 'zones', 'faq',
];

const fichiers = import.meta.glob<Client>('../clients/*.json', { eager: true, import: 'default' });

export const clients: Client[] = Object.entries(fichiers).map(([chemin, c]) => {
  const manquants = REQUIS.filter((k) => c[k] === undefined || c[k] === '');
  if (manquants.length) {
    throw new Error(`Fiche ${chemin} incomplète : ${manquants.join(', ')}`);
  }
  if (!/^#[0-9a-f]{6}$/i.test(c.couleur)) throw new Error(`${chemin} : couleur doit être au format #rrggbb`);
  if (!/^\+33\d{9}$/.test(c.telLien)) throw new Error(`${chemin} : telLien doit être au format +33XXXXXXXXX`);
  if (!c.maquette && /^0{3} ?0{3} ?0{3}/.test(c.legal.siret)) {
    throw new Error(`${chemin} : SIRET d'exemple sur un site client réel`);
  }
  return { avis: [], realisations: [], ...c };
});

export const modeClient: string | undefined = process.env.CLIENT;

export function clientCourant(): Client {
  const slug = modeClient ?? 'atelier-veyrac';
  const c = clients.find((x) => x.slug === slug);
  if (!c) throw new Error(`Client « ${slug} » introuvable dans src/clients/`);
  return c;
}

export const telHref = (c: Client) => `tel:${c.telLien}`;
export const waHref = (c: Client, message?: string) =>
  `https://wa.me/${c.whatsapp}` + (message ? `?text=${encodeURIComponent(message)}` : '');
