import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  BadgeCheck,
  ChevronRight,
  Clock,
  MapPin,
  Store,
  WifiOff,
} from "lucide-react";
import Layout from "../components/Layout";
import SearchBar from "../components/SearchBar";
import CategoryChips from "../components/CategoryChips";
import ProductCard from "../components/ProductCard";
import KiosCard from "../components/KiosCard";
import {
  EmptyState,
  ErrorState,
  ProductGridSkeleton,
  RowSkeleton,
} from "../components/States";
import { useApi } from "../hooks/useApi";
import type { Kategori, Kios, Produk } from "../types";

export default function Home() {
  const [search, setSearch] = useState("");
  const [kategori, setKategori] = useState<number | null>(null);

  const produk = useApi<Produk[]>("/api/produk");
  const kategoriList = useApi<Kategori[]>("/api/kategori");
  const kiosList = useApi<Kios[]>("/api/kios");

  const filtered = useMemo(() => {
    const list = produk.data ?? [];
    const term = search.trim().toLowerCase();
    return list.filter((p) => {
      const cocokKategori = kategori === null || p.id_kategori === kategori;
      if (!cocokKategori) return false;
      if (!term) return true;
      return (
        p.nama_produk.toLowerCase().includes(term) ||
        (p.deskripsi ?? "").toLowerCase().includes(term) ||
        p.nama_toko.toLowerCase().includes(term) ||
        p.nama_kategori.toLowerCase().includes(term)
      );
    });
  }, [produk.data, search, kategori]);

  const kiosPilihan = (kiosList.data ?? []).slice(0, 3);

  return (
    <Layout>
      {/* Header */}
      <header className="sticky top-0 z-20 border-b border-neutral-100 bg-white/95 px-4 pb-3 pt-4 backdrop-blur">
        <div className="mb-3 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand-600 text-white shadow-card">
              <Store size={20} />
            </span>
            <span>
              <span className="block text-base font-extrabold leading-none tracking-tight text-neutral-900">
                Pasar<span className="text-brand-600">Kita</span>
              </span>
              <span className="text-[10px] font-medium text-neutral-400">
                Katalog Pasar Online
              </span>
            </span>
          </Link>
          <Link
            to="/masuk"
            className="rounded-full border border-brand-100 bg-brand-50 px-3 py-1.5 text-xs font-bold text-brand-600"
          >
            Masuk
          </Link>
        </div>
        <SearchBar value={search} onChange={setSearch} />
      </header>

      {/* Hero */}
      <section className="px-4 pt-4">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-600 via-brand-600 to-brand-800 p-5 text-white shadow-card">
          <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/10" />
          <div className="absolute -bottom-16 right-8 h-32 w-32 rounded-full bg-white/10" />
          <div className="relative">
            <p className="text-[11px] font-semibold uppercase tracking-widest text-white/70">
              Pasar Cik Puan · Pasar Bawah
            </p>
            <h1 className="mt-1 max-w-[15rem] text-xl font-extrabold leading-snug">
              Belanja segar langsung dari kios pasar
            </h1>
            <div className="mt-3 flex flex-wrap gap-2 text-[10px] font-semibold">
              <span className="inline-flex items-center gap-1 rounded-full bg-white/15 px-2.5 py-1">
                <BadgeCheck size={12} /> Harga transparan
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-white/15 px-2.5 py-1">
                <Clock size={12} /> Update harian
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-white/15 px-2.5 py-1">
                <WifiOff size={12} /> Bisa offline
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Kategori */}
      <section className="px-4 pt-5">
        <div className="mb-2 flex items-center justify-between">
          <h2 className="text-sm font-bold text-neutral-800">Kategori</h2>
          <span className="text-[11px] text-neutral-400">
            {kategoriList.data?.length ?? 0} kategori
          </span>
        </div>
        {kategoriList.loading ? (
          <div className="flex gap-2">
            {Array.from({ length: 4 }).map((_, i) => (
              <div
                key={i}
                className="h-7 w-20 animate-pulse rounded-full bg-neutral-100"
              />
            ))}
          </div>
        ) : (
          <CategoryChips
            kategori={kategoriList.data ?? []}
            active={kategori}
            onChange={setKategori}
          />
        )}
      </section>

      {/* Kios pilihan */}
      <section className="px-4 pt-6">
        <div className="mb-2 flex items-center justify-between">
          <h2 className="text-sm font-bold text-neutral-800">Kios pilihan</h2>
          <Link
            to="/kios"
            className="flex items-center gap-0.5 text-[11px] font-semibold text-brand-600"
          >
            Lihat semua <ChevronRight size={13} />
          </Link>
        </div>
        {kiosList.loading ? (
          <RowSkeleton count={2} />
        ) : kiosList.error ? (
          <ErrorState message={kiosList.error} onRetry={kiosList.reload} />
        ) : (
          <div className="space-y-3">
            {kiosPilihan.map((k) => (
              <KiosCard key={k.id_pedagang} kios={k} />
            ))}
          </div>
        )}
      </section>

      {/* Promo */}
      <section className="px-4 pt-6">
        <div className="flex items-center gap-3 rounded-2xl border border-brand-100 bg-brand-50 p-4">
          <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-white text-brand-600 shadow-soft">
            <MapPin size={22} />
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-bold text-neutral-800">
              Bingung cari kios?
            </p>
            <p className="text-[11px] text-neutral-500">
              Lihat denah pasar interaktif dan temukan lokasi kios.
            </p>
          </div>
          <Link
            to="/pasar"
            className="shrink-0 rounded-full bg-brand-600 px-3 py-1.5 text-[11px] font-bold text-white active:scale-95"
          >
            Buka
          </Link>
        </div>
      </section>

      {/* Produk */}
      <section className="px-4 pb-6 pt-6">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-sm font-bold text-neutral-800">
            Produk pasar
            {filtered.length > 0 && (
              <span className="ml-1 text-[11px] font-medium text-neutral-400">
                ({filtered.length})
              </span>
            )}
          </h2>
          {kategori !== null && (
            <button
              onClick={() => setKategori(null)}
              className="text-[11px] font-semibold text-brand-600"
            >
              Reset
            </button>
          )}
        </div>

        {produk.loading ? (
          <ProductGridSkeleton />
        ) : produk.error ? (
          <ErrorState message={produk.error} onRetry={produk.reload} />
        ) : filtered.length === 0 ? (
          <EmptyState
            title="Produk tidak ditemukan"
            description="Coba kata kunci lain atau pilih kategori berbeda."
          />
        ) : (
          <div className="grid grid-cols-2 gap-3">
            {filtered.map((p) => (
              <ProductCard key={p.id_produk} produk={p} />
            ))}
          </div>
        )}
      </section>
    </Layout>
  );
}
