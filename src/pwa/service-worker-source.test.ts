import { describe, expect, it } from 'vitest'
import { buildServiceWorkerSource } from './service-worker-source'

const source = buildServiceWorkerSource({
  version: 'abc12345',
  base: '/MDHoriZon/',
  precache: ['index.html', 'assets/index-x.js'],
})

describe('the generated service worker', () => {
  it('names its caches after the build version', () => {
    expect(source).toContain('const VERSION = "abc12345"')
    expect(source).toContain("'mdhorizon-shell-' + VERSION")
    expect(source).toContain("'mdhorizon-runtime-' + VERSION")
  })

  it('precaches the shell with the base path resolved', () => {
    expect(source).toContain('"/MDHoriZon/index.html"')
    expect(source).toContain('"/MDHoriZon/assets/index-x.js"')
    expect(source).toContain('const SHELL_URL = "/MDHoriZon/index.html"')
  })

  it('takes over immediately and drops the caches of the previous version', () => {
    expect(source).toContain('self.skipWaiting()')
    expect(source).toContain('self.clients.claim()')
    expect(source).toContain('caches.delete(key)')
    // A cache that is neither this shell nor this runtime cache belongs to an older build.
    expect(source).toContain('key !== SHELL_CACHE && key !== RUNTIME_CACHE')
  })

  it('answers navigations with the cached application shell', () => {
    expect(source).toContain("request.mode === 'navigate'")
    expect(source).toContain('caches.match(SHELL_URL)')
  })

  it('leaves a navigation that names a file to the network', () => {
    // Opening /sitemap.xml in a browser is a navigation; answering it with the shell gave the reader
    // "Page not found" instead of the XML.
    expect(source).toContain("if (last.includes('.')) return")
  })

  it('leaves non-GET and cross-origin requests alone', () => {
    expect(source).toContain("request.method !== 'GET'")
    expect(source).toContain('url.origin !== self.location.origin')
  })

  it('answers a navigation with a visible fallback when nothing is cached yet', () => {
    expect(source).toContain(
      'Offline and the application has not been cached yet.',
    )
    expect(source).toContain('status: 503')
  })
})
