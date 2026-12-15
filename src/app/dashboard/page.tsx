import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import {
  ArrowDownToLine,
  ArrowUpFromLine,
  Bitcoin,
  History,
  ArrowUpRight,
} from "lucide-react";

export default async function DashboardPage() {
  const supabase = await createClient();

  // Authenticate user
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    redirect("/login");
  }

  // Fetch profile, wallet and recent transactions
  const [
    { data: profile },
    { data: wallet },
    { data: transactions },
  ] = await Promise.all([
    supabase
      .from("profiles")
      .select("full_name, email, account_status")
      .eq("id", user.id)
      .maybeSingle(),

    supabase
      .from("wallets")
      .select("currency, available_balance, invested_balance")
      .eq("id", user.id)
      .maybeSingle(),

    supabase
      .from("wallet_transactions")
      .select("id, transaction_type, amount, currency, status, created_at")
      .eq("wallet_id", user.id)
      .order("created_at", { ascending: false })
      .limit(5),
  ]);

  const currency = wallet?.currency || "USD";

  const formatMoney = (amount: number | string) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency,
      minimumFractionDigits: 2,
    }).format(Number(amount));

  const fullName =
    profile?.full_name ||
    user.user_metadata?.full_name ||
    "Investor";

  return (
    <main className="min-h-screen bg-[#080d16] px-6 py-10 text-white md:px-10">
      <div className="mx-auto max-w-7xl">

               {/* Header */}
        <div className="flex flex-col gap-4 border-b border-white/10 pb-6 sm:gap-5 sm:pb-8 md:flex-row md:items-center md:justify-between">
          <div className="min-w-0">
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#c6a66b] sm:text-xs">
              Vantora Capital
            </p>

            <h1 className="mt-3 text-2xl font-semibold tracking-tight text-white sm:mt-4 sm:text-3xl">
              Welcome back, {fullName}
            </h1>

            <p className="mt-2 truncate text-xs text-[#929ba8] sm:text-sm">
              {user.email}
            </p>
          </div>
        </div>
        {/* Wallet Overview */}
        <section className="mt-10">
          <div className="mb-5">
            <p className="text-xs uppercase tracking-[0.2em] text-[#929ba8]">
              Portfolio Overview
            </p>

            <h2 className="mt-2 text-xl font-medium">
              Your Wallet
            </h2>
          </div>

          <div className="grid gap-5 md:grid-cols-2">

            {/* Available Balance */}
            <div className="rounded-xl border border-white/10 bg-[#101827] p-7">
              <p className="text-sm text-[#929ba8]">
                Available Balance
              </p>

              <h3 className="mt-5 text-3xl font-semibold">
                {formatMoney(wallet?.available_balance ?? 0)}
              </h3>

              <p className="mt-3 text-xs text-[#929ba8]">
                Funds available in your wallet
              </p>
            </div>

            {/* Invested Balance */}
            <div className="rounded-xl border border-white/10 bg-[#101827] p-7">
              <p className="text-sm text-[#929ba8]">
                Total Invested
              </p>

              <h3 className="mt-5 text-3xl font-semibold text-[#c6a66b]">
                {formatMoney(wallet?.invested_balance ?? 0)}
              </h3>

              <p className="mt-3 text-xs text-[#929ba8]">
                Capital allocated to investments
              </p>
            </div>

          </div>
        </section>

          {/* Quick Actions */}
        <section className="mt-8">
          <div className="mb-5">
            <p className="text-xs uppercase tracking-[0.2em] text-[#929ba8]">
              Quick Access
            </p>
            <h2 className="mt-2 text-xl font-medium">
              Manage Your Account
            </h2>
          </div>

          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {[
              {
                title: "Deposit",
                description: "Add funds to your wallet",
                href: "/dashboard/deposit",
                icon: ArrowDownToLine,
              },
              {
                title: "Withdraw",
                description: "Request a withdrawal",
                href: "/dashboard/withdraw",
                icon: ArrowUpFromLine,
              },
              {
                title: "Buy Crypto",
                description: "Explore digital assets",
                href: "/dashboard/crypto",
                icon: Bitcoin,
              },
              {
                title: "Transactions",
                description: "View account activity",
                href: "/dashboard/transactions",
                icon: History,
              },
            ].map((action) => {
              const Icon = action.icon;

              return (
                <Link
                  key={action.title}
                  href={action.href}
                  className="group relative overflow-hidden rounded-xl border border-white/10 bg-[#101827] p-5 transition duration-300 hover:-translate-y-1 hover:border-[#c6a66b]/50 hover:bg-[#131e30] sm:p-6"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-[#c6a66b]/20 bg-[#c6a66b]/10 text-[#c6a66b] transition group-hover:bg-[#c6a66b] group-hover:text-[#080d16]">
                      <Icon size={21} strokeWidth={1.7} />
                    </div>

                    <ArrowUpRight
                      size={17}
                      className="text-[#697586] transition group-hover:text-[#c6a66b]"
                    />
                  </div>

                  <h3 className="mt-6 text-base font-semibold text-white">
                    {action.title}
                  </h3>

                  <p className="mt-2 text-xs leading-5 text-[#929ba8]">
                    {action.description}
                  </p>
                </Link>
              );
            })}
          </div>
        </section> {/* Development Notice */}
        

        {/* Recent Transactions */}
        <section className="mt-12">
          <div className="mb-6">
            <p className="text-xs uppercase tracking-[0.2em] text-[#929ba8]">
              Account Activity
            </p>

            <h2 className="mt-2 text-xl font-medium">
              Recent Transactions
            </h2>
          </div>

          <div className="overflow-hidden rounded-xl border border-white/10 bg-[#101827]">

            {transactions && transactions.length > 0 ? (
              <div className="divide-y divide-white/10">

                {transactions.map((transaction) => (
                  <div
                    key={transaction.id}
                    className="flex flex-col justify-between gap-3 px-6 py-5 sm:flex-row sm:items-center"
                  >
                    <div>
                      <p className="font-medium capitalize">
                        {transaction.transaction_type}
                      </p>

                      <p className="mt-1 text-xs text-[#929ba8]">
                        {new Date(
                          transaction.created_at
                        ).toLocaleDateString("en-US", {
                          day: "numeric",
                          month: "short",
                          year: "numeric",
                        })}
                      </p>
                    </div>

                    <div className="sm:text-right">
                      <p className="font-medium">
                        {new Intl.NumberFormat("en-US", {
                          style: "currency",
                          currency: transaction.currency,
                        }).format(Number(transaction.amount))}
                      </p>

                      <p className="mt-1 text-xs capitalize text-[#929ba8]">
                        {transaction.status}
                      </p>
                    </div>
                  </div>
                ))}

              </div>
            ) : (
              <div className="px-6 py-12 text-center">
                <p className="text-sm text-[#929ba8]">
                  No transactions yet.
                </p>

                <p className="mt-2 text-xs text-[#929ba8]">
                  Your account activity will appear here.
                </p>
              </div>
            )}

          </div>
        </section>

      </div>
    </main>
  );
}