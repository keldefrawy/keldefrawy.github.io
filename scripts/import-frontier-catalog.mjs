// Usage: node scripts/import-frontier-catalog.mjs /path/to/CryptoNotes_Graph.json
// Only bibliographic metadata goes into the public catalog. The original handoff
// and the Git path inventory are separate snapshots, joined by folder number.
import assert from 'node:assert/strict';
import {readFileSync, writeFileSync} from 'node:fs';
const read = name => JSON.parse(readFileSync(name, 'utf8'));
const input = read(process.argv[2]);
const inventory = read('_data/crypto_notes.json');
const records = new Map();
const topics = [];
for (const area of inventory) {
  for (const {name, about, notes} of area.topics) {
    const topic = topics.push({name, about}) - 1;
    for (const note of notes) records.set(note.id, {...note,topic});
  }
}

const colors = ['#ff8959','#82d8f6','#b7a4ff','#65dabb','#ffce70','#ef92bc','#ffb583'];
const layout = {
  guide:['Guide',4], engineering:['Engineering',0], assurance:['Assurance',4],
  protocols:['Protocols',3], mpc:['MPC',5], exchange:['Key Exchange',1],
  obfuscation:['Obfuscation',2], foundations:['Foundations',0],
  assumptions:['Assumptions',3], resources:['Resources',5], hash:['Hashing',1],
  symmetric:['Symmetric',6], circuits:['Circuits',2], computation:['Computation',4],
  proofs:['Proofs',1], algorithms:['Algorithms',3], algebra:['Algebra',6],
  randomness:['Randomness',4], codes:['Codes',5], combinatorics:['Combinatorics',0],
  quantum:['Quantum',2]
};
const areas = Object.entries(layout).map(([id,[short,color]]) => ({
  id, short, label:input.vocabulary.areas[id], color:colors[color]
}));
const ids = new Set(input.notes.map(n => n.id));
const key = s => {
  assert(ids.has(s) && /^\d{6}$/.test(s), 'Invalid entry reference '+s);
  return Number(s);
};
const notes = input.notes.map(n => {
  const id = key(n.id);
  const original = records.get(id);
  assert(original || id === 0);
  assert(layout[n.area] && n.artifacts.root === 'notes/'+n.id+'-'+n.slug+'/');
  const item = {
    id, title:original?.title ?? 'Collection guide and licensing',
    area:n.area, kind:n.kind, domains:n.domains, tags:n.tags,
    model:n.security.model, level:n.security.levelMode, standard:n.standardRole,
    standards:n.standards.map(s => s.document),
    proof:n.proof.status, entries:n.proof.manifestEntries, flags:n.artifacts.flags,
    topic:original?.topic, summary:original?.summary,
    paths:original?.files, lean:original?.lean, pdf:original?.pdf, svg:original?.svg
  };
  if (original?.slug) assert.equal(original.slug,n.slug);
  if (original?.slug || id === 0 || id === 17) item.folder = n.id+'-'+n.slug;
  return item;
}).sort((a,b) => a.id-b.id);
assert.deepEqual(notes.map(n => n.id), Array.from({length:223},(_,i)=>i));
const details = input.details.map(d => ({
  id:d.id, parent:key(d.parent), kind:d.kind, name:d.name, body:d.sourceBody,
  clauses:d.clauses, theorems:d.namedTheorems
}));
const edges = input.edges.map(e => ({source:key(e.source),target:key(e.target),type:e.type}));
const trails = input.trails.map(t => ({id:t.id,title:t.title,members:t.members.map(key)}));
for (const n of input.notes) {
  assert.equal(details.filter(d => d.parent === key(n.id)).length, n.childCount);
}
const sizes = [
  areas.length, new Set(notes.flatMap(n => n.tags)).size, details.length,
  details.filter(d => d.kind === 'document').length, edges.length,
  new Set(edges.map(e => e.source+'-'+e.target)).size, trails.length,
  notes.reduce((sum,n) => sum + (n.entries || 0), 0)
];
assert.deepEqual(sizes,[21,227,201,88,653,428,16,3060]);
const data = {captured:input.captured,areas,topics,notes,details,edges,trails};
// Keep one record per line for readable diffs. Never embed private local paths.
const json = JSON.stringify(data, (k,v) => v, 2);
const out = json.replace(/    \{\n      "[^{}]*?\n    \}/g, row => '    '+JSON.stringify(JSON.parse(row)));
writeFileSync('assets/data/frontier-catalog.json',out+'\n');
console.log('Catalog checked:',notes.length,'entries,',edges.length,'relationships');
