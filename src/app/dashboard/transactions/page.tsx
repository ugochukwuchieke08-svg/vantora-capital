
import { redirect } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import {
  ArrowDownLeft,
  ArrowUpRight,
  ArrowRight,
  ReceiptText,
  Wallet,
  Clock,
} from "lucide-react";

export const instant = false;

type Transaction = {
  id: string;
  transaction_type: string;
  amount: number | string;
  currency: string;
  status: string;
  created_at: string;
};

export default async function TransactionsPage() {
  const supabase = await createClient();

  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    redirect("/login");
  }

  const { data: wallet, error: walletError } = await supabase
    .from("wallets")
    .select("id")
    .eq("id", user.id)
    .maybeSingle();

  if (walletError) {
    throw new Error("Unable to load your wallet.");
  }

  let transactions: Transaction[] = [];

  if (wallet) {
    const { data, error } = await supabase
      .from("wallet_transactions")
      .select(
        "id, transaction_type, amount, currency, status, created_at"
      )
      .eq("wallet_id", user.id)
      .order("created_at", { ascending: false });

    if (error) {
      throw new Error("Unable to load your transactions.");
    }

    transactions = (data ?? []) as Transaction[];
  }

  const completedCount = transactions.filter(
    (transaction) =>
      transaction.status?.toLowerCase() === "completed"
  ).length;

  const pendingCount = transactions.filter(
    (transaction) =>
      transaction.status?.toLowerCase() === "pending"
  ).length;

  const formatMoney = (
    amount: number | string,
    currency: string
  ) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: currency || "USD",
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(Number(amount));

  const formatDate = (date: string) =>
    new Intl.DateTimeFormat("en-US", {
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }).format(new Date(date));

  const getTransactionType = (type: string) => {
    const normalized = type?.toLowerCase() ?? "";

    if (normalized.includes("deposit")) return "Deposit";
    if (normalized.includes("withdraw")) return "Withdrawal";
    if (normalized.includes("invest")) return "Investment";
    if (normalized.includes("return")) return "Investment Return";

    return type
      ? type.replace(/_/g, " ").replace(/\b\w/g, (char) =>
          char.toUpperCase()
        )
      : "Transaction";
  };

  const getStatusStyle = (status: string) => {
    switch (status?.toLowerCase()) {
      case "completed":
        return "border-emerald-500/20 bg-emerald-500/10 text-emerald-400";
      case "pending":
        return "border-amber-500/20 bg-amber-500/10 text-amber-400";
      case "failed":
      case "cancelled":
        return "border-red-500/20 bg-red-500/10 text-red-400";
      default:
        return "border-white/10 bg-white/5 text-[#929ba8]";
    }
  };

  const getTransactionIcon = (type: string) => {
    const normalized = type?.toLowerCase() ?? "";

    if (normalized.includes("deposit")) {
      return <ArrowDownLeft size={18} />;
    }

    if (normalized.includes("withdraw")) {
      return <ArrowUpRight size={18} />;
    }

    return <Wallet size={18} />;
  };

  return (
    <main className="mx-auto max-w-7xl space-y-9">
      {/* Header */}
      <div className="flex flex-col justify-between gap-5 border-b border-white/10 pb-8 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#c6a66b]">
            Account Activity
          </p>

          <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
            Transactions
          </h1>

          <p className="mt-3 max-w-xl text-sm leading-7 text-[#929ba8]">
            Monitor your deposits, withdrawals, investments,
            and other account transactions.
          </p>
        </div>

        <Link
          href="/dashboard"
          className="inline-flex items-center gap-2 text-sm text-[#929ba8] transition hover:text-[#c6a66b]"
        >
          Back to Dashboard
          <ArrowRight size={15} />
        </Link>
      </div>

      {/* Summary Cards */}
      <section className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-white/10 bg-[#101827] p-5">
          <div className="flex items-center justify-between">
            <p className="text-xs uppercase tracking-wider text-[#929ba8]">
              Total Transactions
            </p>
            <ReceiptText size={19} className="text-[#c6a66b]" />
          </div>

          <p className="mt-4 text-3xl font-semibold">
            {transactions.length}
          </p>
          <p className="mt-2 text-xs text-[#697586]">
            Recorded account activity
          </p>
        </div>

        <div className="rounded-xl border border-white/10 bg-[#101827] p-5">
          <div className="flex items-center justify-between">
            <p className="text-xs uppercase tracking-wider text-[#929ba8]">
              Completed
            </p>
            <ArrowDownLeft size={19} className="text-emerald-400" />
          </div>

          <p className="mt-4 text-3xl font-semibold text-emerald-400">
            {completedCount}
          </p>
          <p className="mt-2 text-xs text-[#697586]">
            Successfully completed
          </p>
        </div>

        <div className="rounded-xl border border-white/10 bg-[#101827] p-5">
          <div className="flex items-center justify-between">
            <p className="text-xs uppercase tracking-wider text-[#929ba8]">
              Pending
            </p>
            <Clock size={19} className="text-amber-400" />
          </div>

          <p className="mt-4 text-3xl font-semibold text-amber-400">
            {pendingCount}
          </p>
          <p className="mt-2 text-xs text-[#697586]">
            Awaiting processing
          </p>
        </div>
      </section>

      {/* Transaction History */}
      <section className="overflow-hidden rounded-xl border border-white/10 bg-[#101827]">
        <div className="flex flex-col justify-between gap-3 border-b border-white/10 p-6 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-lg font-semibold">
              Transaction History
            </h2>
            <p className="mt-1 text-sm text-[#929ba8]">
              Your latest account activity
            </p>
          </div>

          <span className="text-xs text-[#929ba8]">
            {transactions.length} records
          </span>
        </div>

        {transactions.length > 0 ? (
          <>
            {/* Desktop Table */}
            <div className="hidden overflow-x-auto md:block">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-white/10 text-xs uppercase tracking-wider text-[#697586]">
                    <th className="px-6 py-4 font-medium">Transaction</th>
                    <th className="px-6 py-4 font-medium">Date</th>
                    <th className="px-6 py-4 font-medium">Amount</th>
                    <th className="px-6 py-4 font-medium">Status</th>
                  </tr>
                </thead>

                <tbody>
                  {transactions.map((transaction) => (
                    <tr
                      key={transaction.id}
                      className="border-b border-white/5 transition hover:bg-white/[0.02]"
                    >
                      <td className="px-6 py-5">
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#c6a66b]/15 bg-[#c6a66b]/10 text-[#c6a66b]">
                            {getTransactionIcon(transaction.transaction_type)}
                          </div>

                          <div>
                            <p className="text-sm font-medium">
                              {getTransactionType(transaction.transaction_type)}
                            </p>
                            <p className="mt-1 text-xs text-[#697586]">
                              ID: {transaction.id.slice(0, 8)}
                            </p>
                          </div>
                        </div>
                      </td>

                      <td className="px-6 py-5 text-sm text-[#929ba8]">
                        {formatDate(transaction.created_at)}
                      </td>

                      <td className="px-6 py-5 text-sm font-semibold">
                        {formatMoney(
                          transaction.amount,
                          transaction.currency
                        )}
                      </td>

                      <td className="px-6 py-5">
                        <span
                          className={`inline-flex rounded-full border px-3 py-1 text-xs capitalize ${getStatusStyle(transaction.status)}`}
                        >
                          {transaction.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile Cards */}
            <div className="divide-y divide-white/5 md:hidden">
              {transactions.map((transaction) => (
                <div key={transaction.id} className="p-5">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#c6a66b]/15 bg-[#c6a66b]/10 text-[#c6a66b]">
                        {getTransactionIcon(transaction.transaction_type)}
                      </div>

                      <div>
                        <p className="text-sm font-medium">
                          {getTransactionType(transaction.transaction_type)}
                        </p>
                        <p className="mt-1 text-xs text-[#697586]">
                          {formatDate(transaction.created_at)}
                        </p>
                      </div>
                    </div>

                    <span
                      className={`shrink-0 rounded-full border px-2.5 py-1 text-[10px] capitalize ${getStatusStyle(transaction.status)}`}
                    >
                      {transaction.status}
                    </span>
                  </div>

                  <div className="mt-5 flex items-center justify-between">
                    <p className="text-xs text-[#697586]">
                      Transaction Amount
                    </p>
                    <p className="text-base font-semibold">
                      {formatMoney(
                        transaction.amount,
                        transaction.currency
                      )}
                    </p>
                  </div>

                  <p className="mt-3 text-[11px] text-[#697586]">
                    ID: {transaction.id.slice(0, 8)}
                  </p>
                </div>
              ))}
            </div>
          </>
        ) : (
          <div className="px-6 py-20 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-xl border border-[#c6a66b]/20 bg-[#c6a66b]/10 text-[#c6a66b]">
              <ReceiptText size={25} />
            </div>

            <h3 className="mt-5 text-lg font-semibold">
              No transactions yet
            </h3>

            <p className="mx-auto mt-2 max-w-sm text-sm leading-7 text-[#929ba8]">
              Your deposits, withdrawals, and other account
              transactions will appear here.
            </p>

            <Link
              href="/dashboard/deposit"
              className="mt-7 inline-flex items-center gap-2 rounded-lg bg-[#c6a66b] px-5 py-3 text-sm font-semibold text-[#080d16] transition hover:bg-[#d5b981]"
            >
              Make a Deposit to bank 
              <ArrowRight size={16} />
            </Link>
          </div>
        )}
      </section>
    </main>
  );
}
