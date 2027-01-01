# Panduan untuk agen AI

- Sebelum mengubah tampilan, tata letak, atau teks antarmuka, baca `DESIGN.md`. Aturan di sana mengikat.
- Kenyamanan membaca menang atas aturan merek di `gsm/`, kecuali untuk logo.
- Jangan mengubah isi `gsm/` untuk menyesuaikan desain. Catat perbedaannya di `DESIGN.md`.
- Isi situs ada di `src/data/` dan `src/content/`. Jika skemanya berubah, perbarui `src/content.config.ts` dan `.pages.yml` bersamaan.
- Situs punya dua bahasa. Setiap teks baru ditulis di `src/teks/id.ts` dan `src/teks/en.ts`, dan isi baru diberi versi Inggris.
- Push ke `main` langsung menayangkan situs. Kerjakan perubahan lewat pull request.
