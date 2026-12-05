-- ============================================================
--  Seed data Katalog Pasar (dari dokumen baku)
-- ============================================================

USE `katalog-app`;

SET FOREIGN_KEY_CHECKS = 0;

TRUNCATE TABLE `ulasan_kios`;
TRUNCATE TABLE `detail_transaksi`;
TRUNCATE TABLE `transaksi`;
TRUNCATE TABLE `keranjang`;
TRUNCATE TABLE `riwayat_harga`;
TRUNCATE TABLE `produk`;
TRUNCATE TABLE `kategori_produk`;
TRUNCATE TABLE `users`;
TRUNCATE TABLE `pedagang`;
TRUNCATE TABLE `denah_pasar`;
TRUNCATE TABLE `pasar`;

-- 1. Data Pasar
INSERT INTO `pasar` (`id_pasar`, `nama_pasar`, `alamat`, `jam_operasional`, `foto_pasar`) VALUES
(1, 'Pasar Cik Puan', 'Jl. Tuanku Tambusai, Pekanbaru', '05:00 - 17:00 WIB', 'pasar_cik_puan.jpg'),
(2, 'Pasar Bawah', 'Jl. Saleh Abbas, Pekanbaru', '07:00 - 18:00 WIB', 'pasar_bawah.jpg');

-- 2. Data Denah Pasar
INSERT INTO `denah_pasar` (`id_denah`, `id_pasar`, `nama_lantai_atau_blok`, `gambar_denah`) VALUES
(1, 1, 'Lantai Dasar - Zona Basah (Sayur & Daging)', 'denah_cikpuan_lt1.png'),
(2, 1, 'Lantai Dasar - Zona Kering (Sembako & Bumbu)', 'denah_cikpuan_lt1_kering.png'),
(3, 2, 'Lantai 1 - Zona Oleh-Oleh & Pakaian', 'denah_pasarbawah_lt1.png');

-- 3. Data Pedagang / Kios
INSERT INTO `pedagang` (`id_pedagang`, `id_pasar`, `id_denah`, `nama_toko`, `nama_pemilik`, `nomor_blok_kios`, `koordinat_x`, `koordinat_y`, `no_whatsapp`, `foto_kios`, `status_buka`) VALUES
(1, 1, 1, 'Kios Sayur Segar Bu Ani', 'Siti Aminah', 'Blok A No. 04', 25.50, 40.00, '6281234567801', 'kios_bu_ani.jpg', 'Buka'),
(2, 1, 1, 'Lapak Daging & Ayam Pak Budi', 'Budi Santoso', 'Blok B No. 12', 60.20, 45.80, '6281234567802', 'kios_pak_budi.jpg', 'Buka'),
(3, 1, 2, 'Toko Sembako Jaya Abadi', 'Hendra Wijaya', 'Blok C No. 01', 15.00, 75.30, '6281234567803', 'kios_sembako_jaya.jpg', 'Buka'),
(4, 2, 3, 'Kios Keripik & Oleh-Oleh Melayu', 'Rina Marlina', 'Blok D No. 08', 50.00, 30.00, '6281234567804', 'kios_rina.jpg', 'Tutup');

-- 4. Data Users (password dummy bcrypt untuk teks "password123")
INSERT INTO `users` (`id_user`, `id_pedagang`, `nama_lengkap`, `username`, `password`, `no_hp`, `alamat_pengiriman`, `role`) VALUES
(1, NULL, 'Administrator Pasar', 'admin_pasar', '$2b$10$wRR/H9g9HLWypln0KNbtjetT8jCTib6yHGRc8BDLO4tB75n06Q7d.', '628110000001', 'Kantor Pengelola Pasar Lt. 2', 'admin_pasar'),
(2, 1, 'Siti Aminah (Bu Ani)', 'kios_buani', '$2b$10$wRR/H9g9HLWypln0KNbtjetT8jCTib6yHGRc8BDLO4tB75n06Q7d.', '6281234567801', 'Blok A No. 04 Pasar Cik Puan', 'pedagang'),
(3, 2, 'Budi Santoso', 'kios_pakbudi', '$2b$10$wRR/H9g9HLWypln0KNbtjetT8jCTib6yHGRc8BDLO4tB75n06Q7d.', '6281234567802', 'Blok B No. 12 Pasar Cik Puan', 'pedagang'),
(4, 3, 'Hendra Wijaya', 'kios_sembako', '$2b$10$wRR/H9g9HLWypln0KNbtjetT8jCTib6yHGRc8BDLO4tB75n06Q7d.', '6281234567803', 'Blok C No. 01 Pasar Cik Puan', 'pedagang'),
(5, NULL, 'Andi Pratama', 'andi_pembeli', '$2b$10$wRR/H9g9HLWypln0KNbtjetT8jCTib6yHGRc8BDLO4tB75n06Q7d.', '6285277889900', 'Jl. Sudirman Gg. Melati No. 15, Pekanbaru', 'pembeli'),
(6, NULL, 'Dewi Lestari', 'dewi_lestari', '$2b$10$wRR/H9g9HLWypln0KNbtjetT8jCTib6yHGRc8BDLO4tB75n06Q7d.', '6285211223344', 'Perum. Griya Indah Blok C2, Pekanbaru', 'pembeli');

