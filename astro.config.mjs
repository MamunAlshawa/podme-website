import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://mamunalshawa.github.io',
  base: '/podme-website',
  vite: { plugins: [tailwindcss()] },
  integrations: [
    starlight({
      title: 'Podme',
      description: 'Documentation for Podme, the single-host self-hosting manager.',
      logo: { src: './src/assets/logo.svg', alt: 'Podme' },
      defaultLocale: 'root',
      locales: {
        root: { label: 'English', lang: 'en' },
      },
      social: [
        {
          icon: 'github',
          label: 'GitHub',
          href: 'https://github.com/MamunAlshawa/Podme',
        },
      ],
      sidebar: [
        {
          label: 'Getting started',
          items: [
            { label: 'Overview', slug: 'docs' },
            { label: 'Install and update', slug: 'docs/install' },
            { label: 'Usage', slug: 'docs/usage' },
          ],
        },
        {
          label: 'Guides',
          items: [
            { label: 'Apps and reverse proxy', slug: 'docs/apps' },
            { label: 'Adding apps', slug: 'docs/adding-apps' },
            { label: 'Databases', slug: 'docs/databases' },
          ],
        },
        {
          label: 'Reference',
          items: [
            { label: 'App compatibility', slug: 'docs/compatibility' },
            { label: 'Operation flows', slug: 'docs/flows' },
            { label: 'Development', slug: 'docs/development' },
          ],
        },
      ],
      customCss: ['./src/styles/starlight.css'],
      head: [
        {
          tag: 'script',
          attrs: {
            'data-name': 'BMC-Widget',
            'data-cfasync': 'false',
            src: 'https://cdnjs.buymeacoffee.com/1.0.0/widget.prod.min.js',
            'data-id': 'MamunAlshawa',
            'data-description': 'Support me on Buy me a coffee!',
            'data-message': 'Thank you.',
            'data-color': '#5F7FFF',
            'data-position': 'Right',
            'data-x_margin': '18',
            'data-y_margin': '18',
          },
        },
      ],
    }),
  ],
});
