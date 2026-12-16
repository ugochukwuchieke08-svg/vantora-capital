"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import {
  LayoutDashboard,
  FileText,
  ArrowDownToLine,
  ArrowUpFromLine,
  Bitcoin,
  TrendingUp,
  BriefcaseBusiness,
  History,
  LogOut,
  Menu,
  X,
  Bell,
  ChevronRight,
  Home,
  UserRound,
} from "lucide-react";

interface DashboardShellProps {
  children: React.ReactNode;
  fullName: string;
  email: string;
}

const navigation = [
  {
    label: "MAIN",
    items: [
      {
        name: "Dashboard",
        href: "/dashboard",
        icon: LayoutDashboard,
      },
      {
        name: "Deposit",
        href: "/dashboard/deposit",
        icon: ArrowDownToLine,
      },
      {
        name: "Withdraw",
        href: "/dashboard/withdraw",
        icon: ArrowUpFromLine,
      },
     
    ],
  },
  {
    label: "INVESTMENTS",
    items: [
      {
        name: "Investment Plans",
        href: "/dashboard/investments",
        icon: TrendingUp,
      },

      {
        name: "Investment Terms",
        href: "/dashboard/terms",
        icon: FileText,
      },
      {
        name: "My Assets",
        href: "/dashboard/assets",
        icon: BriefcaseBusiness,
      },
      {
        name: "Transactions",
        href: "/dashboard/transactions",
        icon: History,
      },
    ],
  },
];

