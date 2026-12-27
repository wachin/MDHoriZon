import { describe, expect, it } from 'vitest'
import { demoteLead, splitHistory } from './history'

describe('the history split', () => {
  it('splits the excerpt from the rest at the marker', () => {
    const { lead, rest } = splitHistory(
      '# Title\n\nLead.\n\n<!-- leer-mas -->\n\nRest.\n',
    )

    expect(lead).toBe('# Title\n\nLead.')
    expect(rest).toBe('Rest.')
  })

  it('keeps the whole body as the excerpt when there is no marker', () => {
    expect(splitHistory('# Title\n\nBody.')).toEqual({
      lead: '# Title\n\nBody.',
      rest: '',
    })
  })

  it('demotes only the leading heading to h2', () => {
    expect(demoteLead('# Title\n\n# Another')).toBe('## Title\n\n# Another')
    expect(demoteLead('Text')).toBe('Text')
  })
})
