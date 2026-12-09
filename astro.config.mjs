import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

const isGitHubPages = process.env.GITHUB_ACTIONS === 'true';
const repository = 'INVENTA_Y_-CONECTA';

export default defineConfig({
  site: isGitHubPages ? 'https://mcgnexus.github.io' : 'https://inventa-y-conecta.vercel.app',
  base: isGitHubPages ? `/${repository}` : '/',
  output: 'static',
  integrations: [sitemap()]
});
