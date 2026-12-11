#!/usr/bin/env node
/**
 * Drafts `description` and `tags` frontmatter for every entry under `content/`.
 *
 * Two modes, one implementation of the drafting:
 *
 *   node tools/metadata-drafts.mjs           write docs/content-metadata.md (a review index)
 *   node tools/metadata-drafts.mjs --apply   write the frontmatter into each entry that has none
 *
 * `--apply` never overwrites frontmatter that already exists, so it is safe to run again after adding
 * entries: it fills the gaps and leaves what a person has edited alone.
 *
 * The drafts are deliberately mechanical — a description is the entry's own first paragraph, trimmed;
 * tags are technologies the text actually names, from a fixed vocabulary — because a machine should not
 * put a claim about an article into the article. The rest of the metadata (title, date, language,
 * program, category) is derived from the folders and the heading, so it is not written here: one source
 * of truth, no field to keep in sync.
 */
import { readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { parse as parseYaml } from 'yaml'

const repoRoot = resolve(import.meta.dirname, '..')
const contentRoot = join(repoRoot, 'content')
const output = join(repoRoot, 'docs', 'content-metadata.md')
const apply = process.argv.includes('--apply')

/** Longest description worth drafting. Search results show about 160 characters. */
const DESCRIPTION_LIMIT = 155
/** More than this and the tags stop helping anyone. */
const TAG_LIMIT = 4

/**
 * Technologies worth naming in a tag, in a fixed order so the output is deterministic.
 *
 * Only entries here are ever emitted: an unknown word in an article does not become a tag. The program
 * is deliberately absent — it is already a field of the model, and a tag that repeats it says nothing.
 */
const VOCABULARY = [
  ['appimage', /\bappimage\b/i],
  ['debian', /\bdebian\b/i],
  ['ubuntu', /\bubuntu\b/i],
  ['mx-linux', /\bmx[ -]?linux\b/i],
  ['av-linux', /\bav[ -]?linux\b/i],
  ['linux', /\blinux\b/i],
  ['kde', /\bkde\b/i],
  ['plasma', /\bplasma\b/i],
  ['qt6ct', /\bqt6ct\b/i],
  ['qt', /\bqt6?\b/i],
  ['pyqt', /\bpyqt\d?\b/i],
  ['pyside', /\bpyside\d?\b/i],
  ['fluxbox', /\bfluxbox\b/i],
  ['gnome', /\bgnome\b/i],
  ['xfce', /\bxfce\b/i],
  ['thunar', /\bthunar\b/i],
  ['konsole', /\bkonsole\b/i],
  ['kwallet', /\bkwallet\b/i],
  ['systemd', /\bsystemd\b/i],
  ['grub', /\bgrub\b/i],
  ['kernel', /\bkernel\b/i],
  ['apt', /\bapt\b/i],
  ['flatpak', /\bflatpak\b/i],
  ['snap', /\bsnap\b/i],
  ['deb', /\.deb\b|\bpaquete deb\b/i],
  ['python', /\bpython3?\b/i],
  ['pip', /\bpip3?\b/i],
  ['venv', /\bvenv\b|\bvirtualenv\b/i],
  ['go', /\bgo\.dev\b|\bgolang\b/i],
  ['rust', /\brust\b|\bcargo\b/i],
  ['nodejs', /\bnode\.?js\b/i],
  ['npm', /\bnpm\b/i],
  ['git', /\bgit\b/i],
  ['github', /\bgithub\b/i],
  ['gitlab', /\bgitlab\b/i],
  ['ssh', /\bssh\b/i],
  ['gpg', /\bgpg\b/i],
  ['token', /\btoken\b|\btokens\b/i],
  ['gimp', /\bgimp\b/i],
  ['inkscape', /\binkscape\b/i],
  ['libreoffice', /\blibreoffice\b/i],
  ['audacity', /\baudacity\b/i],
  ['ffmpeg', /\bffmpeg\b/i],
  ['imagemagick', /\bimagemagick\b/i],
  ['pandoc', /\bpandoc\b/i],
  ['pdf', /\bpdf\b/i],
  ['markdown', /\bmarkdown\b/i],
  ['html', /\bhtml\b/i],
  ['css', /\bcss\b/i],
  ['javascript', /\bjavascript\b/i],
  ['typescript', /\btypescript\b/i],
  ['react', /\breact\b/i],
  ['vite', /\bvite\b/i],
  ['youtube', /\byoutube\b/i],
  ['blogger', /\bblogger\b/i],
  ['ollama', /\bollama\b/i],
  ['deepseek', /\bdeepseek\b/i],
  ['openai', /\bopenai\b/i],
  ['chatgpt', /\bchatgpt\b/i],
  ['claude', /\bclaude\b/i],
  ['gemini', /\bgemini\b/i],
  ['qwen', /\bqwen\b/i],
  ['copilot', /\bcopilot\b/i],
  ['llm', /\bllm\b|\bmodelo de lenguaje\b/i],
  ['mcp', /\bmcp\b/i],
  ['lsp', /\blsp\b|\bserver de lenguaje\b/i],
  ['kotlin', /\bkotlin\b/i],
  ['macos', /\bmacos\b|\bmacbook\b/i],
  ['android', /\bandroid\b/i],
]

const markdownFiles = (directory) =>
  readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const path = join(directory, entry.name)
    if (entry.isDirectory()) return markdownFiles(path)
    return entry.name.endsWith('.md') ? [path] : []
  })

