// Run from the repo root with Node 20+. No package installation required.
import { readFile, readdir } from 'node:fs/promises';
import assert from 'node:assert/strict';

const root = 'docs/';
const manifest = [
  'assets/marble-genius.jpg', 'assets/lecpop.jpg',
  'Cutters/New-Year-6-cutters.png', 'Cutters/New-Year-6-cutters.3mf', 'Cutters/New-Year-6-cutters.stl',
  'ideas.html', 'assets/ideas.js', 'assets/ideas.css',
  'index.html', '.nojekyll', 'assets/style.css', 'assets/plan.js', 'assets/data.js',
  'assets/winter.svg', 'assets/pajamas.svg', 'New-Year-2027.pdf', 'Vanilla-cutouts.pdf',
  'Coloring-tree.pdf', 'Picture-hunt.pdf', 'New-Year-shapes.zip', 'Cutters/Read-me.txt',
  ...['Tree', 'Mitten', 'Star'].map(k => 'Cutters/' + k + '-75mm.stl'),
  ...['plan-1', 'plan-2', 'plan-3', 'plan-4', 'cook-1'].map(k => 'assets/' + k + '.png')
];

const listing = new Set((await readdir(root, {recursive: true})).map(s => s.replaceAll('\\','/')));
for (const name of manifest) {
  assert(listing.has(name), 'Missing or incorrectly capitalized: ' + name);
  const file = await readFile(root + name);
  if (name !== '.nojekyll') assert(file.length > 0, 'Empty: ' + name);
  if (name.endsWith('.pdf')) {
    assert.equal(file.subarray(0,5).toString(), '%PDF-', name);
    assert(file.subarray(-256).includes('%%EOF'), 'Truncated PDF: ' + name);
  }
  if (name.endsWith('.jpg')) assert.equal(file.readUInt16BE(0), 0xffd8, name);
  if (name.endsWith('.png')) assert.equal(file.readUInt32BE(0), 0x89504e47, name);
  if (name.endsWith('.zip') || name.endsWith('.3mf')) assert.equal(file.readUInt32BE(0), 0x504b0304, name);
  if (name.endsWith('.stl')) assert.equal(file.length, 84 + 50 * file.readUInt32LE(80), name);
}
const html = await readFile(root + 'index.html', 'utf8');
for (const [, target] of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
  if (/^(#|https:\/\/)/.test(target)) continue;
  assert(listing.has(target.split(/[?#]/)[0]), 'Broken local link: ' + target);
}
const js = await readFile(root + 'assets/plan.js', 'utf8');
const data = await readFile(root + 'assets/data.js', 'utf8');
const parts = js.match(/sections=(\{.*?\}),scopeLabels=(\[.*?\]),taskText=(\{.*?\});/s);
assert(parts, 'Expected sections, scopeLabels and taskText JSON in plan.js');
const [sections, scopes, labels] = parts.slice(1).map(s => JSON.parse(s));
const ids = [];
for (const tab of ['shop','pack','prep']) {
  assert.equal(sections[tab].length, scopes.length, 'Scope count in ' + tab);
  for (const group of sections[tab]) for (const id of group) {
    assert(labels[id]?.trim(), 'Missing text for ' + id);
    ids.push(id);
  }
}
assert.equal(ids.length, new Set(ids).size, 'Duplicate item ID across lists');
assert.deepEqual(ids.slice().sort(), Object.keys(labels).sort(), 'Unused checklist text');
assert(sections.shop[0].includes('2-0') && sections.pack[0].includes('1-1'), 'Family PJs belong in Whole trip');
for (const kit of ['run','truck']) {
  assert(sections.pack[3].includes('pack-' + kit), 'Kit missing from packing');
  assert(sections.prep[3].includes('build-' + kit), 'Activity missing from To do');
}
assert(sections.pack[3].includes('pack-ramp'), 'Missing toddler alternative');
const groups = JSON.parse(data.slice('const groups='.length, data.indexOf(',shapes=')));
for (let i = 1; i <= 5; i++) {
  const id = '2-' + i;
  assert(sections.shop[1].includes(id), 'Cookie ingredient outside Cookie night: ' + id);
  assert.equal(labels[id], groups[2][1][i], 'Recipe/shopping mismatch: ' + id);
}
assert(js.includes('novy-god-2027-v1'), 'Review storage compatibility');
console.log('Verified ' + manifest.length + ' site files and ' + ids.length + ' checklist entries.');

const ideas = await readFile(root + 'ideas.html', 'utf8');
assert(html.includes('href="ideas.html"'), 'Missing link to the ideas guide');
const anchors = Array.from(ideas.matchAll(/\sid="([^"]+)"/g), m => m[1]);
assert.equal(new Set(anchors).size, anchors.length, 'Duplicate guide anchors');
for (const [, link] of ideas.matchAll(/(?:href|src)="([^"]+)"/g)) {
  if (link.startsWith('#')) assert(anchors.includes(link.slice(1)), 'Missing guide anchor ' + link);
  else if (!link.startsWith('https://')) assert(listing.has(link.split('#')[0]), 'Missing file ' + link);
}
const numbers = Array.from(ideas.matchAll(/class="num">(\d+)\./g), m => Number(m[1]));
assert(numbers.length >= 36 && numbers.every((v,i) => v === i+1), 'Activity numbering');
assert.equal((ideas.match(/class="letter"/g) || []).length >= 4, true, 'Missing letters');
