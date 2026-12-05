import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  apiGet,
  apiPost,
  getStoredUser,
  getToken,
  setStoredUser,
  setToken,
} from "../lib/api";

export type Role = "admin_pasar" | "pedagang" | "pembeli";

export interface AuthUser {
  id_user: number;
  id_pedagang: number | null;
  nama_lengkap: string;
  username: string;
  no_hp: string | null;
  alamat_pengiriman: string | null;
  role: Role;
}

interface LoginResponse {
  token: string;
  user: AuthUser;
}

interface AuthContextValue {
  user: AuthUser | null;
  loading: boolean;
  login: (username: string, password: string) => Promise<AuthUser>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(() => getStoredUser());
  const [loading, setLoading] = useState(Boolean(getToken()));

  useEffect(() => {
    if (!getToken()) {
      setLoading(false);
      return;
    }
    let active = true;
    apiGet<AuthUser>("/api/auth/me")
      .then((fresh) => {
        if (!active) return;
        setUser(fresh);
        setStoredUser(fresh);
      })
      .catch(() => {
        if (!active) return;
        setToken(null);
        setStoredUser(null);
        setUser(null);
      })
      .finally(() => active && setLoading(false));
    return () => {
      active = false;
    };
  }, []);

  const login = useCallback(async (username: string, password: string) => {
    const data = await apiPost<LoginResponse>("/api/auth/login", {
      username,
      password,
    });
    setToken(data.token);
    setStoredUser(data.user);
    setUser(data.user);
    return data.user;
  }, []);

  const logout = useCallback(() => {
    setToken(null);
    setStoredUser(null);
    setUser(null);
  }, []);

  const value = useMemo(
    () => ({ user, loading, login, logout }),
    [user, loading, login, logout],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth harus dipakai di dalam AuthProvider");
  return ctx;
}

export const ROLE_LABEL: Record<Role, string> = {
  admin_pasar: "Admin Pasar",
  pedagang: "Pedagang",
  pembeli: "Pembeli",
};
