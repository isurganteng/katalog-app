# Client — PWA PasarKita

React + TypeScript + Vite + Tailwind, dibungkus `vite-plugin-pwa`.

```bash
npm install
npm run dev      # http://localhost:5173 (proxy /api & /uploads ke :4000)
npm run build    # output ke dist/
npm run preview
```

## Halaman

| Route | Halaman |
|---|---|
| `/` | Beranda: pencarian, kategori, kios pilihan, produk |
| `/pasar` | Daftar pasar |
| `/pasar/:id` | Denah pasar interaktif + pin kios |
| `/kios` | Daftar kios |
| `/kios/:id` | Profil kios, produk, rating, ulasan |
| `/produk/:id` | Detail produk + grafik riwayat harga |
| `/masuk` | Login JWT / halaman akun (info user + logout) |
| `/pedagang` | Dashboard pedagang: statistik, kelola harga/stok, pesanan |

Halaman `/pedagang` dijaga `RequireRole` — hanya akun dengan role `pedagang`
yang bisa mengakses.

## Autentikasi

Token JWT disimpan di `localStorage` (`pasarkita_token`) dan otomatis dikirim
sebagai header `Authorization: Bearer <token>` oleh `lib/api.ts`.
`AuthProvider` memvalidasi sesi lewat `/api/auth/me` saat aplikasi dibuka.

## PWA

- `manifest.webmanifest`: nama, ikon, `standalone`, theme merah `#dc2626`
- Service worker (Workbox):
  - precache app shell
  - `CacheFirst` untuk `/uploads/*`
  - `NetworkFirst` untuk `/api/*`
- Banner install muncul otomatis saat browser mengizinkan (`beforeinstallprompt`)

## Tema

Warna utama merah (`brand` = palet `red` Tailwind, aksen `#dc2626`), latar putih.
