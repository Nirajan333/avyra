import { readFileSync } from 'node:fs'
import { fileURLToPath, URL } from 'node:url'
import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv, type Plugin } from 'vite'

const STATIC_ROUTES = ['/', '/collections', '/work', '/about', '/contact']

/** Content files whose `slug: '...'` entries become detail-page URLs in the sitemap. */
const SLUG_SOURCES = [
  { file: './src/content/collections.ts', prefix: '/collections/' },
  { file: './src/content/caseStudies.ts', prefix: '/work/' },
]

/** Emits robots.txt and (when VITE_APP_URL is set) sitemap.xml at build time. */
function seoFiles(siteUrl: string): Plugin {
  return {
    name: 'avyra-seo-files',
    apply: 'build',
    generateBundle() {
      const base = siteUrl.replace(/\/$/, '')
      let robots = 'User-agent: *\nAllow: /\n'

      if (base) {
        const paths = [...STATIC_ROUTES]
        for (const { file, prefix } of SLUG_SOURCES) {
          const source = readFileSync(new URL(file, import.meta.url), 'utf8')
          for (const match of source.matchAll(/^\s*slug:\s*'([^']+)'/gm)) {
            paths.push(`${prefix}${match[1]}`)
          }
        }
        const urls = paths.map((path) => `  <url><loc>${base}${path}</loc></url>`).join('\n')
        const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
        this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: xml })
        robots += `\nSitemap: ${base}/sitemap.xml\n`
      }

      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: robots })
    },
  }
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'VITE_')
  return {
    plugins: [react(), seoFiles(env.VITE_APP_URL ?? '')],
    resolve: {
      alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
    },
    server: {
      port: 5173,
      host: true, // listen on all interfaces so ngrok / other devices can reach it
      strictPort: true,
      // Allow any host (ngrok, LAN devices, etc.) during local development.
      allowedHosts: true,
    },
  }
})
