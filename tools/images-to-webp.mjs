#!/usr/bin/env node
// Converts the content images to WebP and rewrites the Markdown references (Phase 14, ADR 0016).
//
// - .jpg/.jpeg → WebP quality 82 (photos)
// - .png → lossless WebP when it stays small (screenshots keep their text pixel-perfect), otherwise
//   WebP quality 90 (the photo-like covers that were stored as PNG)
// - .webp and .svg are not touched
//
// A file is only replaced when the WebP is smaller; the original name is kept, only the extension
// changes, and every Markdown reference that pointed at the old file follows it to the new one.
// Run `node tools/images-to-webp.mjs` from the repository root. Requires ImageMagick (`magick`).
import { execFileSync } from 'node:child_process'
import {
  existsSync,
  mkdirSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  renameSync,
  rmSync,
  statSync,
  writeFileSync,
} from 'node:fs'
import { basename, extname, join, normalize, resolve } from 'node:path'

const CONTENT = resolve('content')
const PNG_LOSSLESS_LIMIT = 500 * 1024
const dryRun = process.argv.includes('--dry-run')
// The work directory lives inside the repository: `rename` is atomic there and /tmp may be another
// filesystem (EXDEV).
mkdirSync('.cache', { recursive: true })
const work = mkdtempSync(join('.cache', 'webp-'))

const walk = (directory) =>
  readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const full = join(directory, entry.name)
    return entry.isDirectory() ? walk(full) : [full]
  })

const convert = (arguments_) =>
  execFileSync('magick', arguments_, { stdio: 'pipe' })

const images = walk(CONTENT).filter((file) =>
  ['.png', '.jpg', '.jpeg', '.webp'].includes(extname(file).toLowerCase()),
)

const converted = new Map() // old absolute path → new absolute path
let before = 0
let after = 0

for (const file of images) {
  const extension = extname(file).toLowerCase()
  if (extension === '.webp') continue

  const size = statSync(file).size
  before += size
  const target = `${file.slice(0, -extension.length)}.webp`

  if (existsSync(target)) {
    console.warn('skip (target exists):', file)
    after += size
    continue
  }

  const lossy = join(work, 'lossy.webp')
  const lossless = join(work, 'lossless.webp')

  if (extension === '.png') {
    convert([file, '-strip', '-define', 'webp:lossless=true', lossless])

    if (statSync(lossless).size <= PNG_LOSSLESS_LIMIT) {
      renameSync(lossless, join(work, 'chosen.webp'))
    } else {
      convert([
        file,
        '-strip',
        '-quality',
        '90',
        '-define',
        'webp:method=4',
        lossy,
      ])
      renameSync(
        statSync(lossy).size < statSync(lossless).size ? lossy : lossless,
        join(work, 'chosen.webp'),
      )
    }
  } else {
    convert([
      file,
      '-strip',
      '-quality',
      '82',
      '-define',
      'webp:method=4',
      lossy,
    ])
    renameSync(lossy, join(work, 'chosen.webp'))
  }

  const chosen = join(work, 'chosen.webp')
  const result = statSync(chosen).size

  if (result >= size) {
    console.warn('skip (not smaller):', file)
    after += size
    continue
  }

  if (!dryRun) {
    renameSync(chosen, target)
    rmSync(file)
  }

  converted.set(normalize(file), target)
  after += result
}

// Rewrite the Markdown references that point at a converted file.
const reference = /images\/[^\s)"'<>]+?\.(?:png|jpe?g|webp)/gi
let filesTouched = 0
let referencesChanged = 0

for (const file of walk(CONTENT).filter((name) => name.endsWith('.md'))) {
  const text = readFileSync(file, 'utf8')

  const next = text.replace(reference, (match) => {
    const resolved = normalize(resolve(join(file, '..'), match))
    // A completed run converts the file in an earlier invocation: the old name is gone and the .webp
    // sibling is there, so the reference still follows it.
    const sibling = resolved.replace(/\.(png|jpe?g)$/i, '.webp')

    if (
      !converted.has(resolved) &&
      !(existsSync(sibling) && !existsSync(resolved))
    ) {
      return match
    }

    referencesChanged += 1

    return match.replace(/\.(png|jpe?g)$/i, '.webp')
  })

  if (next !== text && !dryRun) {
    writeFileSync(file, next)
    filesTouched += 1
  }
}

rmSync(work, { recursive: true, force: true })

console.log(
  `${dryRun ? '[dry run] ' : ''}images converted: ${converted.size} · references rewritten: ${referencesChanged} in ${filesTouched} articles`,
)
console.log(
  `raster images: ${(before / 1048576).toFixed(1)} MB → ${(after / 1048576).toFixed(1)} MB`,
)
