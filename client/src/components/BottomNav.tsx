import { Link, useLocation } from "react-router-dom";
import { Home, Store, ShoppingBasket, UserRound } from "lucide-react";

const items = [
  { to: "/", label: "Beranda", icon: Home },
  { to: "/pasar", label: "Pasar", icon: Store },
  { to: "/kios", label: "Kios", icon: ShoppingBasket },
  { to: "/masuk", label: "Masuk", icon: UserRound },
];

export default function BottomNav() {
  const { pathname } = useLocation();

  return (
    <nav className="fixed inset-x-0 bottom-0 z-30 mx-auto max-w-md border-t border-neutral-200 bg-white/95 pb-[env(safe-area-inset-bottom)] backdrop-blur">
      <ul className="grid grid-cols-4">
        {items.map(({ to, label, icon: Icon }) => {
          const active =
            to === "/" ? pathname === "/" : pathname.startsWith(to);
          return (
            <li key={to}>
              <Link
                to={to}
                className={`flex flex-col items-center gap-1 pt-2.5 pb-2 text-[11px] font-medium transition-colors ${
                  active ? "text-brand-600" : "text-neutral-400"
                }`}
              >
                <span
                  className={`grid h-9 w-9 place-items-center rounded-full transition-colors ${
                    active ? "bg-brand-50" : ""
                  }`}
                >
                  <Icon size={21} strokeWidth={active ? 2.4 : 2} />
                </span>
                {label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
