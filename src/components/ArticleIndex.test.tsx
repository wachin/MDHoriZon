import { fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { readArticle } from '../core/content/article'
import { buildRoutes } from '../core/content/urls'
import { AdSlot } from './AdSlot'
import { resetConsentState, saveConsentChoices } from '../core/consent/consent'
import { ArticleIndex } from './ArticleIndex'

const make = (n: number, date: string, tag = `tag-${n}`) =>
  readArticle({
    path: `ES/Prog/${date}-post-${n}/post-${n}.md`,
    text: `---\ntags:\n  - ${tag}\n---\n# Title ${n}\n\nBody text.\n`,
  })

const titles = (): string[] =>
  [...document.querySelectorAll('.index-card-title')].map(
    (node) => node.textContent ?? '',
  )

afterEach(() => {
  localStorage.clear()
  resetConsentState()
  vi.unstubAllEnvs()
})

describe('the home page', () => {
  it('orders the entries newest first', () => {
    const articles = [
      make(1, '20200101'),
      make(2, '20230101'),
      make(3, '20220101'),
    ]
    render(
      <ArticleIndex
        articles={articles}
        routes={buildRoutes(articles)}
        base="/MDHoriZon/"
      />,
    )

    expect(titles()).toEqual(['Title 2', 'Title 3', 'Title 1'])
  })

  it('shows fifty entries and reveals the next ones with "See more…"', () => {
    const articles = Array.from({ length: 55 }, (_, index) =>
      make(index, `202001${String((index % 28) + 1).padStart(2, '0')}`, 'same'),
    )
    render(
      <ArticleIndex
        articles={articles}
        routes={buildRoutes(articles)}
        base="/MDHoriZon/"
      />,
    )

    expect(titles()).toHaveLength(50)

    fireEvent.click(screen.getByRole('button', { name: /See more/ }))

    expect(titles()).toHaveLength(55)
    expect(screen.queryByRole('button', { name: /See more/ })).toBeNull()
  })

  it('shows forty-five tags and reveals the rest', () => {
    const articles = Array.from({ length: 50 }, (_, index) =>
      make(index, '20200101'),
    )
    render(
      <ArticleIndex
        articles={articles}
        routes={buildRoutes(articles)}
        base="/MDHoriZon/"
      />,
    )

    expect(document.querySelectorAll('.tag-chip')).toHaveLength(45)

    fireEvent.click(screen.getByRole('button', { name: /^See more…$/ }))

    expect(document.querySelectorAll('.tag-chip')).toHaveLength(50)
  })
})

describe('the ad slot', () => {
  it('renders nothing until a slot is configured', () => {
    const { container } = render(<AdSlot />)

    expect(container.innerHTML).toBe('')
  })

  it('treats an empty slot as not configured (the deploy passes an unset variable as "")', () => {
    vi.stubEnv('VITE_ADSENSE_SLOT', '')
    const { container } = render(<AdSlot />)

    expect(container.innerHTML).toBe('')
  })

  it('renders the AdSense unit when the slot is configured and advertising is allowed', () => {
    vi.stubEnv('VITE_ADSENSE_SLOT', '1234567890')
    saveConsentChoices({ ads: true, comments: false })
    const { container } = render(<AdSlot />)
    const unit = container.querySelector('ins.adsbygoogle')

    expect(unit?.getAttribute('data-ad-client')).toBe('ca-pub-4863216121197821')
    expect(unit?.getAttribute('data-ad-slot')).toBe('1234567890')
  })

  it('renders nothing when a slot is configured but advertising was not allowed', () => {
    vi.stubEnv('VITE_ADSENSE_SLOT', '1234567890')
    saveConsentChoices({ ads: false, comments: true })
    const { container } = render(<AdSlot />)

    expect(container.innerHTML).toBe('')
  })
})
