#!/usr/bin/env node
/**
 * Import schema.sql + seed.sql ke MySQL lokal.
 * Default memakai XAMPP: D:\xampp\mysql\bin\mysql.exe -u root
 *
 * Pakai:
 *   npm run db:import
 *   MYSQL_BIN="C:\\xampp\\mysql\\bin\\mysql.exe" MYSQL_USER=root MYSQL_PASS= npm run db:import
 */
import { execFileSync } from "node:child_process";
import { existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));

const candidates = [
  process.env.MYSQL_BIN,
  "D:\\xampp\\mysql\\bin\\mysql.exe",
  "C:\\xampp\\mysql\\bin\\mysql.exe",
  "E:\\Xampp\\mysql\\bin\\mysql.exe",
  "mysql",
].filter(Boolean);

const mysqlBin = candidates.find(
  (bin) => bin === "mysql" || existsSync(bin),
);

if (!mysqlBin) {
  console.error("MySQL client tidak ditemukan. Set MYSQL_BIN ke path mysql.exe.");
  process.exit(1);
}

const user = process.env.MYSQL_USER || "root";
const pass = process.env.MYSQL_PASS || "";

const runFile = (file) => {
  const full = join(__dirname, file);
  console.log(`>> import ${file}`);
  const args = ["-u", user];
  if (pass) args.push(`-p${pass}`);
  args.push("-e", `source ${full.replace(/\\/g, "/")}`);
  execFileSync(mysqlBin, args, { stdio: "inherit" });
};

try {
  runFile("schema.sql");
  runFile("seed.sql");
  console.log("\n✅ Database `katalog-app` berhasil di-import.");
} catch (err) {
  console.error("❌ Gagal import database:", err.message);
  process.exit(1);
}
