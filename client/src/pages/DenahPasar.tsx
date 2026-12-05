import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Clock, MapPin, Store, X, ChevronRight } from "lucide-react";
import Layout from "../components/Layout";
import PageHeader from "../components/PageHeader";
import RatingStars from "../components/RatingStars";
import { ErrorState } from "../components/States";
import { useApi } from "../hooks/useApi";
import type { Kios, PasarDenah } from "../types";
import { imageUrl } from "../lib/api";

export default function DenahPasar() {
  const { id } = useParams<{ id: string }>();
  const { data, loading, error, reload } = useApi<PasarDenah>(
    id ? `/api/pasar/${id}/denah` : null,
  );
  const [activeDenah, setActiveDenah] = useState(0);
  const [selected, setSelected] = useState<Kios | null>(null);

  useEffect(() => {
    setActiveDenah(0);
    setSelected(null);
  }, [id]);

  const denah = data?.denah[activeDenah];

  return (
    <Layout>
      <PageHeader
        title={data?.pasar.nama_pasar ?? "Denah Pasar"}
        subtitle={data?.pasar.alamat}
      />

      <div className="p-4">
        {loading && (
          <div className="aspect-[4/3] w-full animate-pulse rounded-2xl bg-neutral-100" />
        )}

        {error && <ErrorState message={error} onRetry={reload} />}

        {data && (
          <>
            <div className="mb-3 flex flex-wrap gap-3 text-[11px] text-neutral-500">
              <span className="inline-flex items-center gap-1">
                <Clock size={12} className="text-brand-500" />
                {data.pasar.jam_operasional}
              </span>
              <span className="inline-flex items-center gap-1">
                <MapPin size={12} className="text-brand-500" />
                {data.denah.length} area denah
              </span>
            </div>

            {/* Tab denah */}
            {data.denah.length > 1 && (
              <div className="-mx-4 mb-3 flex gap-2 overflow-x-auto px-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                {data.denah.map((d, i) => (
                  <button
                    key={d.id_denah}
                    onClick={() => {
                      setActiveDenah(i);
                      setSelected(null);
                    }}
                    className={`shrink-0 rounded-full border px-3 py-1.5 text-[11px] font-semibold ${
                      activeDenah === i
                        ? "border-brand-600 bg-brand-600 text-white"
                        : "border-neutral-200 bg-white text-neutral-600"
                    }`}
                  >
                    {d.nama_lantai_atau_blok}
                  </button>
                ))}
              </div>
            )}

            {denah && (
              <>
                <div className="overflow-hidden rounded-2xl border border-neutral-200 bg-neutral-50">
                  <div className="relative aspect-[4/3] w-full">
                    <img
                      src={imageUrl(denah.gambar_denah)}
                      alt={denah.nama_lantai_atau_blok}
                      className="h-full w-full object-cover"
                    />
                    {/* Pin kios (koordinat persentase) */}
                    {denah.kios.map((k) => {
                      const aktif = selected?.id_pedagang === k.id_pedagang;
                      return (
                        <button
                          key={k.id_pedagang}
                          onClick={() => setSelected(k)}
                          style={{
                            left: `${Number(k.koordinat_x)}%`,
                            top: `${Number(k.koordinat_y)}%`,
                          }}
                          className="absolute z-10 -translate-x-1/2 -translate-y-1/2"
                          aria-label={k.nama_toko}
                        >
                          <span
                            className={`grid h-8 w-8 place-items-center rounded-full border-2 border-white shadow-lg transition-transform ${
                              aktif
                                ? "scale-110 bg-brand-700 text-white"
                                : "bg-brand-600 text-white hover:scale-105"
                            }`}
                          >
                            <Store size={15} />
                          </span>
                          <span
                            className={`mt-0.5 block whitespace-nowrap rounded-full px-1.5 py-0.5 text-center text-[8px] font-bold shadow ${
                              aktif
                                ? "bg-brand-700 text-white"
                                : "bg-white text-brand-700"
                            }`}
                          >
                            {k.nomor_blok_kios.replace("Blok ", "")}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
                <p className="mt-2 text-[10px] text-neutral-400">
                  Ketuk pin untuk melihat kios. Posisi pin memakai koordinat
                  persentase agar tetap akurat di semua ukuran layar.
                </p>
              </>
            )}
          </>
        )}
      </div>

      {/* Bottom sheet kios terpilih */}
      {selected && (
        <div className="fixed inset-0 z-40 mx-auto flex max-w-md items-end">
          <button
            className="absolute inset-0 bg-black/30"
            aria-label="Tutup detail"
            onClick={() => setSelected(null)}
          />
          <div className="relative w-full animate-slide-up rounded-t-3xl bg-white p-4 pb-6 shadow-2xl">
            <button
              onClick={() => setSelected(null)}
              className="absolute right-3 top-3 grid h-8 w-8 place-items-center rounded-full bg-neutral-100 text-neutral-500"
              aria-label="Tutup"
            >
              <X size={16} />
            </button>
            <div className="flex items-center gap-3">
              <img
                src={imageUrl(selected.foto_kios)}
                alt={selected.nama_toko}
                className="h-16 w-16 rounded-xl object-cover"
              />
              <div className="min-w-0 flex-1 pr-8">
                <div className="flex items-center gap-2">
                  <h3 className="truncate text-sm font-bold text-neutral-900">
                    {selected.nama_toko}
                  </h3>
                  <span
                    className={`shrink-0 rounded-full px-1.5 py-0.5 text-[9px] font-bold ${
                      selected.status_buka === "Buka"
                        ? "bg-green-50 text-green-600"
                        : "bg-neutral-100 text-neutral-500"
                    }`}
                  >
                    {selected.status_buka}
                  </span>
                </div>
                <p className="mt-0.5 flex items-center gap-1 text-[11px] text-neutral-500">
                  <MapPin size={11} /> {selected.nomor_blok_kios}
                </p>
                <div className="mt-1">
                  <RatingStars value={selected.rating_rata} />
                </div>
              </div>
            </div>
            <Link
              to={`/kios/${selected.id_pedagang}`}
              className="mt-4 flex items-center justify-center gap-1 rounded-full bg-brand-600 py-2.5 text-sm font-bold text-white active:scale-[0.99]"
            >
              Lihat kios & produk <ChevronRight size={16} />
            </Link>
          </div>
        </div>
      )}
    </Layout>
  );
}
