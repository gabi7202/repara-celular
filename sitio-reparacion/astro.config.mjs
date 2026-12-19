// @ts-check
import sitemap from '@astrojs/sitemap';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  // URL canónica de producción: dominio antiguo reutilizado (canonical, OG y sitemap).
  site: 'https://reparaciondecelulares.vercel.app',
  // Todas las URLs terminan en "/" (/reparacion-iphone/14-pro/).
  trailingSlash: 'always',
  // Barra de herramientas de desarrollo desactivada para no ensuciar capturas.
  devToolbar: { enabled: false },
  integrations: [
    react(),
    // Genera sitemap-index.xml + sitemap-0.xml con todas las páginas estáticas.
    sitemap(),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
