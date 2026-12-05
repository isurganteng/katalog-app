import { Star } from "lucide-react";

interface Props {
  value?: number | null;
  count?: number;
  size?: number;
  showValue?: boolean;
}

export default function RatingStars({
  value,
  count,
  size = 14,
  showValue = true,
}: Props) {
  const rating = Number(value ?? 0);

  if (!rating) {
    return (
      <span className="text-[11px] text-neutral-400">Belum ada ulasan</span>
    );
  }

  return (
    <span className="inline-flex items-center gap-1">
      <Star size={size} className="fill-amber-400 text-amber-400" />
      {showValue && (
        <span className="text-xs font-semibold text-neutral-700">
          {rating.toFixed(1)}
        </span>
      )}
      {typeof count === "number" && count > 0 && (
        <span className="text-[11px] text-neutral-400">({count})</span>
      )}
    </span>
  );
}
