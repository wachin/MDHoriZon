/**
 * The reader's own data, kept in this browser and nowhere else: where they stopped, what they have
 * opened, what they bookmarked. Phase 13 says "if useful" for the last two; they are a few lines on
 * top of the same store.
 *
 * A tiny external store over `localStorage`, so React can subscribe through `useSyncExternalStore`
 * and every access is guarded for private mode, a full quota, and a server render with no storage.
 */
export type ReadingState = {
  /** Article id → scroll offset in pixels. */
  positions: Record<string, number>
  /** Most recent first, a few dozen at most. */
  recent: string[]
  bookmarks: string[]
}

const KEY = 'mdhorizon:reading'
const RECENT_LIMIT = 12

const EMPTY: ReadingState = { positions: {}, recent: [], bookmarks: [] }

let cache: ReadingState | undefined
const listeners = new Set<() => void>()

function read(): ReadingState {
  if (typeof localStorage === 'undefined') return EMPTY

  try {
    const parsed: unknown = JSON.parse(localStorage.getItem(KEY) ?? 'null')

    if (typeof parsed !== 'object' || parsed === null) return EMPTY

    const value = parsed as Partial<ReadingState>

    return {
      positions:
        typeof value.positions === 'object' && value.positions !== null
          ? value.positions
          : {},
      recent: Array.isArray(value.recent)
        ? value.recent.filter((id) => typeof id === 'string')
        : [],
      bookmarks: Array.isArray(value.bookmarks)
        ? value.bookmarks.filter((id) => typeof id === 'string')
        : [],
    }
  } catch {
    return EMPTY
  }
}

export function currentReadingState(): ReadingState {
  cache ??= read()
  return cache
}

function write(next: ReadingState): void {
  cache = next

  try {
    localStorage.setItem(KEY, JSON.stringify(next))
  } catch {
    // Private mode or a full quota: the reader keeps reading, the note is just not remembered.
  }

  for (const listener of listeners) listener()
}

export function subscribeToReadingState(listener: () => void): () => void {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

/** Reloads from storage; for tests and for a store that was changed in another tab. */
export function resetReadingState(): void {
  cache = undefined
  for (const listener of listeners) listener()
}

export function rememberPosition(articleId: string, top: number): void {
  const state = currentReadingState()

  write({
    ...state,
    positions: {
      ...state.positions,
      [articleId]: Math.max(0, Math.round(top)),
    },
  })
}

export function positionOf(articleId: string): number {
  return currentReadingState().positions[articleId] ?? 0
}

export function rememberRead(articleId: string): void {
  const state = currentReadingState()
  if (state.recent[0] === articleId) return

  write({
    ...state,
    recent: [articleId, ...state.recent.filter((id) => id !== articleId)].slice(
      0,
      RECENT_LIMIT,
    ),
  })
}

export function toggleBookmark(articleId: string): void {
  const state = currentReadingState()
  const has = state.bookmarks.includes(articleId)

  write({
    ...state,
    bookmarks: has
      ? state.bookmarks.filter((id) => id !== articleId)
      : [articleId, ...state.bookmarks],
  })
}
