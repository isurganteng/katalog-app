interface Props {
  kategori: { id_kategori: number; nama_kategori: string }[];
  active: number | null;
  onChange: (id: number | null) => void;
}

export default function CategoryChips({ kategori, active, onChange }: Props) {
  return (
    <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
      <button
        onClick={() => onChange(null)}
        className={`shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
          active === null
            ? "border-brand-600 bg-brand-600 text-white"
            : "border-neutral-200 bg-white text-neutral-600"
        }`}
      >
        Semua
      </button>
      {kategori.map((k) => (
        <button
          key={k.id_kategori}
          onClick={() => onChange(k.id_kategori)}
          className={`shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
            active === k.id_kategori
              ? "border-brand-600 bg-brand-600 text-white"
              : "border-neutral-200 bg-white text-neutral-600"
          }`}
        >
          {k.nama_kategori}
        </button>
      ))}
    </div>
  );
}
