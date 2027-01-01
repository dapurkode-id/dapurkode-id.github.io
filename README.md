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
| `src/assets/media/` | Gambar artikel, portofolio, dan penulis |

Isi di atas juga bisa diubah lewat Pages CMS. Kolomnya diatur di `.pages.yml`, skema yang mengikat ada di `src/content.config.ts`, dan keduanya dijaga tetap cocok oleh `tests/cms.test.ts`. Cara pakainya ada di [docs/panduan-editor.md](docs/panduan-editor.md).

## Penayangan

Push ke `main` menjalankan pemeriksaan, build, lalu deploy ke GitHub Pages. Pull request hanya menjalankan pemeriksaan dan build. Di Settings > Pages, Source harus GitHub Actions dan Custom domain harus `dapurkode.id`.
