import { useSyncExternalStore } from 'react'
import {
  currentReadingState,
  subscribeToReadingState,
} from '../core/navigation/reading-state'
import type { ReadingState } from '../core/navigation/reading-state'

export function useReadingState(): ReadingState {
  return useSyncExternalStore(
    subscribeToReadingState,
    currentReadingState,
    () => ({
      positions: {},
      recent: [],
      bookmarks: [],
    }),
  )
}
