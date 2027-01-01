// Memeriksa hasil build: alamat wajib, bahasa dan hreflang, tautan dan aset internal, canonical, dan domain lama.
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const dist = 'dist';
const asal = 'https://dapurkode.id';
const masalah = [];
const ada = (jalur) => /\.[a-z0-9]+$/.test(jalur) ? existsSync(join(dist, jalur)) : existsSync(join(dist, jalur, 'index.html'));

const alamatWajib = [
  '/en', '/en/articles', '/en/portfolios', '/en/contact',
  '/', '/articles', '/articles/page/2', '/kontak-kami', '/portfolios',
  '/articles/apakah-flutter-layak-untuk-dipelajari',
  '/articles/apakah-jquery-masih-diperlukan-untuk-saat-ini',
  '/articles/ini-dia-14-strategi-digital-marketing-yang-cocok-diterapkan',
  '/articles/mitos-seo-yang-merugikan-website-anda',
  '/portfolios/aplikasi-rama-shinta',
  '/portfolios/bizmart-point-of-sales',
  '/portfolios/cermin-pintar-telliframe',
  '/portfolios/e-book-analisis-beban-kerja-setda-prov-bali',
  '/portfolios/profile-company-d-modern-interior',
];
for (const jalur of alamatWajib) if (!ada(jalur)) masalah.push(`alamat wajib hilang: ${jalur}`);

const halaman = readdirSync(dist, { recursive: true }).map(String).filter((f) => f.endsWith('.html'));
const isi = new Map(halaman.map((f) => [f, readFileSync(join(dist, f), 'utf8')]));
const berkasUntuk = (jalur) => [...isi.keys()].find((f) => `/${f.replaceAll('\\', '/')}` === `${jalur.replace(/\/$/, '')}/index.html`);

for (const [berkas, html] of isi) {
  if (/dapurkode\.com/.test(html)) masalah.push(`${berkas}: menyebut dapurkode.com`);
  const pengalihan = html.includes('http-equiv="refresh"');
  if (!pengalihan && berkas !== '404.html') {
    const kanonis = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
    const harapan = `${asal}/${berkas.replaceAll('\\', '/').replace(/index\.html$/, '')}`;
    if (kanonis !== harapan) masalah.push(`${berkas}: canonical ${kanonis}, seharusnya ${harapan}`);
    if ((html.match(/<h1[\s>]/g) ?? []).length !== 1) masalah.push(`${berkas}: jumlah h1 bukan satu`);
  }
  if (!pengalihan) {
    const inggris = /^en[\\/]/.test(berkas);
    const bahasa = html.match(/<html lang="(\w+)"/)?.[1];
    if (bahasa !== (inggris ? 'en' : 'id')) masalah.push(`${berkas}: bahasa halaman ${bahasa}`);
    for (const [, kode, href] of html.matchAll(/<link rel="alternate" hreflang="(id|en)" href="([^"]+)"/g)) {
      const pasangan = isi.get(berkasUntuk(new URL(href).pathname));
      if (!pasangan) masalah.push(`${berkas}: hreflang ${kode} menuju halaman yang tidak ada: ${href}`);
      else if (!pasangan.includes(`hreflang="${inggris ? 'en' : 'id'}" href="${asal}/${berkas.replaceAll('\\', '/').replace(/index\.html$/, '')}"`)) {
        masalah.push(`${berkas}: hreflang ${kode} tidak dibalas oleh ${href}`);
      }
    }
  }
  const tautan = [...html.matchAll(/\s(?:href|src)="([^"]+)"/g)].map((m) => m[1]);
  const srcset = [...html.matchAll(/\ssrcset="([^"]+)"/g)].flatMap((m) => m[1].split(',').map((s) => s.trim().split(' ')[0]));
  for (const t of new Set([...tautan, ...srcset])) {
    if (!/^[/#]/.test(t)) continue;
    const [jalur, jangkar] = t.split('#');
    if (jalur && !ada(decodeURI(jalur))) masalah.push(`${berkas}: tautan putus ${t}`);
    else if (jangkar) {
      const tujuan = jalur ? isi.get(berkasUntuk(jalur)) : html;
      if (!tujuan?.includes(`id="${jangkar}"`)) masalah.push(`${berkas}: jangkar hilang ${t}`);
    }
  }
}

if (masalah.length) {
  console.error(masalah.join('\n'));
  process.exit(1);
}
console.log(`${isi.size} halaman diperiksa, tidak ada masalah.`);
