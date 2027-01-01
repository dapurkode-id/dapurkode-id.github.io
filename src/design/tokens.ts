import { kontras } from './kontras.ts';

export interface WarnaGsm {
  token: { oranye: string; merah: string };
  turunan: { hitam: string };
}

/** Adapter dari warna GSM ke token antarmuka. Warna netral adalah pelengkap web, bukan bagian GSM. */
export function buatToken(gsm: WarnaGsm) {
  const merek = { oranye: gsm.token.oranye, merah: gsm.token.merah, 'tinta-oranye': gsm.turunan.hitam };
  return {
    terang: {
      ...merek,
      latar: '#FFFFFF',
      permukaan: '#F4F3F3',
      tinta: gsm.turunan.hitam,
      redup: '#5E585A',
      garis: '#DAD7D7',
    },
    gelap: {
      ...merek,
      latar: '#1A1718',
      permukaan: gsm.turunan.hitam,
      tinta: '#EDEAEA',
      redup: '#B5AEAF',
      garis: '#453F41',
    },
  };
}

export type Tema = ReturnType<typeof buatToken>;
export type Token = Tema['terang'];

const AA_TEKS = 4.5;
const AA_PENANDA = 3;

/** Pasangan warna yang dipakai komponen, diperiksa di kedua tema. */
const pasangan: readonly [depan: keyof Token, belakang: keyof Token, minimum: number][] = [
  ['tinta', 'latar', AA_TEKS],
  ['tinta', 'permukaan', AA_TEKS],
  ['redup', 'latar', AA_TEKS],
  ['redup', 'permukaan', AA_TEKS],
  ['latar', 'redup', AA_TEKS],
  ['tinta-oranye', 'oranye', AA_TEKS],
  ['merah', 'latar', AA_PENANDA],
  ['merah', 'permukaan', AA_PENANDA],
];

export function periksaKontras(tema: Tema): void {
  for (const [nama, token] of Object.entries(tema)) {
    for (const [depan, belakang, minimum] of pasangan) {
      const rasio = kontras(token[depan], token[belakang]);
      if (rasio < minimum) {
        throw new Error(`Tema ${nama}: kontras ${depan} di atas ${belakang} hanya ${rasio.toFixed(2)}:1, minimum ${minimum}:1.`);
      }
    }
  }
}

/** Tema mengikuti perangkat, kecuali pengunjung memilih sendiri lewat data-tema. */
export function temaKeCss({ terang, gelap }: Tema): string {
  const isi = (skema: 'light' | 'dark', token: Token) =>
    `{color-scheme:${skema};${Object.entries(token).map(([nama, nilai]) => `--${nama}:${nilai}`).join(';')}}`;
  return [
    `:root${isi('light', terang)}`,
    `@media (prefers-color-scheme:dark){:root:not([data-tema=terang])${isi('dark', gelap)}}`,
    `:root[data-tema=gelap]${isi('dark', gelap)}`,
  ].join('');
}
