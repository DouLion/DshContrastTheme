#!/usr/bin/env node
/**
 * Keep the theme registry in step with the theme chunks.
 *
 * Every `client.theme-*.js` must be required by `client.themes.js` and listed
 * in its `THEMES` array; a chunk that is neither is dead weight, and one that
 * is required but unlisted never reaches the picker. This script fails the
 * pack when they disagree.
 *
 * Run with `node scripts/check-themes.mjs`.
 */
import { readFileSync, readdirSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const read = (name) => readFileSync(join(root, name), 'utf8')

/** The registry source, used for both the THEMES list and the require edges. */
const registry = read('client.themes.js')

/** The `THEMES = [...]` array literal. */
const themesBlock = registry.match(/const THEMES = \[([^\]]*)\]/)?.[1] ?? ''
const listed = [...themesBlock.matchAll(/([A-Za-z][A-Za-z0-9]*)/g)].map((match) => match[1])

/** The `DEFAULT_THEME_ID` literal. */
const defaultId = registry.match(/const DEFAULT_THEME_ID = '([^']+)'/)?.[1]

/** Ids each theme chunk declares, read from its descriptor rather than the
 *  package id its registration carries. */
const chunks = readdirSync(root)
  .filter((name) => /^client\.theme-[a-z0-9-]+\.js$/.test(name))
  .map((name) => ({ file: name, id: read(name).match(/\bid: '([^']+)',\s*\n\s*label:/)?.[1] }))

const problems = []

if (listed.length === 0) problems.push('client.themes.js declares no THEMES')
if (defaultId === undefined) problems.push('client.themes.js declares no DEFAULT_THEME_ID')

for (const { file, id } of chunks) {
  if (id === undefined) {
    problems.push(`${file} declares no id`)
    continue
  }
  if (!registry.includes(`./${file}`)) problems.push(`${file} is not required by client.themes.js`)
  const variable = file
    .replace(/^client\.theme-/, '')
    .replace(/\.js$/, '')
    .replace(/-([a-z])/g, (_, c) => c.toUpperCase())
  if (!listed.includes(variable)) problems.push(`${file} (as "${variable}") is missing from THEMES`)
}

for (const id of listed) {
  const file = `client.theme-${id.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`)}.js`
  if (!chunks.some((chunk) => chunk.file === file)) {
    problems.push(`THEMES lists "${id}" but ${file} does not exist`)
  }
}

if (defaultId !== undefined && !chunks.some((chunk) => chunk.id === defaultId)) {
  problems.push(`DEFAULT_THEME_ID "${defaultId}" matches no theme chunk`)
}

if (problems.length > 0) {
  console.error('theme check failed:')
  for (const problem of problems) console.error(`  - ${problem}`)
  process.exit(1)
}

console.log(`theme check ok: ${chunks.length} themes (${chunks.map((chunk) => chunk.id).join(', ')}), default ${defaultId}`)
