"use client";

import QRCode from "qrcode";
import { useEffect, useState } from "react";
import {
  ArrowDownToLine,
  ArrowLeft,
  ArrowRight,
  Building2,
  Check,
  CheckCircle2,
  Coins,
  ShieldCheck,
  Wallet,
} from "lucide-react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";

type PaymentMethod = "bank" | "crypto";

type CryptoAsset = "USDT (TRC20)" | "Bitcoin" | "Ethereum" | "Solana";

const cryptoAssets: {
  id: CryptoAsset;
  symbol: string;
  name: string;
  color: string;
}[] = [
  {
    id: "USDT (TRC20)",
    symbol: "₮",
    name: "USDT (TRC20)",
    color: "#26A17B",
  },
  {
    id: "Bitcoin",
    symbol: "₿",
    name: "Bitcoin",
    color: "#F7931A",
  },
  {
    id: "Ethereum",
    symbol: "◆",
    name: "Ethereum",
    color: "#8C8CBA",
  },
  {
    id: "Solana",
    symbol: "◎",
    name: "Solana",
    color: "#8B5CF6",
  },
];

const quickAmounts = [100, 250, 500, 1000, 2500, 5000];

const paymentMethods = [
  {
    id: "bank" as const,
    name: "Bank Transfer",
    description: "Bank transfer option",
    icon: Building2,
  },
  {
    id: "crypto" as const,
    name: "Cryptocurrency",
    description: "Crypto transfer option",
    icon: Coins,
  },
];

const walletAddresses: Record<CryptoAsset, string> = {
  "USDT (TRC20)": "",
  Bitcoin: "bc1qr4scnjfydcmz4sytz9hvxg7dls4wq7xfaa70pe",
  Ethereum: "0xCbDF300F7B684C8FC1Ae2cbB1FD0774d329FF4B6",
  Solana: "",
};

