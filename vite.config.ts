import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import { tools } from './src/data/tools'
import { toolMeta, pageMeta } from './src/data/seo'
import { legal, LEGAL_DRAFT } from './src/data/legal'

const env = process.env
const SITE = (env.VITE_SITE_URL || (env.VERCEL_PROJECT_PRODUCTION_URL ? 'https://' + env.VERCEL_PROJECT_PRODUCTION_URL : 'https://toolora.example')).replace(/\/$/, '')
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

// Emits sitemap.xml, robots.txt and a static HTML file per route with its own title, description and canonical.
function seo(): Plugin { return { name: 'toolora-seo', apply: 'build',
 generateBundle: { order: 'post', handler(this: any, _: unknown, bundle: Record<string, unknown>) {
  if (SITE.includes('toolora.example')) this.warn('Set VITE_SITE_URL to your real domain before launch (canonical URLs and sitemap use a placeholder).')
  const idx = bundle['index.html'] as { source: string }; const base = String(idx.source)
  const make = (path: string, title: string, desc: string, noindex: boolean) => {
   const url = SITE + (path === '/' ? '/' : path)
   const set = (h: string, re: RegExp, v: string) => h.replace(re, (_m, a) => a + esc(v) + '"')
   let h = base.replace(/<title>.*?<\/title>/, `<title>${esc(title)}</title>`)
   h = set(h, /(<meta name="description" content=")[^"]*"/, desc); h = set(h, /(<meta property="og:title" content=")[^"]*"/, title); h = set(h, /(<meta property="og:description" content=")[^"]*"/, desc)
   return h.replace('</head>', `<link rel="canonical" href="${url}"/><meta property="og:url" content="${url}"/><meta name="robots" content="${noindex ? 'noindex,follow' : 'index,follow'}"/></head>`) }
  const emit = (path: string, h: string) => this.emitFile({ type: 'asset', fileName: path.slice(1) + '/index.html', source: h })
  idx.source = make('/', pageMeta.home.title, pageMeta.home.description, false)
  emit('/tools', make('/tools', pageMeta.tools.title, pageMeta.tools.description, false))
  for (const t of tools) { const m = toolMeta(t); emit('/tools/' + t.slug, make('/tools/' + t.slug, m.title, m.description, !t.implemented)) }
  for (const [k, d] of Object.entries(legal)) emit('/' + k, make('/' + k, `${d.title} | TOOLORA`, d.description, LEGAL_DRAFT))
  const urls = ['/', '/tools', ...tools.filter(t => t.implemented).map(t => '/tools/' + t.slug)]
  this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(u => `  <url><loc>${SITE}${u === '/' ? '/' : u}</loc></url>`).join('\n')}\n</urlset>\n` })
  this.emitFile({ type: 'asset', fileName: 'robots.txt', source: `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n` }) } } } }

export default defineConfig({ plugins: [react(), seo()], define: { __SITE_URL__: JSON.stringify(SITE) } })
