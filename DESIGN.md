---
nama: Dapur Kode
versi: 3
dial: { energi: 1, ritme: 2, gerak: 1 }
warna:
  terang:
    oranye: "#F79420"
    merah: "#EE4237"
    tinta-oranye: "#231F20"
    latar: "#FFFFFF"
    permukaan: "#F4F3F3"
    tinta: "#231F20"
    redup: "#5E585A"
    garis: "#DAD7D7"
  gelap:
    oranye: "#F79420"
    merah: "#EE4237"
    tinta-oranye: "#231F20"
    latar: "#1A1718"
    permukaan: "#231F20"
    tinta: "#EDEAEA"
    redup: "#B5AEAF"
    garis: "#453F41"
huruf:
  judul: "'Jost Variable', Futura, 'Century Gothic', sans-serif"
  baca: "'Atkinson Hyperlegible Next Variable', system-ui, sans-serif"
  kode: "ui-monospace, 'Cascadia Mono', Consolas, Menlo, monospace"
ukuran:
  judul-1: clamp(34px, 5vw, 60px)
  judul-artikel: clamp(28px, 4vw, 46px)
  judul-2: clamp(26px, 3vw, 36px)
  judul-3: 21px
  teks-besar: clamp(18px, 1.6vw, 20px)
  teks: 18px
  teks-kecil: 16px
  teks-kode: 15px
jarak:
  jarak-bagian: clamp(48px, 6.5vw, 84px)
  jarak-isi: clamp(24px, 3.2vw, 40px)
  jarak-tepi: clamp(20px, 4vw, 40px)
  lebar-halaman: 1160px
  lebar-baca: 39rem
  sudut: 6px
  sasaran: 48px
---

# Desain dapurkode.id

Acuan untuk siapa pun, manusia atau AI, yang mengubah tampilan situs. Nilai di bagian atas berkas ini harus sama dengan `src/styles/global.css` dan `src/design/tokens.ts`. `tests/desain.test.ts` menggagalkan build jika berbeda.

## Arah

Situs agensi perangkat lunak dari Bali untuk pemilik usaha kecil dan menengah. Mereka datang untuk menilai hasil kerja dan mencari cara menghubungi, sering kali dari ponsel.

Tampilannya tenang: latar polos, ruang yang cukup, gambar hasil kerja, dan satu aksen oranye. Isi yang menonjol, bukan hiasannya.

## Urutan prioritas

1. Kenyamanan membaca di setiap perangkat.
2. Kejelasan isi dan langkah berikutnya.
3. Identitas merek dari `gsm/`.

Jika nomor 1 dan 3 bertentangan, nomor 1 yang menang. Logo tetap mengikuti `gsm/logo.md` tanpa kecuali.

### Perbedaan yang disengaja dari GSM

| GSM | Situs | Alasan |
| --- | --- | --- |
| Futura untuk tulisan | Jost hanya untuk judul, Atkinson Hyperlegible Next untuk teks | Huruf geometris rapat dan serupa bentuknya. Atkinson dirancang agar huruf mudah dibedakan |
| Oranye dan merah sama kuat | Oranye menjadi aksen, merah hanya penanda keadaan | Dua warna hangat yang luas melelahkan saat membaca |
| Elemen estetis isi dan garis | Hanya bentuk isi, di pembuka beranda dan bagian bawah halaman | Pola di belakang atau di dekat teks mengganggu bacaan |

## Warna

- `latar` untuk halaman. `permukaan` memisahkan bagian, paling banyak dua kali per halaman dan tidak berurutan.
- `tinta` untuk judul dan isi. `redup` hanya untuk keterangan pendek. `tinta-oranye` khusus teks di atas oranye.
- `oranye` untuk tombol utama dan ornamen. Jangan dipakai sebagai warna teks karena kontrasnya di tema terang hanya 2,28:1.
- `merah` untuk garis bawah menu aktif dan tautan yang disorot. Jangan dipakai sebagai warna teks atau latar.
- Semua pasangan warna harus terdaftar di `src/design/tokens.ts` dan lolos WCAG AA di kedua tema.

### Tema terang dan gelap

- Tema mengikuti pengaturan perangkat. Tombol di header menggantinya, dan pilihan itu diingat di peramban.
- Nama token menyebut peran, bukan warna. Komponen tidak boleh punya aturan khusus untuk salah satu tema.
- Tema gelap memakai hitam kecokelatan dari logo, bukan hitam pekat, dan teks putih lembut agar tidak silau.
- Gambar tidak digelapkan. Logo memakai versi berwarna dengan tulisan terang, sesuai GSM untuk latar hitam.

## Tipografi

- Ukuran huruf hanya dari skala di atas. Jangan menulis angka `font-size` di komponen.
- Teks terkecil 16px, kecuali blok kode. Isi artikel 18px dengan jarak baris 1,7.
- Panjang baris isi paling lebar `lebar-baca`, sekitar 75 karakter.
- Judul memakai huruf besar di awal kalimat. Hindari kapital semua, label kecil di atas judul, dan kata yang diwarnai berbeda.

