import { id } from './teks/id.ts';
import { en } from './teks/en.ts';

export const daftarBahasa = ['id', 'en'] as const;
export type Bahasa = (typeof daftarBahasa)[number];

const kamus = { id, en };

export const ambilTeks = (bahasa: Bahasa) => kamus[bahasa];

/** Bahasa Indonesia tanpa awalan agar alamat lama tetap jalan. Bahasa Inggris di bawah /en. */
export function jalur(bahasa: Bahasa, tujuan: string): string {
  return bahasa === 'id' ? tujuan : `/en${tujuan === '/' ? '' : tujuan}`;
}

export const jalurKontak = { id: '/kontak-kami', en: '/en/contact' } as const satisfies Record<Bahasa, string>;

/** Alamat satu halaman di tiap bahasa. Bahasa yang belum punya terjemahan dikosongkan. */
export type Alamat = Partial<Record<Bahasa, string>>;

export const keduaBahasa = (tujuan: string): Alamat => ({ id: jalur('id', tujuan), en: jalur('en', tujuan) });

/** Untuk getStaticPaths di src/pages/[...bahasa]/. */
export const ruteBahasa = daftarBahasa.map((bahasa) => ({
  params: { bahasa: bahasa === 'id' ? undefined : bahasa },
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
