import type { ContentSource } from './article'
import type { ContentManifest } from './manifest'
import { buildManifest } from './manifest'

/**
 * The library bundled into the application build (Phase 10, source A).
 *
 * Every Markdown file under `content/` is imported as raw text at build time, so the first source of
 * content needs no server, works offline from the first load, and lets the manifest be built without
 * a network round trip. A web-hosted source (B) can be added beside this without touching the
 * renderer, because all it has to produce is the same `{ path, text }` list.
 *
 * The glob is resolved by Vite at build time; in tests it is resolved by Vitest's transform, so the
 * same code is exercised against the real library rather than a fixture.
 */
const documents = import.meta.glob('../../../content/**/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>

const CONTENT_ROOT = /^\.\.\/\.\.\/\.\.\/content\//

/** Every document, with the path the content model expects: relative to the content root. */
export function bundledSources(): ContentSource[] {
  return Object.entries(documents)
    .map(([file, text]) => ({
      path: file.replace(CONTENT_ROOT, ''),
      text,
    }))
    .sort((left, right) => left.path.localeCompare(right.path))
}

let cached: ContentManifest | undefined

/** The manifest of the bundled library, built once per application run. */
export function loadBundledContent(): ContentManifest {
  cached ??= buildManifest(bundledSources())

  return cached
}
