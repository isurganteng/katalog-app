import { useEffect, useState } from "react";
import { Download, X } from "lucide-react";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

const DISMISS_KEY = "pasarkita-install-dismissed";

export default function InstallBanner() {
  const [deferred, setDeferred] = useState<BeforeInstallPromptEvent | null>(
    null,
  );
  const [visible, setVisible] = useState(false);
  const [installed, setInstalled] = useState(false);

  useEffect(() => {
    const dismissed = localStorage.getItem(DISMISS_KEY) === "1";
    const standalone =
      window.matchMedia("(display-mode: standalone)").matches ||
      // iOS Safari
      (window.navigator as unknown as { standalone?: boolean }).standalone;

    if (standalone) return;

    const onPrompt = (e: Event) => {
      e.preventDefault();
      setDeferred(e as BeforeInstallPromptEvent);
      if (!dismissed) setVisible(true);
    };
    const onInstalled = () => {
      setInstalled(true);
      setVisible(false);
    };

    window.addEventListener("beforeinstallprompt", onPrompt);
    window.addEventListener("appinstalled", onInstalled);
    return () => {
      window.removeEventListener("beforeinstallprompt", onPrompt);
      window.removeEventListener("appinstalled", onInstalled);
    };
  }, []);

  if (installed || !visible || !deferred) return null;

  const install = async () => {
    await deferred.prompt();
    const choice = await deferred.userChoice;
    if (choice.outcome === "accepted") setVisible(false);
    setDeferred(null);
  };

  const dismiss = () => {
    localStorage.setItem(DISMISS_KEY, "1");
    setVisible(false);
  };

  return (
    <div className="fixed inset-x-0 bottom-[68px] z-30 mx-auto w-full max-w-md px-3 pb-2">
      <div className="flex items-center gap-3 rounded-2xl border border-brand-100 bg-white p-3 shadow-card">
        <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-brand-600 text-white">
          <Download size={20} />
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-xs font-bold text-neutral-800">
            Pasang PasarKita
          </p>
          <p className="truncate text-[11px] text-neutral-500">
            Akses katalog lebih cepat, bisa offline.
          </p>
        </div>
        <button
          onClick={install}
          className="shrink-0 rounded-full bg-brand-600 px-3 py-1.5 text-xs font-semibold text-white active:scale-95"
        >
          Install
        </button>
        <button
          onClick={dismiss}
          aria-label="Tutup"
          className="shrink-0 text-neutral-300"
        >
          <X size={16} />
        </button>
      </div>
    </div>
  );
}
