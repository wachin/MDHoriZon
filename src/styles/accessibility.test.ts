// @vitest-environment node
//
// Three rules a stylesheet must carry for Phase 15, checked so a later edit cannot quietly drop them.
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'

const css = readFileSync(
  resolve(import.meta.dirname, '..', 'index.css'),
  'utf8',
)

describe('the accessibility rules of the stylesheet', () => {
  it('leaves the skip link off-screen until it is focused', () => {
    expect(css).toMatch(/\.skip-link\s*\{/)
    expect(css).toMatch(/\.skip-link:focus-visible\s*\{/)
  })

  it('has a focus ring that applies to everything without its own rule', () => {
    expect(css).toMatch(/\n:focus-visible\s*\{/)
  })

  it('respects prefers-reduced-motion', () => {
    expect(css).toContain('@media (prefers-reduced-motion: reduce)')
  })
})
