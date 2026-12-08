import { mkdirSync, writeFileSync } from 'node:fs';

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(dir, { recursive: true });
const text = 'Build an AI agent. Enter a make.fun bounty to win $1, $0.60, $0.40.';
writeFileSync(`${dir}/entry.txt`, text, 'utf8');
