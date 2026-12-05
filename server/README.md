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

| Method | Endpoint | Akses | Keterangan |
|---|---|---|---|
| GET | `/api/health` | Publik | Cek status server |
| POST | `/api/auth/login` | Publik | Login semua role, balikan `{ token, user }` |
| GET | `/api/auth/me` | Bearer JWT | Profil user yang sedang login |
| GET | `/api/produk` | Publik | Filter `?search=`, `?kategori=`, `?id_pedagang=` |
| GET | `/api/produk/:id` | Publik | Detail satu produk |
| GET | `/api/produk/:id/riwayat-harga` | Publik | Riwayat fluktuasi harga |
| GET | `/api/kategori` | Publik | Daftar kategori |
| GET | `/api/pasar` | Publik | Daftar pasar + jumlah kios/produk |
| GET | `/api/pasar/:id/denah` | Publik | Denah + titik koordinat kios (%) |
| GET | `/api/kios` | Publik | Daftar kios |
| GET | `/api/kios/:id_pedagang` | Publik | Profil kios, rating, ulasan |
| PUT | `/api/produk/:id/harga` | Pedagang | Ubah harga & stok (trigger mencatat riwayat) |
| GET | `/api/pedagang/ringkasan` | Pedagang | Statistik kios (produk, habis, pesanan, pendapatan) |
| GET | `/api/pedagang/produk` | Pedagang | Produk milik kios yang login |
| GET | `/api/pedagang/pesanan` | Pedagang | Item pesanan masuk untuk kios |

## Autentikasi JWT

```http
POST /api/auth/login
Content-Type: application/json

{ "username": "admin_pasar", "password": "password123" }
```

Respons:

```json
{ "data": { "token": "<jwt>", "user": { "id_user": 1, "role": "admin_pasar", "...": "..." } } }
```

Kirim token pada request berikutnya:

```http
Authorization: Bearer <jwt>
```

`JWT_SECRET` dan `JWT_EXPIRES_IN` diatur di `.env`.

Gambar dilayani dari `/uploads/:file`. Jika file belum ada, server otomatis
mengembalikan placeholder SVG bertema merah-putih.
