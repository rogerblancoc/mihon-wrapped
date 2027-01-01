// Builds small invented backups and checks the parser and the figures in index.html.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { gzipSync } from 'node:zlib';

const html = readFileSync(new URL('./index.html', import.meta.url), 'utf8');
const core = html.match(/<script id="core">([\s\S]*?)<\/script>/)[1];
const { gunzip, parseBackup, summarise } = new Function(core + ';return { gunzip, parseBackup, summarise }')();

const varint = n => { const o = []; n = BigInt(n); while (n > 127n) { o.push(Number(n & 127n) | 128); n >>= 7n; } return Buffer.from([...o, Number(n)]); };
const int = (k, n) => Buffer.concat([varint(k << 3), varint(n)]);
const len = (k, ...parts) => { const b = Buffer.concat(parts.map(p => Buffer.from(p))); return Buffer.concat([varint(k << 3 | 2), varint(b.length), b]); };
const at = (y, m, d, h = 12) => +new Date(y, m - 1, d, h);
const manga = (source, title, genres, reads) => len(1, int(1, source), len(3, title), ...genres.map(g => len(7, g)),
  ...reads.map(([t, min, done], i) => len(16, len(1, 'c' + i), len(2, 'Chapter ' + i), int(4, done ? 1 : 0))),
  ...reads.map(([t, min], i) => len(104, len(1, 'c' + i), int(2, t), int(3, min * 60000))));
const load = async (...parts) => parseBackup(await gunzip(new Uint8Array(gzipSync(Buffer.concat(parts)))));

const big = 9007199254740993n; // above 2^53: source ids must not be rounded
const reads = await load(
  manga(big, 'A', ['Action', 'Manhwa'], [[at(2025, 12, 31), 30, 1], [at(2026, 3, 28), 10, 1], [at(2026, 3, 29), 20, 1], [at(2026, 3, 30), 0, 0]]),
  manga(2, 'B', ['Drama'], [[at(2026, 8, 1, 23), 60, 1], [0, 5, 1]]),
  len(101, len(1, 'Source A'), int(2, big)), len(101, len(1, 'Source B'), int(2, 2)));
const s = summarise(reads, 2026);
assert.equal(s.n, 4);
assert.equal(s.done, 3);
assert.equal(s.untimed, 1);
assert.ok(Math.abs(s.h - 1.5) < 1e-9);
assert.equal(s.streak.len, 3); // crosses a clock change in Europe
assert.equal(s.prev.n, 1);
assert.equal(s.fresh, 1);
assert.deepEqual(s.genres.map(g => g.k), ['Action', 'Drama']); // format tags are dropped
assert.deepEqual(s.sources.map(x => [x.k, x.n]), [['Source A', 3], ['Source B', 1]]);
assert.equal(s.months[2].n, 3);
assert.equal(s.clock[23].n, 1);
assert.equal((await load(len(1, int(1, 2), len(3, 'No history')))).length, 0);
assert.throws(() => parseBackup(new TextEncoder().encode('not a backup')));
const covered = async link => (await load(len(1, int(1, 2), len(3, 'C'), len(9, link), len(104, len(1, 'c'), int(2, at(2026, 1, 1))))))[0].cover;
assert.equal(await covered('https://example.com/a.webp'), 'https://example.com/a.webp');
const tracked = await load(len(1, int(1, 2), len(3, 'T'), len(18, int(1, 1), int(100, 5)), len(18, int(1, 2), int(100, 30002)), len(104, len(1, 'c'), int(2, at(2026, 1, 1)))));
assert.equal(tracked[0].anilist, 30002);
for (const bad of ['http://10.0.0.1/a.webp', 'javascript:alert(1)', 'https://', '']) assert.equal(await covered(bad), '');
console.log('ok');
