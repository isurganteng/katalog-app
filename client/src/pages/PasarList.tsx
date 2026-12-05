import { Link } from "react-router-dom";
import { Clock, MapPin, Package, Store, ChevronRight } from "lucide-react";
import Layout from "../components/Layout";
import PageHeader from "../components/PageHeader";
import { ErrorState, RowSkeleton } from "../components/States";
import { useApi } from "../hooks/useApi";
import type { Pasar } from "../types";
import { imageUrl } from "../lib/api";

export default function PasarList() {
  const pasar = useApi<Pasar[]>("/api/pasar");

  return (
    <Layout>
      <PageHeader
        title="Daftar Pasar"
        subtitle="Pilih pasar untuk melihat denah kios"
      />

      <section className="space-y-4 p-4">
        {pasar.loading && <RowSkeleton count={2} />}
        {pasar.error && (
          <ErrorState message={pasar.error} onRetry={pasar.reload} />
        )}

        {pasar.data?.map((p) => (
          <Link
            key={p.id_pasar}
            to={`/pasar/${p.id_pasar}`}
            className="block overflow-hidden rounded-2xl border border-neutral-100 bg-white shadow-soft transition-transform active:scale-[0.99]"
          >
            <div className="relative h-36 w-full overflow-hidden bg-neutral-100">
              <img
                src={imageUrl(p.foto_pasar)}
                alt={p.nama_pasar}
                loading="lazy"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/5 to-transparent" />
              <div className="absolute inset-x-3 bottom-3 flex items-center justify-between text-white">
                <h2 className="text-base font-extrabold drop-shadow">
                  {p.nama_pasar}
                </h2>
                <span className="rounded-full bg-white/20 px-2 py-0.5 text-[10px] font-bold backdrop-blur">
                  {p.jumlah_kios} kios
                </span>
              </div>
            </div>

            <div className="space-y-2 p-3">
              <p className="flex items-start gap-1.5 text-xs text-neutral-600">
                <MapPin size={13} className="mt-0.5 shrink-0 text-brand-600" />
                {p.alamat}
              </p>
              <div className="flex items-center gap-4 text-[11px] text-neutral-500">
                <span className="inline-flex items-center gap-1">
                  <Clock size={12} className="text-brand-500" />
                  {p.jam_operasional}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Package size={12} className="text-brand-500" />
                  {p.jumlah_produk} produk
                </span>
              </div>
              <div className="flex items-center justify-between border-t border-neutral-100 pt-2">
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-brand-600">
                  <Store size={13} /> Lihat denah interaktif
                </span>
                <ChevronRight size={16} className="text-neutral-300" />
              </div>
            </div>
          </Link>
        ))}
      </section>
    </Layout>
  );
}
