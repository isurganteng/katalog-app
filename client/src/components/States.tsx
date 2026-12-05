import { AlertCircle, Inbox } from "lucide-react";

export function ProductGridSkeleton({ count = 6 }: { count?: number }) {
  return (
    <div className="grid grid-cols-2 gap-3">
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className="overflow-hidden rounded-2xl border border-neutral-100 bg-white"
        >
          <div className="aspect-square animate-pulse bg-neutral-100" />
          <div className="space-y-2 p-3">
            <div className="h-3 w-4/5 animate-pulse rounded bg-neutral-100" />
            <div className="h-3 w-3/5 animate-pulse rounded bg-neutral-100" />
            <div className="h-4 w-2/5 animate-pulse rounded bg-neutral-100" />
          </div>
        </div>
      ))}
    </div>
  );
}

export function RowSkeleton({ count = 4 }: { count?: number }) {
  return (
    <div className="space-y-3">
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className="flex items-center gap-3 rounded-2xl border border-neutral-100 bg-white p-3"
        >
          <div className="h-16 w-16 animate-pulse rounded-xl bg-neutral-100" />
          <div className="flex-1 space-y-2">
            <div className="h-3 w-1/2 animate-pulse rounded bg-neutral-100" />
            <div className="h-3 w-3/4 animate-pulse rounded bg-neutral-100" />
            <div className="h-3 w-1/3 animate-pulse rounded bg-neutral-100" />
          </div>
        </div>
      ))}
    </div>
  );
}

export function EmptyState({
  title = "Belum ada data",
  description,
}: {
  title?: string;
  description?: string;
}) {
  return (
    <div className="flex flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-neutral-200 bg-neutral-50 px-6 py-10 text-center">
      <Inbox size={28} className="text-neutral-300" />
      <p className="text-sm font-semibold text-neutral-600">{title}</p>
      {description && (
        <p className="text-xs text-neutral-400">{description}</p>
      )}
    </div>
  );
}

export function ErrorState({
  message,
  onRetry,
}: {
  message: string;
  onRetry?: () => void;
}) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-brand-100 bg-brand-50 px-6 py-10 text-center">
      <AlertCircle size={28} className="text-brand-500" />
      <p className="text-sm font-semibold text-brand-700">{message}</p>
      {onRetry && (
        <button
          onClick={onRetry}
          className="rounded-full bg-brand-600 px-4 py-1.5 text-xs font-semibold text-white active:scale-95"
        >
          Coba lagi
        </button>
      )}
    </div>
  );
}
