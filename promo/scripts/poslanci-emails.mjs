import { readFileSync, writeFileSync } from 'node:fs';
const file = process.argv[2];
const data = JSON.parse(readFileSync(file, 'utf8'));
const dec = new TextDecoder('windows-1250');
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
for (const p of data.poslanci) {
  const url = `https://www.psp.cz/sqw/detail.sqw?id=${p.id}`;
  try {
    const html = dec.decode(await (await fetch(url, { headers: { 'User-Agent': 'vladni-zmoznenec-promo/1.0' } })).arrayBuffer());
    const m = html.match(/class="mail"><a href="mailto:([^"?]+)/i); const mails = m ? [m[1].trim()] : [];
    p.email = mails[0]?.toLowerCase() || null;
  } catch (e) { p.email = null; console.error('fail', p.jmeno, e.message); }
  p.profil = url;
  await sleep(400);
}
writeFileSync(file, JSON.stringify(data, null, 1) + '\n');
console.log('done; bez emailu:', data.poslanci.filter((p) => !p.email).map((p) => p.jmeno));