export default function DashboardShell({
  children,
  fullName,
  email,
}: DashboardShellProps) {
  const pathname = usePathname();
  const router = useRouter();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  async function handleLogout() {
    setLoggingOut(true);

    const supabase = createClient();
    const { error } = await supabase.auth.signOut();

    if (error) {
      setLoggingOut(false);
      return;
    }

    router.replace("/login");
    router.refresh();
  }

  const initials = fullName
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();

  function closeMobileMenu() {
    setMobileMenuOpen(false);
  }

  return (
    <div className="min-h-screen bg-[#080d16] text-white">

      {/* Mobile Header */}
      <header className="sticky top-0 z-40 flex h-16 items-center justify-between border-b border-white/10 bg-[#080d16] px-5 lg:hidden">
         <Link href="/" className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center border border-[#c6a66b]/60 transition duration-300 hover:border-[#c6a66b] hover:bg-[#c6a66b]/10">
            <span className="serif text-2xl text-[#c6a66b]">V</span>
          </div>

          <div>
            <p className="text-[17px] font-semibold tracking-[3px]">
              VANTORA
            </p>
            <p className="mt-0.5 text-[9px] tracking-[5px] text-[#c6a66b]">
              CAPITAL
            </p>
          </div>
        </Link>

        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle navigation"
          className="rounded-lg border border-white/10 p-2 text-[#c6a66b]"
        >
          {mobileMenuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </header>

      <div className="flex min-h-screen">

        {/* Sidebar */}
        <aside
          className={`fixed inset-y-0 left-0 z-50 flex w-[270px] flex-col border-r border-white/10 bg-[#0b1220] transition-transform duration-300 lg:sticky lg:top-0 lg:h-screen lg:translate-x-0 ${
            mobileMenuOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          {/* Brand */}
          <div className="flex h-20 items-center border-b border-white/10 px-7">
             <Link href="/" className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center border border-[#c6a66b]/60 transition duration-300 hover:border-[#c6a66b] hover:bg-[#c6a66b]/10">
            <span className="serif text-2xl text-[#c6a66b]">V</span>
          </div>

          <div>
            <p className="text-[17px] font-semibold tracking-[3px]">
              VANTORA
            </p>
            <p className="mt-0.5 text-[9px] tracking-[5px] text-[#c6a66b]">
              CAPITAL
            </p>
          </div>
        </Link>
          </div>

          {/* Navigation */}
          <nav className="flex-1 overflow-y-auto px-4 py-7">
            {navigation.map((section) => (
              <div key={section.label} className="mb-9">

                <p className="mb-4 px-3 text-[10px] font-semibold tracking-[0.2em] text-[#697586]">
                  {section.label}
                </p>

                <div className="space-y-1">
                  {section.items.map((item) => {
                    const Icon = item.icon;

                    const active =
                      pathname === item.href ||
                      (item.href !== "/dashboard" &&
                        pathname.startsWith(`${item.href}/`));

                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={closeMobileMenu}
                        className={`group flex items-center justify-between rounded-lg px-3 py-3 text-sm transition ${
                          active
                            ? "border-l-2 border-[#c6a66b] bg-[#c6a66b]/10 text-[#c6a66b]"
                            : "border-l-2 border-transparent text-[#929ba8] hover:bg-white/5 hover:text-white"
                        }`}
                      >
                        <span className="flex items-center gap-3">
                          <Icon size={18} strokeWidth={1.7} />
                          {item.name}
                        </span>

                        {active && <ChevronRight size={15} />}
                      </Link>
                    );
                  })}
                </div>
              </div>
            ))}
          </nav>

          {/* Logout */}
          <div className="border-t border-white/10 p-4">
            <button
              type="button"
              onClick={handleLogout}
              disabled={loggingOut}
              className="flex w-full items-center gap-3 rounded-lg px-3 py-3 text-sm text-[#929ba8] transition hover:bg-red-500/10 hover:text-red-400 disabled:opacity-50"
            >
              <LogOut size={18} />
              {loggingOut ? "Signing out..." : "Logout"}
            </button>
          </div>
        </aside>

        {/* Mobile Overlay */}
        {mobileMenuOpen && (
          <button
            type="button"
            aria-label="Close navigation"
            onClick={closeMobileMenu}
            className="fixed inset-0 z-40 bg-black/70 lg:hidden"
          />
        )}

        {/* Main Area */}
        <div className="min-w-0 flex-1">

          {/* Desktop Topbar */}
          <header className="hidden h-20 items-center justify-between border-b border-white/10 bg-[#080d16] px-8 lg:flex xl:px-10">
            <div>
              <p className="text-xs uppercase tracking-[0.18em] text-[#929ba8]">
                Client Portal
              </p>
              <p className="mt-1 text-sm text-white">
                Investment Management
              </p>
            </div>

            <div className="flex items-center gap-7">

              <button
                type="button"
                aria-label="Notifications"
                className="relative text-[#929ba8] transition hover:text-[#c6a66b]"
              >
                <Bell size={19} />
                <span className="absolute -right-1 -top-1 h-2 w-2 rounded-full bg-[#c6a66b]" />
              </button>

              <div className="flex items-center gap-3 border-l border-white/10 pl-6">
                <div className="text-right">
                  <p className="text-sm font-medium text-white">
                    {fullName}
                  </p>
                  <p className="mt-1 text-xs text-[#929ba8]">
                    Client Account
                  </p>
                </div>

                <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#c6a66b]/40 bg-[#c6a66b]/10 text-sm font-semibold text-[#c6a66b]">
                  {initials || "VC"}
                </div>
              </div>

            </div>
          </header>

          {/* Page Content */}
          <main className="px-5 pt-7 pb-28 sm:px-8 lg:px-10 lg:py-10">
            {children}
          </main>

        </div>
      </div>
            {/* Mobile Bottom Navigation */}
      <nav className="fixed inset-x-4 bottom-4 z-40 grid grid-cols-4 rounded-2xl border border-[#c6a66b]/20 bg-[#0b1220]/95 p-2 shadow-2xl backdrop-blur-xl lg:hidden">

        <Link
          href="/dashboard"
          className={`flex flex-col items-center gap-1 rounded-xl py-3 transition ${
            pathname === "/dashboard"
              ? "bg-[#c6a66b]/10 text-[#c6a66b]"
              : "text-[#929ba8] hover:text-white"
          }`}
        >
          <Home size={20} />
          <span className="text-[10px] font-semibold uppercase tracking-wider">
            Home
          </span>
        </Link>

        <Link
          href="/dashboard/deposit"
          className={`flex flex-col items-center gap-1 rounded-xl py-3 transition ${
            pathname.startsWith("/dashboard/deposit")
              ? "bg-[#c6a66b]/10 text-[#c6a66b]"
              : "text-[#929ba8] hover:text-white"
          }`}
        >
          <ArrowDownToLine size={20} />
          <span className="text-[10px] font-semibold uppercase tracking-wider">
            Deposit
          </span>
        </Link>

        <Link
          href="/dashboard/investments"
          className={`flex flex-col items-center gap-1 rounded-xl py-3 transition ${
            pathname.startsWith("/dashboard/investments")
              ? "bg-[#c6a66b]/10 text-[#c6a66b]"
              : "text-[#929ba8] hover:text-white"
          }`}
        >
          <TrendingUp size={20} />
          <span className="text-[10px] font-semibold uppercase tracking-wider">
            Plans
          </span>
        </Link>

        <button
          type="button"
          onClick={() => setMobileMenuOpen(true)}
          className="flex flex-col items-center gap-1 rounded-xl py-3 text-[#929ba8] transition hover:text-[#c6a66b]"
        >
          <UserRound size={20} />
          <span className="text-[10px] font-semibold uppercase tracking-wider">
            Profile
          </span>
        </button>

      </nav>
    </div>
  );
}