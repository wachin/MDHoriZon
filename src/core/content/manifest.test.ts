// @vitest-environment node
import { describe, expect, it } from 'vitest'
import { readArticle } from './article'
import type { Article } from './article'
import {
  buildManifest,
  buildSectionTree,
  buildTagIndex,
  readNavigation,
  sortArticles,
} from './manifest'
import { matchedLines, searchArticles, selectLines } from './search'

/**
 * The manifest: one deterministic order, the groupings an index needs, and the navigation derived from
 * that order. Search lives here too because it is the same data, queried.
 */

const source = (path: string, text = '# Title\n') => ({ path, text })

const article = (path: string, frontmatter = ''): Article =>
  readArticle({
    path,
    text:
      frontmatter === ''
        ? '# Title\n'
        : `---\n${frontmatter}\n---\n\n# Title\n`,
  })

describe('building the manifest', () => {
  it('indexes every document and keeps its issues, attributed to the file', () => {
    const manifest = buildManifest([
      source('ES/Go/20260101-x/uno.md', '---\ntag: typo\n---\n\n# Uno\n'),
      source('ES/Go/20260101-x/dos.md', '# Dos\n'),
    ])

    expect(manifest.articles).toHaveLength(2)
    expect(manifest.issues).toHaveLength(1)
    expect(manifest.issues[0].source).toBe('ES/Go/20260101-x/uno.md')
    expect(manifest.issues[0].field).toBe('tag')
  })

  it('leaves drafts out unless they are asked for', () => {
    const sources = [
      source('a.md', '---\ndraft: true\n---\n\n# Borrador\n'),
      source('b.md', '# Publicado\n'),
    ]

    expect(buildManifest(sources).articles.map((a) => a.title)).toEqual([
      'Publicado',
    ])
    expect(
      buildManifest(sources, { includeDrafts: true }).articles.map(
        (a) => a.title,
      ),
    ).toEqual(['Borrador', 'Publicado'])
  })

  it('reports two documents that would share an id', () => {
    const manifest = buildManifest([
      source('ES/Go/x/uno.md', '# Uno\n'),
      source('/ES/Go/x/uno.md', '# Uno otra vez\n'),
    ])

    expect(manifest.issues.some((issue) => issue.severity === 'error')).toBe(
      true,
    )
    expect(manifest.issues.at(-1)?.message).toMatch(/share the id/)
  })

  it('orders by hand first, then newest, then title', () => {
    const ordered = sortArticles([
      article('ES/Go/20260101-x/sin-orden.md'),
      article('ES/Go/20260101-x/tercero.md', 'order: 3'),
      article('ES/Go/20260101-x/primero.md', 'order: 1'),
    ])

    expect(ordered.map((a) => a.id.split('/').pop())).toEqual([
      'primero',
      'tercero',
      'sin-orden',
    ])
  })

  it('orders by date, newest first, when there is no hand order', () => {
    const ordered = sortArticles([
      article('ES/Go/20200101-viejo/x.md'),
      article('ES/Go/20260101-nuevo/x.md'),
      article('ES/Go/20230101-medio/x.md'),
    ])

    expect(ordered.map((a) => a.date)).toEqual([
      '2026-01-01',
      '2023-01-01',
      '2020-01-01',
    ])
  })

  it('is fully determined even when two articles agree on everything', () => {
    const ordered = sortArticles([
      article('ES/Go/20260101-x/b.md'),
      article('ES/Go/20260101-x/a.md'),
    ])

    expect(ordered.map((a) => a.id.split('/').pop())).toEqual(['a', 'b'])
  })
})