## Tata letak

- Semua rata kiri. Setiap layar punya satu hal yang paling menonjol.
- Kelompokkan dengan jarak lebih dulu, lalu garis 1px. Jangan memasukkan kotak ke dalam kotak.
- Susunan mengikuti isi: layanan berupa daftar, portofolio dan artikel berupa gambar dengan judul, testimoni berupa kutipan.
- Di bawah 720px: satu kolom dan menu dilipat. Antara 720px dan 1000px: dua kolom jika isinya muat. Di atas 1000px: susunan penuh.
- Sasaran sentuh minimal 44px, kecuali daftar isi artikel di desktop (36px). Tombol setinggi `sasaran`.
- Tidak ada yang melayang di atas isi selain header.

## Komponen

| Komponen | Aturan |
| --- | --- |
| `Tombol` | `utama` oranye, satu per layar. `garis` untuk pilihan kedua |
| `Header` | Logo, tiga menu, tautan bahasa, tombol tema, dan tombol kontak. Di ponsel hanya logo, tautan bahasa, tombol tema, dan Menu |
| `TombolTema` | Ikon lingkaran setengah terisi, lambang umum untuk kontras terang dan gelap |
| `KepalaHalaman` | Judul dan satu paragraf tanpa latar khusus |
| `KisiPortofolio` | Gambar dan keterangan tanpa kotak. `sorot` membuat proyek terbaru lebih besar |
| `DaftarArtikel` | Gambar sampul, judul, dan topik. Dua sampai empat kolom di layar lebar |
| `Ornamen` | Di pembuka beranda dan di `Ajakan`, oranye, tidak pernah di belakang teks. Disembunyikan di bawah 720px |
| `PitaOrnamen` | Deretan separuh ornamen di tepi bawah footer, seperti tepi kain. Tampil di semua lebar |
| `Ajakan` | Penutup halaman di latar `permukaan`, satu tombol tanpa alamat email, dan ornamen terpotong di kanan dengan opasitas 50% agar tidak bersaing dengan `PitaOrnamen` |

## Gambar

- Jangan biarkan satu kolom kosong di samping isi yang panjang. Isi dengan gambar yang menjelaskan isi itu, atau pakai lebar penuh.
- Pakai gambar asli: tangkapan layar proyek, sampul artikel, atau foto merek. Jangan memakai foto stok orang yang seolah-olah tim atau klien.
- Gambar yang menjadi bukti diberi keterangan singkat. Gambar yang hanya mendampingi judul tautan memakai `alt=""`.

## Bahasa

- Semua halaman tersedia dalam Bahasa Indonesia dan Inggris karena sebagian klien adalah ekspatriat.
- Bahasa Inggris adalah bahasa utama: alamat tanpa awalan berbahasa Inggris, versi Indonesia ada di `/id/`.
- Tautan bahasa di header menulis bahasa tujuan (`EN` atau `ID`), terlihat di semua lebar, dan membuka halaman yang sama. Jangan memakai bendera: bendera melambangkan negara, bukan bahasa.
- Bahasa tidak diganti otomatis menurut perangkat atau lokasi. Pengunjung yang memilih.
- Teks antarmuka hanya ditulis di `src/teks/`, bukan di komponen. Terjemahan menyampaikan isi yang sama, tanpa klaim tambahan.
- Testimoni terjemahan diberi keterangan bahwa aslinya berbahasa Indonesia.

## Gerak

Hanya perubahan warna 0,15 detik saat disorot atau ditekan. Tanpa animasi yang berjalan sendiri dan tanpa efek muncul saat digulir.

## Yang tidak dipakai

Daftar ini disaring dari [anti-slop](https://github.com/miqdadbadjuber/anti-slop) 4.1.11 (MIT). Kode aturannya ditulis agar mudah dilacak.

- Jendela terminal tiruan dan bilah status (R-05, R-06).
- Gradasi, cahaya, kaca buram, dan bayangan (R-01, R-10, R-12, R-13).
- Ikon atau simbol yang tidak menambah informasi (R-04).
- Lencana, garis warna di sisi kartu, dan panah pada tombol (R-08, R-09, R-31).
- Angka, testimoni, atau klaim tanpa sumber (R-17, R-18, R-36).
- Tombol atau tautan tanpa tujuan (R-24, R-26).
- Tanda pisah panjang dalam teks (R-02).

## Sebelum mengubah tampilan

1. Pakai token dan komponen yang ada. Jika perlu nilai baru, ubah berkas ini dan kodenya dalam pull request yang sama.
2. Tulis alasan satu kalimat untuk setiap keputusan besar.
3. Periksa di lebar 320, 390, 768, 1024, dan 1440 piksel, di kedua tema, lalu dengan papan ketik saja.
4. Jalankan `npm test`, `npm run check`, `npm run build`, dan `npm run test:dist`.
