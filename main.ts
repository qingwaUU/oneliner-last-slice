import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const ENTRY = `The box closed on Friday. It's Sunday, I'm still here, and the crust has started filing for squatter's rights.`;

// One line, spoken by the slice nobody took.


const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), ENTRY.trim(), 'utf8');
