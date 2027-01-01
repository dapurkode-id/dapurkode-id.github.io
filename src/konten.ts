import { getCollection, getEntry, type CollectionEntry } from 'astro:content';

export async function ambilSitus(): Promise<CollectionEntry<'situs'>['data']> {
  const entri = await getEntry('situs', 'situs');
  if (!entri) throw new Error('src/data/situs/situs.yaml tidak ditemukan.');
  return entri.data;
}

/** Artikel bertanggal lebih dulu dari yang terbaru, lalu artikel tanpa tanggal menurut judul. */
export async function ambilArtikel(): Promise<CollectionEntry<'articles'>[]> {
  const waktu = (e: CollectionEntry<'articles'>): number => e.data.publishedAt?.getTime() ?? 0;
  return (await getCollection('articles')).sort(
    (a, b) => waktu(b) - waktu(a) || a.data.title.localeCompare(b.data.title, 'id'),
  );
}

export async function ambilPortofolio(): Promise<CollectionEntry<'portfolios'>[]> {
  return (await getCollection('portfolios')).sort(
    (a, b) => b.data.projectDate.localeCompare(a.data.projectDate) || a.data.name.localeCompare(b.data.name, 'id'),
  );
}

export function formatBulan(tahunBulan: string): string {
  return new Date(`${tahunBulan}-01T00:00:00Z`).toLocaleDateString('id-ID', { month: 'long', year: 'numeric', timeZone: 'UTC' });
}

export function formatTanggal(tanggal: Date): string {
  return tanggal.toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
}
