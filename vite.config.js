import { copyFile, mkdir, rm } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';
import { defineConfig } from 'vite';

const repositoryRoot = fileURLToPath(new URL('.', import.meta.url));
const spikeRoot = resolve(repositoryRoot, 'spikes/list/pike/list');
const repositoryName = process.env.GITHUB_REPOSITORY?.split('/')[1];
const siteBase = process.env.GITHUB_ACTIONS === 'true' && repositoryName ? `/${repositoryName}/` : '/';
const pagesBase = `${siteBase}spikes/list/`;

export default defineConfig(({ command }) => ({
  root: spikeRoot,
  envDir: repositoryRoot,
  base: command === 'serve' ? '/' : pagesBase,
  define: {
    'import.meta.env.VITE_ENTRA_REDIRECT_URI': JSON.stringify(`${siteBase}auth/redirect.html`),
  },
  plugins: [{
    name: 'publish-shared-auth-redirect',
    apply: 'build',
    async closeBundle() {
      const builtRedirect = resolve(repositoryRoot, 'dist/spikes/list/auth/redirect.html');
      const sharedRedirect = resolve(repositoryRoot, 'dist/auth/redirect.html');
      await mkdir(dirname(sharedRedirect), { recursive: true });
      await copyFile(builtRedirect, sharedRedirect);
      await rm(builtRedirect);
    },
  }],
  build: {
    outDir: resolve(repositoryRoot, 'dist/spikes/list'),
    emptyOutDir: true,
    rollupOptions: {
      input: {
        main: resolve(spikeRoot, 'index.html'),
        redirect: resolve(spikeRoot, 'auth/redirect.html'),
      },
    },
  },
}));