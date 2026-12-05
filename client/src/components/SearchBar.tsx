import { Search, X } from "lucide-react";

interface Props {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

export default function SearchBar({
  value,
  onChange,
  placeholder = "Cari produk, kios, atau kategori...",
}: Props) {
  return (
    <div className="flex items-center gap-2 rounded-full border border-neutral-200 bg-neutral-50 px-4 py-2.5 focus-within:border-brand-300 focus-within:bg-white focus-within:ring-4 focus-within:ring-brand-50">
      <Search size={18} className="shrink-0 text-brand-600" />
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full bg-transparent text-sm text-neutral-800 outline-none placeholder:text-neutral-400"
      />
      {value && (
        <button
          onClick={() => onChange("")}
          aria-label="Hapus pencarian"
          className="grid h-5 w-5 place-items-center rounded-full bg-neutral-300 text-white"
        >
          <X size={12} />
        </button>
      )}
    </div>
  );
}
