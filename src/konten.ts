import { getCollection, getEntry, type CollectionEntry } from 'astro:content';
import { ambilTeks, jalur, type Alamat, type Bahasa } from './bahasa.ts';

export async function ambilSitus(bahasa: Bahasa) {
  const entri = await getEntry('situs', 'situs');
  if (!entri) throw new Error('src/data/situs/situs.yaml tidak ditemukan.');
  const { en, ...situs } = entri.data;
  return bahasa === 'en' ? { ...situs, ...en } : situs;
}

export type Situs = Awaited<ReturnType<typeof ambilSitus>>;

/** Pilih isi menurut bahasa. Entri tanpa terjemahan Inggris tidak tampil di halaman Inggris. */
function pilih<T extends { en?: object | undefined }>(data: T[], bahasa: Bahasa): Omit<T, 'en'>[] {
  return data.flatMap(({ en, ...asli }) => (bahasa === 'id' ? [asli] : en ? [{ ...asli, ...en }] : []));
}

export async function ambilLayanan(bahasa: Bahasa) {
  const data = (await getCollection('layanan')).map((e) => e.data);
  return pilih(data.sort((a, b) => a.order - b.order), bahasa);
}

export async function ambilTestimoni(bahasa: Bahasa) {
  const data = (await getCollection('testimoni')).map((e) => e.data);
  return pilih(data.sort((a, b) => a.order - b.order), bahasa);
}

export interface Artikel {
  judul: string;
  deskripsi: string;
  topik: string[];
  href: string;
  slug: string;
  alamat: Alamat;
  /** Gambar, penulis, tanggal, dan video selalu dari artikel asli. */
  asli: CollectionEntry<'articles'>['data'];
  isi: CollectionEntry<'articles'> | CollectionEntry<'articlesEn'>;
}

/** Artikel bertanggal lebih dulu dari yang terbaru, lalu artikel tanpa tanggal menurut judul. */
export async function ambilArtikel(bahasa: Bahasa): Promise<Artikel[]> {
  const asli = await getCollection('articles');
  const terjemahan = new Map<string, CollectionEntry<'articlesEn'>>();
  for (const entri of await getCollection('articlesEn')) {
    const { original } = entri.data;
    if (!asli.some((e) => e.id === original)) throw new Error(`articles-en/${entri.id}: artikel asli "${original}" tidak ditemukan.`);
    if (terjemahan.has(original)) throw new Error(`Artikel "${original}" punya lebih dari satu terjemahan Inggris.`);
    terjemahan.set(original, entri);
  }

  const hasil = asli.flatMap((entri): Artikel[] => {
    const inggris = terjemahan.get(entri.id);
    const isi = bahasa === 'id' ? entri : inggris;
    if (!isi) return [];
    const alamat: Alamat = { id: jalur('id', `/articles/${entri.id}`) };
    if (inggris) alamat.en = jalur('en', `/articles/${inggris.id}`);
    return [{
      judul: isi.data.title, deskripsi: isi.data.description, topik: isi.data.tags,
      href: jalur(bahasa, `/articles/${isi.id}`), slug: isi.id, alamat, asli: entri.data, isi,
    }];
  });
  const waktu = (a: Artikel): number => a.asli.publishedAt?.getTime() ?? 0;
  return hasil.sort((a, b) => waktu(b) - waktu(a) || a.judul.localeCompare(b.judul, bahasa));
}

export async function ambilPortofolio(bahasa: Bahasa) {
  const hasil = (await getCollection('portfolios')).flatMap(({ id: slug, data: { en, images, ...asli } }) => {
    if (bahasa === 'en' && !en) return [];
    const alamat: Alamat = { id: jalur('id', `/portfolios/${slug}`) };
    if (en) alamat.en = jalur('en', `/portfolios/${slug}`);
    const teks = bahasa === 'en' && en ? en : {};
    const nama = bahasa === 'en' && en ? en.name : asli.name;
    return [{
      ...asli,
      ...teks,
      images: images.map(({ src, alt, altEn }) => ({ src, alt: bahasa === 'en' ? (altEn ?? nama) : alt })),
      slug,
      href: jalur(bahasa, `/portfolios/${slug}`),
      alamat,
    }];
  });
  return hasil.sort((a, b) => b.projectDate.localeCompare(a.projectDate) || a.name.localeCompare(b.name, bahasa));
}

export type Portofolio = Awaited<ReturnType<typeof ambilPortofolio>>[number];

export function formatBulan(tahunBulan: string, bahasa: Bahasa): string {
  return new Date(`${tahunBulan}-01T00:00:00Z`).toLocaleDateString(ambilTeks(bahasa).locale, { month: 'long', year: 'numeric', timeZone: 'UTC' });
}

export function formatTanggal(tanggal: Date, bahasa: Bahasa): string {
  return tanggal.toLocaleDateString(ambilTeks(bahasa).locale, { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
}
