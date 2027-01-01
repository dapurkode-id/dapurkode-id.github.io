# Situs Dapur Kode

Situs statis [dapurkode.id](https://dapurkode.id), dibangun dengan Astro dan tayang di GitHub Pages.

## Menjalankan

Butuh Node 22.23.4 atau lebih baru.

```bash
npm install
npm run dev      # http://localhost:4321
npm test         # kontras, kecocokan DESIGN.md, dan kecocokan CMS
npm run check    # tipe dan skema konten
npm run build    # hasil statis di dist/
npm run test:dist # tautan, canonical, dan alamat lama di dist/
```

## Aturan desain

`DESIGN.md` adalah acuan tampilan: warna, huruf, jarak, komponen, dan hal yang tidak dipakai. Nilainya dijaga tetap sama dengan kode oleh `tests/desain.test.ts`. Jika kenyamanan membaca bertentangan dengan aturan merek, kenyamanan membaca yang menang.

## Aturan merek

Folder `gsm/` adalah salinan terstruktur dari Graphic Standard Manual (`GSMDAPURKODEFINAL.pdf`), lengkap dengan nomor halaman sumber. Jika keduanya berbeda, PDF yang benar.

- Warna di situs dibuat dari `gsm/warna.md` saat build lewat adapter `src/design/tokens.ts`.
- Build gagal jika dokumen GSM hilang, skemanya salah, logo lebih kecil dari batas, atau kontras teks di bawah WCAG AA.
- Hal yang belum diatur GSM dicatat di kolom `todo`.

## Isi situs

| Lokasi | Isi |
| --- | --- |
| `src/data/situs/situs.yaml` | Deskripsi, email, alamat, media sosial |
| `src/data/layanan/` | Layanan |
| `src/data/testimoni/` | Testimoni klien |
| `src/content/articles/` | Artikel. `publishedAt` boleh kosong jika tanggalnya tidak diketahui |
| `src/content/portfolios/` | Portofolio. `projectDate` ditulis `TTTT-BB` |
| `src/content/articles-en/` | Terjemahan artikel. `original` menunjuk artikel aslinya |
| `src/teks/` | Teks antarmuka: menu, judul bagian, tombol |
| `src/assets/media/` | Gambar artikel, portofolio, dan penulis |

Isi di atas juga bisa diubah lewat Pages CMS. Kolomnya diatur di `.pages.yml`, skema yang mengikat ada di `src/content.config.ts`, dan keduanya dijaga tetap cocok oleh `tests/cms.test.ts`. Cara pakainya ada di [docs/panduan-editor.md](docs/panduan-editor.md).

## Dua bahasa

Bahasa Inggris adalah bahasa utama dan memakai alamat tanpa awalan. Bahasa Indonesia ada di bawah `/id/`. Alamat Indonesia lama dan alamat `/en/` dialihkan di `astro.config.ts`. Satu berkas di `src/pages/[...bahasa]/` menghasilkan keduanya, dan `src/bahasa.ts` mengatur alamatnya.

- Layanan, testimoni, dan portofolio menyimpan versi Inggris di kolom `en` pada berkas yang sama. Artikel punya berkas sendiri agar alamatnya ikut berbahasa Inggris.
- Isi yang belum diterjemahkan tidak tampil di halaman Inggris, jadi tidak ada halaman setengah terjemahan.
- `npm run check` gagal jika teks antarmuka Inggris kurang. `npm run test:dist` memeriksa bahasa halaman dan pasangan `hreflang`.

## Penayangan

Push ke `main` menjalankan pemeriksaan, build, lalu deploy ke GitHub Pages. Pull request hanya menjalankan pemeriksaan dan build. Di Settings > Pages, Source harus GitHub Actions dan Custom domain harus `dapurkode.id`.
