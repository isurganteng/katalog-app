import { Router } from "express";
import { query } from "../db.js";
import { authRequired, roleRequired } from "../middleware/auth.js";

const router = Router();

router.use(authRequired, roleRequired("pedagang"));

function pedagangId(req, res) {
  const id = req.auth?.id_pedagang;
  if (!id) {
    res.status(403).json({ message: "Akun belum terhubung ke kios" });
    return null;
  }
  return id;
}

// GET /api/pedagang/ringkasan
router.get("/ringkasan", async (req, res, next) => {
  try {
    const id = pedagangId(req, res);
    if (!id) return;

    const [kios] = await query(
      `SELECT d.nama_toko, d.nomor_blok_kios, d.status_buka, ps.nama_pasar
       FROM pedagang d JOIN pasar ps ON ps.id_pasar = d.id_pasar
       WHERE d.id_pedagang = ? LIMIT 1`,
      [id],
    );

    const [stat] = await query(
      `SELECT
        (SELECT COUNT(*) FROM produk WHERE id_pedagang = ?) AS jumlah_produk,
        (SELECT COUNT(*) FROM produk WHERE id_pedagang = ? AND status_stok = 'Habis') AS produk_habis,
        (SELECT COUNT(*) FROM detail_transaksi dt
          JOIN transaksi t ON t.id_transaksi = dt.id_transaksi
          WHERE dt.id_pedagang = ? AND t.status_pesanan = 'Disiapkan') AS pesanan_baru,
        (SELECT COALESCE(SUM(dt.subtotal), 0) FROM detail_transaksi dt
          JOIN transaksi t ON t.id_transaksi = dt.id_transaksi
          WHERE dt.id_pedagang = ? AND t.status_pembayaran = 'Lunas') AS pendapatan
      `,
      [id, id, id, id],
    );

    res.json({ data: { kios: kios ?? null, stat } });
  } catch (err) {
    next(err);
  }
});

// GET /api/pedagang/produk
router.get("/produk", async (req, res, next) => {
  try {
    const id = pedagangId(req, res);
    if (!id) return;

    const rows = await query(
      `SELECT p.id_produk, p.nama_produk, p.deskripsi, p.harga, p.satuan,
              p.stok_angka, p.status_stok, p.foto_produk,
              p.id_kategori, k.nama_kategori
       FROM produk p
       JOIN kategori_produk k ON k.id_kategori = p.id_kategori
       WHERE p.id_pedagang = ?
       ORDER BY p.id_produk ASC`,
      [id],
    );
    res.json({ data: rows });
  } catch (err) {
    next(err);
  }
});

// GET /api/pedagang/pesanan
router.get("/pesanan", async (req, res, next) => {
  try {
    const id = pedagangId(req, res);
    if (!id) return;

    const rows = await query(
      `SELECT dt.id_detail, dt.id_transaksi, dt.jumlah, dt.harga_saat_beli,
              dt.subtotal, dt.catatan,
              t.kode_invoice, t.created_at, t.metode_pengambilan,
              t.metode_pembayaran, t.status_pembayaran, t.status_pesanan,
              u.nama_lengkap AS nama_pembeli, u.no_hp AS no_hp_pembeli,
              p.nama_produk, p.satuan, p.foto_produk
       FROM detail_transaksi dt
       JOIN transaksi t ON t.id_transaksi = dt.id_transaksi
       JOIN produk p ON p.id_produk = dt.id_produk
       JOIN users u ON u.id_user = t.id_user
       WHERE dt.id_pedagang = ?
       ORDER BY t.created_at DESC, dt.id_detail DESC`,
      [id],
    );
    res.json({ data: rows });
  } catch (err) {
    next(err);
  }
});

export default router;
