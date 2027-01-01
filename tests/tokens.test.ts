import assert from 'node:assert/strict';
import { test } from 'node:test';
import { kontras } from '../src/design/kontras.ts';
import { buatToken, periksaKontras, temaKeCss } from '../src/design/tokens.ts';

const gsm = { token: { oranye: '#F79420', merah: '#EE4237' }, turunan: { hitam: '#231F20' } };

test('kontras mengikuti rumus WCAG', () => {
  assert.equal(kontras('#000000', '#FFFFFF'), 21);
  assert.equal(kontras('#F79420', '#FFFFFF').toFixed(2), '2.28');
});

test('warna GSM lolos semua pasangan teks dan latar', () => {
  assert.doesNotThrow(() => periksaKontras(buatToken(gsm)));
});

test('warna yang membuat teks sulit dibaca ditolak', () => {
  const pudar = { ...gsm, turunan: { hitam: '#B08040' } };
  assert.throws(() => periksaKontras(buatToken(pudar)), /Tema terang: kontras tinta di atas latar/);
});

test('token GSM menjadi variabel CSS tanpa diubah', () => {
  const css = temaKeCss(buatToken(gsm));
  assert.match(css, /--oranye:#F79420/);
  assert.match(css, /--merah:#EE4237/);
});

test('tema gelap mengikuti perangkat dan bisa dipilih sendiri', () => {
  const css = temaKeCss(buatToken(gsm));
  assert.match(css, /prefers-color-scheme:dark\)\{:root:not\(\[data-tema=terang\]\)\{color-scheme:dark/);
  assert.match(css, /:root\[data-tema=gelap\]\{color-scheme:dark/);
});