/** The frontmatter block, if the entry already has one, and the body without it. */
function splitFrontmatter(text) {
  const match = /^---\r?\n([\s\S]*?)\r?\n---[ \t]*\r?\n?/.exec(text)

  if (match === null) return { data: undefined, body: text }

  try {
    const data = parseYaml(match[1])
    return typeof data === 'object' && data !== null
      ? { data, body: text.slice(match[0].length) }
      : { data: undefined, body: text }
  } catch {
    return { data: undefined, body: text }
  }
}

/** Fenced blocks and inline code say nothing about the article, and often contain noise. */
const withoutCode = (text) =>
  text
    .replace(/^[ \t]*(`{3,}|~{3,})[^\n]*\n[\s\S]*?^[ \t]*\1[ \t]*$/gm, '')
    .replace(/(`+)[^`]*?\1/g, ' ')

const plain = (text) =>
  text
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/<[^>]+>/g, ' ')
    .replace(/^[ \t]*(?:>[ \t]?)+/gm, '')
    .replace(/^[ \t]*[-*+][ \t]+/gm, '')
    .replace(/^[ \t]*\[[ xX]\][ \t]*/gm, '')
    .replace(/[*_~]{1,3}/g, '')
    .replace(/\\/g, '')
    .replace(/\s+/g, ' ')
    .trim()

/** The last complete sentence that fits, so a description does not stop mid-thought. */
function wholeSentence(sentence) {
  const room = sentence.slice(0, DESCRIPTION_LIMIT)
  const end = room.lastIndexOf('. ')

  return end > 40 ? room.slice(0, end + 1) : undefined
}

/** Cuts at the last whole word inside the limit: a snippet must not end mid-word. */
function trimmedAtWord(sentence) {
  const room = sentence.slice(0, DESCRIPTION_LIMIT)
  const boundary = Math.max(room.lastIndexOf(' '), room.lastIndexOf(','))

  return (boundary > 0 ? room.slice(0, boundary) : room).replace(
    /[\s,;:.-]+$/,
    '',
  )
}

/**
 * A description is the entry's own opening paragraph.
 *
 * Paragraphs that are only an image, a table, a heading, a quote or a one-liner are not summaries, so
 * they are skipped. An opening that reads like an aside or a credits line is reported rather than used
 * as if it summarised something.
 */
function describe(body) {
  for (const block of withoutCode(body).split(/\n[ \t]*\n/)) {
    const trimmed = block.trim()

    if (trimmed === '' || trimmed.startsWith('#')) continue
    if (/^[![|<]/.test(trimmed)) continue

    const sentence = plain(trimmed)

    // The check runs on the *plain* text: the credits line in the real library is written
    // `**Fuente:** https://…`, and testing the raw Markdown let it through as a description.
    if (
      /^(?:por|autor|autora|fuente|publicado|última actualización|actualizado)\s*:/i.test(
        sentence,
      )
    )
      continue
    // A banner of categories ("Tutorial · Linux · Debian") is not a summary either.
    if ((sentence.match(/ · /g) ?? []).length >= 2) continue

    if (sentence.length < 40) continue

    const whole = wholeSentence(sentence)
    const text =
      sentence.length <= DESCRIPTION_LIMIT
        ? sentence
        : whole !== undefined && whole !== ''
          ? whole
          : `${trimmedAtWord(sentence)}…`

    return {
      text,
      aside: /^(?:tengo|estoy|hoy|hace|hola|aquí|hoy en día)/i.test(sentence),
    }
  }

  return { text: '', aside: false }
}

function tagsFor(text, title) {
  const tags = []

  for (const [tag, pattern] of VOCABULARY) {
    if (tags.length >= TAG_LIMIT) break
    if (!tags.includes(tag) && (pattern.test(title) || pattern.test(text)))
      tags.push(tag)
  }

  return tags
}

