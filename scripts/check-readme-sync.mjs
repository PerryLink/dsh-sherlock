#!/usr/bin/env node
// Eleven-language README sync gate (excluding legacy README-zh.md).
// Verifies section-count parity, DSH install command parity, configuration
// key parity, and 11-language switcher presence against README.md.
import { existsSync, readFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)))
const FILES = [
  'README.md',
  'README-zh-TW.md',
  'README-en.md',
  'README-ja.md',
  'README-ko.md',
  'README-hi.md',
  'README-es.md',
  'README-pt.md',
  'README-fr.md',
  'README-de.md',
  'README-ru.md',
]
const INSTALL_COMMAND = 'dsh plugin --profile web add dsh-sherlock'
const HEADER_CELLS = new Set([
  'key', 'flag', 'option', 'name', 'setting', 'field', 'parameter', 'param',
  '键', '配置键', '配置项', '参数', '选项', '字段', '配置鍵',
  'clave', 'chave', 'कुंजी', 'clé', 'schlüssel', 'ключ', 'キー', '키',
])

const sectionCount = (text) => (text.match(/^## /gmu) ?? []).length

const configKeysOf = (text) => {
  const lines = text.split(/\r?\n/u)
  const start = lines.findIndex((line) => /^##\s+(?:配置|Configuration)\s*$/u.test(line))
  if (start === -1) return []
  const end = lines.findIndex((line, idx) => idx > start && /^##\s+/u.test(line))
  const section = lines.slice(start + 1, end === -1 ? undefined : end)
  const keys = []
  for (let i = 0; i < section.length; i++) {
    const line = section[i].trim()
    if (!line.startsWith('|')) continue
    const nextLine = (section[i + 1] ?? '').trim()
    if (/^\|\s*:?-{2,}:?\s*(?:\|\s*:?-{2,}:?\s*)+\|?\s*$/u.test(nextLine)) {
      i++
      continue
    }
    const cells = line.split('|').map((cell) => cell.trim())
    const rawKey = cells[1]
    if (!rawKey || /^[\s:-]+$/u.test(rawKey)) continue
    const normalized = rawKey.replace(/[*_`]/gu, '').trim().toLowerCase()
    if (HEADER_CELLS.has(normalized)) continue
    const tokens = [...rawKey.matchAll(/`([^`]+)`/gu)].map((m) => m[1].trim()).filter(Boolean)
    if (tokens.length > 0) keys.push(...tokens)
  }
  return [...new Set(keys)]
}

const failures = []
const contents = new Map()
for (const file of FILES) {
  const filePath = path.join(root, file)
  if (!existsSync(filePath)) {
    failures.push(`${file} is missing`)
    continue
  }
  const text = readFileSync(filePath, 'utf8')
  if (text.trim() === '') {
    failures.push(`${file} is empty`)
    continue
  }
  contents.set(file, text)
}

const sourceText = contents.get('README.md')
if (!sourceText) {
  console.error('readme-sync failed:')
  for (const f of failures) console.error(`  - ${f}`)
  process.exit(1)
}

const expectedSections = sectionCount(sourceText)
const expectedKeys = configKeysOf(sourceText)

for (const file of FILES) {
  const text = contents.get(file)
  if (!text) continue
  const count = sectionCount(text)
  if (count !== expectedSections) {
    failures.push(`${file}: ${count} '## ' sections, expected ${expectedSections}`)
  }
  if (!text.includes(INSTALL_COMMAND)) {
    failures.push(`${file}: missing install command "${INSTALL_COMMAND}"`)
  }
  for (const key of expectedKeys) {
    if (!text.includes(`\`${key}\``)) {
      failures.push(`${file}: missing config key \`${key}\``)
    }
  }
  for (const target of FILES) {
    if (!text.includes(`(${target})`)) {
      failures.push(`${file}: missing switcher link to ${target}`)
    }
  }
}

if (failures.length > 0) {
  console.error('readme-sync failed:')
  for (const failure of failures) console.error(`  - ${failure}`)
  process.exit(1)
}

console.log(`readme-sync: all ${FILES.length} READMEs share ${expectedSections} sections, the install command, and ${expectedKeys.length} config keys`)
