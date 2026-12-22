import {
  copyFileSync,
  cpSync,
  existsSync,
  readdirSync,
  readFileSync,
  writeFileSync,
} from 'node:fs'
import { join } from 'node:path'
import react from '@vitejs/plugin-react'
import type { Plugin } from 'vite'
import { defineConfig } from 'vitest/config'
import { buildWebAppManifest } from './src/pwa/manifest.ts'
import { buildServiceWorkerSource } from './src/pwa/service-worker-source.ts'
import { buildManifest } from './src/core/content/manifest.ts'
import type { ContentSource } from './src/core/content/article.ts'

// GitHub Pages serves this project from https://wachin.github.io/MDHoriZon/, so production
// assets must be requested relative to that base path. It stays overridable through the
// VITE_BASE environment variable because other targets need different values: the deploy
// workflow passes the base path reported by GitHub Pages (so forks work without editing this
// file), the Capacitor builds (Phase 18) load from a local scheme, and the dev server uses '/'.
const githubPagesBase = '/MDHoriZon/'

/**
 * Normalizes an explicit base path so it always has exactly one trailing slash.
 * `configure-pages` reports `/MDHoriZon` for a project site and `/` for a user site;
 * Vite needs `/MDHoriZon/` and `/` respectively.
 */
function normalizeBase(value: string | undefined): string | undefined {
  const trimmed = value?.trim()
  if (!trimmed) return undefined
  return `${trimmed.replace(/\/+$/, '')}/`
}

/**
 * Publishes what the application needs at build time (Phase 10).
 *
 * Two things the bundle cannot contain on its own:
 *
 * - **The content assets.** The Markdown is imported into the bundle as text, but the images beside it
 *   are files the browser requests by URL — `content/<article folder>/images/…` — so they have to be
 *   copied to the same path the document asks for. Markdown itself is excluded: it is already in the
 *   bundle, and shipping it twice would let the two copies disagree.
 * - **`404.html`.** GitHub Pages has no server rules to rewrite unknown paths, so a real URL like
 *   `/MDHoriZon/es/appimage/20260916-que-es-una-appimage/appimage/` would return the platform's 404
 *   instead of the application. A copy of `index.html` at `404.html` is the standard Pages fallback:
 *   the shell loads, reads the pathname and routes itself (ADR 0011: real paths, never fragments).
 */

/**
 * The content as a virtual module: metadata in the client build, full articles in the SSR build and
 * in dev/tests. Bodies stay out of the client entry and are fetched per article (`bundled.ts`), so a
 * page ships the app plus the metadata, not the 1.3 MB Markdown library (Phase 14, ADR 0016).
 */
function contentManifestPlugin(): Plugin {
  const manifestId = 'virtual:content-manifest'
  const bodiesId = 'virtual:content-bodies'
  let full = false

  const sources = (): ContentSource[] => {
    const walk = (directory: string, prefix: string): ContentSource[] =>
      readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
        const relative = prefix === '' ? entry.name : `${prefix}/${entry.name}`
        const full = join(directory, entry.name)

        if (entry.isDirectory()) return walk(full, relative)
        return entry.name.endsWith('.md')
          ? [{ path: relative, text: readFileSync(full, 'utf8') }]
          : []
      })

    return walk(join(process.cwd(), 'content'), '').sort((left, right) =>
      left.path.localeCompare(right.path),
    )
  }

  return {
    name: 'mdhorizon-content-manifest',
    configResolved(config) {
      full = Boolean(config.build.ssr) || config.command === 'serve'
    },
    resolveId(source) {
      if (source === manifestId) return `\0${manifestId}`
      if (source === bodiesId) return `\0${bodiesId}`
      return null
    },
    load(source) {
      if (source === `\0${manifestId}`) {
        const manifest = buildManifest(sources())

        return `export default ${JSON.stringify(
          full
            ? manifest
            : {
                ...manifest,
                articles: manifest.articles.map((article) => ({
                  ...article,
                  body: '',
                })),
              },
        )}`
      }

      if (source === `\0${bodiesId}`) {
        const bodies: Record<string, string> = {}
        for (const document of sources()) bodies[document.path] = document.text

        return `export const bodies = ${JSON.stringify(bodies)}`
      }

      return null
    },
  }
}

function publishContent(): Plugin {
  let root = process.cwd()
  let outDir = 'dist'
  let ssr = false

  return {
    name: 'mdhorizon-publish-content',
    apply: 'build',
    configResolved(config) {
      root = config.root
      outDir = config.build.outDir
      ssr = Boolean(config.build.ssr)
    },
    closeBundle() {
      // The SSR build only produces the render function; copying content and writing 404.html is the
      // client build's job, and doing it twice would race the prerender that follows.
      if (ssr) return

      const output = join(root, outDir)

      cpSync(join(root, 'content'), join(output, 'content'), {
        recursive: true,
        filter: (source) => !source.endsWith('.md'),
      })

      const index = join(output, 'index.html')

      if (existsSync(index)) copyFileSync(index, join(output, '404.html'))
    },
  }
}

