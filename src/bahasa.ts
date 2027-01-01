import { id } from './teks/id.ts';
import { en } from './teks/en.ts';

export const daftarBahasa = ['en', 'id'] as const;
export type Bahasa = (typeof daftarBahasa)[number];

/** Bahasa di alamat utama. Bahasa lain memakai awalan kodenya, misalnya /id/articles. */
export const bahasaUtama: Bahasa = 'en';

const kamus = { id, en };

export const ambilTeks = (bahasa: Bahasa) => kamus[bahasa];

export function jalur(bahasa: Bahasa, tujuan: string): string {
  return bahasa === bahasaUtama ? tujuan : `/${bahasa}${tujuan === '/' ? '' : tujuan}`;
}

export const jalurKontak = { en: '/contact', id: '/id/kontak-kami' } as const satisfies Record<Bahasa, string>;

/** Alamat satu halaman di tiap bahasa. Bahasa yang belum punya terjemahan dikosongkan. */
export type Alamat = Partial<Record<Bahasa, string>>;

export const keduaBahasa = (tujuan: string): Alamat => ({ id: jalur('id', tujuan), en: jalur('en', tujuan) });

/** Nilai [...bahasa] di alamat halaman. */
export const awalan = (bahasa: Bahasa): string | undefined => (bahasa === bahasaUtama ? undefined : bahasa);

/** Untuk getStaticPaths di src/pages/[...bahasa]/. */
export const ruteBahasa = daftarBahasa.map((bahasa) => ({
  params: { bahasa: awalan(bahasa) },
  props: { bahasa },
}));

export function navigasi(bahasa: Bahasa): { label: string; href: string }[] {
  const { nav } = ambilTeks(bahasa);
  return [
    { label: nav.layanan, href: `${jalur(bahasa, '/')}#layanan` },
    { label: nav.portofolio, href: jalur(bahasa, '/portfolios') },
    { label: nav.artikel, href: jalur(bahasa, '/articles') },
  ];
}
