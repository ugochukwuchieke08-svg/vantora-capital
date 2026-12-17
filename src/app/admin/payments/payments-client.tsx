"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  ExternalLink,
  FileImage,
  RefreshCw,
  Search,
  X,
  XCircle,
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";

type PaymentStatus = "pending" | "approved" | "rejected";

type PaymentSubmission = {
  id: string;
  user_id: string;
  source: string;
  amount: number;
  currency: string;
  payment_method: string;
  crypto_asset: string | null;
  network: string | null;
  wallet_address: string | null;
  reference: string | null;
  proof_path: string;
  status: PaymentStatus;
  admin_note: string | null;
  created_at: string;
  reviewed_at: string | null;
  customer_name: string;
  customer_email: string;
  proof_url: string | null;
};

type Filter = "all" | PaymentStatus;

const filters: { label: string; value: Filter }[] = [
  { label: "All submissions", value: "all" },
  { label: "Pending", value: "pending" },
  { label: "Approved", value: "approved" },
  { label: "Rejected", value: "rejected" },
];

export default function AdminPaymentsPage() {
  const supabase = createClient();

  const [payments, setPayments] = useState<PaymentSubmission[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState<Filter>("all");
  const [search, setSearch] = useState("");

  const [selectedPayment, setSelectedPayment] =
    useState<PaymentSubmission | null>(null);

  const [adminNote, setAdminNote] = useState("");
  const [reviewing, setReviewing] = useState(false);

  const loadPayments = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const {
        data: { user },
        error: authError,
      } = await supabase.auth.getUser();

      if (authError || !user) {
        throw new Error("Unable to verify your admin session.");
      }

      const { data, error: paymentError } = await supabase
        .from("payment_submissions")
        .select(
          "id, user_id, source, amount, currency, payment_method, crypto_asset, network, wallet_address, reference, proof_path, status, admin_note, created_at, reviewed_at"
        )
        .eq("source", "vantora_deposit")
        .order("created_at", { ascending: false });

      if (paymentError) throw paymentError;

      const submissions = data ?? [];

      if (submissions.length === 0) {
        setPayments([]);
        setLoading(false);
        return;
      }

      const userIds = [
        ...new Set(submissions.map((payment) => payment.user_id)),
      ];

      const { data: profiles, error: profileError } = await supabase
        .from("profiles")
        .select("id, full_name, email")
        .in("id", userIds);

      if (profileError) throw profileError;

      const profileMap = new Map(
        (profiles ?? []).map((profile) => [profile.id, profile])
      );

      const formattedPayments = await Promise.all(
        submissions.map(async (payment) => {
          const profile = profileMap.get(payment.user_id);

          let proofUrl: string | null = null;

          if (payment.proof_path) {
            const { data: signedUrlData } = await supabase.storage
              .from("payment-proofs")
              .createSignedUrl(payment.proof_path, 3600);

            proofUrl = signedUrlData?.signedUrl ?? null;
          }

          return {
            ...payment,
            amount: Number(payment.amount),
            status: payment.status as PaymentStatus,
            customer_name: profile?.full_name ?? "Unknown customer",
            customer_email: profile?.email ?? "No email available",
            proof_url: proofUrl,
          };
        })
      );

      setPayments(formattedPayments);
    } catch (err) {
      console.error("Payments loading error:", err);
      setError(
        err instanceof Error
          ? err.message
          : "Unable to load payment submissions."
      );
    } finally {
      setLoading(false);
    }
  }, [supabase]);

  useEffect(() => {
    loadPayments();
  }, [loadPayments]);

  const reviewPayment = async (status: "approved" | "rejected") => {
    if (!selectedPayment) return;

    setReviewing(true);
    setError("");

    try {
      const {
        data: { user },
        error: authError,
      } = await supabase.auth.getUser();

      if (authError || !user) {
        throw new Error("Your admin session could not be verified.");
      }

      const { data, error: updateError } = await supabase
        .from("payment_submissions")
        .update({
          status,
          admin_note: adminNote.trim() || null,
          reviewed_by: user.id,
          reviewed_at: new Date().toISOString(),
        })
        .eq("id", selectedPayment.id)
        .eq("source", "vantora_deposit")
        .eq("status", "pending")
        .select("id")
        .maybeSingle();

      if (updateError) throw updateError;

      if (!data) {
        throw new Error(
          "This submission has already been reviewed or is no longer available."
        );
      }

      setSelectedPayment(null);
      setAdminNote("");

      await loadPayments();
    } catch (err) {
      console.error("Payment review error:", err);
      setError(
        err instanceof Error
          ? err.message
          : "Unable to update this payment."
      );
    } finally {
      setReviewing(false);
    }
  };

  const filteredPayments = payments.filter((payment) => {
    const matchesFilter =
      filter === "all" || payment.status === filter;

    const query = search.toLowerCase();

    const matchesSearch =
      payment.customer_name.toLowerCase().includes(query) ||
      payment.customer_email.toLowerCase().includes(query) ||
      payment.id.toLowerCase().includes(query);

    return matchesFilter && matchesSearch;
  });

  const stats = {
    total: payments.length,
    pending: payments.filter((p) => p.status === "pending").length,
    approved: payments.filter((p) => p.status === "approved").length,
    rejected: payments.filter((p) => p.status === "rejected").length,
  };

  const formatAmount = (amount: number, currency: string) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: currency || "USD",
      maximumFractionDigits: 2,
    }).format(amount);

  const formatDate = (date: string) =>
    new Date(date).toLocaleString("en-US", {
      dateStyle: "medium",
      timeStyle: "short",
    });

  const statusStyle = (status: PaymentStatus) => {
    switch (status) {
      case "approved":
        return "border-green-500/20 bg-green-500/10 text-green-400";
      case "rejected":
        return "border-red-500/20 bg-red-500/10 text-red-400";
      default:
        return "border-yellow-500/20 bg-yellow-500/10 text-yellow-400";
    }
  };

  const isPdf = selectedPayment?.proof_path
    ?.toLowerCase()
    .endsWith(".pdf");

  return (
    <div className="min-h-screen bg-[#080d16] px-4 py-8 text-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <Link
          href="/admin"
          className="mb-8 inline-flex items-center gap-2 text-sm text-[#929ba8] transition hover:text-[#c6a66b]"
        >
          <ArrowLeft size={16} />
          Back to overview
        </Link>

        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.25em] text-[#c6a66b]">
              Administration
            </p>
            <h1 className="text-3xl font-semibold tracking-tight">
              Payment Submissions
            </h1>
            <p className="mt-2 text-sm text-[#929ba8]">
              Review and manage customer deposit payment proofs.
            </p>
          </div>

          <button
            onClick={loadPayments}
            disabled={loading}
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/10 bg-[#101827] px-4 py-3 text-sm text-white transition hover:border-[#c6a66b]/40 disabled:opacity-50"
          >
            <RefreshCw
              size={16}
              className={loading ? "animate-spin" : ""}
            />
            Refresh
          </button>
        </div>

        {error && (
          <div className="mb-6 rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-400">
            {error}
          </div>
        )}

        {/* Statistics */}
        <div className="mb-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {[
            {
              label: "Total submissions",
              value: stats.total,
              icon: FileImage,
            },
            {
              label: "Pending review",
              value: stats.pending,
              icon: Clock,
            },
            {
              label: "Approved",
              value: stats.approved,
              icon: CheckCircle2,
            },
            {
              label: "Rejected",
              value: stats.rejected,
              icon: XCircle,
            },
          ].map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.label}
                className="rounded-xl border border-white/[0.07] bg-[#101827] p-5"
              >
                <div className="mb-4 flex items-center justify-between">
                  <p className="text-xs text-[#929ba8]">{item.label}</p>
                  <Icon size={18} className="text-[#c6a66b]" />
                </div>
                <p className="text-2xl font-semibold">{item.value}</p>
              </div>
            );
          })}
        </div>

        {/* Filters and search */}
        <div className="mb-5 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-2">
            {filters.map((item) => (
              <button
                key={item.value}
                onClick={() => setFilter(item.value)}
                className={`rounded-lg border px-4 py-2 text-xs font-medium transition ${
                  filter === item.value
                    ? "border-[#c6a66b]/40 bg-[#c6a66b]/10 text-[#c6a66b]"
                    : "border-white/10 bg-[#101827] text-[#929ba8] hover:text-white"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="relative w-full lg:max-w-xs">
            <Search
              size={17}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-[#929ba8]"
            />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search customer or ID..."
              className="w-full rounded-lg border border-white/10 bg-[#101827] py-3 pl-10 pr-4 text-sm text-white outline-none transition placeholder:text-[#667080] focus:border-[#c6a66b]/50"
            />
          </div>
        </div>

        {/* Payments table */}
        <div className="overflow-hidden rounded-xl border border-white/[0.07] bg-[#101827]">
          <div className="border-b border-white/[0.07] px-5 py-4">
            <h2 className="text-sm font-semibold">Deposit activity</h2>
            <p className="mt-1 text-xs text-[#929ba8]">
              {filteredPayments.length} submission
              {filteredPayments.length !== 1 ? "s" : ""}
            </p>
          </div>

          {loading ? (
            <div className="flex items-center justify-center gap-3 py-20 text-sm text-[#929ba8]">
              <RefreshCw size={18} className="animate-spin" />
              Loading submissions...
            </div>
          ) : filteredPayments.length === 0 ? (
            <div className="py-20 text-center">
              <FileImage
                size={32}
                className="mx-auto mb-4 text-[#667080]"
              />
              <p className="text-sm font-medium">No submissions found</p>
              <p className="mt-2 text-xs text-[#929ba8]">
                Customer deposit submissions will appear here.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[850px] text-left">
                <thead>
                  <tr className="border-b border-white/[0.07] text-xs text-[#929ba8]">
                    <th className="px-5 py-4 font-medium">Customer</th>
                    <th className="px-5 py-4 font-medium">Amount</th>
                    <th className="px-5 py-4 font-medium">Method</th>
                    <th className="px-5 py-4 font-medium">Submitted</th>
                    <th className="px-5 py-4 font-medium">Status</th>
                    <th className="px-5 py-4 text-right font-medium">
                      Action
                    </th>
                  </tr>
                </thead>

                <tbody>
                  {filteredPayments.map((payment) => (
                    <tr
                      key={payment.id}
                      className="border-b border-white/[0.05] last:border-0 hover:bg-white/[0.02]"
                    >
                      <td className="px-5 py-4">
                        <p className="text-sm font-medium">
                          {payment.customer_name}
                        </p>
                        <p className="mt-1 text-xs text-[#929ba8]">
                          {payment.customer_email}
                        </p>
                      </td>

                      <td className="px-5 py-4 text-sm font-medium">
                        {formatAmount(payment.amount, payment.currency)}
                      </td>

                      <td className="px-5 py-4 text-sm capitalize text-[#929ba8]">
                        {payment.payment_method}
                        {payment.crypto_asset && (
                          <span className="ml-1 text-[#c6a66b]">
                            ({payment.crypto_asset})
                          </span>
                        )}
                      </td>

                      <td className="px-5 py-4 text-xs text-[#929ba8]">
                        {formatDate(payment.created_at)}
                      </td>

                      <td className="px-5 py-4">
                        <span
                          className={`rounded-full border px-3 py-1 text-[10px] font-semibold uppercase tracking-wider ${statusStyle(payment.status)}`}
                        >
                          {payment.status}
                        </span>
                      </td>

                      <td className="px-5 py-4 text-right">
                        <button
                          onClick={() => {
                            setSelectedPayment(payment);
                            setAdminNote(payment.admin_note ?? "");
                            setError("");
                          }}
                          className="rounded-lg border border-[#c6a66b]/30 px-3 py-2 text-xs font-medium text-[#c6a66b] transition hover:bg-[#c6a66b]/10"
                        >
                          Review
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* Review modal */}
      {selectedPayment && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => {
            if (!reviewing) setSelectedPayment(null);
          }}
        >
          <div
            className="my-auto w-full max-w-2xl rounded-2xl border border-white/10 bg-[#101827] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-white/[0.07] p-5">
              <div>
                <h2 className="text-lg font-semibold">Review submission</h2>
                <p className="mt-1 text-xs text-[#929ba8]">
                  Deposit payment details and submitted evidence.
                </p>
              </div>

              <button
                onClick={() => setSelectedPayment(null)}
                disabled={reviewing}
                className="rounded-lg p-2 text-[#929ba8] transition hover:bg-white/5 hover:text-white"
              >
                <X size={20} />
              </button>
            </div>

            <div className="max-h-[75vh] space-y-6 overflow-y-auto p-5">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <p className="text-xs text-[#929ba8]">Customer</p>
                  <p className="mt-1 text-sm font-medium">
                    {selectedPayment.customer_name}
                  </p>
                  <p className="mt-1 text-xs text-[#929ba8]">
                    {selectedPayment.customer_email}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-[#929ba8]">Deposit amount</p>
                  <p className="mt-1 text-lg font-semibold text-[#c6a66b]">
                    {formatAmount(
                      selectedPayment.amount,
                      selectedPayment.currency
                    )}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-[#929ba8]">Payment method</p>
                  <p className="mt-1 text-sm capitalize">
                    {selectedPayment.payment_method}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-[#929ba8]">Submitted</p>
                  <p className="mt-1 text-sm">
                    {formatDate(selectedPayment.created_at)}
                  </p>
                </div>

                {selectedPayment.crypto_asset && (
                  <div>
                    <p className="text-xs text-[#929ba8]">Crypto asset</p>
                    <p className="mt-1 text-sm">
                      {selectedPayment.crypto_asset}
                    </p>
                  </div>
                )}

                {selectedPayment.network && (
                  <div>
                    <p className="text-xs text-[#929ba8]">Network</p>
                    <p className="mt-1 text-sm">
                      {selectedPayment.network}
                    </p>
                  </div>
                )}

                {selectedPayment.wallet_address && (
                  <div className="sm:col-span-2">
                    <p className="text-xs text-[#929ba8]">
                      Destination wallet
                    </p>
                    <p className="mt-1 break-all text-xs text-[#c6a66b]">
                      {selectedPayment.wallet_address}
                    </p>
                  </div>
                )}

                {selectedPayment.reference && (
                  <div className="sm:col-span-2">
                    <p className="text-xs text-[#929ba8]">
                      Payment reference
                    </p>
                    <p className="mt-1 break-all text-sm">
                      {selectedPayment.reference}
                    </p>
                  </div>
                )}
              </div>

              <div>
                <div className="mb-3 flex items-center justify-between">
                  <h3 className="text-sm font-semibold">
                    Uploaded payment proof
                  </h3>

                  {selectedPayment.proof_url && (
                    <a
                      href={selectedPayment.proof_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs text-[#c6a66b] hover:underline"
                    >
                      Open file <ExternalLink size={13} />
                    </a>
                  )}
                </div>

                {selectedPayment.proof_url ? (
                  isPdf ? (
                    <iframe
                      src={selectedPayment.proof_url}
                      title="Payment proof PDF"
                      className="h-[450px] w-full rounded-xl border border-white/10 bg-white"
                    />
                  ) : (
                    <a
                      href={selectedPayment.proof_url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <img
                        src={selectedPayment.proof_url}
                        alt="Uploaded payment proof"
                        className="max-h-[450px] w-full rounded-xl border border-white/10 bg-black/20 object-contain"
                      />
                    </a>
                  )
                ) : (
                  <div className="rounded-xl border border-dashed border-white/10 py-10 text-center text-sm text-[#929ba8]">
                    Payment proof is unavailable.
                  </div>
                )}
              </div>

              <div>
                <label className="mb-2 block text-xs font-medium text-[#929ba8]">
                  Admin note
                </label>
                <textarea
                  value={adminNote}
                  onChange={(e) => setAdminNote(e.target.value)}
                  rows={3}
                  disabled={selectedPayment.status !== "pending"}
                  placeholder="Add an optional review note..."
                  className="w-full resize-none rounded-xl border border-white/10 bg-[#080d16] p-3 text-sm text-white outline-none placeholder:text-[#667080] focus:border-[#c6a66b]/50 disabled:opacity-60"
                />
              </div>

              {selectedPayment.status !== "pending" && (
                <div
                  className={`rounded-xl border p-4 text-sm ${statusStyle(selectedPayment.status)}`}
                >
                  This submission has already been {selectedPayment.status}.
                  {selectedPayment.reviewed_at && (
                    <p className="mt-1 text-xs opacity-80">
                      Reviewed {formatDate(selectedPayment.reviewed_at)}
                    </p>
                  )}
                </div>
              )}
            </div>

            {selectedPayment.status === "pending" && (
              <div className="flex flex-col gap-3 border-t border-white/[0.07] p-5 sm:flex-row sm:justify-end">
                <button
                  onClick={() => reviewPayment("rejected")}
                  disabled={reviewing}
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-red-500/30 px-5 py-3 text-sm font-medium text-red-400 transition hover:bg-red-500/10 disabled:opacity-50"
                >
                  <XCircle size={16} />
                  Reject
                </button>

                <button
                  onClick={() => reviewPayment("approved")}
                  disabled={reviewing}
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#c6a66b] px-5 py-3 text-sm font-semibold text-[#080d16] transition hover:bg-[#d7b982] disabled:opacity-50"
                >
                  <CheckCircle2 size={16} />
                  {reviewing ? "Processing..." : "Approve"}
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}