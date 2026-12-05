import { Link } from "react-router-dom";
import { Compass } from "lucide-react";
import Layout from "../components/Layout";

export default function NotFound() {
  return (
    <Layout>
      <div className="flex min-h-[70vh] flex-col items-center justify-center px-6 text-center">
        <span className="grid h-16 w-16 place-items-center rounded-3xl bg-brand-50 text-brand-600">
          <Compass size={30} />
        </span>
        <h1 className="mt-4 text-lg font-extrabold text-neutral-900">
          Halaman tidak ditemukan
        </h1>
        <p className="mt-1 text-xs text-neutral-500">
          Tautan yang kamu buka mungkin sudah tidak tersedia.
        </p>
        <Link
          to="/"
          className="mt-5 rounded-full bg-brand-600 px-5 py-2.5 text-sm font-bold text-white"
        >
          Kembali ke beranda
        </Link>
      </div>
    </Layout>
  );
}
