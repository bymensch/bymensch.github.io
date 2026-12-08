// Locks and unlocks private work cases.
//
// The repository is public, so the text of a locked case is never committed in plain form.
// You write it in private/work/<slug>.md (that folder is ignored by git). This script
// encrypts it with your password into the `sealed:` line of src/content/work/<slug>.md,
// and the case page decrypts it in the visitor's browser once they enter the password.
//
//   BM_PASS='your password' npm run seal     encrypt private/work/*.md into the cases
//   BM_PASS='your password' npm run unseal   decrypt the cases back into private/work/
//
// Only files whose front matter has `locked: true` are touched.
// Change the password: unseal with the old one, then seal with the new one.
import { readFileSync, writeFileSync, readdirSync, mkdirSync, existsSync } from 'node:fs';
import { webcrypto as crypto } from 'node:crypto';

const PUB = 'src/content/work', PRIV = 'private/work', ITER = 310000;
const mode = process.argv[2];
const pass = process.env.BM_PASS;
if (!['seal', 'unseal'].includes(mode) || !pass) {
  console.error("Usage: BM_PASS='password' node scripts/seal.mjs seal|unseal");
  process.exit(1);
}

const enc = new TextEncoder(), dec = new TextDecoder();
const key = async (salt) => {
  const base = await crypto.subtle.importKey('raw', enc.encode(pass), 'PBKDF2', false, ['deriveKey']);
  return crypto.subtle.deriveKey({ name: 'PBKDF2', salt, iterations: ITER, hash: 'SHA-256' }, base, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);
};
const seal = async (text) => {
  const salt = crypto.getRandomValues(new Uint8Array(16)), iv = crypto.getRandomValues(new Uint8Array(12));
  const ct = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, await key(salt), enc.encode(text)));
  return Buffer.concat([salt, iv, ct]).toString('base64');
};
const unseal = async (b64) => {
  const b = Buffer.from(b64, 'base64');
  const pt = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: b.subarray(16, 28) }, await key(b.subarray(0, 16)), b.subarray(28));
  return dec.decode(pt);
};

// A small Markdown to HTML converter: ## headings, paragraphs, - lists, 1. lists,
// **bold**, *italic*, [links](url) and > quotes. Enough for a case study.
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const inline = (s) => esc(s)
  .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
  .replace(/\*(.+?)\*/g, '<em>$1</em>')
  .replace(/\[(.+?)\]\((https?:\/\/[^)\s]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>');
const md = (src) => src.trim().split(/\n\s*\n/).map((block) => {
  const lines = block.split('\n').map((l) => l.trim());
  let m;
  if ((m = lines[0].match(/^(#{2,4})\s+(.*)/))) return `<h${m[1].length}>${inline(m[2])}</h${m[1].length}>`;
  if (lines.every((l) => /^[-*]\s+/.test(l))) return `<ul>${lines.map((l) => `<li>${inline(l.replace(/^[-*]\s+/, ''))}</li>`).join('')}</ul>`;
  if (lines.every((l) => /^\d+\.\s+/.test(l))) return `<ol>${lines.map((l) => `<li>${inline(l.replace(/^\d+\.\s+/, ''))}</li>`).join('')}</ol>`;
  if (lines.every((l) => l.startsWith('>'))) return `<blockquote><p>${inline(lines.map((l) => l.replace(/^>\s?/, '')).join(' '))}</p></blockquote>`;
  return `<p>${inline(lines.join(' '))}</p>`;
}).join('\n');

const locked = readdirSync(PUB).filter((f) => f.endsWith('.md') && !f.startsWith('_'))
  .filter((f) => /^locked:\s*true\s*$/m.test(readFileSync(`${PUB}/${f}`, 'utf8').split(/^---\s*$/m)[1] || ''));

for (const f of locked) {
  const p = `${PUB}/${f}`, src = readFileSync(p, 'utf8');
  if (mode === 'seal') {
    if (!existsSync(`${PRIV}/${f}`)) { console.log(`skip ${f}: no ${PRIV}/${f}`); continue; }
    const body = readFileSync(`${PRIV}/${f}`, 'utf8');
    const s = await seal(JSON.stringify({ md: body, html: md(body) }));
    const out = /^sealed:.*$/m.test(src)
      ? src.replace(/^sealed:.*$/m, `sealed: "${s}"`)
      : src.replace(/^---\s*$([\s\S]*?)^---\s*$/m, (all, fm) => `---${fm}sealed: "${s}"\n---`);
    writeFileSync(p, out);
    console.log(`sealed ${f}`);
  } else {
    const m = src.match(/^sealed:\s*"([^"]+)"/m);
    if (!m) { console.log(`skip ${f}: not sealed yet`); continue; }
    try {
      const { md: body } = JSON.parse(await unseal(m[1]));
      mkdirSync(PRIV, { recursive: true });
      writeFileSync(`${PRIV}/${f}`, body);
      console.log(`unsealed ${f}`);
    } catch { console.error(`wrong password for ${f}`); process.exitCode = 1; }
  }
}
