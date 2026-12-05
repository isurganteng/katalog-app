import { Router } from "express";
import bcrypt from "bcryptjs";
import { query } from "../db.js";
import { authRequired, signToken } from "../middleware/auth.js";

const router = Router();

const SAFE_FIELDS = `
  id_user, id_pedagang, nama_lengkap, username, no_hp,
  alamat_pengiriman, role
`;

// POST /api/auth/login
router.post("/login", async (req, res, next) => {
  try {
    const username = String(req.body?.username ?? "").trim();
    const password = String(req.body?.password ?? "");

    if (!username || !password) {
      return res
        .status(400)
        .json({ message: "Username dan password wajib diisi" });
    }

    const rows = await query(
      `SELECT * FROM users WHERE username = ? LIMIT 1`,
      [username],
    );

    if (!rows.length) {
      return res
        .status(401)
        .json({ message: "Username atau password salah" });
    }

    const user = rows[0];
    const cocok = await bcrypt.compare(password, user.password);
    if (!cocok) {
      return res
        .status(401)
        .json({ message: "Username atau password salah" });
    }

    const token = signToken(user);
    const safeUser = await query(
      `SELECT ${SAFE_FIELDS} FROM users WHERE id_user = ?`,
      [user.id_user],
    );

    res.json({ data: { token, user: safeUser[0] } });
  } catch (err) {
    next(err);
  }
});

// GET /api/auth/me
router.get("/me", authRequired, async (req, res, next) => {
  try {
    const rows = await query(
      `SELECT ${SAFE_FIELDS} FROM users WHERE id_user = ? LIMIT 1`,
      [req.auth.sub],
    );
    if (!rows.length) {
      return res.status(401).json({ message: "Akun tidak ditemukan" });
    }
    res.json({ data: rows[0] });
  } catch (err) {
    next(err);
  }
});

export default router;
