import { rmSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { resolve } from 'node:path';

const repositoryRoot = fileURLToPath(new URL('../', import.meta.url));
rmSync(resolve(repositoryRoot, 'dist'), { recursive: true, force: true });
