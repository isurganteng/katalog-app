-- ============================================================
--  Katalog Pasar - Skema Database MySQL
--  Dibuat dari dokumen ERD pada folder baku
-- ============================================================

CREATE DATABASE IF NOT EXISTS `katalog-app`
  DEFAULT CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE `katalog-app`;

SET FOREIGN_KEY_CHECKS = 0;

DROP TABLE IF EXISTS `ulasan_kios`;
DROP TABLE IF EXISTS `detail_transaksi`;
DROP TABLE IF EXISTS `transaksi`;
DROP TABLE IF EXISTS `keranjang`;
DROP TABLE IF EXISTS `riwayat_harga`;
DROP TABLE IF EXISTS `produk`;
DROP TABLE IF EXISTS `kategori_produk`;
DROP TABLE IF EXISTS `users`;
DROP TABLE IF EXISTS `pedagang`;
DROP TABLE IF EXISTS `denah_pasar`;
DROP TABLE IF EXISTS `pasar`;

SET FOREIGN_KEY_CHECKS = 1;

-- 1. Pasar
CREATE TABLE `pasar` (
  `id_pasar` INT NOT NULL AUTO_INCREMENT,
  `nama_pasar` VARCHAR(150) NOT NULL,
  `alamat` VARCHAR(255) NOT NULL,
  `jam_operasional` VARCHAR(100) NOT NULL,
  `foto_pasar` VARCHAR(255) DEFAULT NULL,
  PRIMARY KEY (`id_pasar`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 2. Denah Pasar
CREATE TABLE `denah_pasar` (
  `id_denah` INT NOT NULL AUTO_INCREMENT,
  `id_pasar` INT NOT NULL,
  `nama_lantai_atau_blok` VARCHAR(150) NOT NULL,
  `gambar_denah` VARCHAR(255) DEFAULT NULL,
  PRIMARY KEY (`id_denah`),
  KEY `idx_denah_pasar` (`id_pasar`),
  CONSTRAINT `fk_denah_pasar` FOREIGN KEY (`id_pasar`) REFERENCES `pasar` (`id_pasar`)
    ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 3. Pedagang / Kios
CREATE TABLE `pedagang` (
  `id_pedagang` INT NOT NULL AUTO_INCREMENT,
  `id_pasar` INT NOT NULL,
  `id_denah` INT DEFAULT NULL,
  `nama_toko` VARCHAR(150) NOT NULL,
  `nama_pemilik` VARCHAR(150) NOT NULL,
  `nomor_blok_kios` VARCHAR(100) NOT NULL,
  `koordinat_x` DECIMAL(5,2) NOT NULL DEFAULT 0.00,
  `koordinat_y` DECIMAL(5,2) NOT NULL DEFAULT 0.00,
  `no_whatsapp` VARCHAR(20) DEFAULT NULL,
  `foto_kios` VARCHAR(255) DEFAULT NULL,
  `status_buka` ENUM('Buka','Tutup') NOT NULL DEFAULT 'Buka',
  PRIMARY KEY (`id_pedagang`),
  KEY `idx_pedagang_pasar` (`id_pasar`),
  KEY `idx_pedagang_denah` (`id_denah`),
  CONSTRAINT `fk_pedagang_pasar` FOREIGN KEY (`id_pasar`) REFERENCES `pasar` (`id_pasar`)
    ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `fk_pedagang_denah` FOREIGN KEY (`id_denah`) REFERENCES `denah_pasar` (`id_denah`)
    ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 4. Users (admin_pasar, pedagang, pembeli)
CREATE TABLE `users` (
  `id_user` INT NOT NULL AUTO_INCREMENT,
  `id_pedagang` INT DEFAULT NULL,
  `nama_lengkap` VARCHAR(150) NOT NULL,
  `username` VARCHAR(100) NOT NULL,
  `password` VARCHAR(255) NOT NULL,
  `no_hp` VARCHAR(20) DEFAULT NULL,
  `alamat_pengiriman` VARCHAR(255) DEFAULT NULL,
  `role` ENUM('admin_pasar','pedagang','pembeli') NOT NULL,
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id_user`),
  UNIQUE KEY `uq_users_username` (`username`),
  KEY `idx_users_pedagang` (`id_pedagang`),
  CONSTRAINT `fk_users_pedagang` FOREIGN KEY (`id_pedagang`) REFERENCES `pedagang` (`id_pedagang`)
    ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 5. Kategori Produk
CREATE TABLE `kategori_produk` (
  `id_kategori` INT NOT NULL AUTO_INCREMENT,
  `nama_kategori` VARCHAR(100) NOT NULL,
  `ikon_kategori` VARCHAR(255) DEFAULT NULL,
  PRIMARY KEY (`id_kategori`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 6. Produk
CREATE TABLE `produk` (
  `id_produk` INT NOT NULL AUTO_INCREMENT,
  `id_pedagang` INT NOT NULL,
  `id_kategori` INT NOT NULL,
  `nama_produk` VARCHAR(150) NOT NULL,
  `deskripsi` TEXT,
  `harga` INT NOT NULL,
  `satuan` VARCHAR(50) NOT NULL,
  `stok_angka` INT NOT NULL DEFAULT 0,
  `status_stok` ENUM('Tersedia','Habis') NOT NULL DEFAULT 'Tersedia',
  `foto_produk` VARCHAR(255) DEFAULT NULL,
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id_produk`),
  KEY `idx_produk_pedagang` (`id_pedagang`),
  KEY `idx_produk_kategori` (`id_kategori`),
  CONSTRAINT `fk_produk_pedagang` FOREIGN KEY (`id_pedagang`) REFERENCES `pedagang` (`id_pedagang`)
    ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `fk_produk_kategori` FOREIGN KEY (`id_kategori`) REFERENCES `kategori_produk` (`id_kategori`)
    ON DELETE RESTRICT ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 7. Riwayat Harga
CREATE TABLE `riwayat_harga` (
  `id_riwayat` INT NOT NULL AUTO_INCREMENT,
  `id_produk` INT NOT NULL,
  `harga_lama` INT NOT NULL,
  `harga_baru` INT NOT NULL,
  `tanggal_perubahan` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id_riwayat`),
  KEY `idx_riwayat_produk` (`id_produk`),
  CONSTRAINT `fk_riwayat_produk` FOREIGN KEY (`id_produk`) REFERENCES `produk` (`id_produk`)
    ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 8. Keranjang
CREATE TABLE `keranjang` (
  `id_keranjang` INT NOT NULL AUTO_INCREMENT,
  `id_user` INT NOT NULL,
  `id_produk` INT NOT NULL,
  `jumlah` INT NOT NULL DEFAULT 1,
  `catatan_pembeli` VARCHAR(255) DEFAULT NULL,
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id_keranjang`),
  KEY `idx_keranjang_user` (`id_user`),
  KEY `idx_keranjang_produk` (`id_produk`),
  CONSTRAINT `fk_keranjang_user` FOREIGN KEY (`id_user`) REFERENCES `users` (`id_user`)
    ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `fk_keranjang_produk` FOREIGN KEY (`id_produk`) REFERENCES `produk` (`id_produk`)
    ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 9. Transaksi
CREATE TABLE `transaksi` (
  `id_transaksi` INT NOT NULL AUTO_INCREMENT,
  `kode_invoice` VARCHAR(50) NOT NULL,
  `id_user` INT NOT NULL,
  `total_harga` INT NOT NULL,
  `ongkos_kirim` INT NOT NULL DEFAULT 0,
  `metode_pengambilan` ENUM('Kurir Pasar','Ambil di Kios') NOT NULL DEFAULT 'Ambil di Kios',
  `alamat_tujuan` VARCHAR(255) DEFAULT NULL,
  `metode_pembayaran` ENUM('QRIS','COD','Transfer') NOT NULL DEFAULT 'COD',
  `status_pembayaran` ENUM('Lunas','Belum Bayar','Dibatalkan') NOT NULL DEFAULT 'Belum Bayar',
  `status_pesanan` ENUM('Disiapkan','Selesai','Dibatalkan') NOT NULL DEFAULT 'Disiapkan',
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id_transaksi`),
  UNIQUE KEY `uq_transaksi_invoice` (`kode_invoice`),
  KEY `idx_transaksi_user` (`id_user`),
  CONSTRAINT `fk_transaksi_user` FOREIGN KEY (`id_user`) REFERENCES `users` (`id_user`)
    ON DELETE RESTRICT ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 10. Detail Transaksi
CREATE TABLE `detail_transaksi` (
  `id_detail` INT NOT NULL AUTO_INCREMENT,
  `id_transaksi` INT NOT NULL,
  `id_produk` INT NOT NULL,
  `id_pedagang` INT NOT NULL,
  `jumlah` INT NOT NULL,
  `harga_saat_beli` INT NOT NULL,
  `subtotal` INT NOT NULL,
  `catatan` VARCHAR(255) DEFAULT NULL,
  PRIMARY KEY (`id_detail`),
  KEY `idx_detail_transaksi` (`id_transaksi`),
  KEY `idx_detail_produk` (`id_produk`),
  KEY `idx_detail_pedagang` (`id_pedagang`),
  CONSTRAINT `fk_detail_transaksi` FOREIGN KEY (`id_transaksi`) REFERENCES `transaksi` (`id_transaksi`)
    ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `fk_detail_produk` FOREIGN KEY (`id_produk`) REFERENCES `produk` (`id_produk`)
    ON DELETE RESTRICT ON UPDATE CASCADE,
  CONSTRAINT `fk_detail_pedagang` FOREIGN KEY (`id_pedagang`) REFERENCES `pedagang` (`id_pedagang`)
    ON DELETE RESTRICT ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 11. Ulasan Kios
CREATE TABLE `ulasan_kios` (
  `id_ulasan` INT NOT NULL AUTO_INCREMENT,
  `id_pedagang` INT NOT NULL,
  `id_user` INT NOT NULL,
  `id_transaksi` INT DEFAULT NULL,
  `rating` TINYINT NOT NULL DEFAULT 5,
  `komentar` TEXT,
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id_ulasan`),
  KEY `idx_ulasan_pedagang` (`id_pedagang`),
  KEY `idx_ulasan_user` (`id_user`),
  KEY `idx_ulasan_transaksi` (`id_transaksi`),
  CONSTRAINT `fk_ulasan_pedagang` FOREIGN KEY (`id_pedagang`) REFERENCES `pedagang` (`id_pedagang`)
    ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `fk_ulasan_user` FOREIGN KEY (`id_user`) REFERENCES `users` (`id_user`)
    ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `fk_ulasan_transaksi` FOREIGN KEY (`id_transaksi`) REFERENCES `transaksi` (`id_transaksi`)
    ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================
--  Trigger: otomatis catat riwayat saat harga produk berubah
-- ============================================================
DROP TRIGGER IF EXISTS `trg_produk_riwayat_harga`;

DELIMITER $$
CREATE TRIGGER `trg_produk_riwayat_harga`
AFTER UPDATE ON `produk`
FOR EACH ROW
BEGIN
  IF NEW.harga <> OLD.harga THEN
    INSERT INTO `riwayat_harga` (`id_produk`, `harga_lama`, `harga_baru`, `tanggal_perubahan`)
    VALUES (NEW.id_produk, OLD.harga, NEW.harga, NOW());
  END IF;
END$$
DELIMITER ;
