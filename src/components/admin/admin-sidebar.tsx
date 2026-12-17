"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import {
  LayoutDashboard,
  Users,
  CreditCard,
  LogOut,
  ShieldCheck,
  ChevronRight,
  X,
  Menu,
} from "lucide-react";
import { useState } from "react";

const navigation = [
  {
    name: "Overview",
    href: "/admin",
    icon: LayoutDashboard,
  },
  {
    name: "Users",
    href: "/admin/users",
    icon: Users,
  },
  {
    name: "Payments",
    href: "/admin/payments",
    icon: CreditCard,
  },
];

export default function AdminSidebar({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  const handleLogout = async () => {
    setLoggingOut(true);

    const supabase = createClient();
    await supabase.auth.signOut();

    router.replace("/login");
    router.refresh();
  };

  const sidebarContent = (
    <>
      <div className="flex h-20 items-center justify-between border-b border-white/10 px-6">
        <Link href="/admin" className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#c6a66b]/10 text-[#c6a66b]">
            <ShieldCheck size={22} />
          </div>

          <div>
            <p className="text-sm font-semibold tracking-wide text-white">
              VANTORA
            </p>
            <p className="text-[10px] uppercase tracking-[0.2em] text-[#929ba8]">
              Administration
            </p>
          </div>
        </Link>

        <button
          onClick={() => setMobileOpen(false)}
          className="text-[#929ba8] lg:hidden"
          aria-label="Close menu"
        >
          <X size={20} />
        </button>
      </div>

      <div className="px-4 py-8">
        <p className="mb-4 px-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#697586]">
          Management
        </p>

        <nav className="space-y-2">
          {navigation.map((item) => {
            const Icon = item.icon;

            const active =
              item.href === "/admin"
                ? pathname === "/admin"
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`flex items-center justify-between rounded-xl px-3 py-3 text-sm transition ${
                  active
                    ? "border border-[#c6a66b]/20 bg-[#c6a66b]/10 text-[#c6a66b]"
                    : "text-[#929ba8] hover:bg-white/5 hover:text-white"
                }`}
              >
                <span className="flex items-center gap-3">
                  <Icon size={19} />
                  {item.name}
                </span>

                {active && <ChevronRight size={16} />}
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="mt-auto border-t border-white/10 p-4">
        <button
          onClick={handleLogout}
          disabled={loggingOut}
          className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm text-[#929ba8] transition hover:bg-red-500/10 hover:text-red-400 disabled:opacity-50"
        >
          <LogOut size={19} />
          {loggingOut ? "Signing out..." : "Sign out"}
        </button>
      </div>
    </>
  );

  return (
    <div className="min-h-screen bg-[#080d16] text-white">
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 flex-col border-r border-white/10 bg-[#0b1220] lg:flex">
        {sidebarContent}
      </aside>

      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/60 lg:hidden"
          onClick={() => setMobileOpen(false)}
        >
          <aside
            className="flex h-full w-72 flex-col border-r border-white/10 bg-[#0b1220]"
            onClick={(event) => event.stopPropagation()}
          >
            {sidebarContent}
          </aside>
        </div>
      )}

      <div className="lg:pl-64">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-white/10 bg-[#080d16]/95 px-5 backdrop-blur-xl sm:px-8">
          <button
            onClick={() => setMobileOpen(true)}
            className="text-[#929ba8] transition hover:text-white lg:hidden"
            aria-label="Open menu"
          >
            <Menu size={22} />
          </button>

          <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#929ba8]">
            Vantora Capital
          </p>

          <div className="flex items-center gap-2 rounded-full border border-[#c6a66b]/20 bg-[#c6a66b]/5 px-3 py-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-[#c6a66b]" />
            <span className="text-[10px] font-semibold uppercase tracking-wider text-[#c6a66b]">
              Admin
            </span>
          </div>
        </header>

        <main className="px-5 py-7 sm:px-8 lg:px-10 lg:py-10">
          {children}
        </main>
      </div>
    </div>
  );
}