/**
 * The Progressive Web App half of the build (Phase 11): the web app manifest, the service worker,
 * and the `<link>`s that point a browser at them.
 *
 * Both files are generated here because both are facts of one build: the manifest has the deployment
 * base in it, and the worker's cache name and precache list come from the hashed asset names. A version
 * is a fingerprint of those names — any change to the shell changes it, the old caches are dropped on
 * activate, and nothing stale outlives a deploy.
 *
 * The shell precached at install is the HTML, the entry script (which carries the library's text),
 * the stylesheet, the icons, the cover and the manifest. The KaTeX and Mermaid chunks are cached at
 * runtime the first time a page needs them, and content images the first time they are seen; caching
 * the whole image library ahead of time is the offline content library's job (Phase 17).
 */
function pwaPlugin(): Plugin {
  let root = process.cwd()
  let outDir = 'dist'
  let base = '/'
  let ssr = false

  return {
    name: 'mdhorizon-pwa',
    apply: 'build',
    configResolved(config) {
      root = config.root
      outDir = config.build.outDir
      base = config.base.endsWith('/') ? config.base : `${config.base}/`
      ssr = Boolean(config.build.ssr)
    },
    transformIndexHtml() {
      return [
        {
          tag: 'link',
          attrs: { rel: 'manifest', href: `${base}manifest.webmanifest` },
          injectTo: 'head',
        },
        {
          tag: 'link',
          attrs: {
            rel: 'apple-touch-icon',
            href: `${base}icons/apple-touch-icon.png`,
          },
          injectTo: 'head',
        },
        {
          tag: 'meta',
          attrs: {
            name: 'theme-color',
            media: '(prefers-color-scheme: light)',
            content: '#ffffff',
          },
          injectTo: 'head',
        },
        {
          tag: 'meta',
          attrs: {
            name: 'theme-color',
            media: '(prefers-color-scheme: dark)',
            content: '#16171d',
          },
          injectTo: 'head',
        },
      ]
    },
    closeBundle() {
      if (ssr) return

      const output = join(root, outDir)

      writeFileSync(
        join(output, 'manifest.webmanifest'),
        `${JSON.stringify(buildWebAppManifest(base), null, 2)}\n`,
      )

      const entryAssets = readdirSync(join(output, 'assets'))
        .filter((name) => /^index-.*\.(?:js|css)$/.test(name))
        .map((name) => `assets/${name}`)
      const iconAssets = readdirSync(join(output, 'icons')).map(
        (name) => `icons/${name}`,
      )

      const precache = [
        'index.html',
        '404.html',
        ...entryAssets,
        'favicon.svg',
        'icons.svg',
        ...iconAssets,
        'images/default-cover.webp',
        'manifest.webmanifest',
      ].sort()

      let hash = 0x811c9dc5
      for (const path of precache) {
        for (let index = 0; index < path.length; index += 1) {
          hash ^= path.charCodeAt(index)
          hash = Math.imul(hash, 0x01000193) >>> 0
        }
      }
      const version = hash.toString(16).padStart(8, '0')

      writeFileSync(
        join(output, 'sw.js'),
        buildServiceWorkerSource({ version, base, precache }),
      )
    },
  }
}

// `vitest/config` re-exports Vite's `defineConfig` with the `test` block typed, so the test
// runner and the build share one configuration file instead of two that can drift apart.
// https://vite.dev/config/ and https://vitest.dev/config/
export default defineConfig(({ mode }) => ({
  base:
    normalizeBase(process.env.VITE_BASE) ??
    (mode === 'production' ? githubPagesBase : '/'),
  plugins: [react(), contentManifestPlugin(), publishContent(), pwaPlugin()],
  build: {
    // Without this Vite targets the newest widely available browsers and minifies CSS media queries
    // into the modern range form (`(width>=64rem)`). Older Android and iOS WebViews do not understand
    // that form and would skip the whole block, which is how the heading panel would disappear on
    // exactly the devices this project is meant to run on. An explicit target keeps `(min-width: …)`.
    cssTarget: ['chrome87', 'firefox78', 'safari14', 'edge88'],
  },
  test: {
    // jsdom matches the browsers the renderer targets and is what React component tests
    // need. Node-only tests opt out per file with `// @vitest-environment node`.
    environment: 'jsdom',
    include: ['tests/**/*.test.{ts,tsx}', 'src/**/*.test.{ts,tsx}'],
    setupFiles: ['tests/setup.ts'],
    restoreMocks: true,
    // A run that finds no tests is a broken run, not a passing one.
    passWithNoTests: false,
  },
}))
