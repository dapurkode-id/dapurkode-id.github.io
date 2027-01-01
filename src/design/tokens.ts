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
    redup: '#5E585A',
  };
}

export type Token = ReturnType<typeof buatToken>;

const AA_TEKS = 4.5;

/** Pasangan teks dan latar yang dipakai komponen. */
const pasangan: readonly [teks: keyof Token, latar: keyof Token][] = [
  ['hitam', 'putih'],
  ['hitam', 'oranye'],
  ['hitam', 'permukaan'],
  ['putih', 'hitam'],
  ['redup', 'putih'],
  ['redup', 'permukaan'],
  ['putih', 'redup'],
];

export function periksaKontras(token: Token): void {
  for (const [teks, latar] of pasangan) {
    const rasio = kontras(token[teks], token[latar]);
    if (rasio < AA_TEKS) {
      throw new Error(`Kontras ${teks} di atas ${latar} hanya ${rasio.toFixed(2)}:1, minimum ${AA_TEKS}:1.`);
    }
  }
}

export function tokenKeCss(token: Token): string {
  return `:root{${Object.entries(token).map(([nama, nilai]) => `--${nama}:${nilai}`).join(';')}}`;
}
