import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  Eye,
  EyeOff,
  Loader2,
  LogOut,
  MapPin,
  Phone,
  ShieldCheck,
  Store,
  UserRound,
  LogIn,
  ChevronRight,
} from "lucide-react";
import Layout from "../components/Layout";
import { useAuth, ROLE_LABEL } from "../auth/AuthContext";
import { initialOf } from "../lib/format";

const DEMO_ACCOUNTS = [
  { label: "Admin", username: "admin_pasar", role: "Admin Pasar" },
  { label: "Pedagang", username: "kios_buani", role: "Bu Ani" },
  { label: "Pembeli", username: "andi_pembeli", role: "Andi" },
];

function AccountView() {
  const { user, logout } = useAuth();
  if (!user) return null;

  return (
    <div className="px-4 pb-8 pt-6">
      <div className="rounded-3xl bg-gradient-to-br from-brand-600 to-brand-800 p-5 text-white shadow-card">
        <div className="flex items-center gap-3">
          <span className="grid h-14 w-14 place-items-center rounded-2xl bg-white/15 text-xl font-extrabold">
            {initialOf(user.nama_lengkap)}
          </span>
          <div className="min-w-0 flex-1">
            <h1 className="text-lg font-extrabold leading-tight">
              {user.nama_lengkap}
            </h1>
            <p className="text-xs text-white/80">@{user.username}</p>
            <span className="mt-1.5 inline-block rounded-full bg-white/15 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide">
              {ROLE_LABEL[user.role]}
            </span>
          </div>
        </div>

        <div className="mt-4 space-y-1.5 text-[11px] text-white/80">
          {user.no_hp && (
            <p className="flex items-center gap-1.5">
              <Phone size={12} /> {user.no_hp}
            </p>
          )}
          {user.alamat_pengiriman && (
            <p className="flex items-center gap-1.5">
              <MapPin size={12} /> {user.alamat_pengiriman}
            </p>
          )}
          {user.id_pedagang && (
            <p className="flex items-center gap-1.5">
              <Store size={12} /> Terhubung ke kios #{user.id_pedagang}
            </p>
          )}
        </div>
      </div>

      <div className="mt-5 space-y-3">
        <div className="rounded-2xl border border-neutral-100 bg-white p-4 shadow-soft">
          <p className="flex items-center gap-1.5 text-xs font-bold text-neutral-800">
            <ShieldCheck size={14} className="text-brand-600" />
            Login berhasil
          </p>
          <p className="mt-1 text-[11px] leading-relaxed text-neutral-500">
            Sesi kamu aman dengan token JWT. Dashboard {ROLE_LABEL[user.role]}{" "}
            akan tersedia pada fase berikutnya.
          </p>
        </div>

        {user.role === "pedagang" && (
          <Link
            to="/pedagang"
            className="flex items-center justify-between rounded-2xl bg-gradient-to-br from-brand-600 to-brand-700 p-4 text-white shadow-card"
          >
            <span>
              <span className="block text-sm font-bold">Dashboard Kios</span>
              <span className="block text-[11px] text-white/80">
                Kelola harga, stok, dan pesanan masuk
              </span>
            </span>
            <ChevronRight size={18} className="text-white/80" />
          </Link>
        )}

        <Link
          to="/"
          className="flex items-center justify-between rounded-2xl border border-neutral-100 bg-white p-4 shadow-soft"
        >
          <span className="text-sm font-semibold text-neutral-700">
            Jelajahi katalog
          </span>
          <ChevronRight size={17} className="text-neutral-300" />
        </Link>

        <button
          onClick={logout}
          className="flex w-full items-center justify-center gap-2 rounded-full border border-brand-200 bg-brand-50 py-3 text-sm font-bold text-brand-600 active:scale-[0.99]"
        >
          <LogOut size={16} /> Keluar
        </button>
      </div>
    </div>
  );
}

