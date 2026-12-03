import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
const [dir, out] = process.argv.slice(2);
const dec = new TextDecoder('windows-1250');
const rows = (f) => dec.decode(readFileSync(join(dir, f + '.unl'))).split(/\r?\n/).filter(Boolean).map((l) => l.split('|'));
const TERM = '174';
const organy = new Map(rows('organy').map((r) => [r[0], r]));
const osoby = new Map(rows('osoby').map((r) => [r[0], r]));
const zar = rows('zarazeni');
// aktuální členové sněmovny: zařazení do orgánu 174, cl_funkce=0, bez data konce
const current = new Set(zar.filter((r) => r[1] === TERM && r[2] === '0' && !r[4].trim()).map((r) => r[0]));
// klub: aktuální zařazení do orgánu typu 1 (klub) v rámci 174
const klubOf = new Map();
for (const r of zar) {
  const o = organy.get(r[1]);
  if (o && o[2] === '1' && o[1] === TERM && r[2] === '0' && !r[4].trim()) klubOf.set(r[0], o[3]);
}
const kraj = (id) => (organy.get(id)?.[4] || '').replace(/^Volební kraj\s*/, '').trim();
const list = rows('poslanec')
  .filter((r) => r[4] === TERM && current.has(r[1]))
  .map((r) => {
    const o = osoby.get(r[1]);
    return {
      id: Number(r[1]),
      jmeno: `${o[3]} ${o[2]}`.trim(),
      prijmeni: o[2],
      klub: klubOf.get(r[1]) || 'nezařazení',
      kraj: kraj(r[2]),
      email: r[9].trim() || null,
      web: r[5].trim() || null,
    };
  })
  .sort((a, b) => a.prijmeni.localeCompare(b.prijmeni, 'cs') || a.jmeno.localeCompare(b.jmeno, 'cs'));
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, JSON.stringify({ zdroj: 'Poslanecká sněmovna PČR – otevřená data (psp.cz)', stazeno: new Date().toISOString().slice(0, 10), poslanci: list }, null, 1) + '\n');
const by = {}; list.forEach((p) => (by[p.klub] = (by[p.klub] || 0) + 1));
console.log(list.length, 'poslanců', by, 'bez emailu:', list.filter((p) => !p.email).length);
console.log(list.slice(0, 3), list.filter((p) => !p.email).map((p) => p.jmeno).slice(0, 20));
