import { Router } from "express";
import { query } from "../db.js";

const router = Router();

const KIOS_BASE = `
  SELECT
    d.*, ps.nama_pasar, ps.alamat AS alamat_pasar, ps.jam_operasional,
    (SELECT COUNT(*) FROM produk p WHERE p.id_pedagang = d.id_pedagang) AS jumlah_produk,
    (SELECT ROUND(AVG(u.rating), 1) FROM ulasan_kios u WHERE u.id_pedagang = d.id_pedagang) AS rating_rata,
    (SELECT COUNT(*) FROM ulasan_kios u WHERE u.id_pedagang = d.id_pedagang) AS jumlah_ulasan
  FROM pedagang d
  JOIN pasar ps ON ps.id_pasar = d.id_pasar
`;

// GET /api/kios  (daftar semua kios)
router.get("/", async (_req, res, next) => {
  try {
    const rows = await query(`${KIOS_BASE} ORDER BY d.id_pedagang ASC`);
    res.json({ data: rows });
  } catch (err) {
    next(err);
  }
});

// GET /api/kios/:id_pedagang
router.get("/:id_pedagang", async (req, res, next) => {
  try {
    const { id_pedagang } = req.params;
    const rows = await query(`${KIOS_BASE} WHERE d.id_pedagang = ? LIMIT 1`, [
      id_pedagang,
    ]);
    if (!rows.length) {
      return res.status(404).json({ message: "Kios tidak ditemukan" });
    }

    const ulasan = await query(
      `SELECT u.id_ulasan, u.rating, u.komentar, u.created_at,
              us.nama_lengkap
       FROM ulasan_kios u
       JOIN users us ON us.id_user = u.id_user
       WHERE u.id_pedagang = ?
       ORDER BY u.created_at DESC, u.id_ulasan DESC`,
      [id_pedagang],
    );

    res.json({ data: { kios: rows[0], ulasan } });
  } catch (err) {
    next(err);
  }
});

export default router;
