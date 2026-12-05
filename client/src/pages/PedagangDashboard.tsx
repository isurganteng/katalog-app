import { useState } from "react";
import { Link } from "react-router-dom";
import {
  AlertTriangle,
  Boxes,
  ClipboardList,
  Loader2,
  Pencil,
  Wallet,
  X,
  CheckCircle2,
  Clock,
  MessageCircle,
} from "lucide-react";
import Layout from "../components/Layout";
import PageHeader from "../components/PageHeader";
import { EmptyState, ErrorState } from "../components/States";
import { useApi } from "../hooks/useApi";
import { apiPut, imageUrl, waLink } from "../lib/api";
import { formatRupiah, formatTanggal } from "../lib/format";
import type {
  ProdukKios,
  PesananItem,
  RingkasanPedagang,
} from "../types";

function StatCard({
  icon: Icon,
  label,
  value,
  tone = "default",
}: {
  icon: typeof Boxes;
  label: string;
  value: string | number;
  tone?: "default" | "warning" | "danger" | "success";
}) {
  const tones = {
    default: "bg-brand-50 text-brand-600",
    warning: "bg-amber-50 text-amber-600",
    danger: "bg-red-50 text-red-600",
    success: "bg-green-50 text-green-600",
  };
  return (
    <div className="rounded-2xl border border-neutral-100 bg-white p-3 shadow-soft">
      <span
        className={`grid h-8 w-8 place-items-center rounded-lg ${tones[tone]}`}
      >
        <Icon size={16} />
      </span>
      <p className="mt-2 text-lg font-extrabold leading-none text-neutral-900">
        {value}
      </p>
      <p className="mt-1 text-[10px] font-medium text-neutral-400">{label}</p>
    </div>
  );
}

