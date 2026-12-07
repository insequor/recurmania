import { fileURLToPath } from 'node:url';
import { resolve } from 'node:path';
import { defineConfig } from 'vite';

const repositoryRoot = fileURLToPath(new URL('.', import.meta.url));
const repositoryName = process.env.GITHUB_REPOSITORY?.split('/')[1];
const pagesBase = process.env.GITHUB_ACTIONS === 'true' && repositoryName
  ? `/${repositoryName}/s/list/pike/list/`
  : '/';

export default defineConfig({
  root: resolve(repositoryRoot, 'spikes/list/pike/list'),
  envDir: repositoryRoot,
  base: pagesBase,
  build: {
    outDir: resolve(repositoryRoot, 'dist/s/list/pike/list'),
    emptyOutDir: true,
  },
});