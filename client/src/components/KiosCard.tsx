import { Link } from "react-router-dom";
import { MapPin, Package, ChevronRight } from "lucide-react";
import type { Kios } from "../types";
import { imageUrl } from "../lib/api";
import RatingStars from "./RatingStars";

export default function KiosCard({ kios }: { kios: Kios }) {
  const buka = kios.status_buka === "Buka";

  return (
    <Link
      to={`/kios/${kios.id_pedagang}`}
      className="flex items-center gap-3 rounded-2xl border border-neutral-100 bg-white p-3 shadow-soft transition-transform active:scale-[0.99]"
    >
      <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-neutral-100">
        <img
          src={imageUrl(kios.foto_kios)}
          alt={kios.nama_toko}
          loading="lazy"
          className="h-full w-full object-cover"
        />
      </div>

      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2">
          <h3 className="truncate text-sm font-bold text-neutral-800">
            {kios.nama_toko}
          </h3>
          <span
            className={`shrink-0 rounded-full px-1.5 py-0.5 text-[9px] font-bold uppercase ${
              buka
                ? "bg-green-50 text-green-600"
                : "bg-neutral-100 text-neutral-500"
            }`}
          >
            {kios.status_buka}
          </span>
        </div>
        <p className="mt-0.5 flex items-center gap-1 truncate text-[11px] text-neutral-500">
          <MapPin size={11} className="shrink-0" />
          <span className="truncate">
            {kios.nama_pasar} · {kios.nomor_blok_kios}
          </span>
        </p>
        <div className="mt-1 flex items-center gap-3">
          <RatingStars value={kios.rating_rata} count={kios.jumlah_ulasan} />
          <span className="inline-flex items-center gap-1 text-[11px] text-neutral-400">
            <Package size={11} />
            {kios.jumlah_produk} produk
          </span>
        </div>
      </div>

      <ChevronRight size={18} className="shrink-0 text-neutral-300" />
    </Link>
  );
}
