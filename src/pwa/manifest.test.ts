import { describe, expect, it } from 'vitest'
import { buildWebAppManifest } from './manifest'

describe('the web app manifest', () => {
  it('is installable: a name, a start URL, a scope, a display mode and icons', () => {
    const manifest = buildWebAppManifest('/MDHoriZon/')

    expect(manifest.name).toBe('MDHoriZon')
    expect(manifest.short_name).toBe('MDHoriZon')
    expect(manifest.display).toBe('standalone')
    expect(manifest.start_url).toBe('/MDHoriZon/')
    expect(manifest.scope).toBe('/MDHoriZon/')
    expect(manifest.icons.map((icon) => icon.sizes)).toEqual([
      '192x192',
      '512x512',
      '512x512',
    ])
    expect(manifest.icons.some((icon) => icon.purpose === 'maskable')).toBe(
      true,
    )
  })

  it('puts the deployment base in front of every URL, because it cannot be relative', () => {
    for (const icon of buildWebAppManifest('/repo/').icons) {
      expect(icon.src.startsWith('/repo/icons/')).toBe(true)
    }
  })

  it('works from the root too', () => {
    expect(buildWebAppManifest('/').start_url).toBe('/')
    expect(buildWebAppManifest('/').icons[0].src).toBe('/icons/icon-192.png')
  })

  it('states the page colours itself: a manifest cannot read CSS variables', () => {
    const manifest = buildWebAppManifest('/')

    expect(manifest.background_color).toMatch(/^#[0-9a-f]{6}$/)
    expect(manifest.theme_color).toMatch(/^#[0-9a-f]{6}$/)
  })
})
