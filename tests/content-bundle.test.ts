// @vitest-environment node
//
// Phase 10 against the real library: the bundled loader, the content version and the route table.
import { readdirSync, readFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import { loadBundledContent } from '../src/core/content/bundled'
import { contentVersion } from '../src/core/content/manifest'
import {
  articleHref,
  buildRoutes,
  resolveRoute,
} from '../src/core/content/urls'

const contentRoot = join(resolve(import.meta.dirname, '..'), 'content')

const markdownFiles = (directory: string, prefix = ''): string[] =>
  readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const relative = prefix === '' ? entry.name : `${prefix}/${entry.name}`
    const full = join(directory, entry.name)

    return entry.isDirectory()
      ? markdownFiles(full, relative)
      : entry.name.endsWith('.md')
        ? [relative]
        : []
  })

const readSources = () =>
  markdownFiles(contentRoot).map((path) => ({
    path,
    text: readFileSync(join(contentRoot, path), 'utf8'),
  }))

const markdownCount = (directory: string): number =>
  readdirSync(directory, { withFileTypes: true }).reduce((total, entry) => {
    const path = join(directory, entry.name)

    if (entry.isDirectory()) return total + markdownCount(path)

    return total + (entry.name.endsWith('.md') ? 1 : 0)
  }, 0)

describe('the bundled content', () => {
  it('bundles every Markdown document in content/, none missing', () => {
    const sources = readSources()

    expect(sources.length).toBe(markdownCount(contentRoot))
    expect(sources.length).toBeGreaterThan(100)
    // Paths are relative to the content root — the shape the content model expects.
    expect(sources.every((source) => !source.path.startsWith('/'))).toBe(true)
    expect(sources.some((source) => source.path.startsWith('content/'))).toBe(
      false,
    )
  })

  it('builds a manifest with a stable, content-addressed version', () => {
    const manifest = loadBundledContent()

    expect(manifest.version).toMatch(/^[0-9a-f]{8}$/)
    // Same documents, same version — order in the input does not matter.
    expect(manifest.version).toBe(contentVersion(readSources()))
    expect(contentVersion([...readSources()].reverse())).toBe(manifest.version)
  })

  it('changes the version when a document changes', () => {
    const sources = readSources()
    const original = contentVersion(sources)
    const changed = sources.map((source, index) =>
      index === 0 ? { ...source, text: `${source.text}\nExtra.` } : source,
    )

    expect(contentVersion(changed)).not.toBe(original)
  })

  it('gives every published article a unique route that resolves back to it', () => {
    const manifest = loadBundledContent()
    const routes = buildRoutes(manifest.articles)
    const paths = [...routes.pathOf.values()]

    expect(new Set(paths).size).toBe(manifest.articles.length)

    for (const article of manifest.articles) {
      const href = articleHref(routes, article, '/MDHoriZon/')
      const pathname = href.slice('/MDHoriZon/'.length)
      const resolved = resolveRoute(`/${pathname}`, '/', routes)

      expect(resolved.kind, article.path).toBe('article')
      if (resolved.kind === 'article') {
        expect(resolved.article.id, article.path).toBe(article.id)
      }
    }
  })
})
