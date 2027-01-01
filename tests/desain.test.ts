import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { test } from 'node:test';
import { parse } from 'yaml';
import { buatToken } from '../src/design/tokens.ts';

interface Desain { warna: Record<'terang' | 'gelap', Record<string, string>>; huruf: Record<string, string>; ukuran: Record<string, string>; jarak: Record<string, string> }

const kepala = (berkas: string): unknown => parse(readFileSync(berkas, 'utf8').split(/^---$/m)[1] ?? '');
const desain = kepala('DESIGN.md') as Desain;
const css = readFileSync('src/styles/global.css', 'utf8');
const variabel = Object.fromEntries([...css.matchAll(/^\s+--([\w-]+):\s*(.+);$/gm)].map((m) => [m[1], m[2]]));
const komponen = readdirSync('src', { recursive: true }).map(String).filter((f) => f.endsWith('.astro'));

test('warna DESIGN.md sama dengan token dari GSM', () => {
  assert.deepEqual(desain.warna, buatToken(kepala('gsm/warna.md') as Parameters<typeof buatToken>[0]));
});

test('huruf, ukuran, dan jarak DESIGN.md sama dengan global.css', () => {
  assert.deepEqual(variabel, { ...desain.huruf, ...desain.ukuran, ...desain.jarak });
});

test('komponen hanya memakai ukuran huruf dan warna dari token', () => {
  for (const f of komponen) {
    const gaya = readFileSync(`src/${f}`, 'utf8').split('<style>')[1] ?? '';
    for (const [, nilai = ''] of gaya.matchAll(/font-size:\s*([^;}]+)/g)) {
      assert.match(nilai.trim(), /^(var\(--(judul|teks)[\w-]*\)|[\d.]+em)$/, `${f}: font-size ${nilai}`);
    }
    assert.doesNotMatch(gaya, /#[0-9a-f]{3,8}\b|rgba?\(|gradient\(|box-shadow|backdrop-filter/i, `${f}: warna atau efek di luar DESIGN.md`);
  }
});
