#!/usr/bin/env node
// Search the bundled reference library (2,794 award sites + 1,368 studio samples).
// Node 18+, no packages, no network. Same options as find_references.py.
// Usage: node scripts/find_references.mjs "fashion print" --style minimal --limit 5 [--source award|studio] [--category slug] [--json] [--list]
import { readFileSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', 'references', 'library', 'data');

function parseCSV(text) {
  const rows = []; let row = [], field = '', q = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (q) {
      if (c === '"') { if (text[i + 1] === '"') { field += '"'; i++; } else q = false; }
      else field += c;
    } else if (c === '"') q = true;
    else if (c === ',') { row.push(field); field = ''; }
    else if (c === '\n' || c === '\r') {
      if (c === '\r' && text[i + 1] === '\n') i++;
      row.push(field); field = ''; if (row.length > 1 || row[0] !== '') rows.push(row); row = [];
    } else field += c;
  }
  if (field !== '' || row.length) { row.push(field); rows.push(row); }
  const [head, ...body] = rows;
  return body.map(r => Object.fromEntries(head.map((h, i) => [h.replace(/^\uFEFF/, ''), r[i] ?? ''])));
}

const terms = t => (t || '').normalize('NFKD').toLowerCase().match(/[\p{L}\p{N}_]+/gu) || [];

function entries() {
  const out = [];
  for (const f of readdirSync(ROOT).filter(f => f.endsWith('.csv')).sort()) {
    for (const r of parseCSV(readFileSync(join(ROOT, f), 'utf8'))) {
      r.source = 'platform' in r ? 'studio' : 'award';
      out.push(r);
    }
  }
  return out;
}

function find({ query = '', category = '', style = '', source = 'all', limit = 6 }) {
  const targets = new Set(terms(query));
  const fields = [['title', 6], ['primary_category', 5], ['tags', 4], ['styles', 4], ['all_categories', 2],
    ['studio', 3], ['description', 1], ['highlights', 2], ['deliverable', 3], ['technologies', 3]];
  const cands = [];
  for (const r of entries()) {
    if (source !== 'all' && r.source !== source) continue;
    if (category && !(r.all_categories || '').split(/\s+/).includes(category)) continue;
    if (style && !(r.styles || '').split(/\s+/).includes(style)) continue;
    let score = 0; const found = new Set();
    for (const [k, w] of fields) {
      const set = new Set(terms(r[k]));
      const hit = [...targets].filter(t => set.has(t));
      score += hit.length * w; hit.forEach(h => found.add(h));
    }
    if (targets.size && !found.size) continue;
    score += 25 * found.size;
    cands.push({ score, title: r.title, res: {
      title: r.title, studio: r.studio || '', source: r.source, primary_category: r.primary_category || '',
      styles: r.styles || '', date: r.date || '', url: r.url || '', matched: [...found].sort(),
      note: (r.description || r.deliverable || '').slice(0, 220) } });
  }
  cands.sort((a, b) => b.score - a.score || (a.title < b.title ? -1 : a.title > b.title ? 1 : 0));
  const out = [], used = new Set();
  for (const c of cands) { if (used.has(c.res.url)) continue; used.add(c.res.url); out.push(c.res); if (out.length >= limit) break; }
  return out;
}

const a = process.argv.slice(2), opt = { query: '', limit: 6, source: 'all' };
let json = false, list = false;
for (let i = 0; i < a.length; i++) {
  const k = a[i];
  if (k === '--json') json = true; else if (k === '--list') list = true;
  else if (['--category', '--style', '--source', '--limit'].includes(k)) opt[k.slice(2)] = a[++i];
  else if (k === '-h' || k === '--help') { console.log('node find_references.mjs "query" [--category slug] [--style tag] [--source all|award|studio] [--limit 1-50] [--json] [--list]'); process.exit(0); }
  else opt.query += (opt.query ? ' ' : '') + k;
}
opt.limit = Number(opt.limit);
if (!(opt.limit >= 1 && opt.limit <= 50)) { console.error('Choose a limit from 1 to 50'); process.exit(2); }
if (!['all', 'award', 'studio'].includes(opt.source)) { console.error('--source must be all, award or studio'); process.exit(2); }
if (list) {
  const rows = entries(), o = {};
  for (const k of ['all_categories', 'styles']) o[k] = [...new Set(rows.flatMap(r => (r[k] || '').split(/\s+/).filter(Boolean)))].sort();
  console.log(JSON.stringify(o, null, 2));
} else {
  const hits = find(opt);
  if (json) console.log(JSON.stringify(hits, null, 2));
  else if (!hits.length) console.log('No matches. Broaden the query or check slugs with --list.');
  else for (const r of hits) console.log(`${r.title} — ${r.studio} (${r.source}, ${r.primary_category})\n${r.url}\n${r.styles}\n${r.note}\n`);
}