-- 5. Data Kategori Produk
INSERT INTO `kategori_produk` (`id_kategori`, `nama_kategori`, `ikon_kategori`) VALUES
(1, 'Sayuran & Buah', 'icon_sayur.svg'),
(2, 'Daging, Ayam & Ikan', 'icon_daging.svg'),
(3, 'Sembako', 'icon_sembako.svg'),
(4, 'Bumbu Dapur', 'icon_bumbu.svg'),
(5, 'Makanan Khas & Oleh-Oleh', 'icon_oleholeh.svg');

-- 6. Data Produk
INSERT INTO `produk` (`id_produk`, `id_pedagang`, `id_kategori`, `nama_produk`, `deskripsi`, `harga`, `satuan`, `stok_angka`, `status_stok`, `foto_produk`) VALUES
(1, 1, 4, 'Cabai Merah Keriting', 'Cabai merah segar petikan pagi hari, pedas mantap', 48000, '/kg', 25, 'Tersedia', 'cabai_merah.jpg'),
(2, 1, 1, 'Bayam Hijau Segar', 'Bayam organik bebas pestisida, ikat besar', 4000, '/ikat', 40, 'Tersedia', 'bayam.jpg'),
(3, 1, 4, 'Bawang Merah Brebes', 'Bawang merah kering ukuran sedang-besar', 36000, '/kg', 30, 'Tersedia', 'bawang_merah.jpg'),
(4, 2, 2, 'Daging Sapi Has Dalam', 'Daging sapi lokal segar tanpa lemak berlebih', 140000, '/kg', 15, 'Tersedia', 'daging_sapi.jpg'),
(5, 2, 2, 'Ayam Potong Negeri', 'Ayam potong segar bersih, berat rata-rata 1.2 kg', 34000, '/ekor', 20, 'Tersedia', 'ayam_potong.jpg'),
(6, 3, 3, 'Beras Anak Daro Premium', 'Beras pulen wangi kualitas super kemasan 5 kg', 78000, '/karung 5kg', 50, 'Tersedia', 'beras_5kg.jpg'),
(7, 3, 3, 'Minyak Goreng Sawit 2L', 'Minyak goreng jernih kemasan pouch 2 liter', 35000, '/pouch', 0, 'Habis', 'minyak_2l.jpg'),
(8, 4, 5, 'Keripik Nanas Khas Riau', 'Keripik nanas renyah manis asam tanpa pemanis buatan', 25000, '/bungkus', 35, 'Tersedia', 'keripik_nanas.jpg');

-- 7. Data Riwayat Harga
INSERT INTO `riwayat_harga` (`id_riwayat`, `id_produk`, `harga_lama`, `harga_baru`, `tanggal_perubahan`) VALUES
(1, 1, 42000, 45000, '2026-12-01 07:00:00'),
(2, 1, 45000, 48000, '2026-12-04 06:30:00'),
(3, 4, 135000, 140000, '2026-12-02 06:00:00');

-- 8. Data Keranjang Belanja
INSERT INTO `keranjang` (`id_keranjang`, `id_user`, `id_produk`, `jumlah`, `catatan_pembeli`) VALUES
(1, 6, 3, 1, 'Pilih yang besar-besar ya Bu'),
(2, 6, 6, 1, 'Titip ikat yang kuat');

-- 9. Data Transaksi
INSERT INTO `transaksi` (`id_transaksi`, `kode_invoice`, `id_user`, `total_harga`, `ongkos_kirim`, `metode_pengambilan`, `alamat_tujuan`, `metode_pembayaran`, `status_pembayaran`, `status_pesanan`, `created_at`) VALUES
(1, 'INV-20261204-001', 5, 188000, 10000, 'Kurir Pasar', 'Jl. Sudirman Gg. Melati No. 15, Pekanbaru', 'QRIS', 'Lunas', 'Selesai', '2026-12-04 08:15:00'),
(2, 'INV-20261205-002', 5, 42000, 0, 'Ambil di Kios', NULL, 'COD', 'Belum Bayar', 'Disiapkan', '2026-12-05 09:00:00');

-- 10. Data Detail Transaksi
INSERT INTO `detail_transaksi` (`id_detail`, `id_transaksi`, `id_produk`, `id_pedagang`, `jumlah`, `harga_saat_beli`, `subtotal`, `catatan`) VALUES
(1, 1, 1, 1, 1, 48000, 48000, 'Cabai yang merah segar'),
(2, 1, 4, 2, 1, 140000, 140000, 'Tolong dipotong dadu untuk rendang'),
(3, 2, 5, 2, 1, 34000, 34000, 'Potong 8 bagian'),
(4, 2, 2, 1, 2, 4000, 8000, 'Pilih yang daunnya muda');

-- 11. Data Ulasan Kios
INSERT INTO `ulasan_kios` (`id_ulasan`, `id_pedagang`, `id_user`, `id_transaksi`, `rating`, `komentar`) VALUES
(1, 1, 5, 1, 5, 'Cabainya segar banget, timbangannya juga pas. Mantap Bu Ani!'),
(2, 2, 5, 1, 5, 'Daging sapinya empuk dan potongannya rapi sesuai permintaan.');

SET FOREIGN_KEY_CHECKS = 1;
