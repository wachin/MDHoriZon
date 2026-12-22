import { afterEach, describe, expect, it } from 'vitest'
import {
  positionOf,
  rememberPosition,
  rememberRead,
  resetReadingState,
  toggleBookmark,
  currentReadingState,
} from './reading-state'

afterEach(() => {
  localStorage.clear()
  resetReadingState()
})

describe('reading state', () => {
  it('remembers where the reader stopped, per article', () => {
    rememberPosition('a', 420)
    rememberPosition('b', 12.6)
    expect(positionOf('a')).toBe(420)
    expect(positionOf('b')).toBe(13)
    expect(positionOf('missing')).toBe(0)
  })

  it('keeps recently read articles, newest first, without duplicates', () => {
    rememberRead('a')
    rememberRead('b')
    rememberRead('a')
    expect(currentReadingState().recent).toEqual(['a', 'b'])
  })

  it('toggles a bookmark on and off', () => {
    toggleBookmark('a')
    expect(currentReadingState().bookmarks).toEqual(['a'])
    toggleBookmark('a')
    expect(currentReadingState().bookmarks).toEqual([])
  })

  it('survives a corrupt store rather than throwing', () => {
    localStorage.setItem('mdhorizon:reading', '{not json')
    resetReadingState()
    expect(currentReadingState().recent).toEqual([])
  })
})
