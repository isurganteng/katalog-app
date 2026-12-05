import { Link, useParams } from "react-router-dom";
import {
  ChevronRight,
  MapPin,
  MessageCircle,
  Package,
  Store,
  Tag,
  TrendingUp,
} from "lucide-react";
import Layout from "../components/Layout";
import PageHeader from "../components/PageHeader";
import PriceChart from "../components/PriceChart";
import { ErrorState } from "../components/States";
import { useApi } from "../hooks/useApi";
import type { Produk, RiwayatHarga } from "../types";
import { imageUrl } from "../lib/api";
import { formatRupiah } from "../lib/format";

export default function ProdukDetail() {
  const { id } = useParams<{ id: string }>();
  const produk = useApi<Produk>(id ? `/api/produk/${id}` : null);
  const riwayat = useApi<RiwayatHarga[]>(
    id ? `/api/produk/${id}/riwayat-harga` : null,
  );

  const data = produk.data;
  const habis = data?.status_stok === "Habis";

  return (
    <Layout>
      <PageHeader title="Detail Produk" subtitle={data?.nama_toko} />

      {produk.loading && (
        <div className="p-4">
          <div className="aspect-square w-full animate-pulse rounded-2xl bg-neutral-100" />
        </div>
      )}
      {produk.error && (
        <div className="p-4">
          <ErrorState message={produk.error} onRetry={produk.reload} />
        </div>
      )}

      {data && (
        <>
          <div className="relative aspect-square w-full overflow-hidden bg-neutral-100">
            <img
              src={imageUrl(data.foto_produk)}
              alt={data.nama_produk}
              className={`h-full w-full object-cover ${habis ? "opacity-60 grayscale" : ""}`}
            />
            <span className="absolute left-4 top-4 inline-flex items-center gap-1 rounded-full bg-brand-600 px-2.5 py-1 text-[10px] font-bold uppercase text-white">
              <Tag size={11} /> {data.nama_kategori}
            </span>
            <span
              className={`absolute right-4 top-4 rounded-full px-2.5 py-1 text-[10px] font-bold uppercase text-white ${
                habis ? "bg-neutral-500" : "bg-green-500"
              }`}
            >
              {data.status_stok}
            </span>
          </div>

          <section className="space-y-4 p-4">
            <div>
              <h1 className="text-lg font-extrabold leading-snug text-neutral-900">
                {data.nama_produk}
              </h1>
              <p className="mt-1 text-2xl font-extrabold text-brand-600">
                {formatRupiah(data.harga)}
                <span className="text-sm font-medium text-neutral-400">
                  {data.satuan}
                </span>
              </p>
              <p className="mt-1 flex items-center gap-1 text-xs text-neutral-500">
                <Package size={13} />
                Stok tersedia: {data.stok_angka} {data.satuan.replace("/", "")}
              </p>
            </div>

            {data.deskripsi && (
              <div className="rounded-2xl border border-neutral-100 bg-white p-4 shadow-soft">
                <h2 className="mb-1 text-sm font-bold text-neutral-800">
                  Deskripsi
                </h2>
                <p className="text-xs leading-relaxed text-neutral-600">
                  {data.deskripsi}
                </p>
              </div>
            )}

            {/* Kios */}
            <Link
              to={`/kios/${data.id_pedagang}`}
              className="flex items-center gap-3 rounded-2xl border border-brand-100 bg-brand-50 p-3"
            >
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-white text-brand-600 shadow-soft">
                <Store size={20} />
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-bold text-neutral-800">
                  {data.nama_toko}
                </p>
                <p className="flex items-center gap-1 truncate text-[11px] text-neutral-500">
                  <MapPin size={11} /> {data.nama_pasar} ·{" "}
                  {data.nomor_blok_kios}
                </p>
              </div>
              <ChevronRight size={18} className="text-brand-400" />
            </Link>

            {/* Grafik harga */}
            <div className="rounded-2xl border border-neutral-100 bg-white p-4 shadow-soft">
              <div className="mb-3 flex items-center gap-1.5">
                <TrendingUp size={16} className="text-brand-600" />
                <h2 className="text-sm font-bold text-neutral-800">
                  Riwayat harga
                </h2>
              </div>
              {riwayat.loading ? (
                <div className="h-52 w-full animate-pulse rounded-xl bg-neutral-100" />
              ) : riwayat.error ? (
                <ErrorState
                  message={riwayat.error}
                  onRetry={riwayat.reload}
                />
              ) : (
                <PriceChart
                  riwayat={riwayat.data ?? []}
                  hargaSekarang={data.harga}
                />
              )}
            </div>

            <Link
              to={`/kios/${data.id_pedagang}`}
              className="flex items-center justify-center gap-2 rounded-full bg-brand-600 py-3 text-sm font-bold text-white shadow-card active:scale-[0.99]"
            >
              <MessageCircle size={17} />
              Pesan lewat kios
            </Link>
          </section>
        </>
      )}
    </Layout>
  );
}
