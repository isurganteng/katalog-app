# Server — Katalog Pasar API

Express + MySQL (`mysql2`). Melayani data katalog publik untuk fase 1.

## Menjalankan

```bash
cd server
npm install
copy .env.example .env   # sesuaikan kredensial MySQL
npm run dev              # http://localhost:4000
```

## Endpoint publik

| Method | Endpoint | Keterangan |
|---|---|---|
| GET | `/api/health` | Cek status server |
| GET | `/api/produk` | Filter `?search=`, `?kategori=`, `?id_pedagang=` |
| GET | `/api/produk/:id` | Detail satu produk |
| GET | `/api/produk/:id/riwayat-harga` | Riwayat fluktuasi harga |
| GET | `/api/kategori` | Daftar kategori |
| GET | `/api/pasar` | Daftar pasar + jumlah kios/produk |
| GET | `/api/pasar/:id/denah` | Denah + titik koordinat kios (%) |
| GET | `/api/kios` | Daftar kios |
| GET | `/api/kios/:id_pedagang` | Profil kios, rating, ulasan |

Gambar dilayani dari `/uploads/:file`. Jika file belum ada, server otomatis
mengembalikan placeholder SVG bertema merah-putih.
