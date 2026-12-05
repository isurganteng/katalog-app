import { useParams } from "react-router-dom";
import {
  Clock,
  MapPin,
  MessageCircle,
  Package,
  Store,
  UserRound,
} from "lucide-react";
import Layout from "../components/Layout";
import PageHeader from "../components/PageHeader";
import RatingStars from "../components/RatingStars";
import ProductCard from "../components/ProductCard";
import {
  EmptyState,
  ErrorState,
  ProductGridSkeleton,
} from "../components/States";
import { useApi } from "../hooks/useApi";
import type { KiosDetail as KiosDetailType, Produk } from "../types";
import { imageUrl, waLink } from "../lib/api";
import { formatTanggal, initialOf } from "../lib/format";

export default function KiosDetail() {
  const { id } = useParams<{ id: string }>();
  const detail = useApi<KiosDetailType>(id ? `/api/kios/${id}` : null);
  const produk = useApi<Produk[]>(
    id ? `/api/produk?id_pedagang=${id}` : null,
  );

  const kios = detail.data?.kios;

  return (
    <Layout>
      <PageHeader
        title={kios?.nama_toko ?? "Profil Kios"}
        subtitle={kios ? `${kios.nama_pasar} · ${kios.nomor_blok_kios}` : undefined}
      />

      {detail.loading && (
        <div className="p-4">
          <div className="h-40 w-full animate-pulse rounded-2xl bg-neutral-100" />
        </div>
      )}
      {detail.error && (
        <div className="p-4">
          <ErrorState message={detail.error} onRetry={detail.reload} />
        </div>
      )}

      {kios && (
        <>
          {/* Banner kios */}
          <div className="relative h-44 w-full overflow-hidden bg-neutral-100">
            <img
              src={imageUrl(kios.foto_kios)}
              alt={kios.nama_toko}
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent" />
            <div className="absolute inset-x-4 bottom-3 text-white">
              <span
                className={`inline-block rounded-full px-2 py-0.5 text-[10px] font-bold ${
                  kios.status_buka === "Buka"
                    ? "bg-green-500"
                    : "bg-neutral-500"
                }`}
              >
                {kios.status_buka}
              </span>
              <h1 className="mt-1 text-lg font-extrabold drop-shadow">
                {kios.nama_toko}
              </h1>
              <p className="flex items-center gap-1 text-[11px] text-white/85">
                <MapPin size={11} /> {kios.nomor_blok_kios} · {kios.nama_pasar}
              </p>
            </div>
          </div>

          <section className="p-4">
            <div className="rounded-2xl border border-neutral-100 bg-white p-4 shadow-soft">
              <div className="flex items-center justify-between">
                <div>
                  <RatingStars
                    value={kios.rating_rata}
                    count={kios.jumlah_ulasan}
                    size={16}
                  />
                  <p className="mt-1 flex items-center gap-1 text-[11px] text-neutral-500">
                    <UserRound size={12} /> {kios.nama_pemilik}
                  </p>
                </div>
                <div className="text-right">
                  <p className="flex items-center justify-end gap-1 text-xs font-semibold text-neutral-700">
                    <Package size={13} className="text-brand-600" />
                    {kios.jumlah_produk} produk
                  </p>
                  {kios.jam_operasional && (
                    <p className="mt-0.5 flex items-center justify-end gap-1 text-[11px] text-neutral-400">
                      <Clock size={11} /> {kios.jam_operasional}
                    </p>
                  )}
                </div>
              </div>

              {kios.no_whatsapp && (
                <a
                  href={waLink(
                    kios.no_whatsapp,
                    `Halo ${kios.nama_toko}, saya mau tanya produk di PasarKita.`,
                  )}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-3 flex items-center justify-center gap-2 rounded-full bg-brand-600 py-2.5 text-sm font-bold text-white active:scale-[0.99]"
                >
                  <MessageCircle size={16} /> Hubungi via WhatsApp
                </a>
              )}
            </div>
          </section>

          {/* Produk kios */}
          <section className="px-4 pb-4">
            <h2 className="mb-3 flex items-center gap-1.5 text-sm font-bold text-neutral-800">
              <Store size={15} className="text-brand-600" />
              Produk kios
            </h2>
            {produk.loading && <ProductGridSkeleton count={4} />}
            {produk.error && (
              <ErrorState message={produk.error} onRetry={produk.reload} />
            )}
            {produk.data && produk.data.length === 0 && (
              <EmptyState
                title="Belum ada produk"
                description="Pedagang belum menambahkan produk."
              />
            )}
            {produk.data && produk.data.length > 0 && (
              <div className="grid grid-cols-2 gap-3">
                {produk.data.map((p) => (
                  <ProductCard key={p.id_produk} produk={p} />
                ))}
              </div>
            )}
          </section>

          {/* Ulasan */}
          <section className="border-t border-neutral-100 px-4 pb-6 pt-4">
            <h2 className="mb-3 text-sm font-bold text-neutral-800">
              Ulasan pembeli
              {detail.data && detail.data.ulasan.length > 0 && (
                <span className="ml-1 text-[11px] font-medium text-neutral-400">
                  ({detail.data.ulasan.length})
                </span>
              )}
            </h2>

            {detail.data?.ulasan.length === 0 && (
              <EmptyState
                title="Belum ada ulasan"
                description="Jadilah pembeli pertama yang memberi ulasan."
              />
            )}

            <div className="space-y-3">
              {detail.data?.ulasan.map((u) => (
                <div
                  key={u.id_ulasan}
                  className="rounded-2xl border border-neutral-100 bg-white p-3 shadow-soft"
                >
                  <div className="flex items-center gap-2">
                    <span className="grid h-8 w-8 place-items-center rounded-full bg-brand-50 text-[11px] font-bold text-brand-600">
                      {initialOf(u.nama_lengkap)}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-xs font-semibold text-neutral-800">
                        {u.nama_lengkap}
                      </p>
                      <p className="text-[10px] text-neutral-400">
                        {formatTanggal(u.created_at)}
                      </p>
                    </div>
                    <RatingStars value={u.rating} showValue={false} size={12} />
                  </div>
                  {u.komentar && (
                    <p className="mt-2 text-xs leading-relaxed text-neutral-600">
                      {u.komentar}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </section>
        </>
      )}
    </Layout>
  );
}