function EditSheet({
  produk,
  onClose,
  onSaved,
}: {
  produk: ProdukKios;
  onClose: () => void;
  onSaved: () => void;
}) {
  const [harga, setHarga] = useState(String(produk.harga));
  const [stok, setStok] = useState(String(produk.stok_angka));
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const simpan = async () => {
    setError(null);
    const hargaNum = Number(harga);
    const stokNum = Number(stok);
    if (!Number.isInteger(hargaNum) || hargaNum < 0) {
      setError("Harga harus bilangan bulat ≥ 0");
      return;
    }
    if (!Number.isInteger(stokNum) || stokNum < 0) {
      setError("Stok harus bilangan bulat ≥ 0");
      return;
    }
    setSaving(true);
    try {
      await apiPut(`/api/produk/${produk.id_produk}/harga`, {
        harga: hargaNum,
        stok_angka: stokNum,
      });
      onSaved();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Gagal menyimpan");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-40 mx-auto flex max-w-md items-end">
      <button
        className="absolute inset-0 bg-black/30"
        aria-label="Tutup"
        onClick={onClose}
      />
      <div className="relative w-full animate-slide-up rounded-t-3xl bg-white p-5 pb-7 shadow-2xl">
        <button
          onClick={onClose}
          className="absolute right-4 top-4 grid h-8 w-8 place-items-center rounded-full bg-neutral-100 text-neutral-500"
          aria-label="Tutup"
        >
          <X size={16} />
        </button>
        <h3 className="pr-10 text-sm font-bold text-neutral-900">
          Ubah harga & stok
        </h3>
        <p className="mt-0.5 truncate text-xs text-neutral-500">
          {produk.nama_produk}
        </p>

        <div className="mt-4 grid grid-cols-2 gap-3">
          <label className="block">
            <span className="mb-1 block text-[11px] font-semibold text-neutral-600">
              Harga (Rp)
            </span>
            <input
              type="number"
              min={0}
              value={harga}
              onChange={(e) => setHarga(e.target.value)}
              className="w-full rounded-xl border border-neutral-200 px-3 py-2.5 text-sm outline-none focus:border-brand-300 focus:ring-4 focus:ring-brand-50"
            />
          </label>
          <label className="block">
            <span className="mb-1 block text-[11px] font-semibold text-neutral-600">
              Stok
            </span>
            <input
              type="number"
              min={0}
              value={stok}
              onChange={(e) => setStok(e.target.value)}
              className="w-full rounded-xl border border-neutral-200 px-3 py-2.5 text-sm outline-none focus:border-brand-300 focus:ring-4 focus:ring-brand-50"
            />
          </label>
        </div>

        <p className="mt-2 text-[10px] text-neutral-400">
          Perubahan harga otomatis tercatat di riwayat harga. Stok 0 membuat
          produk berstatus "Habis".
        </p>

        {error && (
          <p className="mt-3 rounded-xl border border-brand-100 bg-brand-50 px-3 py-2 text-xs font-medium text-brand-700">
            {error}
          </p>
        )}

        <button
          onClick={simpan}
          disabled={saving}
          className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-brand-600 py-3 text-sm font-bold text-white active:scale-[0.99] disabled:bg-neutral-300"
        >
          {saving ? (
            <>
              <Loader2 size={16} className="animate-spin" /> Menyimpan...
            </>
          ) : (
            "Simpan perubahan"
          )}
        </button>
      </div>
    </div>
  );
}

function ProdukRow({
  produk,
  onEdit,
}: {
  produk: ProdukKios;
  onEdit: () => void;
}) {
  const habis = produk.status_stok === "Habis";
  return (
    <div className="flex items-center gap-3 rounded-2xl border border-neutral-100 bg-white p-3 shadow-soft">
      <img
        src={imageUrl(produk.foto_produk)}
        alt={produk.nama_produk}
        loading="lazy"
        className={`h-14 w-14 shrink-0 rounded-xl object-cover ${
          habis ? "opacity-60 grayscale" : ""
        }`}
      />
      <div className="min-w-0 flex-1">
        <p className="truncate text-[13px] font-bold text-neutral-800">
          {produk.nama_produk}
        </p>
        <p className="text-[10px] text-neutral-400">{produk.nama_kategori}</p>
        <div className="mt-1 flex items-center gap-2">
          <span className="text-sm font-extrabold text-brand-600">
            {formatRupiah(produk.harga)}
          </span>
          <span className="text-[10px] text-neutral-400">{produk.satuan}</span>
          <span
            className={`rounded-full px-1.5 py-0.5 text-[9px] font-bold ${
              habis
                ? "bg-neutral-100 text-neutral-500"
                : "bg-green-50 text-green-600"
            }`}
          >
            Stok {produk.stok_angka}
          </span>
        </div>
      </div>
      <button
        onClick={onEdit}
        className="flex shrink-0 items-center gap-1 rounded-full border border-brand-200 bg-brand-50 px-3 py-1.5 text-[11px] font-bold text-brand-600 active:scale-95"
      >
        <Pencil size={12} /> Ubah
      </button>
    </div>
  );
}

function PesananCard({ item }: { item: PesananItem }) {
  const lunas = item.status_pembayaran === "Lunas";
  const selesai = item.status_pesanan === "Selesai";
  return (
    <div className="rounded-2xl border border-neutral-100 bg-white p-3 shadow-soft">
      <div className="flex items-center justify-between">
        <p className="text-[11px] font-bold text-neutral-700">
          {item.kode_invoice}
        </p>
        <p className="text-[10px] text-neutral-400">
          {formatTanggal(item.created_at)}
        </p>
      </div>
      <div className="mt-2 flex items-center gap-3">
        <img
          src={imageUrl(item.foto_produk)}
          alt={item.nama_produk}
          loading="lazy"
          className="h-14 w-14 shrink-0 rounded-xl object-cover"
        />
        <div className="min-w-0 flex-1">
          <p className="truncate text-[13px] font-bold text-neutral-800">
            {item.nama_produk}
          </p>
          <p className="text-[11px] text-neutral-500">
            {item.jumlah} {item.satuan.replace("/", "")} ×{" "}
            {formatRupiah(item.harga_saat_beli)}
          </p>
          <p className="text-xs font-extrabold text-brand-600">
            {formatRupiah(item.subtotal)}
          </p>
        </div>
      </div>

      <div className="mt-2 flex flex-wrap items-center gap-1.5">
        <span
          className={`rounded-full px-2 py-0.5 text-[9px] font-bold ${
            lunas
              ? "bg-green-50 text-green-600"
              : "bg-amber-50 text-amber-600"
          }`}
        >
          {item.status_pembayaran}
        </span>
        <span
          className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[9px] font-bold ${
            selesai
              ? "bg-neutral-100 text-neutral-500"
              : "bg-brand-50 text-brand-600"
          }`}
        >
          {selesai ? <CheckCircle2 size={10} /> : <Clock size={10} />}
          {item.status_pesanan}
        </span>
        <span className="rounded-full bg-neutral-100 px-2 py-0.5 text-[9px] font-bold text-neutral-500">
          {item.metode_pengambilan} · {item.metode_pembayaran}
        </span>
      </div>

      <div className="mt-2 flex items-center justify-between border-t border-neutral-100 pt-2">
        <p className="min-w-0 truncate text-[10px] text-neutral-500">
          Pembeli: {item.nama_pembeli}
          {item.catatan ? ` · "${item.catatan}"` : ""}
        </p>
        {item.no_hp_pembeli && (
          <a
            href={waLink(
              item.no_hp_pembeli,
              `Halo ${item.nama_pembeli}, terkait pesanan ${item.kode_invoice}.`,
            )}
            target="_blank"
            rel="noreferrer"
            className="ml-2 inline-flex shrink-0 items-center gap-1 text-[10px] font-bold text-brand-600"
          >
            <MessageCircle size={11} /> Chat
          </a>
        )}
      </div>
    </div>
  );
}

export default function PedagangDashboard() {
  const [tab, setTab] = useState<"produk" | "pesanan">("produk");
  const [editing, setEditing] = useState<ProdukKios | null>(null);

  const ringkasan = useApi<RingkasanPedagang>("/api/pedagang/ringkasan");
  const produk = useApi<ProdukKios[]>("/api/pedagang/produk");
  const pesanan = useApi<PesananItem[]>("/api/pedagang/pesanan");

  const kios = ringkasan.data?.kios;
  const stat = ringkasan.data?.stat;

  return (
    <Layout>
      <PageHeader
        title="Dashboard Kios"
        subtitle={kios ? `${kios.nama_pasar} · ${kios.nomor_blok_kios}` : undefined}
      />

      <div className="p-4">
        {/* Kartu kios */}
        {ringkasan.loading ? (
          <div className="h-24 w-full animate-pulse rounded-2xl bg-neutral-100" />
        ) : ringkasan.error ? (
          <ErrorState message={ringkasan.error} onRetry={ringkasan.reload} />
        ) : (
          <>
            <div className="flex items-center justify-between rounded-2xl bg-gradient-to-br from-brand-600 to-brand-800 p-4 text-white shadow-card">
              <div className="min-w-0">
                <p className="truncate text-sm font-extrabold">
                  {kios?.nama_toko ?? "Kios saya"}
                </p>
                <p className="mt-0.5 text-[11px] text-white/80">
                  {kios?.nama_pasar} · {kios?.nomor_blok_kios}
                </p>
              </div>
              <span
                className={`shrink-0 rounded-full px-2.5 py-1 text-[10px] font-bold ${
                  kios?.status_buka === "Buka"
                    ? "bg-white/20"
                    : "bg-black/25"
                }`}
              >
                {kios?.status_buka ?? "-"}
              </span>
            </div>

            <div className="mt-3 grid grid-cols-2 gap-3">
              <StatCard
                icon={Boxes}
                label="Produk aktif"
                value={stat?.jumlah_produk ?? 0}
              />
              <StatCard
                icon={AlertTriangle}
                label="Produk habis"
                value={stat?.produk_habis ?? 0}
                tone="warning"
              />
              <StatCard
                icon={ClipboardList}
                label="Pesanan diproses"
                value={stat?.pesanan_baru ?? 0}
                tone="danger"
              />
              <StatCard
                icon={Wallet}
                label="Pendapatan lunas"
                value={formatRupiah(stat?.pendapatan ?? 0)}
                tone="success"
              />
            </div>
          </>
        )}

        {/* Tabs */}
        <div className="mt-5 grid grid-cols-2 gap-1 rounded-full bg-neutral-100 p-1">
          <button
            onClick={() => setTab("produk")}
            className={`rounded-full py-2 text-xs font-bold transition-colors ${
              tab === "produk"
                ? "bg-white text-brand-600 shadow-soft"
                : "text-neutral-500"
            }`}
          >
            Produk ({produk.data?.length ?? 0})
          </button>
          <button
            onClick={() => setTab("pesanan")}
            className={`rounded-full py-2 text-xs font-bold transition-colors ${
              tab === "pesanan"
                ? "bg-white text-brand-600 shadow-soft"
                : "text-neutral-500"
            }`}
          >
            Pesanan ({pesanan.data?.length ?? 0})
          </button>
        </div>

        {/* Konten tab */}
        <div className="mt-3 space-y-3">
          {tab === "produk" && (
            <>
              {produk.loading && (
                <div className="h-20 w-full animate-pulse rounded-2xl bg-neutral-100" />
              )}
              {produk.error && (
                <ErrorState message={produk.error} onRetry={produk.reload} />
              )}
              {produk.data && produk.data.length === 0 && (
                <EmptyState
                  title="Belum ada produk"
                  description="Produk kios akan tampil di sini."
                />
              )}
              {produk.data?.map((p) => (
                <ProdukRow
                  key={p.id_produk}
                  produk={p}
                  onEdit={() => setEditing(p)}
                />
              ))}
            </>
          )}

          {tab === "pesanan" && (
            <>
              {pesanan.loading && (
                <div className="h-24 w-full animate-pulse rounded-2xl bg-neutral-100" />
              )}
              {pesanan.error && (
                <ErrorState message={pesanan.error} onRetry={pesanan.reload} />
              )}
              {pesanan.data && pesanan.data.length === 0 && (
                <EmptyState
                  title="Belum ada pesanan"
                  description="Pesanan yang masuk ke kios kamu akan tampil di sini."
                />
              )}
              {pesanan.data?.map((item) => (
                <PesananCard key={item.id_detail} item={item} />
              ))}
            </>
          )}
        </div>

        <Link
          to="/kios"
          className="mt-4 block text-center text-[11px] font-semibold text-brand-600"
        >
          Lihat tampilan kios di katalog →
        </Link>
      </div>

      {editing && (
        <EditSheet
          key={editing.id_produk}
          produk={editing}
          onClose={() => setEditing(null)}
          onSaved={() => {
            setEditing(null);
            produk.reload();
            ringkasan.reload();
          }}
        />
      )}
    </Layout>
  );
}
