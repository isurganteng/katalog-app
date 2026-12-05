import type { ReactNode } from "react";
import { Navigate, Link } from "react-router-dom";
import { Loader2, ShieldAlert } from "lucide-react";
import Layout from "./Layout";
import { useAuth, ROLE_LABEL, type Role } from "../auth/AuthContext";

export default function RequireRole({
  role,
  children,
}: {
  role: Role;
  children: ReactNode;
}) {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <Layout>
        <div className="flex min-h-[60vh] items-center justify-center">
          <Loader2 size={24} className="animate-spin text-brand-600" />
        </div>
      </Layout>
    );
  }

  if (!user) {
    return <Navigate to="/masuk" replace />;
  }

  if (user.role !== role) {
    return (
      <Layout>
        <div className="flex min-h-[60vh] flex-col items-center justify-center gap-3 px-6 text-center">
          <ShieldAlert size={34} className="text-brand-500" />
          <h1 className="text-base font-bold text-neutral-900">
            Halaman khusus {ROLE_LABEL[role]}
          </h1>
          <p className="text-xs text-neutral-500">
            Akun kamu masuk sebagai {ROLE_LABEL[user.role]}. Silakan masuk
            dengan akun {ROLE_LABEL[role]}.
          </p>
          <Link
            to="/masuk"
            className="rounded-full bg-brand-600 px-5 py-2.5 text-sm font-bold text-white"
          >
            Ganti akun
          </Link>
        </div>
      </Layout>
    );
  }

  return <>{children}</>;
}
