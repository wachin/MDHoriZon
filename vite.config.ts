import { copyFileSync, cpSync, existsSync } from 'node:fs'
import { join } from 'node:path'
import react from '@vitejs/plugin-react'
import type { Plugin } from 'vite'
import { defineConfig } from 'vitest/config'

// GitHub Pages serves this project from https://wachin.github.io/MDHoriZon/, so production
// assets must be requested relative to that base path. It stays overridable through the
// VITE_BASE environment variable because other targets need different values: the deploy
// workflow passes the base path reported by GitHub Pages (so forks work without editing this
// file), the Capacitor builds (Phase 14) load from a local scheme, and the dev server uses '/'.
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
function publishContent(): Plugin {
  let root = process.cwd()
  let outDir = 'dist'

  return {
    name: 'mdhorizon-publish-content',
    apply: 'build',
    configResolved(config) {
      root = config.root
      outDir = config.build.outDir
    },
    closeBundle() {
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

// `vitest/config` re-exports Vite's `defineConfig` with the `test` block typed, so the test
// runner and the build share one configuration file instead of two that can drift apart.
// https://vite.dev/config/ and https://vitest.dev/config/
export default defineConfig(({ mode }) => ({
  base:
    normalizeBase(process.env.VITE_BASE) ??
    (mode === 'production' ? githubPagesBase : '/'),
  plugins: [react(), publishContent()],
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