/** A JSON string is a valid YAML double-quoted scalar, escapes included. */
const yaml = (value) => JSON.stringify(value)

function frontmatterFor({ description, tags }) {
  const lines = ['---']

  if (description !== '') lines.push(`description: ${yaml(description)}`)

  if (tags.length > 0) {
    lines.push('tags:')
    for (const tag of tags) lines.push(`  - ${tag}`)
  }

  lines.push('---', '')

  return lines.join('\n')
}

function collect() {
  return markdownFiles(contentRoot)
    .map((file) => {
      const path = file.slice(contentRoot.length + 1)
      const raw = readFileSync(file, 'utf8')
      const { data, body } = splitFrontmatter(raw)
      const heading = /^ {0,3}#[ \t]+(.+)$/m.exec(body)?.[1].trim() ?? ''
      const text = plain(body)

      // What a person already wrote wins: this tool drafts, it does not overrule.
      const authored =
        typeof data?.description === 'string' && data.description.trim() !== ''
      const draft = describe(body)
      const description = authored ? data.description.trim() : draft.text
      const tags = Array.isArray(data?.tags)
        ? data.tags.map(String)
        : tagsFor(text, heading)

      return {
        file,
        path,
        title: heading,
        description,
        tags,
        hasFrontmatter: data !== undefined,
        needsWriting: data === undefined,
        // Worth a human's attention: nothing yet, too short to tell a reader anything, or still the
        // draft taken from an opening that reads like an aside. The list shrinks as descriptions are
        // rewritten, which is the point of it.
        aside:
          description === '' ||
          description.length < 70 ||
          (description === draft.text && draft.aside),
      }
    })
    .sort((left, right) => left.path.localeCompare(right.path, 'es'))
}

let entries = collect()

if (apply) {
  const written = []
  const skipped = []

  for (const entry of entries) {
    if (!entry.needsWriting) {
      skipped.push(entry.path)
      continue
    }

    const raw = readFileSync(entry.file, 'utf8')
    writeFileSync(entry.file, frontmatterFor(entry) + raw)
    written.push(entry.path)
  }

  console.log(`wrote frontmatter into ${written.length} entries`)
  console.log(`left alone (already had some): ${skipped.length}`)

  // The index below describes the files as they are now, not as they were before writing.
  entries = collect()
}

const drafts = entries.filter((entry) => entry.aside)
const lines = [
  '# Content metadata',
  '',
  apply
    ? 'The `description` and `tags` of every entry live at the top of its own Markdown file, where they can\nbe read and edited beside the text they describe. This document is an index of them: one page to scan\nall of them, generated by `node tools/metadata-drafts.mjs` from the files themselves.'
    : 'Drafts generated by `node tools/metadata-drafts.mjs` from the entries under `content/`, **not written**\ninto your files. Run the same command with `--apply` to write them where you can edit them.',
  '',
  'How each was made:',
  '',
  "- **description**: the entry's own first paragraph, with Markdown removed and trimmed to 155 characters",
  "  (about what a search result shows). It is the author's words, not a new claim about the article.",
  '- **tags**: technologies the title or the text actually names, from a fixed vocabulary, four at most.',
  '  The programme is not tagged: it is already a field of the model.',
  '',
  '`title`, `date`, `language`, `program` and `category` are **not** written: they come from the heading and',
  'the folders, so there is one source of truth and no field to keep in sync.',
  '',
  `Entries: **${entries.length}** · with frontmatter: **${entries.filter((e) => e.hasFrontmatter).length}**`,
  '',
]

if (drafts.length > 0) {
  lines.push(
    `### Descriptions worth rewriting by hand (${drafts.length})`,
    '',
    'Nothing yet, under 70 characters, or taken from an opening that reads like an aside. The words are',
    "the author's own — they are just too short, or too much of a lead-in, to tell a reader what the",
    'entry gives them:',
    '',
  )
  for (const entry of drafts) lines.push(`- \`${entry.path}\``)
  lines.push('')
}

lines.push('---', '')

let currentProgram = ''
for (const entry of entries) {
  const program = entry.path.split('/')[1] ?? ''

  if (program !== currentProgram) {
    currentProgram = program
    lines.push(`## ${program}`, '')
  }

  lines.push(`### \`${entry.path}\``, '')
  if (entry.title !== '') lines.push(`Title: ${entry.title}`, '')
  lines.push('```markdown', frontmatterFor(entry).trimEnd(), '```', '')
}

writeFileSync(output, `${lines.join('\n')}\n`)

console.log(`wrote ${output}`)
console.log(
  `entries ${entries.length} · with frontmatter ${entries.filter((e) => e.hasFrontmatter).length} · need a hand-written description ${drafts.length}`,
)
