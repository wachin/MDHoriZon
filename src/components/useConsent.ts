import { useSyncExternalStore } from 'react'
import {
  SERVER_CONSENT_STATE,
  currentConsentState,
  subscribeConsent,
} from '../core/consent/consent'
import type { ConsentState } from '../core/consent/consent'

/**
 * The visitor's consent, read through `useSyncExternalStore` with a server snapshot that asks for
 * nothing: the prerendered HTML never contains the banner nor any third-party script.
 */
export function useConsent(): ConsentState {
  return useSyncExternalStore(
    subscribeConsent,
    currentConsentState,
    () => SERVER_CONSENT_STATE,
  )
}
