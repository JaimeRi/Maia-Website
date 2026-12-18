// Creates src/i18n/de.json and src/i18n/es.json from en.json.
// Every translatable string is copied in English and prefixed with [DE TRANSLATION] / [ES TRANSLATION]
// so it is easy to see what still needs translating. Placeholders, proper names, numbers and stat
// abbreviations are copied unchanged.
//
// Usage: npm run i18n:scaffold            (only creates files that don't exist yet)
//        npm run i18n:scaffold -- --force (overwrites de.json / es.json – this loses translations!)
import { readFileSync, writeFileSync, existsSync } from 'node:fs';

const dir = new URL('../src/i18n/', import.meta.url);
const en = JSON.parse(readFileSync(new URL('en.json', dir), 'utf8'));
const force = process.argv.includes('--force');

// Strings that stay the same in every language.
const keep = new Set([
  'AVG', 'OBP', 'OPS', 'SLG', 'RBI',
  'Impressum',
  '© [YEAR] Maia García Sacharow',
  '© Patrick Mohr',
  'Bundesliga 2026',
  'baseball-softball.de › Softball Bundesliga Nord',
]);

const isPlaceholder = (s) => /^\[[^\]]+\]$/.test(s.trim()) || /^\[PHOTO \{n\}\]$/.test(s);
const shouldMark = (s) => !keep.has(s) && !isPlaceholder(s) && /[A-Za-z]/.test(s.replace(/\[[^\]]*\]/g, ''));

function mark(value, marker) {
  if (typeof value === 'string') return shouldMark(value) ? `${marker} ${value}` : value;
  if (Array.isArray(value)) return value.map((v) => mark(v, marker));
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, mark(v, marker)]));
  }
  return value;
}

for (const [lang, marker] of [['de', '[DE TRANSLATION]'], ['es', '[ES TRANSLATION]']]) {
  const file = new URL(`${lang}.json`, dir);
  if (existsSync(file) && !force) {
    console.log(`src/i18n/${lang}.json exists, skipped (use --force to overwrite)`);
    continue;
  }
  writeFileSync(file, JSON.stringify(mark(en, marker), null, 2) + '\n');
  console.log(`wrote src/i18n/${lang}.json`);
}
