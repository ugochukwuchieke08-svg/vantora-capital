import { redirect } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import {
  ArrowDownToLine,
  ArrowRight,
  BriefcaseBusiness,
  TrendingUp,
  Wallet,
} from "lucide-react";

export const instant = false;

export default async function AssetsPage() {
  const supabase = await createClient();

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error || !user) {
    redirect("/login");
  }

  const { data: wallet, error: walletError } = await supabase
    .from("wallets")
    .select("currency, available_balance, invested_balance")
    .eq("id", user.id)
    .maybeSingle();

  if (walletError) {
    throw new Error("Unable to load your assets.");
  }

  const currency = wallet?.currency || "USD";

  const availableBalance = Number(wallet?.available_balance ?? 0);
  const investedBalance = Number(wallet?.invested_balance ?? 0);

  const totalAssets = availableBalance + investedBalance;

  const availablePercentage =
    totalAssets > 0 ? (availableBalance / totalAssets) * 100 : 0;

  const investedPercentage =
    totalAssets > 0 ? (investedBalance / totalAssets) * 100 : 0;

  const formatMoney = (amount: number) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency,
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(amount);

  return (
    <div className="mx-auto max-w-7xl space-y-10">

      {/* Page Heading */}
      <div className="flex flex-col justify-between gap-5 border-b border-white/10 pb-8 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#c6a66b]">
            Portfolio Management
          </p>

          <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
            My Assets
          </h1>

          <p className="mt-3 text-sm text-[#929ba8]">
            An overview of your available funds and invested capital.
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs text-[#929ba8]">
          <span className="h-2 w-2 rounded-full bg-emerald-400" />
          Account Overview
        </div>
      </div>

      {/* Total Assets */}
      <section className="relative overflow-hidden rounded-2xl border border-[#c6a66b]/20 bg-gradient-to-br from-[#182438] to-[#0d1522] p-7 sm:p-10">
        <div className="absolute -right-20 -top-28 h-72 w-72 rounded-full border border-[#c6a66b]/10" />
        <div className="absolute -right-10 -top-20 h-52 w-52 rounded-full border border-[#c6a66b]/10" />

        <div className="relative">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#c6a66b]/20 bg-[#c6a66b]/10 text-[#c6a66b]">
              <BriefcaseBusiness size={21} />
            </div>

            <p className="text-sm text-[#b5bdca]">
              Total Portfolio Value
            </p>
          </div>

          <h2 className="mt-7 text-4xl font-semibold tracking-tight sm:text-5xl">
            {formatMoney(totalAssets)}
          </h2>

          <p className="mt-3 text-sm text-[#929ba8]">
            Your combined available and invested capital
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/dashboard/deposit"
              className="inline-flex items-center gap-2 rounded-lg bg-[#c6a66b] px-5 py-3 text-sm font-semibold text-[#080d16] transition hover:bg-[#d5b981]"
            >
              <ArrowDownToLine size={16} />
              Add Funds
            </Link>

            <Link
              href="/dashboard/investments"
              className="inline-flex items-center gap-2 rounded-lg border border-white/15 px-5 py-3 text-sm font-medium text-white transition hover:border-[#c6a66b]/50 hover:text-[#c6a66b]"
            >
              Investment Plans
              <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      {/* Balance Cards */}
      <section className="grid gap-5 sm:grid-cols-2">

        <div className="rounded-xl border border-white/10 bg-[#101827] p-6">
          <div className="flex items-center justify-between">
            <p className="text-sm text-[#929ba8]">
              Available Balance
            </p>

            <div className="rounded-lg bg-emerald-500/10 p-3 text-emerald-400">
              <Wallet size={20} />
            </div>
          </div>

          <h3 className="mt-6 text-2xl font-semibold">
            {formatMoney(availableBalance)}
          </h3>

          <p className="mt-3 text-xs text-[#697586]">
            Funds currently available in your wallet
          </p>
        </div>

        <div className="rounded-xl border border-white/10 bg-[#101827] p-6">
          <div className="flex items-center justify-between">
            <p className="text-sm text-[#929ba8]">
              Invested Capital
            </p>

            <div className="rounded-lg bg-[#c6a66b]/10 p-3 text-[#c6a66b]">
              <TrendingUp size={20} />
            </div>
          </div>

          <h3 className="mt-6 text-2xl font-semibold text-[#c6a66b]">
            {formatMoney(investedBalance)}
          </h3>

          <p className="mt-3 text-xs text-[#697586]">
            Capital allocated to investments
          </p>
        </div>

      </section>

      {/* Asset Allocation */}
      <section className="rounded-xl border border-white/10 bg-[#101827] p-6 sm:p-8">

        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-lg font-semibold">
              Asset Allocation
            </h2>

            <p className="mt-2 text-sm text-[#929ba8]">
              Distribution of your total wallet value
            </p>
          </div>

          <span className="text-sm text-[#c6a66b]">
            {currency}
          </span>
        </div>

        {/* Allocation Bar */}
        <div className="mt-8 flex h-3 w-full overflow-hidden rounded-full bg-white/5">
          <div
            className="h-full bg-emerald-400 transition-all duration-500"
            style={{ width: `${availablePercentage}%` }}
          />

          <div
            className="h-full bg-[#c6a66b] transition-all duration-500"
            style={{ width: `${investedPercentage}%` }}
          />
        </div>

        {/* Allocation Details */}
        <div className="mt-8 grid gap-7 sm:grid-cols-2">

          <div>
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
              <p className="text-sm text-[#929ba8]">
                Available Balance
              </p>
            </div>

            <p className="mt-3 text-xl font-semibold">
              {formatMoney(availableBalance)}
            </p>

            <p className="mt-2 text-xs text-[#697586]">
              {availablePercentage.toFixed(1)}% of total assets
            </p>
          </div>

          <div>
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-[#c6a66b]" />
              <p className="text-sm text-[#929ba8]">
                Invested Capital
              </p>
            </div>

            <p className="mt-3 text-xl font-semibold">
              {formatMoney(investedBalance)}
            </p>

            <p className="mt-2 text-xs text-[#697586]">
              {investedPercentage.toFixed(1)}% of total assets
            </p>
          </div>

        </div>
      </section>

     
     

    </div>
  );
}