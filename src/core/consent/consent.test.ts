import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import {
  CONSENT_MAX_AGE_MS,
  CONSENT_STORAGE_KEY,
  CONSENT_VERSION,
  acceptAllConsent,
  closeConsent,
  currentConsentState,
  openConsent,
  openConsentSettings,
  rejectAllConsent,
  resetConsentState,
  saveConsentChoices,
  showConsentChoice,
  subscribeConsent,
} from './consent'

const DAY = 24 * 60 * 60 * 1000

beforeEach(() => {
  localStorage.clear()
  resetConsentState()
})

afterEach(() => {
  vi.restoreAllMocks()
  resetConsentState()
})

describe('the consent store', () => {
  it('starts with no choice and the first-visit prompt pending', () => {
    expect(currentConsentState()).toEqual({ decision: null, panel: 'auto' })
    expect(localStorage.getItem(CONSENT_STORAGE_KEY)).toBeNull()
  })

  it('accepts everything and remembers the choices with a date', () => {
    acceptAllConsent()

    const { decision, panel } = currentConsentState()

    expect(panel).toBe('none')
    expect(decision).toMatchObject({
      version: CONSENT_VERSION,
      necessary: true,
      ads: true,
      comments: true,
    })
    expect(typeof decision?.decidedAt).toBe('number')
    expect(
      JSON.parse(localStorage.getItem(CONSENT_STORAGE_KEY) ?? 'null'),
    ).toMatchObject({ version: CONSENT_VERSION, ads: true, comments: true })
  })

  it('rejects everything: only necessary storage remains', () => {
    rejectAllConsent()

    expect(currentConsentState().decision).toMatchObject({
      ads: false,
      comments: false,
      necessary: true,
    })
    expect(currentConsentState().panel).toBe('none')
  })

  it('saves one service without the other', () => {
    saveConsentChoices({ ads: false, comments: true })

    expect(currentConsentState().decision).toMatchObject({
      ads: false,
      comments: true,
    })
  })

  it('reopens in settings when a choice exists, and as the first prompt otherwise', () => {
    openConsent()
    expect(currentConsentState().panel).toBe('choice')

    rejectAllConsent()
    openConsent()
    expect(currentConsentState().panel).toBe('settings')
    expect(currentConsentState().decision?.ads).toBe(false)

    openConsentSettings()
    expect(currentConsentState().panel).toBe('settings')

    showConsentChoice()
    expect(currentConsentState().panel).toBe('choice')

    closeConsent()
    expect(currentConsentState().panel).toBe('none')
  })

  it('does not close before a choice exists: the visitor has to choose', () => {
    openConsentSettings()
    closeConsent()

    expect(currentConsentState().panel).toBe('settings')
  })

  it('asks again when the stored choice is older than six months', () => {
    localStorage.setItem(
      CONSENT_STORAGE_KEY,
      JSON.stringify({
        version: CONSENT_VERSION,
        necessary: true,
        ads: true,
        comments: true,
        decidedAt: Date.now() - CONSENT_MAX_AGE_MS - DAY,
      }),
    )
    resetConsentState()

    expect(currentConsentState()).toEqual({ decision: null, panel: 'auto' })
  })

  it('keeps a recent choice', () => {
    localStorage.setItem(
      CONSENT_STORAGE_KEY,
      JSON.stringify({
        version: CONSENT_VERSION,
        necessary: true,
        ads: false,
        comments: true,
        decidedAt: Date.now() - 10 * DAY,
      }),
    )
    resetConsentState()

    expect(currentConsentState().decision).toMatchObject({
      ads: false,
      comments: true,
    })
    expect(currentConsentState().panel).toBe('none')
  })

  it('ignores an old policy version, malformed JSON and odd values', () => {
    for (const raw of [
      JSON.stringify({
        version: CONSENT_VERSION + 1,
        ads: true,
        comments: true,
        decidedAt: Date.now(),
      }),
      '{not json',
      'null',
      JSON.stringify({
        version: CONSENT_VERSION,
        ads: true,
        comments: true,
        decidedAt: Date.now() + 60 * 60 * 1000,
      }),
      JSON.stringify({
        version: CONSENT_VERSION,
        ads: true,
        comments: true,
        decidedAt: 'yesterday',
      }),
    ]) {
      localStorage.setItem(CONSENT_STORAGE_KEY, raw)
      resetConsentState()

      expect(currentConsentState()).toEqual({ decision: null, panel: 'auto' })
    }
  })

  it('treats any value other than true as a refusal', () => {
    localStorage.setItem(
      CONSENT_STORAGE_KEY,
      JSON.stringify({
        version: CONSENT_VERSION,
        ads: 'yes',
        comments: 1,
        decidedAt: Date.now(),
      }),
    )
    resetConsentState()

    expect(currentConsentState().decision).toMatchObject({
      ads: false,
      comments: false,
    })
  })

  it('holds the choice for this page view when storage is blocked', () => {
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('storage blocked')
    })
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new Error('storage blocked')
    })

    acceptAllConsent()

    expect(currentConsentState().decision).toMatchObject({
      ads: true,
      comments: true,
    })
    expect(currentConsentState().panel).toBe('none')
  })

  it('notifies subscribers and stops after they unsubscribe', () => {
    const listener = vi.fn()
    const unsubscribe = subscribeConsent(listener)

    acceptAllConsent()
    expect(listener).toHaveBeenCalledTimes(1)

    openConsent()
    expect(listener).toHaveBeenCalledTimes(2)

    unsubscribe()
    rejectAllConsent()
    expect(listener).toHaveBeenCalledTimes(2)
  })
})