export default function DepositPage() {
  const [step, setStep] = useState(1);
  const [amount, setAmount] = useState("");
  const [paymentMethod, setPaymentMethod] =
    useState<PaymentMethod | null>(null);
  const [cryptoAsset, setCryptoAsset] =
    useState<CryptoAsset | null>(null);
  const [error, setError] = useState("");
  const [previewComplete, setPreviewComplete] = useState(false);
  const [paymentScreenshot, setPaymentScreenshot] = useState<File | null>(null);
  const [qrCode, setQrCode] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const supabase = createClient();

  const numericAmount = Number(amount);

  const formattedAmount = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
  }).format(numericAmount || 0);

  const walletAddress = cryptoAsset
    ? walletAddresses[cryptoAsset]
    : "";

  useEffect(() => {
    let cancelled = false;

    if (!walletAddress) {
      setQrCode("");
      return;
    }

    QRCode.toDataURL(walletAddress, {
      width: 220,
      margin: 2,
    })
      .then((url) => {
        if (!cancelled) setQrCode(url);
      })
      .catch(() => {
        if (!cancelled) setQrCode("");
      });

    return () => {
      cancelled = true;
    };
  }, [walletAddress]);

  const progressStep =
    step === 5 ? 4 :
    step === 4 ? 3 :
    step === 3 ? 2 :
    step;

  function continueToPayment() {
    if (!amount || !Number.isFinite(numericAmount) || numericAmount <= 0) {
      setError("Enter a valid deposit amount.");
      return;
    }

    setError("");
    setStep(2);
  }

  function continueToReview() {
    if (!paymentMethod) {
      setError("Please select a payment method.");
      return;
    }

    setError("");

    if (paymentMethod === "crypto") {
      setStep(3);
    } else {
      setStep(5);
    }
  }

  function handleScreenshotUpload(
    event: React.ChangeEvent<HTMLInputElement>
  ) {
    const file = event.target.files?.[0];

    if (!file) return;

    if (!["image/jpeg", "image/png"].includes(file.type)) {
      setError("Only JPG and PNG images are allowed.");
      event.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError("Image size must not exceed 5MB.");
      event.target.value = "";
      return;
    }

    setPaymentScreenshot(file);
    setError("");
  }

  async function submitPaymentProof() {
    if (!paymentScreenshot) {
      setError("Please upload your payment screenshot.");
      return;
    }

    if (
      !paymentMethod ||
      !amount ||
      !Number.isFinite(numericAmount) ||
      numericAmount <= 0
    ) {
      setError("Invalid payment information.");
      return;
    }

    if (paymentMethod === "crypto" && !walletAddress) {
      setError("The selected cryptocurrency wallet is not configured.");
      return;
    }

    setIsSubmitting(true);
    setError("");

    let uploadedPath = "";

    try {
      const {
        data: { user },
        error: authError,
      } = await supabase.auth.getUser();

      if (authError || !user) {
        throw new Error("Your session has expired. Please sign in again.");
      }

      const safeFileName = paymentScreenshot.name.replace(
        /[^a-zA-Z0-9._-]/g,
        "_"
      );

      uploadedPath = `${user.id}/vantora_deposit/${crypto.randomUUID()}-${safeFileName}`;

      const { error: uploadError } = await supabase.storage
        .from("payment-proofs")
        .upload(uploadedPath, paymentScreenshot, {
          contentType: paymentScreenshot.type,
          upsert: false,
        });

      if (uploadError) {
        throw new Error(uploadError.message);
      }

      const { error: submissionError } = await supabase
        .from("payment_submissions")
        .insert({
          user_id: user.id,
          source: "vantora_deposit",
          amount: numericAmount,
          currency: "USD",
          payment_method: paymentMethod,
          crypto_asset: paymentMethod === "crypto" ? cryptoAsset : null,
          network:
            paymentMethod === "crypto"
              ? cryptoAsset === "USDT (TRC20)"
                ? "TRC20"
                : cryptoAsset
              : null,
          wallet_address:
            paymentMethod === "crypto" ? walletAddress : null,
          proof_path: uploadedPath,
          status: "pending",
        });

      if (submissionError) {
        throw new Error(submissionError.message);
      }

      setPreviewComplete(true);
    } catch (err) {
      console.error("Payment submission error:", err);

      if (uploadedPath) {
        const { error: cleanupError } = await supabase.storage
          .from("payment-proofs")
          .remove([uploadedPath]);

        if (cleanupError) {
          console.error("Proof cleanup error:", cleanupError);
        }
      }

      setError(
        err instanceof Error
          ? err.message
          : "Unable to submit payment proof. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  function resetForm() {
    setAmount("");
    setPaymentMethod(null);
    setCryptoAsset(null);
    setPaymentScreenshot(null);
    setStep(1);
    setError("");
    setPreviewComplete(false);
    setQrCode("");
  }

  return (
    <div className="mx-auto max-w-5xl">
      {/* Page heading */}
      <div className="border-b border-white/10 pb-7">
        <p className="text-xs uppercase tracking-[0.22em] text-[#c6a66b]">
          Account Funding
        </p>

        <h1 className="mt-3 text-3xl font-semibold tracking-tight">
          Deposit Funds
        </h1>

        <p className="mt-2 text-sm text-[#929ba8]">
          Fund your Vantora Capital wallet.
        </p>
      </div>

      {/* Progress indicator */}
      <div className="mx-auto mt-12 flex max-w-lg items-center">
        {["Amount", "Payment", "Wallet", "Review"].map((label, index) => {
          const number = index + 1;
          const active = progressStep >= number;

          return (
            <div key={label} className="flex flex-1 items-center">
              <div className="flex flex-col items-center gap-2">
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-full border text-sm font-semibold transition ${
                    active
                      ? "border-[#c6a66b] bg-[#c6a66b] text-[#080d16]"
                      : "border-white/15 text-[#697586]"
                  }`}
                >
                  {progressStep > number ? <Check size={18} /> : number}
                </div>

                <span
                  className={`text-[10px] uppercase tracking-wider ${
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

      {/* Main card */}
      <div className="mx-auto mt-9 max-w-3xl rounded-2xl border border-white/10 bg-[#101827] p-6 sm:p-10">
        {previewComplete ? (
          /* Successful submission */
          <div className="py-8 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-[#c6a66b]/30 bg-[#c6a66b]/10">
              <CheckCircle2 size={30} className="text-[#c6a66b]" />
            </div>

            <h2 className="mt-6 text-2xl font-semibold">
              Payment Submitted
            </h2>

            <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-[#929ba8]">
              Your payment proof has been successfully submitted. Our
              administration team will review your submission. Your payment
              status is currently pending verification.
            </p>

            <div className="mx-auto mt-6 max-w-sm rounded-xl border border-[#c6a66b]/20 bg-[#c6a66b]/5 p-4">
              <p className="text-xs uppercase tracking-wider text-[#929ba8]">
                Submission Status
              </p>
              <p className="mt-2 text-sm font-semibold text-[#c6a66b]">
                Pending Review
              </p>
              <p className="mt-2 text-xs text-[#929ba8]">
                Amount submitted: {formattedAmount}
              </p>
            </div>

            <Link
              href="/dashboard"
              className="mt-8 inline-flex rounded-lg bg-[#c6a66b] px-8 py-4 text-sm font-semibold text-[#080d16] transition hover:bg-[#d5b981]"
            >
              Back to Dashboard
            </Link>
          </div>
        ) : (
          <>
            {/* STEP 1: AMOUNT */}
            {step === 1 && (
              <>
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#c6a66b]/20 bg-[#c6a66b]/10">
                    <Wallet size={21} className="text-[#c6a66b]" />
                  </div>

                  <div>
                    <h2 className="text-lg font-semibold">
                      Enter Amount
                    </h2>

                    <p className="mt-1 text-xs text-[#929ba8]">
                      How much would you like to deposit?
                    </p>
                  </div>
                </div>

                <div className="mt-9">
                  <label
                    htmlFor="deposit-amount"
                    className="mb-3 block text-xs font-medium uppercase tracking-wider text-[#929ba8]"
                  >
                    Deposit Amount (USD)
                  </label>

                  <div className="flex items-center rounded-xl border border-white/10 bg-[#080d16] px-5 transition focus-within:border-[#c6a66b]">
                    <span className="text-2xl font-medium text-[#c6a66b]">
                      $
                    </span>

                    <input
                      id="deposit-amount"
                      type="number"
                      min="0.01"
                      step="0.01"
                      placeholder="0.00"
                      value={amount}
                      onChange={(event) => {
                        setAmount(event.target.value);
                        setError("");
                      }}
                      className="h-24 w-full bg-transparent px-4 text-3xl font-semibold text-white outline-none placeholder:text-[#394353]"
                    />
                  </div>

                  {error && (
                    <p className="mt-3 text-sm text-red-400">{error}</p>
                  )}
                </div>

                <div className="mt-7">
                  <p className="mb-3 text-xs uppercase tracking-wider text-[#929ba8]">
                    Quick Select
                  </p>

                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                    {quickAmounts.map((value) => (
                      <button
                        key={value}
                        type="button"
                        onClick={() => {
                          setAmount(String(value));
                          setError("");
                        }}
                        className={`rounded-lg border px-4 py-3 text-sm font-medium transition ${
                          numericAmount === value
                            ? "border-[#c6a66b] bg-[#c6a66b]/10 text-[#c6a66b]"
                            : "border-white/10 bg-[#080d16] text-[#929ba8] hover:border-[#c6a66b]/50 hover:text-white"
                        }`}
                      >
                        ${value.toLocaleString("en-US")}
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={continueToPayment}
                  className="mt-9 flex w-full items-center justify-center gap-3 rounded-lg bg-[#c6a66b] px-6 py-5 text-sm font-semibold uppercase tracking-[0.15em] text-[#080d16] transition hover:bg-[#d5b981]"
                >
                  Continue
                  <ArrowRight size={18} />
                </button>
              </>
            )}

            {/* STEP 2: PAYMENT METHOD */}
            {step === 2 && (
              <>
                <button
                  type="button"
                  onClick={() => {
                    setStep(1);
                    setError("");
                  }}
                  className="mb-8 flex items-center gap-2 text-sm text-[#929ba8] transition hover:text-[#c6a66b]"
                >
                  <ArrowLeft size={16} />
                  Back to amount
                </button>

                <h2 className="text-xl font-semibold">
                  Select Payment Method
                </h2>

                <p className="mt-2 text-sm text-[#929ba8]">
                  Choose a payment method.
                </p>

                <div className="mt-8 space-y-4">
                  {paymentMethods.map((method) => {
                    const Icon = method.icon;
                    const selected = paymentMethod === method.id;

                    return (
                      <button
                        key={method.id}
                        type="button"
                        onClick={() => {
                          setPaymentMethod(method.id);
                          setError("");
                        }}
                        className={`flex w-full items-center gap-4 rounded-xl border p-5 text-left transition ${
                          selected
                            ? "border-[#c6a66b] bg-[#c6a66b]/5"
                            : "border-white/10 bg-[#080d16] hover:border-white/25"
                        }`}
                      >
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/5">
                          <Icon
                            size={23}
                            className={
                              selected
                                ? "text-[#c6a66b]"
                                : "text-[#929ba8]"
                            }
                          />
                        </div>

                        <div className="flex-1">
                          <p className="font-medium text-white">
                            {method.name}
                          </p>

                          <p className="mt-1 text-xs text-[#929ba8]">
                            {method.description}
                          </p>
                        </div>

                        <div
                          className={`flex h-5 w-5 items-center justify-center rounded-full border ${
                            selected
                              ? "border-[#c6a66b] bg-[#c6a66b]"
                              : "border-white/20"
                          }`}
                        >
                          {selected && (
                            <Check size={13} className="text-[#080d16]" />
                          )}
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
                  onClick={continueToReview}
                  className="mt-9 flex w-full items-center justify-center gap-3 rounded-lg bg-[#c6a66b] px-6 py-5 text-sm font-semibold uppercase tracking-[0.15em] text-[#080d16] transition hover:bg-[#d5b981]"
                >
                  Continue
                  <ArrowRight size={18} />
                </button>
              </>
            )}

            {/* STEP 3: CRYPTOCURRENCY SELECTION */}
            {step === 3 && (
              <>
                <button
                  type="button"
                  onClick={() => {
                    setStep(2);
                    setError("");
                  }}
                  className="mb-8 flex items-center gap-2 text-sm text-[#929ba8] transition hover:text-[#c6a66b]"
                >
                  <ArrowLeft size={16} />
                  Back to payment methods
                </button>

                <h2 className="text-xl font-semibold">
                  Select Cryptocurrency
                </h2>

                <p className="mt-2 text-sm text-[#929ba8]">
                  Choose the cryptocurrency you want to use for this deposit.
                </p>

                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  {cryptoAssets.map((asset) => (
                    <button
                      key={asset.id}
                      type="button"
                      onClick={() => {
                        setCryptoAsset(asset.id);
                        setError("");
                        setStep(4);
                      }}
                      className="flex items-center gap-4 rounded-xl border border-white/10 bg-[#080d16] p-5 text-left transition hover:border-[#c6a66b] hover:bg-[#c6a66b]/5"
                    >
                      <div
                        className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-xl font-semibold"
                        style={{
                          color: asset.color,
                          backgroundColor: `${asset.color}18`,
                        }}
                      >
                        {asset.symbol}
                      </div>

                      <div className="flex-1">
                        <p className="text-sm font-semibold text-white">
                          {asset.name}
                        </p>
                        <p className="mt-1 text-xs text-[#929ba8]">
                          Select payment asset
                        </p>
                      </div>

                      <ArrowRight size={18} className="text-[#c6a66b]" />
                    </button>
                  ))}
                </div>
              </>
            )}

            {/* STEP 4: CRYPTO WALLET DETAILS */}
            {step === 4 && cryptoAsset && (
              <>
                <button
                  type="button"
                  onClick={() => setStep(3)}
                  className="mb-8 flex items-center gap-2 text-sm text-[#929ba8] transition hover:text-[#c6a66b]"
                >
                  <ArrowLeft size={16} />
                  Back to cryptocurrency selection
                </button>

                <h2 className="text-xl font-semibold">
                  Deposit with {cryptoAsset}
                </h2>

                <p className="mt-2 text-sm text-[#929ba8]">
                  Send your selected cryptocurrency to the Vantora deposit wallet.
                </p>

                <div className="mt-8 rounded-xl border border-white/10 bg-[#080d16] p-6">
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-sm text-[#929ba8]">
                      Deposit Amount
                    </span>

                    <span className="font-semibold text-[#c6a66b]">
                      {formattedAmount}
                    </span>
                  </div>

                  <div className="mt-6 border-t border-white/10 pt-6">
                    <p className="text-xs uppercase tracking-wider text-[#929ba8]">
                      Selected Asset
                    </p>

                    <p className="mt-2 text-lg font-semibold text-white">
                      {cryptoAsset}
                    </p>
                  </div>
                </div>

                <div className="mt-6 rounded-xl border border-[#c6a66b]/20 bg-[#c6a66b]/5 p-6">
                  <div className="flex items-center gap-2">
                    <ShieldCheck size={19} className="text-[#c6a66b]" />

                    <h3 className="text-sm font-semibold text-[#c6a66b]">
                      Wallet Address
                    </h3>
                  </div>

                  <div className="mt-6 flex aspect-square max-w-[180px] items-center justify-center rounded-xl border border-white/10 bg-white p-3">
                    {qrCode ? (
                      <img
                        src={qrCode}
                        alt={`${cryptoAsset} deposit wallet QR code`}
                        className="h-full w-full object-contain"
                      />
                    ) : (
                      <Wallet size={42} className="text-[#394353]" />
                    )}
                  </div>

                  <div className="mt-5">
                    <p className="mb-2 text-xs uppercase tracking-wider text-[#929ba8]">
                      Deposit Wallet Address
                    </p>

                    <div className="rounded-lg border border-white/10 bg-[#080d16] px-4 py-4">
                      <p className="break-all text-sm text-white">
                        {walletAddress || "Wallet address not configured"}
                      </p>
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  disabled={!walletAddress}
                  onClick={() => setStep(5)}
                  className="mt-8 flex w-full items-center justify-center gap-3 rounded-lg bg-[#c6a66b] px-6 py-5 text-sm font-semibold uppercase tracking-[0.12em] text-[#080d16] transition hover:bg-[#d5b981] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  I Have Made Payment
                  <ArrowRight size={18} />
                </button>
              </>
            )}

            {/* STEP 5: VERIFY PAYMENT */}
            {step === 5 && (
              <>
                <h2 className="text-2xl font-semibold tracking-wide">
                  VERIFY PAYMENT
                </h2>

                <p className="mt-3 text-sm uppercase tracking-wider text-[#929ba8]">
                  Upload a screenshot of your successful payment
                </p>

                <div className="mt-10">
                  <label
                    htmlFor="payment-screenshot"
                    className="flex min-h-[260px] cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-white/20 bg-[#080d16] p-8 text-center transition hover:border-[#c6a66b]"
                  >
                    <div className="flex h-20 w-20 items-center justify-center rounded-full bg-white/5">
                      <ArrowDownToLine size={34} className="text-[#929ba8]" />
                    </div>

                    <p className="mt-6 text-sm font-semibold uppercase tracking-wider text-white">
                      {paymentScreenshot
                        ? "Screenshot Selected"
                        : "Click to Upload Image"}
                    </p>

                    <p className="mt-3 text-xs text-[#929ba8]">
                      {paymentScreenshot
                        ? paymentScreenshot.name
                        : "JPG or PNG (Maximum 5MB)"}
                    </p>

                    {paymentScreenshot && (
                      <p className="mt-2 text-xs text-[#c6a66b]">
                        {(paymentScreenshot.size / 1024 / 1024).toFixed(2)} MB
                      </p>
                    )}

                    <input
                      id="payment-screenshot"
                      type="file"
                      accept="image/jpeg,image/png"
                      onChange={handleScreenshotUpload}
                      className="hidden"
                    />
                  </label>

                  {error && (
                    <p className="mt-3 text-sm text-red-400">{error}</p>
                  )}
                </div>

                <button
                  type="button"
                  disabled={!paymentScreenshot || isSubmitting}
                  onClick={submitPaymentProof}
                  className="mt-6 flex w-full items-center justify-center rounded-xl bg-[#c6a66b] px-6 py-5 text-sm font-semibold uppercase tracking-[0.15em] text-[#080d16] transition hover:bg-[#d5b981] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  {isSubmitting
                    ? "Uploading Proof..."
                    : "Send for Verification"}
                </button>

                <button
                  type="button"
                  disabled={isSubmitting}
                  onClick={() => {
                    setPaymentScreenshot(null);
                    setError("");
                    setStep(paymentMethod === "crypto" ? 4 : 2);
                  }}
                  className="mt-7 w-full text-center text-xs font-semibold uppercase tracking-wider text-[#929ba8] transition hover:text-[#c6a66b] disabled:opacity-40"
                >
                  ← Change Payment Info
                </button>
              </>
            )}
          </>
        )}
      </div>
    </div>
  );
}