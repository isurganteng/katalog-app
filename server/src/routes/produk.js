import { Router } from "express";
import { pool, query } from "../db.js";
import { authRequired, roleRequired } from "../middleware/auth.js";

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

// PUT /api/produk/:id/harga  (Pedagang pemilik kios)
router.put(
  "/:id/harga",
  authRequired,
  roleRequired("pedagang"),
  async (req, res, next) => {
    const conn = await pool.getConnection();
    try {
      const idPedagang = req.auth.id_pedagang;
      if (!idPedagang) {
        return res.status(403).json({ message: "Akun belum terhubung ke kios" });
      }

      const harga = Number(req.body?.harga);
      const stok = Number(req.body?.stok_angka);

      if (!Number.isInteger(harga) || harga < 0) {
        return res.status(400).json({ message: "Harga harus bilangan bulat >= 0" });
      }
      if (!Number.isInteger(stok) || stok < 0) {
        return res.status(400).json({ message: "Stok harus bilangan bulat >= 0" });
      }

      const status = stok > 0 ? "Tersedia" : "Habis";

      const [result] = await conn.execute(
        `UPDATE produk
         SET harga = ?, stok_angka = ?, status_stok = ?
         WHERE id_produk = ? AND id_pedagang = ?`,
        [harga, stok, status, req.params.id, idPedagang],
      );

      if (result.affectedRows === 0) {
        return res
          .status(404)
          .json({ message: "Produk tidak ditemukan atau bukan milik kios ini" });
      }

      const [rows] = await conn.execute(
        `SELECT p.id_produk, p.nama_produk, p.harga, p.satuan, p.stok_angka,
                p.status_stok, p.foto_produk, p.id_kategori, k.nama_kategori
         FROM produk p JOIN kategori_produk k ON k.id_kategori = p.id_kategori
         WHERE p.id_produk = ?`,
        [req.params.id],
      );

      res.json({ data: rows[0], message: "Harga & stok berhasil diperbarui" });
    } catch (err) {
      next(err);
    } finally {
      conn.release();
    }
  },
);

export default router;
