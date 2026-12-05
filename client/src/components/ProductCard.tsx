import { Link } from "react-router-dom";
import { MapPin, Store } from "lucide-react";
import type { Produk } from "../types";
import { formatRupiah } from "../lib/format";
import { imageUrl } from "../lib/api";

export default function ProductCard({ produk }: { produk: Produk }) {
  const habis = produk.status_stok === "Habis";

  return (
    <Link
      to={`/produk/${produk.id_produk}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-neutral-100 bg-white shadow-soft transition-transform active:scale-[0.98]"
    >
      <div className="relative aspect-square overflow-hidden bg-neutral-100">
        <img
          src={imageUrl(produk.foto_produk)}
          alt={produk.nama_produk}
          loading="lazy"
          className={`h-full w-full object-cover transition-transform duration-300 group-hover:scale-105 ${
            habis ? "opacity-60 grayscale" : ""
          }`}
        />
        <span
          className={`absolute left-2 top-2 rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white ${
            habis ? "bg-neutral-500" : "bg-brand-600"
          }`}
        >
          {habis ? "Habis" : produk.nama_kategori.split(" ")[0]}
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-1 p-3">
        <h3 className="line-clamp-2 text-[13px] font-semibold leading-snug text-neutral-800">
          {produk.nama_produk}
        </h3>
        <div className="mt-auto">
          <p className="text-[15px] font-extrabold text-brand-600">
            {formatRupiah(produk.harga)}
            <span className="text-[11px] font-medium text-neutral-400">
              {produk.satuan}
            </span>
          </p>
          <p className="mt-0.5 flex items-center gap-1 truncate text-[11px] text-neutral-500">
            <Store size={11} className="shrink-0" />
            <span className="truncate">{produk.nama_toko}</span>
          </p>
          <p className="mt-0.5 flex items-center gap-1 truncate text-[10px] text-neutral-400">
            <MapPin size={10} className="shrink-0" />
            <span className="truncate">
              {produk.nama_pasar} · {produk.nomor_blok_kios}
            </span>
          </p>
        </div>
      </div>
    </Link>
  );
}
