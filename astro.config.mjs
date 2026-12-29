import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Sur GitHub Actions, l’adresse du site et le sous-dossier sont déduits
// automatiquement du nom du dépôt : rien à configurer.
const [owner, repo] = (process.env.GITHUB_REPOSITORY ?? '').split('/');
const isUserSite = !!repo && repo.toLowerCase() === `${owner.toLowerCase()}.github.io`;

export default defineConfig({
  site: owner ? `https://${owner}.github.io` : undefined,
  base: owner && !isUserSite ? `/${repo}` : '/',
  trailingSlash: 'always',
  integrations: owner ? [sitemap({ filter: (page) => !page.includes('/yshiku/') })] : [],
});
