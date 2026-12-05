import { Router } from "express";
import { query } from "../db.js";

const router = Router();

const BASE_SELECT = `
  SELECT
    p.id_produk, p.nama_produk, p.deskripsi, p.harga, p.satuan,
    p.stok_angka, p.status_stok, p.foto_produk,
    p.id_pedagang, p.id_kategori,
    k.nama_kategori, k.ikon_kategori,
    d.nama_toko, d.nomor_blok_kios, d.status_buka,
    ps.id_pasar, ps.nama_pasar
  FROM produk p
  JOIN pedagang d ON d.id_pedagang = p.id_pedagang
  JOIN kategori_produk k ON k.id_kategori = p.id_kategori
  JOIN pasar ps ON ps.id_pasar = d.id_pasar
`;

// GET /api/produk?search=&kategori=&id_pedagang=
router.get("/", async (req, res, next) => {
  try {
    const { search, kategori, id_pedagang } = req.query;
    const where = [];
    const params = [];

    if (search) {
      where.push("(p.nama_produk LIKE ? OR p.deskripsi LIKE ? OR d.nama_toko LIKE ?)");
      const term = `%${search}%`;
      params.push(term, term, term);
    }
    if (kategori) {
      where.push("p.id_kategori = ?");
      params.push(kategori);
    }
    if (id_pedagang) {
      where.push("p.id_pedagang = ?");
      params.push(id_pedagang);
    }

    const sql = `${BASE_SELECT}
      ${where.length ? `WHERE ${where.join(" AND ")}` : ""}
      ORDER BY p.id_produk ASC`;

    const rows = await query(sql, params);
    res.json({ data: rows });
  } catch (err) {
    next(err);
  }
});

// GET /api/produk/:id
router.get("/:id", async (req, res, next) => {
  try {
    const rows = await query(
      `${BASE_SELECT} WHERE p.id_produk = ? LIMIT 1`,
      [req.params.id],
    );
    if (!rows.length) {
      return res.status(404).json({ message: "Produk tidak ditemukan" });
    }
    res.json({ data: rows[0] });
  } catch (err) {
    next(err);
  }
});

// GET /api/produk/:id/riwayat-harga
router.get("/:id/riwayat-harga", async (req, res, next) => {
  try {
    const rows = await query(
      `SELECT id_riwayat, id_produk, harga_lama, harga_baru, tanggal_perubahan
       FROM riwayat_harga
       WHERE id_produk = ?
       ORDER BY tanggal_perubahan ASC, id_riwayat ASC`,
      [req.params.id],
    );
    res.json({ data: rows });
  } catch (err) {
    next(err);
  }
});

export default router;
