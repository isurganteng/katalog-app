import type { ReactNode } from "react";
import BottomNav from "./BottomNav";
import InstallBanner from "./InstallBanner";

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-neutral-100">
      <div className="relative mx-auto min-h-screen max-w-md bg-white shadow-[0_0_60px_rgba(0,0,0,0.08)]">
        <main className="pb-24">{children}</main>
        <InstallBanner />
        <BottomNav />
      </div>
    </div>
  );
}
