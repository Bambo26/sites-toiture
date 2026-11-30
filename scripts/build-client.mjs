// Construit le site de production d'un client dans dist/.
// Usage : npm run build-client -- <slug>
import { spawnSync } from 'node:child_process';
const slug = process.argv[2];
if (!slug) { console.error('Usage : npm run build-client -- <slug>'); process.exit(1); }
const r = spawnSync('npx', ['astro', 'build'], { stdio: 'inherit', env: { ...process.env, CLIENT: slug } });
process.exit(r.status ?? 1);
