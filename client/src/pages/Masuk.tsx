import { Link } from "react-router-dom";
import { LogIn, ShieldCheck, Store, UserRound, ArrowLeft } from "lucide-react";
import Layout from "../components/Layout";

const roles = [
  {
    icon: UserRound,
    title: "Pembeli",
    desc: "Simpan keranjang dan riwayat pesanan.",
  },
  {
    icon: Store,
    title: "Pedagang",
    desc: "Kelola harga, stok, dan pesanan masuk.",
  },
  {
    icon: ShieldCheck,
    title: "Admin Pasar",
    desc: "Kelola kios, denah, dan verifikasi transaksi.",
  },
];

export default function Masuk() {
  return (
    <Layout>
      <div className="flex min-h-[70vh] flex-col px-4 pb-8 pt-6">
        <Link
          to="/"
          className="mb-6 inline-flex w-fit items-center gap-1.5 rounded-full border border-neutral-200 px-3 py-1.5 text-xs font-semibold text-neutral-600"
        >
          <ArrowLeft size={14} /> Kembali ke katalog
        </Link>

        <div className="rounded-3xl bg-gradient-to-br from-brand-600 to-brand-800 p-6 text-white shadow-card">
          <span className="grid h-12 w-12 place-items-center rounded-2xl bg-white/15">
            <LogIn size={24} />
          </span>
          <h1 className="mt-4 text-xl font-extrabold">Masuk ke PasarKita</h1>
          <p className="mt-1 text-xs leading-relaxed text-white/80">
            Fitur akun sedang disiapkan. Nantinya kamu bisa berbelanja,
            mengelola kios, dan memantau transaksi dalam satu aplikasi.
          </p>
        </div>

        <div className="mt-5 space-y-3">
          {roles.map((r) => (
            <div
              key={r.title}
              className="flex items-center gap-3 rounded-2xl border border-neutral-100 bg-white p-4 shadow-soft"
            >
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-600">
                <r.icon size={19} />
              </span>
              <div>
                <p className="text-sm font-bold text-neutral-800">{r.title}</p>
                <p className="text-[11px] text-neutral-500">{r.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <button
          disabled
          className="mt-6 w-full cursor-not-allowed rounded-full bg-neutral-200 py-3 text-sm font-bold text-neutral-400"
        >
          Segera hadir
        </button>
      </div>
    </Layout>
  );
}
