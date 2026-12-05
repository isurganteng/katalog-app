# Database — Katalog Pasar

DB MySQL bernama `katalog-app`, dibangun dari ERD pada folder `baku`.

## Import

```bash
# dari root proyek
npm run db:import

# atau manual (PowerShell)
& "D:\xampp\mysql\bin\mysql.exe" -u root -e "source E:/app/katalog-app/database/schema.sql"
& "D:\xampp\mysql\bin\mysql.exe" -u root -e "source E:/app/katalog-app/database/seed.sql"
```

`schema.sql` membuat 11 tabel + trigger `trg_produk_riwayat_harga` yang otomatis
mencatat perubahan harga produk ke `riwayat_harga`.

`seed.sql` mengisi data contoh: 2 pasar, 4 kios, 6 user, 5 kategori, 8 produk,
riwayat harga, keranjang, transaksi multi-kios, dan ulasan.

## Akun contoh

Semua password: `password123`

| Username | Role |
|---|---|
| `admin_pasar` | admin_pasar |
| `kios_buani` | pedagang |
| `kios_pakbudi` | pedagang |
| `kios_sembako` | pedagang |
| `andi_pembeli` | pembeli |
| `dewi_lestari` | pembeli |