function LoginView() {
  const { login } = useAuth();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    setError(null);
    setSubmitting(true);
    try {
      await login(username.trim(), password);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Login gagal");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="px-4 pb-8 pt-6">
      <Link
        to="/"
        className="mb-6 inline-flex w-fit items-center gap-1.5 rounded-full border border-neutral-200 px-3 py-1.5 text-xs font-semibold text-neutral-600"
      >
        <ArrowLeft size={14} /> Kembali ke katalog
      </Link>

      <div className="rounded-3xl bg-gradient-to-br from-brand-600 to-brand-800 p-6 text-white shadow-card">
        <span className="grid h-12 w-12 place-items-center rounded-2xl bg-white/15">
          <LogIn size={24} />
        </span>
        <h1 className="mt-4 text-xl font-extrabold">Masuk ke PasarKita</h1>
        <p className="mt-1 text-xs leading-relaxed text-white/80">
          Gunakan akun pembeli, pedagang, atau admin pasar. Token JWT berlaku 7
          hari.
        </p>
      </div>

      <form onSubmit={submit} className="mt-5 space-y-3">
        <div>
          <label className="mb-1 block text-xs font-semibold text-neutral-600">
            Username
          </label>
          <div className="flex items-center gap-2 rounded-xl border border-neutral-200 bg-white px-3 py-2.5 focus-within:border-brand-300 focus-within:ring-4 focus-within:ring-brand-50">
            <UserRound size={16} className="text-neutral-400" />
            <input
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              autoComplete="username"
              placeholder="mis. andi_pembeli"
              className="w-full bg-transparent text-sm outline-none placeholder:text-neutral-400"
            />
          </div>
        </div>

        <div>
          <label className="mb-1 block text-xs font-semibold text-neutral-600">
            Password
          </label>
          <div className="flex items-center gap-2 rounded-xl border border-neutral-200 bg-white px-3 py-2.5 focus-within:border-brand-300 focus-within:ring-4 focus-within:ring-brand-50">
            <ShieldCheck size={16} className="text-neutral-400" />
            <input
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
              placeholder="••••••••"
              className="w-full bg-transparent text-sm outline-none placeholder:text-neutral-400"
            />
            <button
              type="button"
              onClick={() => setShowPassword((v) => !v)}
              aria-label={showPassword ? "Sembunyikan password" : "Tampilkan password"}
              className="text-neutral-400"
            >
              {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>
        </div>

        {error && (
          <p className="rounded-xl border border-brand-100 bg-brand-50 px-3 py-2 text-xs font-medium text-brand-700">
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={submitting || !username || !password}
          className="flex w-full items-center justify-center gap-2 rounded-full bg-brand-600 py-3 text-sm font-bold text-white shadow-card active:scale-[0.99] disabled:cursor-not-allowed disabled:bg-neutral-300"
        >
          {submitting ? (
            <>
              <Loader2 size={16} className="animate-spin" /> Memproses...
            </>
          ) : (
            <>
              <LogIn size={16} /> Masuk
            </>
          )}
        </button>
      </form>

      <div className="mt-6">
        <p className="mb-2 text-[11px] font-semibold uppercase tracking-wide text-neutral-400">
          Akun demo (password: password123)
        </p>
        <div className="flex flex-wrap gap-2">
          {DEMO_ACCOUNTS.map((acc) => (
            <button
              key={acc.username}
              type="button"
              onClick={() => {
                setUsername(acc.username);
                setPassword("password123");
                setError(null);
              }}
              className="rounded-full border border-neutral-200 bg-white px-3 py-1.5 text-[11px] font-semibold text-neutral-600 active:scale-95"
            >
              {acc.label} · {acc.role}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Masuk() {
  const { user, loading } = useAuth();

  return (
    <Layout>
      {loading ? (
        <div className="flex min-h-[60vh] items-center justify-center">
          <Loader2 size={24} className="animate-spin text-brand-600" />
        </div>
      ) : user ? (
        <AccountView />
      ) : (
        <LoginView />
      )}
    </Layout>
  );
}
