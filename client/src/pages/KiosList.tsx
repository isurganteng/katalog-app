import { useMemo, useState } from "react";
import Layout from "../components/Layout";
import PageHeader from "../components/PageHeader";
import SearchBar from "../components/SearchBar";
import KiosCard from "../components/KiosCard";
import { EmptyState, ErrorState, RowSkeleton } from "../components/States";
import { useApi } from "../hooks/useApi";
import type { Kios } from "../types";

export default function KiosList() {
  const kios = useApi<Kios[]>("/api/kios");
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase();
    const list = kios.data ?? [];
    if (!term) return list;
    return list.filter(
      (k) =>
        k.nama_toko.toLowerCase().includes(term) ||
        k.nama_pemilik.toLowerCase().includes(term) ||
        k.nama_pasar.toLowerCase().includes(term) ||
        k.nomor_blok_kios.toLowerCase().includes(term),
    );
  }, [kios.data, search]);

  return (
    <Layout>
      <PageHeader
        title="Daftar Kios"
        subtitle={`${kios.data?.length ?? 0} kios terdaftar`}
      />

      <div className="sticky top-[61px] z-10 bg-white/95 px-4 pb-2 pt-3 backdrop-blur">
        <SearchBar
          value={search}
          onChange={setSearch}
          placeholder="Cari nama kios, pemilik, atau pasar..."
        />
      </div>

      <section className="space-y-3 p-4 pt-2">
        {kios.loading && <RowSkeleton count={5} />}
        {kios.error && <ErrorState message={kios.error} onRetry={kios.reload} />}
        {kios.data && filtered.length === 0 && (
          <EmptyState
            title="Kios tidak ditemukan"
            description="Coba kata kunci lain."
          />
        )}
        {filtered.map((k) => (
          <KiosCard key={k.id_pedagang} kios={k} />
        ))}
      </section>
    </Layout>
  );
}
