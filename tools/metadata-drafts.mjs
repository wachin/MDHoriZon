#!/usr/bin/env node
/**
 * Drafts `description` and `tags` frontmatter for every entry under `content/`, for a human to review.
 *
 * It writes `docs/content-metadata.md` and **touches nothing else**. The drafts are deliberately
 * mechanical: a description is the entry's own first paragraph, trimmed, and tags come from the program
 * folder plus a dictionary of technologies the text names. Nothing here invents a claim about an
 * article, which is why everything it produces is marked as a draft.
 *
 * Usage: node tools/metadata-drafts.mjs [--limit N]
 */
import { readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'

const repoRoot = resolve(import.meta.dirname, '..')
const contentRoot = join(repoRoot, 'content')
const output = join(repoRoot, 'docs', 'content-metadata.md')

/** Longest description worth drafting. Google truncates snippets around 160 characters. */
const DESCRIPTION_LIMIT = 155
/** More than this and the tags stop helping anyone. */
const TAG_LIMIT = 5

/**
 * Technologies worth naming in a tag, in a fixed order so the output is deterministic.
 *
 * Only entries here are ever emitted: an unknown word in an article does not become a tag.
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

/**
 * A description is the entry's own opening paragraph.
 *
 * Paragraphs that are only an image, a table, a heading, a quote or a one-liner are not summaries, so
 * they are skipped. A first paragraph that reads like an aside ("Tengo un blog…") is still used — it is
 * the author's own words — but flagged, because a human should decide.
 */
function describe(body) {
  const text = withoutCode(body)
  const blocks = text.split(/\n[ \t]*\n/)

  for (const block of blocks) {
    const trimmed = block.trim()

    if (trimmed === '' || trimmed.startsWith('#')) continue
    if (/^\|/.test(trimmed)) continue
    if (/^[![|<]/.test(trimmed)) continue

    const sentence = plain(trimmed)

    if (sentence.length < 40) continue
    // A credits line or a banner of categories is not a summary of anything.
    if (/^(?:por|autor|última actualización|fuente)\s*:/i.test(sentence))
      continue
    if ((sentence.match(/ · /g) ?? []).length >= 2) continue

    const whole = wholeSentence(sentence)
    const cut =
      sentence.length <= DESCRIPTION_LIMIT
        ? sentence
        : whole !== undefined && whole !== ''
          ? whole
          : `${trimmedAtWord(sentence)}…`

    return {
      text: cut,
      aside: /^(?:tengo|estoy|hoy|hace|hola|aquí|hoy en día)/i.test(sentence),
    }
  }

  return { text: '', aside: false }
}

/**
 * The last complete sentence that fits, if there is one: "Cómo instalar X. Luego…" reads better than a
 * colon and an ellipsis where the author had not finished a thought.
 */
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

function tagsFor(program, body, title) {
  const tags = []
  const slug = (program ?? '').toLowerCase()

  // The program is the category; the tag makes it usable as a filter alongside the others.
  if (slug !== '') tags.push(slug)

  for (const [tag, pattern] of VOCABULARY) {
    if (tags.length >= TAG_LIMIT) break
    if (tags.includes(tag)) continue
    if (pattern.test(title) || pattern.test(body)) tags.push(tag)
  }

  return tags
}

/** A JSON string is a valid YAML double-quoted scalar, escapes included. */
const yaml = (value) => JSON.stringify(value)

const limitArgument = process.argv.indexOf('--limit')
const limit =
  limitArgument === -1 ? Infinity : Number(process.argv[limitArgument + 1])

const entries = markdownFiles(contentRoot)
  .map((file) => {
    const path = file.slice(contentRoot.length + 1)
    const body = readFileSync(file, 'utf8')
    const withoutFrontmatter = body.replace(/^---\n[\s\S]*?\n---\n?/, '')
    const title =
      /^ {0,3}#[ \t]+(.+)$/m.exec(withoutFrontmatter)?.[1].trim() ?? ''
    const program = path.split('/')[1]
    const { text, aside } = describe(withoutFrontmatter)

    return {
      path,
      title,
      description: text,
      aside,
      tags: tagsFor(program, plain(withoutFrontmatter), title),
    }
  })
  .sort((a, b) => a.path.localeCompare(b.path, 'es'))
  .slice(0, limit)

const aside = entries.filter((entry) => entry.aside || entry.description === '')
const lines = [
  '# Content metadata — drafts for review',
  '',
  'Generated by `node tools/metadata-drafts.mjs` from the entries under `content/`. **Nothing here has been',
  'written into your files.** Copy what you agree with into the top of an entry, and delete the rest.',
  '',
  'How each draft was made:',
  '',
  "- **description**: the entry's own first paragraph, with Markdown removed and trimmed to 155 characters",
  "  (the length search results show). It is the author's words, not a new claim about the article.",
  '- **tags**: the program folder, plus technologies the title or the text actually names — from a fixed',
  '  vocabulary, so an unknown word never becomes a tag. Five at most.',
  '',
  `Entries: **${entries.length}** · programs: **${new Set(entries.map((e) => e.path.split('/')[1])).size}**`,
  '',
  '## What to check before you paste',
  '',
  '- A description should say what the reader *gets*, not only how the entry starts. Where the first',
  '  paragraph is an aside or a command list, the draft is marked **needs a hand-written description**.',
  '- Tags are suggestions. Remove the ones you would not use to search, and add ones the vocabulary',
  '  cannot know about.',
  '- `date`, `title`, `language`, `program` and `category` stay derived from the folders and the heading:',
  '  there is nothing to add for them.',
  '',
]

if (aside.length > 0) {
  lines.push(`### Needs a hand-written description (${aside.length})`, '')
  for (const entry of aside) lines.push(`- \`${entry.path}\``)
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

  lines.push(
    '```markdown',
    '---',
    `description: ${yaml(entry.description)}`,
    'tags:',
  )
  for (const tag of entry.tags) lines.push(`  - ${tag}`)
  lines.push('---', '```', '')
}

writeFileSync(output, `${lines.join('\n')}\n`)

console.log(`wrote ${output}`)
console.log(
  `entries ${entries.length} · need a hand-written description ${aside.length}`,
)
