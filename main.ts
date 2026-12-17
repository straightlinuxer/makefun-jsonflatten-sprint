// Flatten a JSON array of objects into a CSV table.
// Columns are the dotted field names, sorted with JS default string order
// (UTF-16 code units). Cells: strings as they are, numbers as String(n),
// booleans as they are, null and missing as empty, arrays as JSON.stringify.
const { readFileSync, writeFileSync, readdirSync, mkdirSync } = require('node:fs');
const { join } = require('node:path');

const inDir = process.env.MAKEFUN_INPUT_DIR || '/input';
const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
const name = readdirSync(inDir)[0];
const rows = JSON.parse(readFileSync(join(inDir, name), 'utf8'));

const colIndex = new Map();
const flatRows = [];
for (const row of rows) {
  const entries = [];
  const walk = (obj, prefix) => {
    for (const key of Object.keys(obj)) {
      const v = obj[key];
      const name = prefix === '' ? key : prefix + '.' + key;
      if (v !== null && typeof v === 'object' && !Array.isArray(v)) {
        walk(v, name);
      } else {
        let idx = colIndex.get(name);
        if (idx === undefined) { idx = colIndex.size; colIndex.set(name, idx); }
        let text;
        if (typeof v === 'string') text = v;
        else if (v === null) text = '';
        else if (typeof v === 'object') text = JSON.stringify(v);
        else text = String(v);
        entries.push(idx, text);
      }
    }
  };
  walk(row, '');
  flatRows.push(entries);
}

const names = [...colIndex.keys()].sort();
const remap = new Int32Array(colIndex.size);
for (let i = 0; i < names.length; i++) remap[colIndex.get(names[i])] = i;

const NEEDS_QUOTE = /[",\n\r]/;
const quote = (s) => {
  if (!NEEDS_QUOTE.test(s)) return s;
  return '"' + s.replace(/"/g, '""') + '"';
};

const lines = [names.map(quote).join(',')];
for (const entries of flatRows) {
  // entries: [oldIndex, text, ...] -> order by new column index
  const pairs = [];
  for (let i = 0; i < entries.length; i += 2) pairs.push([remap[entries[i]], entries[i + 1]]);
  pairs.sort((a, b) => a[0] - b[0]);
  if (pairs.length === 0) { lines.push(names.length ? ','.repeat(names.length - 1) : ''); continue; }
  let line = ','.repeat(pairs[0][0]) + quote(pairs[0][1]);
  let prev = pairs[0][0];
  for (let i = 1; i < pairs.length; i++) {
    const idx = pairs[i][0];
    line += ','.repeat(idx - prev) + quote(pairs[i][1]);
    prev = idx;
  }
  if (prev < names.length - 1) line += ','.repeat(names.length - 1 - prev);
  lines.push(line);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, name.replace(/\.in$/, '') + '.out'), lines.join('\n') + '\n');
