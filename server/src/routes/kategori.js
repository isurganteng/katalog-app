import { Router } from "express";
import { query } from "../db.js";

const router = Router();

// GET /api/kategori
router.get("/", async (_req, res, next) => {
  try {
    const rows = await query(
      `SELECT id_kategori, nama_kategori, ikon_kategori
       FROM kategori_produk ORDER BY id_kategori ASC`,
    );
    res.json({ data: rows });
  } catch (err) {
    next(err);
  }
});

export default router;
