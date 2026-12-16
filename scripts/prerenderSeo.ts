import { fileURLToPath } from 'node:url'
import { runnerImport, type Plugin } from 'vite'

// The same shape as PageSeo in src/lib/seo.ts. This script is type-checked apart from the app, so it cannot import it.
type Page = {
  path: string
  title: { en: string }
  description: { en: string }
  noindex?: boolean
  schema?: (base: string) => Record<string, unknown>[]
}
type PageUrl = (path: string, base: string) => string

const escape = (text: string) => text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

function swap(html: string, pattern: RegExp, value: string) {
  if (!pattern.test(html)) throw new Error(`prerender-seo: index.html has nothing matching ${pattern}`)
  return html.replace(pattern, (_match, before: string, after: string) => `${before}${value}${after}`)
}

const content = (attribute: string, name: string) => new RegExp(`(<meta ${attribute}="${name}" content=")[^"]*(")`)

function render(html: string, page: Page, base: string, pageUrl: PageUrl) {
  const title = escape(page.title.en)
  const description = escape(page.description.en)
  const url = pageUrl(page.path, base)
  const schema = JSON.stringify({ '@context': 'https://schema.org', '@graph': page.schema?.(base) ?? [] }).replace(/</g, '\\u003c')

  let out = swap(html, /(<title>)[^<]*(<\/title>)/, title)
  out = swap(out, content('name', 'description'), description)
  out = swap(out, content('name', 'robots'), page.noindex ? 'noindex' : 'index, follow')
  out = swap(out, /(<link rel="canonical" href=")[^"]*(")/, url)
  out = swap(out, content('property', 'og:title'), title)
  out = swap(out, content('property', 'og:description'), description)
  out = swap(out, content('property', 'og:url'), url)
  out = swap(out, content('name', 'twitter:title'), title)
  out = swap(out, content('name', 'twitter:description'), description)
  return swap(out, /(<script type="application\/ld\+json" id="page-schema">)[^<]*(<\/script>)/, schema)
}

/**
 * Writes one HTML file per page (quiz.html, courses/jee.html, 404.html and so on) next to index.html.
 * They all load the same app. Only the title, description, link-preview tags and structured data differ,
 * because WhatsApp, Facebook and similar services read the HTML without running JavaScript.
 */
export function prerenderSeo(): Plugin {
  let base = '/'
  return {
    name: 'prerender-seo',
    apply: 'build',
    enforce: 'post',
    configResolved(config) {
      base = config.base
    },
    async generateBundle(_options, bundle) {
      const index = bundle['index.html']
      if (index?.type !== 'asset') throw new Error('prerender-seo: index.html was not built')
      const load = <T,>(file: string) =>
        runnerImport<T>(fileURLToPath(new URL(`../src/lib/${file}`, import.meta.url)), { configFile: false, logLevel: 'error' })
      const { allPages } = (await load<{ allPages: () => Page[] }>('courseSeo.ts')).module
      const { pageUrl } = (await load<{ pageUrl: PageUrl }>('seo.ts')).module
      const shell = String(index.source)
      for (const page of allPages()) {
        const source = render(shell, page, base, pageUrl)
        if (page.path === '/') index.source = source
        else this.emitFile({ type: 'asset', fileName: `${page.path.slice(1)}.html`, source })
      }
    },
  }
}
