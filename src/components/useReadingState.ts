import { useSyncExternalStore } from 'react'
import {
  currentReadingState,
  subscribeToReadingState,
} from '../core/navigation/reading-state'
import type { ReadingState } from '../core/navigation/reading-state'

/** One cached empty state for the server/hydration snapshot: a fresh object per call would make
 * `useSyncExternalStore` render in a loop. */
const EMPTY_READING: ReadingState = { positions: {}, recent: [], bookmarks: [] }

export function useReadingState(): ReadingState {
  return useSyncExternalStore(
    subscribeToReadingState,
    currentReadingState,
    () => EMPTY_READING,
  )
}
