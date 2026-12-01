// .claude/laws.mjs: B8's raises and two of the Cooler's push laws, kept beside house.mjs (which sits at his 600-line limit). The Cooler
// loads it; on its own it does nothing. Each takes the pushed tree L and its base B (as house.mjs reads them) and returns
// findings in the Cooler's shape. Both judge only what this push adds, so a repo's old lines never trip them.
//   B10 his tag, his words  a new unit tagged [matthew date] in the card, a rules file or decisions carries his quoted
//       words, in the unit itself or in the message of a pushed commit that touched that file. House rule: "A card rule's
//       matthew tag needs his quoted words". From BoltSense's dredd P6 (Amendment 15): his checker test planted a
//       [matthew 2026-11-14] line he never gave, and nothing in the kit noticed.
//   B11 no secrets          a pushed file shaped like a signing key, certificate, provisioning profile or env file is
//       refused; an encrypted copy (*.enc), a public key and an example env file are not. FantasySense-app's .gitignore
//       block, as a law; BoltSense's .gitignore records one real .p8 exposure.
import { spawnSync } from 'node:child_process';

const lf = s => String(s ?? '').replace(/\r\n/g, '\n');
const clip = (s, n) => (s.length <= n ? s : s.slice(0, Math.max(0, n - 3)) + '...');
const HIS = /\[matthew 20\d\d-\d\d-\d\d\]\s*$/;
const WHERE = /^(?:CLAUDE\.md|\.claude\/rules\/[^/]+\.md|docs\/decisions[^/]*\.md)$/i;
// Words in quotes: straight or curly, three words or more, so a quoted `name` or "yes" alone doesn't pass for his words.
const QUOTE = /["“][^"“”\n]*\S\s+\S+\s+\S[^"“”\n]*["”]/;
const SECRET = /(?:\.(?:p8|p12|pfx|mobileprovision|provisionprofile|cer|certSigningRequest|keystore|jks|pem|key)|(?:^|\/)\.env(?:\.[\w-]+)?|(?:^|\/)id_(?:rsa|ed25519|ecdsa))$/i;
const NOT_SECRET = /\.enc$|(?:^|\/)\.env\.(?:example|sample|template)$|\.pub$/i;
const BULLET = /^\s*(?:[-*+]|\d+\.)\s+/;
const norm = t => t.replace(BULLET, '').replace(/\s+/g, ' ').trim();

function git(root, ...a) {
  const r = spawnSync('git', a, { cwd: root, encoding: 'utf8', maxBuffer: 1 << 28, windowsHide: true });
  return r.status === 0 ? r.stdout ?? '' : '';
}
const isCommit = (root, rev) => !!git(root, 'rev-parse', '--verify', '-q', `${rev}^{commit}`).trim();

export function hisWords(root, base, sha, B, L) {
  const out = [], msgs = new Map();
  // A first push to an empty remote has no base to say which lines are new: every old line would look new, so it judges none.
  if (!isCommit(root, base)) return out;
  const said = f => {
    if (!msgs.has(f)) msgs.set(f, lf(git(root, 'log', '--format=%B%x00', `${base}..${sha}`, '--', f)).split('\0').some(m => QUOTE.test(m)));
    return msgs.get(f);
  };
  // A unit he already had, moved or re-wrapped (whitespace aside, from any doc at base), is not new. A tag ends a unit: a
  // bullet and its indented continuation lines, so a quote on the bullet's first line counts for the tag on its last.
  const had = norm(B.files.filter(x => /\.(?:md|txt)$/i.test(x)).map(x => lf(B.read(x) ?? '')).join(' '));
  for (const f of L.files.filter(x => WHERE.test(x))) {
    const lines = lf(L.read(f) ?? '').split('\n');
    lines.forEach((line, i) => {
      if (!HIS.test(line.trim())) return;
      let j = i;
      while (j > 0 && /^\s+\S/.test(lines[j]) && !BULLET.test(lines[j])) j--;
      const unit = norm(lines.slice(j, i + 1).join(' '));
      if (had.includes(unit) || QUOTE.test(unit) || said(f)) return;
      out.push({ law: 'B10 his tag, his words', file: `${f}:${i + 1}`, what: `"${clip(unit, 90)}" is tagged matthew with no words of his`,
        fix: 'quote his words in it, or in this commit\'s message as owner: "..."; if he gave a yes and no words, tag it confirmed', block: true, key: `B10|${f}|${unit}` });
    });
  }
  return out;
}

export function secrets(B, L) {
  const had = new Set(B.files);
  return L.files.filter(f => SECRET.test(f) && !NOT_SECRET.test(f) && !had.has(f)).map(f => ({ law: 'B11 no secrets', file: f,
    what: 'a key, certificate, profile or env file is in the push', fix: 'take it out of the commit and keep it outside the repo (git rm --cached, then .gitignore it); if it was ever pushed, rotate it', block: true, key: `B11|${f}` }));
}

// B8's raises, read here for house.mjs's line limit. "- Owner raised: <file> to <n>" raises one file; a type ("*.py") or a
// folder ("lab/") raises every file in it, to <n> or, with no number, with no limit. A card rule that says so in words
// raises too: "Code files in `lab/` and `tools/` have no 600-line limit (owner raised). [confirmed 2026-11-01]" (BlenderLab).
// Either counts only with his tag, [matthew date] or [confirmed date]: a tagged line in his card is his ruling, so the kit
// reads it as written and never asks for it again ("if it's in a file saying a thing I likely said it myself", 2026-11-29).
const VENDOR = /(?:^|\/)(?:node_modules|vendor|third_?party|packages|library)\/|\.min\.js$/i;
const HIS_TAG = /\[(?:matthew|confirmed) \d{4}-\d{2}-\d{2}\b/;
export function limits(cardText) {
  const t = lf(cardText ?? ''), skip = [], raised = new Map();
  for (const m of t.matchAll(/^\s*(?:[-*]\s+)?Borg skip:\s*(.+)$/gim)) skip.push(...m[1].replace(/\[[^\]]*\]/g, '').split(/[\s,]+/).map(w => w.replace(/[`'"]/g, '')).filter(Boolean));
  for (const [, tag, rest] of t.matchAll(/^\s*-\s+(Owner raised:)?\s*(.+)$/gim)) {
    if (!HIS_TAG.test(rest)) continue;
    const words = rest.replace(/\[[^\]]*\]/g, '');
    if (!tag) { if (/\bno 600-line limit\b/i.test(words)) for (const [, f] of words.matchAll(/`(\*\.\w+|[\w.-][\w./-]*\/|[^\s`]+\.\w+)`/g)) raised.set(f, Infinity); continue; }
    for (const [, f, n] of words.matchAll(/`?([^\s`,;]+)`? to (\d+)/g)) raised.set(f, +n);
    for (const [, f] of words.matchAll(/(?:^|[\s,;])`?(\*\.\w+|[\w.-][\w./-]*\/)(?![\w/])(?!`?\s+to\s+\d)/g)) raised.set(f, Infinity);
  }
  return { skip, raised };
}
export function caps(cardText, limit) {
  const { skip, raised } = limits(cardText);
  const byType = f => [...raised].find(([k]) => (k.endsWith('/') ? f.startsWith(k) : k.startsWith('*.') && f.toLowerCase().endsWith(k.slice(1).toLowerCase())))?.[1];
  return f => (VENDOR.test(f) || skip.some(w => (w.endsWith('/') ? f.startsWith(w) : f === w)) ? Infinity : raised.get(f) ?? byType(f) ?? limit);
}
