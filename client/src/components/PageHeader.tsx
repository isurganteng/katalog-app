import { ArrowLeft } from "lucide-react";
import type { ReactNode } from "react";
import { useNavigate } from "react-router-dom";

interface Props {
  title: string;
  subtitle?: string;
  right?: ReactNode;
  transparent?: boolean;
}

export default function PageHeader({
  title,
  subtitle,
  right,
  transparent,
}: Props) {
  const navigate = useNavigate();

  return (
    <header
      className={`sticky top-0 z-20 flex items-center gap-3 border-b px-4 py-3 ${
        transparent
          ? "border-transparent bg-white/0"
          : "border-neutral-100 bg-white/95 backdrop-blur"
      }`}
    >
      <button
        onClick={() => navigate(-1)}
        aria-label="Kembali"
        className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-neutral-200 bg-white text-neutral-700 active:scale-95"
      >
        <ArrowLeft size={18} />
      </button>
      <div className="min-w-0 flex-1">
        <h1 className="truncate text-[15px] font-bold text-neutral-900">
          {title}
        </h1>
        {subtitle && (
          <p className="truncate text-xs text-neutral-500">{subtitle}</p>
        )}
      </div>
      {right}
    </header>
  );
}
