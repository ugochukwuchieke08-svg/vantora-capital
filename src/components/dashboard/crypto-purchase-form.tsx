"use client";

import { useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Bitcoin,
  CheckCircle2,
  Coins,
  Copy,
  ShieldCheck,
} from "lucide-react";
import Link from "next/link";

type CryptoAsset = {
  symbol: string;
  name: string;
  price: number;
  color: string;
  icon: string;
};

const assets: CryptoAsset[] = [
  {
    symbol: "BTC",
    name: "Bitcoin",
    price: 97500,
    color: "#f7931a",
    icon: "₿",
  },
  {
    symbol: "ETH",
    name: "Ethereum",
    price: 3450,
    color: "#8b9cff",
    icon: "Ξ",
  },
  {
    symbol: "USDT",
    name: "Tether",
    price: 1,
    color: "#26a17b",
    icon: "₮",
  },
  {
    symbol: "SOL",
    name: "Solana",
    price: 185,
    color: "#a78bfa",
    icon: "◎",
  },
];

type CryptoPurchaseFormProps = {
  availableBalance: number;
  currency: string;
};

export default function CryptoPurchaseForm({
  availableBalance,
  currency,
}: CryptoPurchaseFormProps) {
  const [selectedAsset, setSelectedAsset] = useState("BTC");
  const [amount, setAmount] = useState("100");
  const [step, setStep] = useState<"form" | "review" | "complete">("form");

  const asset =
    assets.find((item) => item.symbol === selectedAsset) ?? assets[0];

  const numericAmount = Number(amount);
  const safeCurrency = currency?.trim() || "USD";

  const formatMoney = (value: number) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: safeCurrency,
      minimumFractionDigits: 2,
    }).format(value);

  const estimatedCrypto = useMemo(
    () => (numericAmount > 0 ? numericAmount / asset.price : 0),
    [numericAmount, asset.price]
  );

  const isValidAmount =
    amount.trim() !== "" &&
    Number.isFinite(numericAmount) &&
    numericAmount > 0;

  const handleReview = () => {
    if (!isValidAmount) return;
    setStep("review");
  };

  return (
    <div className="mx-auto max-w-5xl">
      {/* Page Header */}
      <div className="mb-8">
        <Link
          href="/dashboard"
          className="mb-6 inline-flex items-center gap-2 text-sm text-[#929ba8] transition hover:text-[#c6a66b]"
        >
          <ArrowLeft size={16} />
          Back to Dashboard
        </Link>

        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#c6a66b]">
          Digital Assets
        </p>

        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-white">
          Buy Cryptocurrency
        </h1>

        <p className="mt-2 max-w-xl text-sm leading-6 text-[#929ba8]">
          Explore digital assets and preview a simulated purchase.
        </p>
      </div>

      {/* Demo Notice */}
      <div className="mb-8 flex gap-3 rounded-xl border border-[#c6a66b]/20 bg-[#c6a66b]/5 p-4">
        <ShieldCheck
          size={20}
          className="mt-0.5 shrink-0 text-[#c6a66b]"
        />
        
      </div>

      {step === "form" && (
        <div className="grid gap-6 lg:grid-cols-[1.5fr_1fr]">
          {/* Purchase Form */}
          <div className="rounded-2xl border border-white/10 bg-[#101827] p-5 sm:p-7">
            <div>
              <p className="text-sm font-medium text-white">
                Select cryptocurrency
              </p>
              <p className="mt-1 text-xs text-[#929ba8]">
                Choose the asset you want to explore.
              </p>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-3">
              {assets.map((item) => (
                <button
                  key={item.symbol}
                  type="button"
                  onClick={() => setSelectedAsset(item.symbol)}
                  className={`flex items-center gap-3 rounded-xl border p-4 text-left transition ${
                    selectedAsset === item.symbol
                      ? "border-[#c6a66b]/60 bg-[#c6a66b]/10"
                      : "border-white/10 bg-[#080d16] hover:border-white/20"
                  }`}
                >
                  <span
                    className="flex h-10 w-10 items-center justify-center rounded-full text-xl font-semibold"
                    style={{
                      color: item.color,
                      backgroundColor: `${item.color}18`,
                    }}
                  >
                    {item.icon}
                  </span>

                  <span className="min-w-0">
                    <span className="block text-sm font-semibold text-white">
                      {item.symbol}
                    </span>
                    <span className="block truncate text-xs text-[#929ba8]">
                      {item.name}
                    </span>
                  </span>
                </button>
              ))}
            </div>

            {/* Amount */}
            <div className="mt-8">
              <div className="flex items-center justify-between">
                <label
                  htmlFor="purchase-amount"
                  className="text-sm font-medium text-white"
                >
                  Purchase amount
                </label>
                <span className="text-xs text-[#929ba8]">
                  {safeCurrency}
                </span>
              </div>

              <div className="mt-3 flex items-center rounded-xl border border-white/10 bg-[#080d16] px-4 py-4 transition focus-within:border-[#c6a66b]/50">
                <span className="text-lg text-[#929ba8]">
                  {safeCurrency === "USD" ? "$" : ""}
                </span>
                <input
                  id="purchase-amount"
                  type="number"
                  min="0"
                  step="0.01"
                  value={amount}
                  onChange={(event) => setAmount(event.target.value)}
                  placeholder="0.00"
                  className="w-full bg-transparent px-2 text-2xl font-semibold text-white outline-none placeholder:text-[#4b5563]"
                />
              </div>

              <p className="mt-2 text-xs text-[#929ba8]">
                Enter the amount you want to simulate purchasing.
              </p>

              {!isValidAmount && (
                <p className="mt-2 text-xs text-red-400">
                  Enter a valid amount greater than zero.
                </p>
              )}
            </div>

            <button
              type="button"
              onClick={handleReview}
              disabled={!isValidAmount}
              className="mt-8 flex w-full items-center justify-center gap-2 rounded-xl bg-[#c6a66b] px-5 py-4 text-sm font-semibold text-[#080d16] transition hover:bg-[#d5b981] disabled:cursor-not-allowed disabled:opacity-40"
            >
              Review Purchase
              <ArrowRight size={17} />
            </button>
          </div>

          {/* Order Summary */}
          <div className="h-fit rounded-2xl border border-white/10 bg-[#101827] p-5 sm:p-7">
            <p className="text-sm font-medium text-white">
              Order Summary
            </p>

            <div className="mt-6 flex items-center gap-3">
              <span
                className="flex h-12 w-12 items-center justify-center rounded-full text-2xl font-semibold"
                style={{
                  color: asset.color,
                  backgroundColor: `${asset.color}18`,
                }}
              >
                {asset.icon}
              </span>

              <div>
                <p className="font-semibold text-white">{asset.name}</p>
                <p className="text-xs text-[#929ba8]">{asset.symbol}</p>
              </div>
            </div>

            <div className="mt-7 space-y-4 border-t border-white/10 pt-5">
              <div className="flex justify-between gap-4 text-sm">
                <span className="text-[#929ba8]">Illustrative price</span>
                <span className="text-white">
                  {formatMoney(asset.price)}
                </span>
              </div>

              <div className="flex justify-between gap-4 text-sm">
                <span className="text-[#929ba8]">Estimated quantity</span>
                <span className="text-white">
                  {estimatedCrypto.toFixed(8)} {asset.symbol}
                </span>
              </div>

              <div className="flex justify-between gap-4 border-t border-white/10 pt-4">
                <span className="font-medium text-white">
                  Total preview
                </span>
                <span className="font-semibold text-[#c6a66b]">
                  {formatMoney(isValidAmount ? numericAmount : 0)}
                </span>
              </div>
            </div>

            <div className="mt-7 rounded-xl bg-[#080d16] p-4">
              <p className="text-xs text-[#929ba8]">
                Available simulated wallet balance
              </p>
              <p className="mt-2 text-lg font-semibold text-white">
                {formatMoney(availableBalance)}
              </p>
            </div>

            <p className="mt-5 text-[11px] leading-5 text-[#697586]">
              Prices shown are sample values for interface testing only.
              They do not represent executable market prices.
            </p>
          </div>
        </div>
      )}

      {/* Review */}
      {step === "review" && (
        <div className="mx-auto max-w-xl rounded-2xl border border-white/10 bg-[#101827] p-6 sm:p-8">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#c6a66b]/10 text-[#c6a66b]">
            <Coins size={26} />
          </div>

          <h2 className="mt-6 text-2xl font-semibold text-white">
            Review your purchase
          </h2>

          <p className="mt-2 text-sm leading-6 text-[#929ba8]">
            Check the details below before completing this simulated
            purchase.
          </p>

          <div className="mt-7 space-y-5 rounded-xl bg-[#080d16] p-5">
            <div className="flex justify-between gap-4 text-sm">
              <span className="text-[#929ba8]">Asset</span>
              <span className="font-medium text-white">
                {asset.name} ({asset.symbol})
              </span>
            </div>

            <div className="flex justify-between gap-4 text-sm">
              <span className="text-[#929ba8]">Purchase amount</span>
              <span className="text-white">
                {formatMoney(numericAmount)}
              </span>
            </div>

            <div className="flex justify-between gap-4 text-sm">
              <span className="text-[#929ba8]">Estimated quantity</span>
              <span className="text-white">
                {estimatedCrypto.toFixed(8)} {asset.symbol}
              </span>
            </div>

            <div className="flex justify-between gap-4 border-t border-white/10 pt-5 text-sm">
              <span className="font-medium text-white">Total</span>
              <span className="font-semibold text-[#c6a66b]">
                {formatMoney(numericAmount)}
              </span>
            </div>
          </div>

          <div className="mt-5 rounded-xl border border-[#c6a66b]/20 bg-[#c6a66b]/5 p-4">
            <p className="text-xs leading-5 text-[#c6a66b]">
              Demo confirmation only. No payment will be collected, no
              cryptocurrency will be delivered and no wallet balance will
              change.
            </p>
          </div>

          <div className="mt-7 grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setStep("form")}
              className="rounded-xl border border-white/10 px-4 py-4 text-sm font-medium text-white transition hover:bg-white/5"
            >
              Go Back
            </button>

            <button
              type="button"
              onClick={() => setStep("complete")}
              className="rounded-xl bg-[#c6a66b] px-4 py-4 text-sm font-semibold text-[#080d16] transition hover:bg-[#d5b981]"
            >
              Confirm Demo
            </button>
          </div>
        </div>
      )}

      {/* Completion */}
      {step === "complete" && (
        <div className="mx-auto max-w-xl rounded-2xl border border-white/10 bg-[#101827] px-6 py-12 text-center sm:px-10">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-400">
            <CheckCircle2 size={34} />
          </div>

          <p className="mt-7 text-xs font-semibold uppercase tracking-[0.2em] text-[#c6a66b]">
            Demonstration Complete
          </p>

          <h2 className="mt-3 text-2xl font-semibold text-white">
            Purchase preview completed
          </h2>

          <p className="mx-auto mt-3 max-w-sm text-sm leading-6 text-[#929ba8]">
            Your simulated {asset.symbol} purchase preview has been completed.
            No real transaction occurred and your wallet balance remains
            unchanged.
          </p>

          <div className="mt-8 rounded-xl bg-[#080d16] p-5 text-left">
            <p className="text-xs text-[#929ba8]">Preview amount</p>
            <p className="mt-2 text-xl font-semibold text-white">
              {formatMoney(numericAmount)}
            </p>
            <p className="mt-2 text-xs text-[#929ba8]">
              {estimatedCrypto.toFixed(8)} {asset.symbol}
            </p>
          </div>

          <Link
            href="/dashboard"
            className="mt-8 inline-flex w-full items-center justify-center rounded-xl bg-[#c6a66b] px-6 py-4 text-sm font-semibold text-[#080d16] transition hover:bg-[#d5b981]"
          >
            Back to Dashboard
          </Link>
        </div>
      )}
    </div>
  );
}