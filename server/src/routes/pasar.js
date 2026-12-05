import { Router } from "express";
import { query } from "../db.js";

const router = Router();

// GET /api/pasar
router.get("/", async (_req, res, next) => {
  try {
    const rows = await query(
      `SELECT ps.*,
        (SELECT COUNT(*) FROM pedagang d WHERE d.id_pasar = ps.id_pasar) AS jumlah_kios,
        (SELECT COUNT(*) FROM produk p
          JOIN pedagang d ON d.id_pedagang = p.id_pedagang
          WHERE d.id_pasar = ps.id_pasar) AS jumlah_produk
       FROM pasar ps
       ORDER BY ps.id_pasar ASC`,
    );
    res.json({ data: rows });
  } catch (err) {
    next(err);
  }
});

// GET /api/pasar/:id_pasar/denah
router.get("/:id_pasar/denah", async (req, res, next) => {
  try {
    const { id_pasar } = req.params;

    const pasarRows = await query(
      `SELECT * FROM pasar WHERE id_pasar = ? LIMIT 1`,
      [id_pasar],
    );
    if (!pasarRows.length) {
      return res.status(404).json({ message: "Pasar tidak ditemukan" });
    }

    const denahRows = await query(
      `SELECT * FROM denah_pasar WHERE id_pasar = ? ORDER BY id_denah ASC`,
      [id_pasar],
    );

    const kiosRows = await query(
      `SELECT d.id_pedagang, d.id_denah, d.nama_toko, d.nama_pemilik,
              d.nomor_blok_kios, d.koordinat_x, d.koordinat_y,
              d.no_whatsapp, d.foto_kios, d.status_buka,
              (SELECT COUNT(*) FROM produk p WHERE p.id_pedagang = d.id_pedagang) AS jumlah_produk,
              (SELECT ROUND(AVG(u.rating), 1) FROM ulasan_kios u WHERE u.id_pedagang = d.id_pedagang) AS rating_rata
       FROM pedagang d
       WHERE d.id_pasar = ?`,
      [id_pasar],
    );

    const denah = denahRows.map((row) => ({
      ...row,
      kios: kiosRows.filter((k) => k.id_denah === row.id_denah),
    }));

    res.json({ data: { pasar: pasarRows[0], denah } });
  } catch (err) {
    next(err);
  }
});

export default router;
