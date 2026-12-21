import { act, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { THEME_STORAGE_KEY } from '../core/theme/preference'
import {
  initialiseTheme,
  resetThemeStore,
  setThemePreference,
} from '../core/theme/store'
import { ThemeSwitcher } from './ThemeSwitcher'

/**
 * The theme control. What matters is that the choice reaches the document — the attribute the
 * stylesheet keys off — that the icon says what a click will do, and that the choice survives a
 * reload.
 */

/** A system that always says light, so a failure cannot be blamed on the environment. */
function stubLightSystem(): void {
  vi.stubGlobal(
    'matchMedia',
    vi.fn(() => ({
      matches: false,
      media: '(prefers-color-scheme: dark)',
      addEventListener: () => undefined,
      removeEventListener: () => undefined,
    })),
  )
}

afterEach(() => {
  resetThemeStore()
  vi.unstubAllGlobals()
  localStorage.clear()
  delete document.documentElement.dataset.theme
})

describe('the theme toggle', () => {
  it('is one button, named by what clicking it will do', () => {
    stubLightSystem()
    initialiseTheme()
    render(<ThemeSwitcher />)

    // On a light page the moon is offered: the icon is the mode you are going to get.
    expect(
      screen.getByRole('button', { name: 'Switch to dark theme' }),
    ).toBeDefined()
    expect(document.querySelector('[data-icon="moon"]')).not.toBeNull()
  })

  it('shows the sun in a dark theme', () => {
    stubLightSystem()
    localStorage.setItem(THEME_STORAGE_KEY, 'dark')
    initialiseTheme()
    render(<ThemeSwitcher />)

    expect(
      screen.getByRole('button', { name: 'Switch to light theme' }),
    ).toBeDefined()
    expect(document.querySelector('[data-icon="sun"]')).not.toBeNull()
  })

  it('applies the theme it switches to, and remembers it', () => {
    stubLightSystem()
    initialiseTheme()
    render(<ThemeSwitcher />)

    fireEvent.click(
      screen.getByRole('button', { name: 'Switch to dark theme' }),
    )

    expect(document.documentElement.dataset.theme).toBe('dark')
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBe('dark')

    // And back: one button, two states.
    fireEvent.click(
      screen.getByRole('button', { name: 'Switch to light theme' }),
    )

    expect(document.documentElement.dataset.theme).toBe('light')
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBe('light')
  })

  it('follows the system until the reader clicks, then keeps the choice', () => {
    stubLightSystem()
    initialiseTheme()
    render(<ThemeSwitcher />)

    // A first visit is still `system`, so the OS decides and the moon is offered.
    expect(document.documentElement.dataset.theme).toBe('light')
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBeNull()

    fireEvent.click(
      screen.getByRole('button', { name: 'Switch to dark theme' }),
    )

    // The click makes the choice explicit.
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBe('dark')
  })

  it('keeps the icon in step when the theme changes from outside', () => {
    // The store is a module singleton, so another part of the app can change the theme too; the
    // control must follow rather than show a stale icon.
    stubLightSystem()
    initialiseTheme()
    render(<ThemeSwitcher />)

    // A state change from outside React has to be flushed before it can be asserted.
    act(() => setThemePreference('dark'))

    expect(document.querySelector('[data-icon="sun"]')).not.toBeNull()
    expect(
      screen.getByRole('button', { name: 'Switch to light theme' }),
    ).toBeDefined()
  })
})
