# Panduan mengubah isi situs

Isi situs diubah lewat Pages CMS di [app.pagescms.org](https://app.pagescms.org). Tidak perlu memasang apa pun.

## Masuk pertama kali

1. Buka app.pagescms.org dan masuk dengan akun GitHub yang punya akses tulis ke repo ini.
2. Pasang aplikasi GitHub Pages CMS untuk organisasi `dapurkode-id`, dan pilih hanya repo `dapurkode-id.github.io`.
3. Buka repo itu dan pilih branch `main`.

## Menambah artikel

1. Buka **Artikel**, lalu buat entri baru.
2. Isi judul, ringkasan, gambar utama, penulis, topik, dan isi artikel.
3. Simpan. Situs diperbarui setelah proses di tab Actions GitHub selesai.

Nama berkas dibuat dari judul pertama kali dan menjadi alamat halamannya. Mengganti judul belakangan tidak mengubah alamat, jadi tautan lama tetap jalan.

Untuk video YouTube, isi kolom **ID video YouTube**. Jangan menempel kode sematan di isi artikel, karena editor bisa menghapusnya saat disimpan.

## Menambah portofolio

Waktu pengerjaan ditulis tahun dan bulan, misalnya `2021-06`. Setiap gambar galeri butuh keterangan yang menjelaskan isinya. Sebelum mengunggah tangkapan layar, pastikan tidak ada data pribadi klien di dalamnya.

## Jika perubahan tidak muncul

Setiap simpanan diperiksa dulu. Jika ada isian yang salah, situs yang sedang tayang tidak berubah. Buka tab **Actions** di GitHub, pilih proses yang bertanda merah, dan baca pesannya: nama berkas dan kolom yang salah tertulis di sana.

## Yang tidak ada di CMS

Warna, logo, dan tipografi mengikuti dokumen di folder `gsm/` dan diubah lewat pull request.
