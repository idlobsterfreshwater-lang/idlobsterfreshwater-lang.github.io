# ID LOBSTER — Modern Aquaculture Corporate

Website statis multi-page berbahasa Indonesia. Jalankan dengan membuka `index.html` atau melalui server lokal (mis. `python -m http.server 8000`).

## Struktur
```text
id-lobster-modern/
├── index.html
├── tentang.html
├── budidaya.html
├── kemitraan.html
├── keuntungan-mitra.html
├── ekspor-kkp.html
├── produk.html
├── galeri.html
├── faq.html
├── kontak.html
├── css/
│   ├── tokens.css
│   ├── layout.css
│   └── components.css
├── js/
│   ├── nav.js
│   ├── hero-slider.js
│   ├── roi-calculator.js
│   └── form-router.js
├── assets/
│   ├── img/
│   │   ├── hero-1.png
│   │   ├── hero-2.jpeg
│   │   ├── hero-3.jpg
│   │   ├── hero-4.jpg
│   │   └── farm/
│   └── video/
└── README.md
```

## Mapping aset dari `ID-LOBSTER-Farm-Update-Lokasi.zip`
| File sumber | Tujuan |
|---|---|
| `Assets/wallpaperselamatdatang.png` | `assets/img/hero-1.png` |
| `Assets/WhatsApp Image 2026-12-26 at 08.41.55.jpeg` | `assets/img/hero-2.jpeg` |
| `Assets/images.jpg` | `assets/img/hero-3.jpg` |
| `Assets/lobsterdidlaamaquarium.jpg` | `assets/img/hero-4.jpg` |
| `Assets/kolamterpal.jpg` | `assets/img/farm/kolam-terpal.jpg` |
| `Assets/betina dan pejantan.jpg` | `assets/img/farm/betina-pejantan.jpg` |
| `Assets/2pejantansatubetina.jpg` | `assets/img/farm/seleksi-indukan.jpg` |
| `Assets/redclaw-betina.jpg`, `Assets/redclaw-jantan.jpg` | `assets/img/farm/` |
| `Assets/burayak.jpg` | `assets/img/farm/burayak.jpg` |
| `Assets/kontrolair.jpg`, `Assets/kontrolphair.jpg` | `assets/img/farm/` |
| `Assets/WhatsApp Image 2026-12-26 at 08.43.27.jpeg` | `assets/img/farm/dokumentasi-084327.jpeg` |
| `Assets/*.mp4` | `assets/video/farm-dokumentasi-1..N.mp4` |

Arsip HTML/CSS lama tidak dipakai sebagai halaman utama. Video dokumentasi dipertahankan di folder assets/video dan dapat disematkan sesuai kebutuhan editorial.

## Catatan lokasi & legalitas
Titik Google Maps yang ditemukan di `pages/lokasi.html` pada ZIP dipakai pada halaman Tentang dan Kontak: `https://maps.app.goo.gl/XummuLxd6BjFrta88?g_st=awb`. Nama alamat administratif dan dokumen legalitas tidak ditemukan dalam halaman lokasi yang tersedia, sehingga ditampilkan sebagai item verifikasi/placeholder, bukan klaim.

## Fitur
- Header sticky, mega-menu desktop, drawer navigasi mobile.
- Hero slider empat slide, jeda saat hover/fokus, tombol panah dan dot, reduced-motion support; slide pertama eager/high priority dan slide lain lazy.
- Kalkulator omzet, selisih omzet-biaya, dan ROI sederhana berbasis input.
- Form mitra dan export inquiry terpisah, diteruskan ke WhatsApp `+62 822-2888-2257`.
- Filter galeri berdasarkan fase.

## Batasan penting
Form saat ini memakai WhatsApp sebagai kanal pengiriman; belum ada backend/database. Kalkulator adalah simulasi kasar, bukan jaminan keuntungan. Klaim legalitas, sertifikasi, status binaan, ketersediaan produk, harga, dan buyback tidak dibuat tanpa dokumen/konfirmasi.
