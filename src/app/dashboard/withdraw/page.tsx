"use client";

import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  CheckCircle2,
  Coins,
  ShieldCheck,
  Wallet,
} from "lucide-react";

type WithdrawalMethod = "bank" | "crypto";

interface WithdrawFormProps {
  availableBalance: number;
  currency: string;
}

export default function WithdrawForm({
  availableBalance,
  currency,
}: WithdrawFormProps) {
  const [step, setStep] = useState(1);
  const [amount, setAmount] = useState("");
  const [method, setMethod] = useState<WithdrawalMethod | null>(null);

  const [bankName, setBankName] = useState("");
  const [accountName, setAccountName] = useState("");
  const [accountNumber, setAccountNumber] = useState("");

  const [cryptoNetwork, setCryptoNetwork] = useState("");
  const [walletAddress, setWalletAddress] = useState("");

  const [error, setError] = useState("");
  const [completed, setCompleted] = useState(false);

  const numericAmount = Number(amount);

 const safeCurrency = currency?.trim() || "USD";

const formatMoney = (value: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: safeCurrency,
    minimumFractionDigits: 2,
  }).format(value);

  function continueToMethod() {
    if (
      !amount ||
      !Number.isFinite(numericAmount) ||
      numericAmount <= 0
    ) {
      setError("Enter a valid withdrawal amount.");
      return;
    }

    if (numericAmount > availableBalance) {
      setError("Insufficient available balance.");
      return;
    }

    setError("");
    setStep(2);
  }

  function continueToDetails() {
    if (!method) {
      setError("Select a withdrawal method.");
      return;
    }

    setError("");
    setStep(3);
  }

  function continueToReview() {
    if (method === "bank") {
      if (!bankName.trim() || !accountName.trim() || !accountNumber.trim()) {
        setError("Complete all bank account details.");
        return;
      }

      if (!/^\d{10}$/.test(accountNumber.trim())) {
        setError("Enter a valid 10-digit bank account number.");
        return;
      }
    }

    if (method === "crypto") {
      if (!cryptoNetwork || !walletAddress.trim()) {
        setError("Complete your cryptocurrency withdrawal details.");
        return;
      }
    }

    setError("");
    setStep(4);
  }

  function resetForm() {
    setStep(1);
    setAmount("");
    setMethod(null);
    setBankName("");
    setAccountName("");
    setAccountNumber("");
    setCryptoNetwork("");
    setWalletAddress("");
    setError("");
    setCompleted(false);
  }

  if (completed) {
    return (
      <div className="rounded-2xl border border-white/10 bg-[#101827] p-8 text-center sm:p-12">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-[#c6a66b]/30 bg-[#c6a66b]/10">
          <CheckCircle2 size={32} className="text-[#c6a66b]" />
        </div>

        <h2 className="mt-6 text-2xl font-semibold">
           Completed
        </h2>

        

      <a
          href="/dashboard"
          className="mt-8 inline-flex items-center justify-center rounded-lg bg-[#c6a66b] px-8 py-4 text-sm font-semibold text-[#080d16] transition hover:bg-[#d5b981]"
        >
          Back to Dashboard
        </a>
      </div>
    );
  }

  const progressStep = step;

  return (
    <div className="mx-auto max-w-5xl">
      <div className="border-b border-white/10 pb-7">
        <p className="text-xs uppercase tracking-[0.22em] text-[#c6a66b]">
          Account Management
        </p>

        <h1 className="mt-3 text-3xl font-semibold tracking-tight">
          Withdraw Funds
        </h1>

        <p className="mt-2 text-sm text-[#929ba8]">
          Request a withdrawal from your Vantora Capital wallet.
        </p>
      </div>

     

      <div className="mt-10 flex items-center">
        {["Amount", "Method", "Details", "Review"].map((label, index) => {
          const number = index + 1;
          const active = progressStep >= number;

          return (
            <div key={label} className="flex flex-1 items-center">
              <div className="flex flex-col items-center gap-2">
                <div
                  className={`flex h-9 w-9 items-center justify-center rounded-full border text-xs font-semibold ${
                    active
                      ? "border-[#c6a66b] bg-[#c6a66b] text-[#080d16]"
                      : "border-white/15 text-[#697586]"
                  }`}
                >
                  {number}
                </div>

                <span
                  className={`text-[9px] uppercase tracking-wider ${
                    active ? "text-[#c6a66b]" : "text-[#697586]"
                  }`}
                >
                  {label}
                </span>
              </div>

              {index < 3 && (
                <div
                  className={`mb-5 h-px flex-1 ${
                    progressStep > number
                      ? "bg-[#c6a66b]"
                      : "bg-white/10"
                  }`}
                />
              )}
            </div>
          );
        })}
      </div>

      <div className="mt-9 rounded-2xl border border-white/10 bg-[#101827] p-6 sm:p-10">
        {step === 1 && (
          <>
            <div className="flex items-center gap-3">
              <Wallet size={23} className="text-[#c6a66b]" />

              <div>
                <h2 className="text-lg font-semibold">
                  Withdrawal Amount
                </h2>

                <p className="mt-1 text-xs text-[#929ba8]">
                  Enter the amount you want to withdraw.
                </p>
              </div>
            </div>

            <div className="mt-8 rounded-xl border border-white/10 bg-[#080d16] p-5">
              <p className="text-xs uppercase tracking-wider text-[#929ba8]">
                Available Balance
              </p>

              <p className="mt-3 text-2xl font-semibold text-[#c6a66b]">
                {formatMoney(availableBalance)}
              </p>
            </div>

            <label
              htmlFor="withdraw-amount"
              className="mt-8 block text-xs uppercase tracking-wider text-[#929ba8]"
            >
              Withdrawal Amount ({currency})
            </label>

            <input
              id="withdraw-amount"
              type="number"
              min="0.01"
              max={availableBalance}
              step="0.01"
              value={amount}
              onChange={(event) => {
                setAmount(event.target.value);
                setError("");
              }}
              placeholder="0.00"
              className="mt-3 h-20 w-full rounded-xl border border-white/10 bg-[#080d16] px-5 text-2xl font-semibold text-white outline-none transition placeholder:text-[#394353] focus:border-[#c6a66b]"
            />

            {error && (
              <p className="mt-3 text-sm text-red-400">{error}</p>
            )}

            <button
              type="button"
              onClick={continueToMethod}
              className="mt-8 flex w-full items-center justify-center gap-3 rounded-lg bg-[#c6a66b] px-6 py-5 text-sm font-semibold uppercase tracking-wider text-[#080d16] transition hover:bg-[#d5b981]"
            >
              Continue <ArrowRight size={18} />
            </button>
          </>
        )}

        {step === 2 && (
          <>
            <button
              type="button"
              onClick={() => setStep(1)}
              className="mb-8 flex items-center gap-2 text-sm text-[#929ba8] hover:text-[#c6a66b]"
            >
              <ArrowLeft size={16} /> Back to amount
            </button>

            <h2 className="text-xl font-semibold">
              Withdrawal Method
            </h2>

            <p className="mt-2 text-sm text-[#929ba8]">
              Choose where you want your funds sent.
            </p>

            <div className="mt-8 space-y-4">
              {[
                {
                  id: "bank" as const,
                  name: "Bank Transfer",
                  description: "Withdraw to a bank account.",
                  icon: Building2,
                },
                {
                  id: "crypto" as const,
                  name: "Cryptocurrency",
                  description: "Withdraw to a crypto wallet.",
                  icon: Coins,
                },
              ].map((item) => {
                const Icon = item.icon;
                const selected = method === item.id;

                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setMethod(item.id);
                      setError("");
                    }}
                    className={`flex w-full items-center gap-4 rounded-xl border p-5 text-left transition ${
                      selected
                        ? "border-[#c6a66b] bg-[#c6a66b]/5"
                        : "border-white/10 bg-[#080d16] hover:border-white/25"
                    }`}
                  >
                    <Icon
                      size={25}
                      className={selected ? "text-[#c6a66b]" : "text-[#929ba8]"}
                    />

                    <div>
                      <p className="font-medium">{item.name}</p>
                      <p className="mt-1 text-xs text-[#929ba8]">
                        {item.description}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            {error && (
              <p className="mt-4 text-sm text-red-400">{error}</p>
            )}

            <button
              type="button"
              onClick={continueToDetails}
              className="mt-8 flex w-full items-center justify-center gap-3 rounded-lg bg-[#c6a66b] px-6 py-5 text-sm font-semibold uppercase tracking-wider text-[#080d16] transition hover:bg-[#d5b981]"
            >
              Continue <ArrowRight size={18} />
            </button>
          </>
        )}

        {step === 3 && (
          <>
            <button
              type="button"
              onClick={() => setStep(2)}
              className="mb-8 flex items-center gap-2 text-sm text-[#929ba8] hover:text-[#c6a66b]"
            >
              <ArrowLeft size={16} /> Back to method
            </button>

            <h2 className="text-xl font-semibold">
              Withdrawal Details
            </h2>

            <p className="mt-2 text-sm text-[#929ba8]">
              Enter your destination details.
            </p>

            {method === "bank" && (
              <div className="mt-8 space-y-5">
                <div>
                  <label className="text-xs uppercase tracking-wider text-[#929ba8]">
                    Bank Name
                  </label>

                  <input
                    value={bankName}
                    onChange={(event) => setBankName(event.target.value)}
                    placeholder="Enter bank name"
                    className="mt-2 w-full rounded-lg border border-white/10 bg-[#080d16] px-4 py-4 text-sm outline-none focus:border-[#c6a66b]"
                  />
                </div>

                <div>
                  <label className="text-xs uppercase tracking-wider text-[#929ba8]">
                    Account Name
                  </label>

                  <input
                    value={accountName}
                    onChange={(event) => setAccountName(event.target.value)}
                    placeholder="Enter account holder name"
                    className="mt-2 w-full rounded-lg border border-white/10 bg-[#080d16] px-4 py-4 text-sm outline-none focus:border-[#c6a66b]"
                  />
                </div>

                <div>
                  <label className="text-xs uppercase tracking-wider text-[#929ba8]">
                    Account Number
                  </label>

                  <input
                    value={accountNumber}
                    onChange={(event) =>
                      setAccountNumber(event.target.value.replace(/\D/g, "").slice(0, 10))
                    }
                    inputMode="numeric"
                    placeholder="10-digit account number"
                    className="mt-2 w-full rounded-lg border border-white/10 bg-[#080d16] px-4 py-4 text-sm outline-none focus:border-[#c6a66b]"
                  />
                </div>
              </div>
            )}

            {method === "crypto" && (
              <div className="mt-8 space-y-5">
                <div>
                  <label className="text-xs uppercase tracking-wider text-[#929ba8]">
                    Network
                  </label>

                  <select
                    value={cryptoNetwork}
                    onChange={(event) => setCryptoNetwork(event.target.value)}
                    className="mt-2 w-full rounded-lg border border-white/10 bg-[#080d16] px-4 py-4 text-sm text-white outline-none focus:border-[#c6a66b]"
                  >
                    <option value="">Select network</option>
                    <option value="Bitcoin">Bitcoin</option>
                    <option value="Ethereum">Ethereum (ERC20)</option>
                    <option value="TRON">TRON (TRC20)</option>
                    <option value="Solana">Solana</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs uppercase tracking-wider text-[#929ba8]">
                    Destination Wallet Address
                  </label>

                  <textarea
                    value={walletAddress}
                    onChange={(event) => setWalletAddress(event.target.value)}
                    rows={4}
                    placeholder="Enter your receiving wallet address"
                    className="mt-2 w-full resize-none rounded-lg border border-white/10 bg-[#080d16] px-4 py-4 text-sm text-white outline-none focus:border-[#c6a66b]"
                  />
                </div>
              </div>
            )}

            {error && (
              <p className="mt-4 text-sm text-red-400">{error}</p>
            )}

            <button
              type="button"
              onClick={continueToReview}
              className="mt-8 flex w-full items-center justify-center gap-3 rounded-lg bg-[#c6a66b] px-6 py-5 text-sm font-semibold uppercase tracking-wider text-[#080d16] transition hover:bg-[#d5b981]"
            >
              Continue <ArrowRight size={18} />
            </button>
          </>
        )}

        {step === 4 && (
          <>
            <button
              type="button"
              onClick={() => setStep(3)}
              className="mb-8 flex items-center gap-2 text-sm text-[#929ba8] hover:text-[#c6a66b]"
            >
              <ArrowLeft size={16} /> Back to details
            </button>

            <h2 className="text-xl font-semibold">
              Review Withdrawal
            </h2>

            <p className="mt-2 text-sm text-[#929ba8]">
              Verify your withdrawal information.
            </p>

            <div className="mt-8 overflow-hidden rounded-xl border border-white/10">
              <div className="bg-[#080d16] p-6">
                <p className="text-xs uppercase tracking-wider text-[#929ba8]">
                  Withdrawal Amount
                </p>

                <p className="mt-3 text-3xl font-semibold text-[#c6a66b]">
                  {formatMoney(numericAmount)}
                </p>
              </div>

              <div className="space-y-5 p-6">
                <div className="flex justify-between gap-4">
                  <span className="text-sm text-[#929ba8]">
                    Withdrawal Method
                  </span>

                  <span className="text-sm text-[#c6a66b]">
                    {method === "bank" ? "Bank Transfer" : "Cryptocurrency"}
                  </span>
                </div>

                {method === "bank" ? (
                  <>
                    <div className="flex justify-between gap-4">
                      <span className="text-sm text-[#929ba8]">Bank</span>
                      <span className="text-sm">{bankName}</span>
                    </div>

                    <div className="flex justify-between gap-4">
                      <span className="text-sm text-[#929ba8]">Account Name</span>
                      <span className="text-sm">{accountName}</span>
                    </div>

                    <div className="flex justify-between gap-4">
                      <span className="text-sm text-[#929ba8]">Account Number</span>
                      <span className="text-sm">{accountNumber}</span>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="flex justify-between gap-4">
                      <span className="text-sm text-[#929ba8]">Network</span>
                      <span className="text-sm">{cryptoNetwork}</span>
                    </div>

                    <div>
                      <p className="text-sm text-[#929ba8]">
                        Destination Wallet
                      </p>

                      <p className="mt-2 break-all text-sm">
                        {walletAddress}
                      </p>
                    </div>
                  </>
                )}

                
              </div>
            </div>

            <button
              type="button"
              onClick={() => setCompleted(true)}
              className="mt-8 flex w-full items-center justify-center gap-3 rounded-lg bg-[#c6a66b] px-6 py-5 text-sm font-semibold uppercase tracking-wider text-[#080d16] transition hover:bg-[#d5b981]"
            >
              Complete <ArrowRight size={18} />
            </button>
          </>
        )}
      </div>
    </div>
  );
}