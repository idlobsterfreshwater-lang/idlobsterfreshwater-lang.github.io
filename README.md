# ID LOBSTER Farm — Website

Website statis berbasis HTML, CSS, dan JavaScript.

## Menjalankan secara lokal
1. Ekstrak ZIP.
2. Buka folder `WEB INSTAGRAM`.
3. Buka `index.html` di browser (Chrome/Edge/Firefox).

Untuk pengujian yang lebih konsisten, jalankan server lokal dari folder tersebut:
- Python: `python -m http.server 8000`
- Buka `http://localhost:8000`

## Publikasi
Unggah seluruh isi folder `WEB INSTAGRAM` ke document root hosting (umumnya `public_html`). Pastikan `index.html` berada di document root.

## Fitur yang tersedia
- Feed bergaya Instagram dan navigasi story.
- Halaman edukasi Red Claw.
- Album dokumentasi, reels, aktivitas, pencarian, profil, dan form kunjungan.
- Form kunjungan menyimpan data di browser (localStorage) dan dapat disiapkan untuk dikirim melalui WhatsApp.

## Catatan penting sebelum dipublikasikan
- File `Assets/batch-01.jpg`, `batch-02.jpg`, dan `batch-03.jpg` adalah placeholder karena foto batch tersebut tidak ada di ZIP sumber. Ganti dengan foto dokumentasi asli.
- Konten video eksternal dan link sosial perlu diperiksa/diperbarui sesuai akun dan materi resmi farm.
- Form kunjungan saat ini tidak mengirim data ke server/database. Pengunjung dapat menyimpan data di browser atau mengirim detail melalui WhatsApp.
- Alamat farm di halaman profil hanya menyebut area Kabupaten Sukabumi; tambahkan alamat/patokan final bila memang ingin ditampilkan publik.
- Website ini belum memiliki backend, dashboard admin, autentikasi, atau database.

## Struktur utama
- `index.html` — beranda/feed
- `style.css` — stylesheet utama
- `script.js` — progressive enhancement
- `pages/` — halaman isi
- `Assets/` — gambar
