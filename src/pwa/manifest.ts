/**
 * The web app manifest: what makes the site installable, and what an installed window shows.
 *
 * Generated at build time with the deployment's base path in it, because a manifest written for `/`
 * would launch at the wrong address on GitHub Pages (`/MDHoriZon/`), and a manifest cannot read CSS
 * variables — the colours here are the two values the page is painted with in each scheme.
 */

export type ManifestIcon = {
  src: string
  sizes: string
  type: string
  purpose?: 'any' | 'maskable'
}

export type WebAppManifest = {
  name: string
  short_name: string
  description: string
  start_url: string
  scope: string
  display: 'standalone'
  background_color: string
  theme_color: string
  icons: ManifestIcon[]
}

export const APP_NAME = 'MDHoriZon'

/** The palette values a manifest needs, stated where they are allowed: a manifest cannot use variables. */
export const MANIFEST_COLOURS = {
  light: { background: '#ffffff', theme: '#ffffff' },
  dark: { background: '#16171d', theme: '#16171d' },
} as const

export function buildWebAppManifest(base: string): WebAppManifest {
  const at = (path: string): string => `${base}${path}`

  return {
    name: APP_NAME,
    short_name: APP_NAME,
    description:
      'A Markdown reading library: tutorials on Linux, software and AI, read the same way on the web and in WebView.',
    start_url: base,
    scope: base,
    display: 'standalone',
    background_color: MANIFEST_COLOURS.light.background,
    theme_color: MANIFEST_COLOURS.light.theme,
    icons: [
      {
        src: at('icons/icon-192.png'),
        sizes: '192x192',
        type: 'image/png',
        purpose: 'any',
      },
      {
        src: at('icons/icon-512.png'),
        sizes: '512x512',
        type: 'image/png',
        purpose: 'any',
      },
      {
        src: at('icons/icon-maskable-512.png'),
        sizes: '512x512',
        type: 'image/png',
        purpose: 'maskable',
      },
    ],
  }
}
