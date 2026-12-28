import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { SiteTitle } from './SiteTitle'

describe('the site title', () => {
  it('shows the full name in two lines and the initials, with the full name as the label', () => {
    const { container } = render(<SiteTitle base="/MDHoriZon/" />)

    const link = screen.getByRole('link', {
      name: 'PFSLE — Proyecto Facilitar el Software Libre en el Ecuador',
    })

    expect(link.getAttribute('href')).toBe('/MDHoriZon/')
    expect(link.getAttribute('title')).toBe(
      'Proyecto Facilitar el Software Libre en el Ecuador',
    )

    const full = container.querySelector('.site-title-full')

    expect(full?.innerHTML).toContain('<br>')
    expect(full?.textContent?.replace(/\s+/g, ' ')).toBe(
      'Proyecto Facilitar el Software Libre en el Ecuador',
    )
    expect(container.querySelector('.site-title-short')?.textContent).toBe(
      'PFSLE',
    )
  })
})