describe('grouping', () => {
  const articles = [
    article('ES/Go/20260101-uno/uno.md', 'tags: [linux, go]'),
    article('ES/Go/20260102-dos/dos.md', 'tags: [linux]'),
    article('ES/AppImage/20260103-tres/tres.md', 'tags: [linux]'),
    article('EN/Go/20260104-four/four.md', 'tags: [Linux]'),
  ]

  it('counts every tag once, most used first', () => {
    const index = buildTagIndex(articles)

    expect(index[0]).toMatchObject({ tag: 'linux' })
    expect(index[0].articles).toHaveLength(4)
    expect(index[1]).toMatchObject({ tag: 'go' })
  })

  it('nests articles by the folders they live in', () => {
    const tree = buildSectionTree(articles)

    expect(tree.map((node) => node.name)).toEqual(['EN', 'ES'])
    const es = tree[1]

    expect(es.children.map((node) => node.name)).toEqual(['AppImage', 'Go'])
    expect(es.children[1].articles).toHaveLength(2)
    expect(es.children[1].path).toBe('ES/Go')
  })

  it('keeps a section that only exists to hold its children', () => {
    // `Inteligencia-Artificial` holds AI programs, not articles directly.
    const tree = buildSectionTree([
      article('ES/Inteligencia-Artificial/DeepSeek/20260831-x/uno.md'),
    ])
    const artificial = tree[0].children[0]

    expect(artificial.articles).toEqual([])
    expect(artificial.children[0].name).toBe('DeepSeek')
  })
})

describe('previous and next', () => {
  it('follows the manifest order', () => {
    const articles = ['a', 'b', 'c'].map((name) =>
      article(`ES/Go/20260101-x/${name}.md`),
    )
    const navigation = readNavigation(articles)

    expect(navigation[0]).toEqual({
      id: articles[0].id,
      previous: null,
      next: { id: articles[1].id, title: articles[1].title },
    })
    expect(navigation[1].previous?.id).toBe(articles[0].id)
    expect(navigation[2].next).toBeNull()
  })

  it('is empty for an empty library', () => {
    expect(readNavigation([])).toEqual([])
  })
})

