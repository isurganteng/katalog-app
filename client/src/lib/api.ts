const API_BASE = import.meta.env.VITE_API_BASE ?? "";

export class ApiError extends Error {
  status: number;
  constructor(message: string, status: number) {
    super(message);
    this.status = status;
  }
}

export async function apiGet<T>(
  path: string,
  signal?: AbortSignal,
): Promise<T> {
  const res = await fetch(`${API_BASE}${path}`, {
    signal,
    headers: { Accept: "application/json" },
  });
  if (!res.ok) {
    let message = `Gagal memuat data (${res.status})`;
    try {
      const body = (await res.json()) as { message?: string };
      if (body?.message) message = body.message;
    } catch {
      /* ignore */
    }
    throw new ApiError(message, res.status);
  }
  const body = (await res.json()) as { data: T };
  return body.data;
}

export function imageUrl(file: string | null | undefined): string {
  if (!file) return "/uploads/placeholder.jpg";
  if (/^https?:\/\//i.test(file)) return file;
  return `/uploads/${file}`;
}

export function waLink(no: string | null | undefined, text?: string): string {
  if (!no) return "#";
  const clean = no.replace(/[^0-9]/g, "");
  const suffix = text ? `?text=${encodeURIComponent(text)}` : "";
  return `https://wa.me/${clean}${suffix}`;
}
