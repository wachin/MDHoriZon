import { createContext } from 'react'

export type HistoryToggle = {
  expanded: boolean
  controlsId: string
  toggle: () => void
}

/** Lets the history excerpt's placeholder link become the real "Leer más" button (Phase 26). */
export const HistoryContext = createContext<HistoryToggle | null>(null)
