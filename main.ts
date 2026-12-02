import { mkdirSync, writeFileSync } from 'node:fs';
const out = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(out, { recursive: true });
writeFileSync(`${out}/entry.txt`, "Soup is not a meal, it's a warm drink that takes too long.", 'utf8');
