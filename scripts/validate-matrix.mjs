#!/usr/bin/env node
// Phase 16 — the cross-platform validation matrix, for the columns that can be checked on this
// machine: Desktop Web, Mobile Web and Offline. Android and iOS need a device/emulator (Phases 18–20).
//
// Usage (requires a Chrome/Chromium with remote debugging and the built site served):
//   npm run build
//   npx vite preview --port 4173 --strictPort &
//   google-chrome --headless=new --remote-debugging-port=9222 --remote-allow-origins='*' about:blank &
//   node scripts/validate-matrix.mjs
//
// The copy button is checked for its visible state; in headless Chromium the clipboard is unavailable,
// so the component's own fallback (code selected + a status message) is what appears. The copy action
// itself is covered by src/components/CodeBlock.test.tsx with a mocked clipboard.
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))
const BASE = 'http://localhost:4173/MDHoriZon'
const A =
  '/es/marktext/20260920-marktext-editor-markdown-en-linux-y-android/marktext/'
const B = '/es/vnote/20250812-vnote-markdown/vnote-best-v2/'
const t = (await (await fetch('http://127.0.0.1:9222/json')).json()).find(
  (x) => x.type === 'page',
)
const ws = new WebSocket(t.webSocketDebuggerUrl)
let n = 0
const p = new Map()
ws.onmessage = (e) => {
  const m = JSON.parse(e.data)
  if (m.id && p.has(m.id)) {
    p.get(m.id)(m)
    p.delete(m.id)
  }
}
await new Promise((r) => (ws.onopen = r))
const send = (method, params = {}) =>
  new Promise((res) => {
    const id = ++n
    p.set(id, res)
    ws.send(JSON.stringify({ id, method, params }))
  })
const js = async (e) =>
  (
    await send('Runtime.evaluate', {
      expression: e,
      awaitPromise: true,
      returnByValue: true,
    })
  ).result?.result?.value
await send('Page.enable')
await send('Runtime.enable')
await send('Network.enable')
const go = async (path) => {
  await send('Page.navigate', { url: BASE + path })
  await sleep(2600)
}
const platform = async (name, width, height, mobile) => {
  await send('Emulation.setDeviceMetricsOverride', {
    width,
    height,
    deviceScaleFactor: mobile ? 2 : 1,
    mobile,
  })
  await go(A)
  const r = {}
  r.markdown = await js(
    `!!document.querySelector('.markdown-body h1') && document.querySelectorAll('.markdown-body p').length > 3`,
  )
  r.table = await js(
    `document.querySelectorAll('table th[scope="col"]').length > 0`,
  )
  r.wideTable = await js(
    `(() => { const e = document.querySelector('.markdown-table-scroll'); if (!e) return 'none'; const s = getComputedStyle(e); return e.getAttribute('role') === 'region' && e.tabIndex === 0 && (s.overflowX === 'auto' || s.overflowX === 'scroll') })()`,
  )
  r.code = await js(`!!document.querySelector('pre code')`)
  await js(
    `(() => { const b = [...document.querySelectorAll('button')].find((x) => /copy/i.test(x.getAttribute('aria-label') || '')); if (b) b.click(); return !!b })()`,
  )
  await sleep(500)
  r.copy = await js(
    `[...document.querySelectorAll('button')].some((x) => /copied/i.test((x.getAttribute('aria-label') || '') + (x.textContent || '')))`,
  )
  r.images = await js(
    `(() => { const i = [...document.querySelectorAll('.markdown-body img')]; const b = i.filter((x) => !(x.complete && x.naturalWidth > 0)).map((x) => x.getAttribute('src')); return { total: i.length, broken: b.length, sample: b.slice(0,2) } })()`,
  )
  r.security = await js(
    `[...document.querySelectorAll('.markdown-body a')].every((a) => !/^javascript:/i.test(a.getAttribute('href') || '')) && document.querySelectorAll('.markdown-body script').length === 0 && [...document.querySelectorAll('.markdown-body a[target="_blank"]')].every((a) => /noopener/.test(a.rel))`,
  )
  r.theme = await js(
    `(async () => { const v = () => getComputedStyle(document.documentElement).getPropertyValue('--background').trim(); const t0 = document.documentElement.getAttribute('data-theme'); const c0 = v(); document.querySelector('.theme-toggle')?.click(); await new Promise((r) => setTimeout(r, 300)); const t1 = document.documentElement.getAttribute('data-theme'); const c1 = v(); document.querySelector('.theme-toggle')?.click(); await new Promise((r) => setTimeout(r, 200)); return t0 !== t1 && c0 !== c1 })()`,
  )
  r.overflow = await js(
    `document.documentElement.scrollWidth <= window.innerWidth + 1`,
  )
  await go(B)
  r.gfm = await js(
    `[...document.querySelectorAll('.markdown-body a')].some((a) => /^https?:/.test(a.href) && a.textContent.trim() === a.href)`,
  )
  await go('/')
  await js(`document.querySelector('.index a[href*="/es/"]')?.click()`)
  await sleep(2500)
  r.navigation = await js(
    `location.pathname !== '/MDHoriZon/' && !!document.querySelector('.markdown-body h1')`,
  )
  await js(`history.back()`)
  await sleep(1500)
  r.backButton = await js(`location.pathname === '/MDHoriZon/'`)
  console.log(name, JSON.stringify(r))
}
await platform('Desktop Web', 1280, 900, false)
await platform('Mobile Web', 390, 844, true)
// Offline: visit the article online so the worker caches what it needs, then cut the network and reload.
await send('Emulation.setDeviceMetricsOverride', {
  width: 1280,
  height: 900,
  deviceScaleFactor: 1,
  mobile: false,
})
await go(A)
await js(`navigator.serviceWorker.ready.then(() => true)`)
await sleep(2000)
await send('Network.emulateNetworkConditions', {
  offline: true,
  latency: 0,
  downloadThroughput: 0,
  uploadThroughput: 0,
})
await send('Page.reload')
await sleep(2600)
const offArticle = await js(
  `!!document.querySelector('.markdown-body h1') && document.querySelectorAll('.markdown-body p').length > 3 && window.navigator.onLine === false`,
)
await go('/')
const offIndex = await js(`document.querySelectorAll('.index a').length > 50`)
await send('Network.emulateNetworkConditions', {
  offline: false,
  latency: 0,
  downloadThroughput: -1,
  uploadThroughput: -1,
})
console.log(
  'Offline',
  JSON.stringify({ offlineArticle: offArticle, offlineIndex: offIndex }),
)
process.exit(0)
