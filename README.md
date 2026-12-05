# PasarKita — Katalog Pasar Online (PWA)

Aplikasi katalog pasar online berbasis **PWA** dengan tema **merah-putih**.
Pengunjung bisa mencari produk, melihat detail & riwayat harga, menelusuri
profil kios, serta melihat **denah pasar interaktif** dengan pin kios.

> Dokumen perancangan asli disimpan di folder `baku/` dan **tidak di-commit**
> ke repository (lihat `.gitignore`).

## Teknologi

| Bagian | Stack |
|---|---|
| Frontend | React 18 + TypeScript + Vite + Tailwind CSS |
| PWA | `vite-plugin-pwa` (Workbox, auto-update, runtime cache) |
| Grafik | Recharts |
| Backend | Node.js + Express + `mysql2` |
| Database | MySQL (XAMPP) — database `katalog-app` |

## Struktur

```
katalog-app/
├─ client/     # PWA React
├─ server/     # REST API Express
├─ database/   # schema.sql, seed.sql, import.js
└─ baku/       # dokumen acuan (tidak di-commit)
```

## Menjalankan (development)

Prasyarat: Node.js 18+, MySQL XAMPP aktif.

```bash
# 1. install dependency (root, server, client)
npm run install:all

# 2. import database ke MySQL
npm run db:import

# 3. jalankan API (:4000) + web (:5173) sekaligus
npm run dev
```

Buka **http://localhost:5173**.

Jika MySQL memakai password / path XAMPP berbeda:

```bash
# server/.env  (copy dari server/.env.example)
DB_HOST=127.0.0.1
DB_PORT=3306
DB_USER=root
DB_PASSWORD=
DB_NAME=katalog-app

# import database
MYSQL_BIN="C:\xampp\mysql\bin\mysql.exe" MYSQL_USER=root npm run db:import
```

## Build produksi

```bash
npm run build     # build client -> client/dist
npm start         # jalankan server, sekaligus menyajikan client/dist
```

Buka **http://localhost:4000**.

## Fitur

- Katalog produk dengan pencarian & filter kategori
- Detail produk + grafik riwayat harga
- Daftar & profil kios, rating, dan ulasan
- Daftar pasar + denah interaktif (pin koordinat persentase)
- **Autentikasi JWT** (login 3 role, `/api/auth/me`, sesi 7 hari)
- Halaman akun dengan info user & logout
- **Dashboard pedagang**: kelola harga & stok produk, lihat pesanan masuk,
  ringkasan pendapatan, chat pembeli via WhatsApp
- PWA: installable, offline fallback, cache gambar & API
- Placeholder gambar otomatis (merah-putih) jika file belum tersedia

## Endpoint API

Lihat [`server/README.md`](server/README.md).

## Fase berikutnya

- Dashboard admin pasar (kelola kios, koordinat denah, verifikasi transaksi)

> Keranjang & checkout multi-lapak belum termasuk roadmap saat ini. Database
> masih menyimpan tabel terkait untuk kebutuhan pengembangan nanti.

## Akun contoh (seed)

Password semua akun: `password123` — lihat [`database/README.md`](database/README.md).
