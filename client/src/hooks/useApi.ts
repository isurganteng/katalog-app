import { useEffect, useState } from "react";
import { apiGet } from "../lib/api";

interface State<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
}

/**
 * Hook fetch sederhana dengan AbortController.
 * `path` boleh null untuk menunda request.
 */
export function useApi<T>(path: string | null): State<T> & { reload: () => void } {
  const [state, setState] = useState<State<T>>({
    data: null,
    loading: Boolean(path),
    error: null,
  });
  const [nonce, setNonce] = useState(0);

  useEffect(() => {
    if (!path) {
      setState({ data: null, loading: false, error: null });
      return;
    }
    const controller = new AbortController();
    setState((prev) => ({ ...prev, loading: true, error: null }));

    apiGet<T>(path, controller.signal)
      .then((data) => setState({ data, loading: false, error: null }))
      .catch((err: unknown) => {
        if (controller.signal.aborted) return;
        const message =
          err instanceof Error ? err.message : "Gagal memuat data";
        setState({ data: null, loading: false, error: message });
      });

    return () => controller.abort();
  }, [path, nonce]);

  return { ...state, reload: () => setNonce((n) => n + 1) };
}
