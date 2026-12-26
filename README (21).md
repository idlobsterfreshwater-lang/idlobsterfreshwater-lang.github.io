# ID LOBSTER — Modern multi-page website

## Menjalankan
Jalankan dari folder ini: `python -m http.server 8000`, lalu buka `http://localhost:8000`.
Semua halaman memakai path absolut dan dapat dijalankan di root hosting. Untuk hosting subfolder, sesuaikan base path pada href/src.

## Struktur
- `index.html`, `tentang.html`, `budidaya.html`, `kemitraan.html`, `keuntungan-mitra.html`, `ekspor-kkp.html`, `produk.html`, `galeri.html`, `faq.html`, `kontak.html`
- `css/tokens.css`, `css/layout.css`, `css/components.css`
- `js/nav.js`, `js/hero-slider.js`, `js/roi-calculator.js`, `js/form-router.js`
- `assets/` seluruh aset gambar asli dari ZIP
- `source-archive/` salinan lengkap isi ZIP sumber, termasuk halaman dan media asli yang tidak dipakai langsung oleh template baru.

## Mapping aset utama
- Hero slide 1: `assets/wallpaperselamatdatang.png`
- Hero slide 2 / produk konsumsi: `assets/lobsterdidlaamaquarium.jpg`
- Hero slide 3 / kolam: `assets/kolamterpal.jpg`
- Hero slide 4 / benih: `assets/burayak.jpg`
- Indukan: `assets/betina dan pejantan.jpg`, `assets/redclaw-jantan.jpg`, `assets/redclaw-betina.jpg`
- Air: `assets/kontrolair.jpg`, `assets/kontrolphair.jpg`
- Dokumentasi tambahan: `assets/WhatsApp Image 2026-12-26 at 08.41.55.jpeg`, `assets/WhatsApp Image 2026-12-26 at 08.43.27.jpeg`
- Video sumber tetap tersedia di `assets/` dan salinan lengkap berada di `source-archive/Assets/`.

## Sumber ZIP yang dipertahankan
Seluruh isi ZIP asli disalin ke `source-archive/` tanpa mengubah file. Konten yang dipakai pada halaman baru dirapikan dan ditulis ulang dengan mempertahankan fakta yang terdukung. Lokasi Google Maps dan nomor WhatsApp diambil dari halaman lokasi/profil/kemitraan sumber.

## Catatan sebelum publikasi
1. ZIP tidak memuat dokumen legalitas terperinci, alamat jalan lengkap, daftar harga/stok, data ROI aktual, maupun persyaratan DOA yang disepakati. Lengkapi hanya setelah diverifikasi.
2. Simulasi ROI adalah kalkulator ilustratif, bukan proyeksi atau jaminan keuntungan.
3. Buyback tidak diposisikan sebagai jaminan serapan tanpa batas. Tetapkan volume, mutu, harga, periode, dan mekanisme secara tertulis.
4. Export inquiry membuka WhatsApp dengan format pesan, belum terhubung ke backend/email/database. Untuk produksi, pasang endpoint server, validasi, anti-spam, dan kebijakan privasi.
5. Rujukan KKP/PDSPKP adalah tautan informasi resmi; website tidak mengklaim status binaan resmi.
6. Periksa ulang klasifikasi HS, ketentuan karantina, perizinan, sertifikat, dan aturan negara tujuan sebelum ekspor.
7. Semua gambar ZIP tetap tersedia. Video tidak otomatis diputar pada halaman baru; gunakan media dari `assets/` sesuai kebutuhan desain.