describe('search', () => {
  const library = [
    article(
      'ES/AppImage/20260916-Que-es-una-AppImage/AppImage.md',
      'tags: [linux]',
    ),
    article(
      'ES/Audacity/20251225-normalizar/Normalizar-audio.md',
      'tags: [audio]',
    ),
    article(
      'ES/Firefox/20200617-Idiomas/Firefox-lang.md',
      'description: Guía de idiomas',
    ),
  ].map((entry, index) => ({
    ...entry,
    title: ['Qué es una AppImage', 'Normalizar audio', 'Firefox idiomas'][
      index
    ],
  }))

  it('finds an article by a word in its title', () => {
    const results = searchArticles(library, 'appimage')

    expect(results).toHaveLength(1)
    expect(results[0].article.title).toBe('Qué es una AppImage')
    expect(results[0].matchedIn).toContain('title')
  })

  it('ignores accents and case, because a Spanish library is typed both ways', () => {
    expect(searchArticles(library, 'gua')).toHaveLength(0)
    expect(searchArticles(library, 'GUÍA')[0].article.title).toBe(
      'Firefox idiomas',
    )
  })

  it('finds by tag', () => {
    expect(searchArticles(library, 'audio')[0].article.title).toBe(
      'Normalizar audio',
    )
  })

  it('requires every word, so a longer query narrows', () => {
    expect(searchArticles(library, 'firefox')).toHaveLength(1)
    expect(searchArticles(library, 'firefox idiomas')).toHaveLength(1)
    expect(searchArticles(library, 'firefox audacity')).toHaveLength(0)
  })

  it('ranks a title match above a body match', () => {
    const body = readArticle({
      path: 'ES/Go/x/otro.md',
      text: '# Otro\n\nAquí se habla de AppImage de pasada.\n',
    })
    const results = searchArticles([...library, body], 'appimage')

    expect(results[0].article.title).toBe('Qué es una AppImage')
    expect(results[1].article.title).toBe('Otro')
  })

  it('breaks the counts down per word: occurrences in the text, and tags containing it', () => {
    // H1 (the title, once) + description + four in the body = 6 in the text; one tag contains it.
    const entry = readArticle({
      path: 'ES/Texto/20260101-hunspell/hunspell.md',
      text: '---\ntags:\n  - hunspell\n  - linux\ndescription: Hunspell\n---\n\n# Hunspell\n\nHunspell ... hunspell ... HUNSPELL ... hunspell.\n',
    })

    expect(searchArticles([entry], 'hunspell')[0].wordCounts).toEqual([
      { word: 'hunspell', text: 6, tags: 1 },
    ])
  })

  it('shows every searched word in the order typed, with its own text and tag counts', () => {
    const entry = readArticle({
      path: 'ES/Texto/20260101-tags/tags.md',
      text: '---\ntags:\n  - hunspell\n  - diccionario\n  - diseño gráfico\n---\n\n# Entrada\n\nhunspell aparece aquí.\n',
    })

    expect(
      searchArticles([entry], 'Hunspell DICCIONARIO diseño')[0].wordCounts,
    ).toEqual([
      { word: 'Hunspell', text: 1, tags: 1 },
      { word: 'DICCIONARIO', text: 0, tags: 1 },
      { word: 'diseño', text: 0, tags: 1 },
    ])
  })

  it('reports tag (0) when no tag contains the word, and counts every tag that does', () => {
    const entry = readArticle({
      path: 'ES/Texto/20260101-linux/linux.md',
      text: '---\ntags:\n  - linux\n  - linux mint\n  - debian\n---\n\n# Entrada\n\nlinux en el texto.\n',
    })

    expect(searchArticles([entry], 'linux')[0].wordCounts).toEqual([
      { word: 'linux', text: 1, tags: 2 },
    ])

    const plain = readArticle({
      path: 'ES/Texto/20260101-plain/plain.md',
      text: '# Entrada\n\notra palabra.\n',
    })

    expect(searchArticles([plain], 'palabra')[0].wordCounts).toEqual([
      { word: 'palabra', text: 1, tags: 0 },
    ])
  })

  it('counts a title that is not in the body (the title comes from the file name)', () => {
    // No H1: the title comes from the file name, so it is added to the text count.
    const entry = readArticle({
      path: 'ES/Texto/20260101-hunspell/hunspell.md',
      text: 'Texto con hunspell y Hunspell.\n',
    })

    expect(searchArticles([entry], 'hunspell')[0].wordCounts).toEqual([
      { word: 'hunspell', text: 3, tags: 0 },
    ])
  })

  it('ignores accents and case when counting, and keeps the typed word for the label', () => {
    const entry = readArticle({
      path: 'ES/Texto/20260101-guia/guia.md',
      text: '# Guía\n\nGuia GUÍA guía.\n',
    })

    // The H1 counts once (as the title), plus the three in the body.
    expect(searchArticles([entry], 'GUÍA')[0].wordCounts).toEqual([
      { word: 'GUÍA', text: 4, tags: 0 },
    ])
  })

  it('lists a repeated query word only once', () => {
    const entry = readArticle({
      path: 'ES/Texto/20260101-linux/linux.md',
      text: '# Linux\n\nlinux linux.\n',
    })

    expect(searchArticles([entry], 'linux linux')[0].wordCounts).toEqual(
      searchArticles([entry], 'linux')[0].wordCounts,
    )
  })

  it('does not list tag: filters as words, and lists nothing on a tag-only query', () => {
    expect(searchArticles(library, 'tag:linux')[0].wordCounts).toEqual([])
    expect(searchArticles(library, 'tag:linux appimage')[0].wordCounts).toEqual(
      [{ word: 'appimage', text: 1, tags: 0 }],
    )
  })

  it('counts inside longer words, as the search matches them', () => {
    const entry = readArticle({
      path: 'ES/Texto/20260101-appimage/appimage.md',
      text: '# AppImage\n\nUna AppImage.\n',
    })

    expect(searchArticles([entry], 'app')[0].wordCounts).toEqual([
      { word: 'app', text: 2, tags: 0 },
    ])
    expect(searchArticles([entry], 'image')[0].wordCounts).toEqual([
      { word: 'image', text: 2, tags: 0 },
    ])
  })

  it('reads, matches and counts readable text, not URLs or Markdown marks', () => {
    const entry = readArticle({
      path: 'ES/Texto/20260101-hunspell/hunspell.md',
      text: '---\ntags:\n  - varios\n---\n\n# Hunspell\n\n**Hunspell** usa el [diccionario](https://ejemplo/diccionario/hunspell) y el paquete `hunspell-es`.\n\n![hunspell](https://ejemplo/hunspell.png)\n\n```bash\nsudo apt install hunspell-es\n```\n\n- **hunspell-es** (Español)\n\nhttps://ejemplo/hunspell\n\nFuente: https://ejemplo/hunspell aquí.\n',
    })

    // Title once + two in the prose + the code line + the list line. The link URL, the image target,
    // the URL-only line and the bare URL (and its path) are not readable text; the `Fuente:` line
    // left after dropping the URL does not match.
    expect(searchArticles([entry], 'hunspell')[0].wordCounts).toEqual([
      { word: 'hunspell', text: 5, tags: 0 },
    ])
    expect(matchedLines(entry, 'hunspell')).toEqual([
      'Hunspell usa el diccionario y el paquete hunspell-es.',
      'sudo apt install hunspell-es',
      'hunspell-es (Español)',
    ])
  })

  it('cleans headings, tables, quotes and skips URL-only lines when building preview lines', () => {
    const entry = readArticle({
      path: 'ES/Texto/20260101-hunspell/hunspell.md',
      text: '# Título\n\n## Para Hunspell\n\n| Herramienta | Hunspell |\n| --- | --- |\n| diccionario | hunspell-es |\n\nhttps://ejemplo/hunspell\n\n> Hunspell en cita\n',
    })

    expect(matchedLines(entry, 'hunspell')).toEqual([
      'Para Hunspell',
      'Herramienta · Hunspell',
      'diccionario · hunspell-es',
      'Hunspell en cita',
    ])
    expect(searchArticles([entry], 'hunspell')[0].wordCounts).toEqual([
      { word: 'hunspell', text: 4, tags: 0 },
    ])
  })

  it('puts a matching description first and drops repeated lines from the preview', () => {
    const entry = readArticle({
      path: 'ES/Texto/20260101-hunspell/hunspell.md',
      text: '---\ndescription: Resumen con Hunspell\n---\n\n# Entrada\n\nHunspell en el cuerpo.\n\nHunspell en el cuerpo.\n',
    })

    expect(matchedLines(entry, 'hunspell')).toEqual([
      'Resumen con Hunspell',
      'Hunspell en el cuerpo.',
    ])
    // Counting still counts the description and both body lines; the preview shows the line once.
    expect(searchArticles([entry], 'hunspell')[0].wordCounts).toEqual([
      { word: 'hunspell', text: 3, tags: 0 },
    ])
  })

  it('has no preview lines when the words only match the title or the tags', () => {
    const entry = readArticle({
      path: 'ES/Texto/20260101-solo/solo.md',
      text: '---\ntags:\n  - hunspell\n---\n\n# Hunspell\n\nSin coincidencias en el cuerpo.\n',
    })

    expect(matchedLines(entry, 'hunspell')).toEqual([])
    expect(searchArticles([entry], 'hunspell')[0].wordCounts).toEqual([
      { word: 'hunspell', text: 1, tags: 1 },
    ])
  })

  it('picks four preview lines covering every searched word, shared lines once, in order', () => {
    const entry = readArticle({
      path: 'ES/Texto/20260101-linux/linux.md',
      text: '# Entrada\n\nhunspell uno diccionario compartido\nhunspell dos\nhunspell tres\nhunspell cuatro\ndiccionario cinco\n',
    })
    const lines = matchedLines(entry, 'hunspell diccionario')

    expect(lines).toHaveLength(5)
    // The first line is shared, so it counts for both words; diccionario gets its own line (the last
    // one) and the remaining places go to the earliest lines.
    expect(selectLines(lines, 'hunspell diccionario')).toEqual([
      'hunspell uno diccionario compartido',
      'hunspell dos',
      'hunspell tres',
      'diccionario cinco',
    ])
    expect(selectLines(lines, 'hunspell', 2)).toEqual([
      'hunspell uno diccionario compartido',
      'hunspell dos',
    ])
    expect(selectLines(['una sola línea'], 'hunspell')).toEqual([
      'una sola línea',
    ])
  })

  it('searches a quoted word as an exact word, ignoring case and accents', () => {
    const exact = readArticle({
      path: 'ES/Jack/20260107-jack/jack.md',
      text: '---\ntags:\n  - jack\n  - qjackctl\n---\n\n# Jack audio\n\njack conecta el audio; qjackctl es su interfaz y JACK también.\n',
    })
    const other = readArticle({
      path: 'ES/Qjackctl/20260108-qjackctl/qjackctl.md',
      text: '---\ntags:\n  - audio\n---\n\n# Qjackctl\n\nqjackctl es la interfaz gráfica.\n',
    })

    // Unquoted: substring, so qjackctl matches too.
    expect(searchArticles([exact, other], 'jack')).toHaveLength(2)

    const quoted = searchArticles([exact, other], '"jack"')

    expect(quoted).toHaveLength(1)
    expect(quoted[0].article.path).toBe('ES/Jack/20260107-jack/jack.md')
    expect(quoted[0].wordCounts).toEqual([
      { word: 'jack', text: 3, tags: 1 },
    ])
    expect(matchedLines(exact, '"jack"')).toEqual([
      'jack conecta el audio; qjackctl es su interfaz y JACK también.',
    ])
    expect(matchedLines(other, '"jack"')).toEqual([])

    // "JACK" is the same as "jack"; the row keeps the typed form.
    const upper = searchArticles([exact, other], '"JACK"')

    expect(upper).toHaveLength(1)
    expect(upper[0].wordCounts).toEqual([{ word: 'JACK', text: 3, tags: 1 }])
    expect(matchedLines(exact, '"JACK"')).toEqual(matchedLines(exact, '"jack"'))

    // Curly quotes and an unclosed opening quote mean the same.
    expect(searchArticles([exact, other], '“jack”')).toHaveLength(1)
    expect(searchArticles([exact, other], '"jack')).toHaveLength(1)

    // A plain and a quoted copy of the same word make it exact.
    expect(searchArticles([other], 'jack "JACK"')).toEqual([])
  })

  it('matches whole words only: punctuation and apostrophes are boundaries, letters and digits are not', () => {
    const entry = readArticle({
      path: 'ES/Pruebas/20260109-pruebas/pruebas.md',
      text: "# Pruebas\n\njack, Jack, (jack), jack's, jack_audio, qjackctl, jack2, jacks, JACK.\n",
    })

    // jack, Jack, (jack), jack's, jack_audio and JACK; not qjackctl, jack2 or jacks.
    expect(searchArticles([entry], '"jack"')[0].wordCounts).toEqual([
      { word: 'jack', text: 6, tags: 0 },
    ])
    expect(searchArticles([entry], 'jack')[0].wordCounts).toEqual([
      { word: 'jack', text: 9, tags: 0 },
    ])
  })

  it('counts exact words in tags and combines several quoted words', () => {
    const tagOnly = readArticle({
      path: 'ES/Texto/20260110-tags/tags.md',
      text: '---\ntags:\n  - jack\n  - qjackctl\n  - jack audio\n---\n\n# Otra entrada\n\nsin la palabra.\n',
    })

    expect(searchArticles([tagOnly], '"jack"')[0].wordCounts).toEqual([
      { word: 'jack', text: 0, tags: 2 },
    ])
    expect(matchedLines(tagOnly, '"jack"')).toEqual([])

    const both = readArticle({
      path: 'ES/Texto/20260111-audio/audio.md',
      text: '---\ntags:\n  - audio\n---\n\n# Jack audio\n\njack conecta el audio.\n',
    })

    expect(searchArticles([both], '"jack audio"')[0].wordCounts).toEqual([
      { word: 'jack', text: 2, tags: 0 },
      { word: 'audio', text: 2, tags: 1 },
    ])
    expect(searchArticles([both], '"jack" "audio"')).toHaveLength(1)
    expect(searchArticles([both], 'tag:audio "jack"')[0].wordCounts).toEqual([
      { word: 'jack', text: 2, tags: 0 },
    ])
    // Quoted, tag: is a literal word, not a filter.
    expect(searchArticles([both], '"tag:audio"')).toEqual([])
    expect(searchArticles([both], '""')).toEqual([])
  })

  it('leaves lines without the exact word out of the preview and its selection', () => {
    const entry = readArticle({
      path: 'ES/Jack/20260112-many/many.md',
      text: '# Entrada\n\nqjackctl línea\njack uno\njack dos\njack tres\njack cuatro\njack cinco\n',
    })
    const lines = matchedLines(entry, '"jack"')

    expect(lines).toEqual([
      'jack uno',
      'jack dos',
      'jack tres',
      'jack cuatro',
      'jack cinco',
    ])
    expect(selectLines(lines, '"jack"')).toEqual([
      'jack uno',
      'jack dos',
      'jack tres',
      'jack cuatro',
    ])
  })

  it('returns nothing for an empty query, rather than everything', () => {
    expect(searchArticles(library, '   ')).toEqual([])
  })

  it('honours a limit', () => {
    expect(searchArticles(library, 'linux audio', { limit: 1 })).toHaveLength(0)
    expect(searchArticles(library, 'e', { limit: 1 })).toHaveLength(1)
  })
})
