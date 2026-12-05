import "dotenv/config";
import express from "express";
import cors from "cors";
import path from "node:path";
import fs from "node:fs";
import crypto from "node:crypto";
import { fileURLToPath } from "node:url";

import authRouter from "./routes/auth.js";
import produkRouter from "./routes/produk.js";
import kategoriRouter from "./routes/kategori.js";
import pasarRouter from "./routes/pasar.js";
import kiosRouter from "./routes/kios.js";
import pedagangRouter from "./routes/pedagang.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..", "..");
const uploadsDir = path.resolve(__dirname, "..", "uploads");
const clientDist = path.join(rootDir, "client", "dist");

fs.mkdirSync(uploadsDir, { recursive: true });

const app = express();
app.use(cors());
app.use(express.json());

/**
 * Placeholder gambar otomatis.
 * Dipakai jika file asli belum ada di server/uploads.
 * Mengembalikan SVG bertema merah-putih yang dibuat dari nama file.
 */
function placeholderSvg(filename) {
  const base = filename.replace(/\.[a-z0-9]+$/i, "").replace(/[_-]+/g, " ").trim();
  const label = base
    .split(" ")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
  const hash = crypto.createHash("md5").update(filename).digest("hex");
  const hue = parseInt(hash.slice(0, 2), 16) % 30; // nuansa merah
  const bg1 = `hsl(${hue}, 85%, 52%)`;
  const bg2 = `hsl(${hue}, 78%, 38%)`;
  const isDenah = /denah/i.test(filename);
  const lines = label.split(/(?=\b(?:Zona|Blok|Lt|Lantai)\b)/g);
  const safe = label.length > 42 ? label.slice(0, 40) + "…" : label;

  return `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600" viewBox="0 0 800 600">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${bg1}"/>
      <stop offset="1" stop-color="${bg2}"/>
    </linearGradient>
  </defs>
  <rect width="800" height="600" fill="url(#g)"/>
  <g opacity="0.16" fill="#fff">
    <circle cx="120" cy="110" r="90"/>
    <circle cx="700" cy="500" r="130"/>
    <circle cx="640" cy="120" r="46"/>
  </g>
  ${
    isDenah
      ? `<g fill="none" stroke="#fff" stroke-width="6" opacity="0.75">
          <rect x="110" y="130" width="200" height="130" rx="10"/>
          <rect x="330" y="130" width="170" height="130" rx="10"/>
          <rect x="520" y="130" width="170" height="130" rx="10"/>
          <rect x="110" y="300" width="290" height="160" rx="10"/>
          <rect x="420" y="300" width="270" height="160" rx="10"/>
        </g>`
      : `<g fill="#fff" opacity="0.85">
          <circle cx="400" cy="250" r="96"/>
          <path d="M400 330 L360 420 h80 Z"/>
        </g>`
  }
  <text x="400" y="500" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif"
        font-size="34" font-weight="700" fill="#fff">${safe}</text>
  <text x="400" y="542" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif"
        font-size="18" fill="#ffffff" opacity="0.85">PasarKita · Katalog Pasar</text>
</svg>`;
}

// Static uploads + fallback placeholder
app.get("/uploads/:file", (req, res) => {
  const filename = path.basename(req.params.file);
  const filePath = path.join(uploadsDir, filename);
  if (fs.existsSync(filePath)) {
    return res.sendFile(filePath);
  }
  res.setHeader("Content-Type", "image/svg+xml");
  res.setHeader("Cache-Control", "public, max-age=3600");
  res.send(placeholderSvg(filename));
});

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", time: new Date().toISOString() });
});

app.use("/api/auth", authRouter);
app.use("/api/produk", produkRouter);
app.use("/api/kategori", kategoriRouter);
app.use("/api/pasar", pasarRouter);
app.use("/api/kios", kiosRouter);
app.use("/api/pedagang", pedagangRouter);

// Serve build frontend jika ada (mode produksi)
if (fs.existsSync(clientDist)) {
  app.use(express.static(clientDist));
  app.get("*", (req, res, next) => {
    if (req.path.startsWith("/api") || req.path.startsWith("/uploads")) {
      return next();
    }
    res.sendFile(path.join(clientDist, "index.html"));
  });
}

// 404 API
app.use("/api", (_req, res) => {
  res.status(404).json({ message: "Endpoint tidak ditemukan" });
});

// Error handler
app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(500).json({ message: "Terjadi kesalahan pada server" });
});

const port = Number(process.env.PORT || 4000);
app.listen(port, () => {
  console.log(`🛒 Katalog API berjalan di http://localhost:${port}`);
});
