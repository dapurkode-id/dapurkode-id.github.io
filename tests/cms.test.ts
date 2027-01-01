import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { test } from 'node:test';
import { parse } from 'yaml';

interface Kolom { name: string; type: string; required?: boolean; list?: unknown; fields?: Kolom[]; options?: { media?: string } }
interface Isi { name: string; type: 'collection' | 'file'; path: string; fields: Kolom[] }
interface Media { name: string; input: string; output: string }

const cms = parse(readFileSync('.pages.yml', 'utf8')) as { media: Media[]; content: Isi[] };
const media = new Map(cms.media.map((m) => [m.name, m]));

function periksa(nilai: Record<string, unknown>, kolom: Kolom[], lokasi: string) {
  const dikenal = new Set(kolom.map((k) => k.name));
  for (const kunci of Object.keys(nilai)) assert.ok(dikenal.has(kunci), `${lokasi}: "${kunci}" tidak ada di .pages.yml`);
  for (const k of kolom) {
    const isi = nilai[k.name];
    if (isi === undefined) {
      assert.ok(!k.required, `${lokasi}: "${k.name}" wajib di .pages.yml tetapi kosong`);
      continue;
    }
    const butir = k.list ? (isi as unknown[]) : [isi];
    for (const b of butir) {
      if (k.fields) periksa(b as Record<string, unknown>, k.fields, `${lokasi} > ${k.name}`);
      if (k.type === 'image') {
        const m = media.get(k.options?.media ?? '');
        assert.ok(m, `${lokasi}: sumber media "${k.name}" tidak dikenal`);
        assert.ok(String(b).startsWith(`${m.output}/`), `${lokasi}: ${String(b)} di luar ${m.output}`);
        assert.ok(existsSync(String(b).replace(m.output, m.input)), `${lokasi}: ${String(b)} tidak ditemukan`);
      }
    }
  }
}

for (const isi of cms.content) {
  test(`konten "${isi.name}" cocok dengan .pages.yml`, () => {
    const berkas = isi.type === 'file' ? [isi.path] : readdirSync(isi.path).map((n) => `${isi.path}/${n}`);
    assert.ok(berkas.length > 0);
    for (const b of berkas) {
      const teks = readFileSync(b, 'utf8');
      const data = parse(b.endsWith('.md') ? (teks.split(/^---$/m)[1] ?? '') : teks) as Record<string, unknown>;
      periksa(data, isi.fields.filter((k) => k.name !== 'body'), b);
    }
  });
}
