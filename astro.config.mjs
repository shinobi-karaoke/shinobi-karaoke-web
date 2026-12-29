import sitemap from '@astrojs/sitemap'
import { defineConfig } from 'astro/config'

export default defineConfig({
  // De aquí salen las URL canónicas, el sitemap y las tarjetas para compartir.
  site: 'https://shinobikaraoke.app',
  // Cloudflare sirve funciones.html en /funciones, sin barra final.
  trailingSlash: 'never',
  // Sin estilos ni scripts en línea, para que la CSP de public/_headers sea estricta.
  build: { format: 'file', inlineStylesheets: 'never' },
  vite: { build: { assetsInlineLimit: 0 } },
  integrations: [sitemap()],
  devToolbar: { enabled: false },
})
