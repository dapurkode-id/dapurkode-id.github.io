import { kontras } from './kontras.ts';

export interface WarnaGsm {
  token: { oranye: string; merah: string };
  turunan: { hitam: string };
}

/** Adapter dari warna GSM ke token antarmuka. Warna netral adalah pelengkap web, bukan bagian GSM. */
export function buatToken(gsm: WarnaGsm) {
  return {
    oranye: gsm.token.oranye,
    merah: gsm.token.merah,
    hitam: gsm.turunan.hitam,
    putih: '#FFFFFF',
    permukaan: '#F4F3F3',
    garis: '#DAD7D7',
    'garis-gelap': '#4A4546',
    redup: '#5E585A',
    'redup-gelap': '#BDB7B8',
  };
}

export type Token = ReturnType<typeof buatToken>;

const AA_TEKS = 4.5;
const AA_JUDUL = 3;

/** Pasangan teks dan latar yang dipakai komponen. Teks putih di atas merah hanya untuk judul besar. */
const pasangan: readonly [teks: keyof Token, latar: keyof Token, minimum: number][] = [
  ['hitam', 'putih', AA_TEKS],
  ['hitam', 'oranye', AA_TEKS],
  ['hitam', 'permukaan', AA_TEKS],
  ['putih', 'hitam', AA_TEKS],
  ['oranye', 'hitam', AA_TEKS],
  ['redup', 'putih', AA_TEKS],
  ['redup', 'permukaan', AA_TEKS],
  ['redup-gelap', 'hitam', AA_TEKS],
  ['putih', 'merah', AA_JUDUL],
];

export function periksaKontras(token: Token): void {
  for (const [teks, latar, minimum] of pasangan) {
    const rasio = kontras(token[teks], token[latar]);
    if (rasio < minimum) {
      throw new Error(`Kontras ${teks} di atas ${latar} hanya ${rasio.toFixed(2)}:1, minimum ${minimum}:1.`);
    }
  }
}

export function tokenKeCss(token: Token): string {
  return `:root{${Object.entries(token).map(([nama, nilai]) => `--${nama}:${nilai}`).join(';')}}`;
}
