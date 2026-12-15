"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
  User,
  ShieldCheck,
  CheckCircle2,
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";

export default function RegisterPage() {
  const router = useRouter();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  async function handleRegister(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setError("");

    if (fullName.trim().length < 2) {
      setError("Please enter your full name.");
      return;
    }

    if (password.length < 8) {
      setError("Your password must contain at least 8 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Your passwords do not match.");
      return;
    }

    setLoading(true);

    try {
      const supabase = createClient();

      const { error } = await supabase.auth.signUp({
        email: email.trim().toLowerCase(),
        password,
        options: {
          data: {
            full_name: fullName.trim(),
          },
          emailRedirectTo: `${window.location.origin}/login`,
        },
      });

      if (error) {
        setError(
          error.message.includes("already registered")
            ? "An account with this email address already exists."
            : "Unable to create your account. Please try again."
        );
        return;
      }

      setSuccess(true);
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  if (success) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#080d16] px-6 text-white">
        <div className="w-full max-w-md border border-white/10 bg-[#101827] p-8 text-center sm:p-12">

          <div className="mx-auto flex h-16 w-16 items-center justify-center border border-[#c6a66b]/30 bg-[#c6a66b]/[0.08]">
            <CheckCircle2 size={30} className="text-[#c6a66b]" />
          </div>

          <p className="mt-8 text-[10px] tracking-[3px] text-[#c6a66b]">
            REGISTRATION RECEIVED
          </p>

          <h1 className="serif mt-4 text-4xl">
            Verify your email.
          </h1>

          <p className="mt-5 text-sm leading-7 text-white/50">
            We've received your registration. If email confirmation
            is enabled, check your inbox for a verification link
            before signing in.
          </p>

          <Link
            href="/login"
            className="mt-9 flex h-14 w-full items-center justify-center gap-3 bg-[#c6a66b] text-[10px] font-semibold tracking-[2px] text-[#080d16] transition hover:bg-[#d5b77e]"
          >
            CONTINUE TO LOGIN
            <ArrowRight size={16} />
          </Link>

        </div>
      </main>
    );
  }

  return (
    <main className="relative flex min-h-screen bg-[#080d16] text-white">

      {/* LEFT PANEL */}
      <section className="relative hidden w-1/2 flex-col justify-between overflow-hidden border-r border-white/[0.08] p-16 lg:flex xl:p-20">

        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(198,166,107,0.12),transparent_45%)]" />

        <div className="relative z-10">
          <Link href="/" className="inline-flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center border border-[#c6a66b]/60">
              <span className="serif text-3xl text-[#c6a66b]">V</span>
            </div>

            <div>
              <p className="text-lg font-semibold tracking-[4px]">
                VANTORA
              </p>
              <p className="mt-0.5 text-[9px] tracking-[5px] text-[#c6a66b]">
                CAPITAL
              </p>
            </div>
          </Link>
        </div>

        <div className="relative z-10 max-w-xl">

          <p className="section-label">
            CREATE YOUR ACCOUNT
          </p>

          <h1 className="serif mt-8 text-5xl leading-[1.2] xl:text-7xl">
            Your financial
            <br />
            perspective,
            <br />
            <span className="italic text-[#c6a66b]">
              redefined.
            </span>
          </h1>

          <p className="mt-8 max-w-md text-sm leading-8 text-white/50">
            Establish your personal account and access the Vantora
            Capital client platform.
          </p>

          <div className="mt-14 flex items-center gap-4 border-t border-white/10 pt-7">
            <ShieldCheck size={22} className="text-[#c6a66b]" />

            <div>
              <p className="text-xs font-medium">
                Secure Account Registration
              </p>
              <p className="mt-1 text-[10px] text-white/40">
                Protected through Supabase authentication.
              </p>
            </div>
          </div>

        </div>

        <div className="relative z-10 flex justify-between text-[9px] tracking-[2px] text-white/30">
          <span>VANTORA CAPITAL</span>
          <span>© 2026 ALL RIGHTS RESERVED</span>
        </div>

      </section>

      {/* RIGHT PANEL */}
      <section className="flex min-h-screen w-full flex-col lg:w-1/2">

        <header className="flex items-center justify-between p-6 sm:p-10">

          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs text-white/50 transition hover:text-[#c6a66b]"
          >
            <ArrowLeft size={15} />
            BACK TO WEBSITE
          </Link>

          <Link href="/" className="lg:hidden">
            <span className="serif text-xl text-[#c6a66b]">
              VANTORA
            </span>
          </Link>

        </header>

        <div className="flex flex-1 items-center justify-center px-6 pb-12 sm:px-12">

          <div className="w-full max-w-[430px]">

            <div className="mb-9">

              <p className="section-label">
                CLIENT REGISTRATION
              </p>

              <h2 className="serif mt-5 text-4xl sm:text-5xl">
                Create account
              </h2>

              <p className="mt-5 text-sm leading-7 text-white/45">
                Enter your details to establish your client account.
              </p>

            </div>

            <form onSubmit={handleRegister} className="space-y-5">

              {/* FULL NAME */}
              <div>
                <label
                  htmlFor="fullName"
                  className="mb-3 block text-[10px] font-semibold tracking-[2px] text-white/60"
                >
                  FULL NAME
                </label>

                <div className="relative">
                  <User
                    size={17}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30"
                  />

                  <input
                    id="fullName"
                    type="text"
                    autoComplete="name"
                    placeholder="Enter your full name"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    required
                    minLength={2}
                    className="h-14 w-full border border-white/10 bg-[#101827] pl-12 pr-4 text-sm outline-none transition placeholder:text-white/25 focus:border-[#c6a66b]/70"
                  />
                </div>
              </div>

              {/* EMAIL */}
              <div>
                <label
                  htmlFor="email"
                  className="mb-3 block text-[10px] font-semibold tracking-[2px] text-white/60"
                >
                  EMAIL ADDRESS
                </label>

                <div className="relative">
                  <Mail
                    size={17}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30"
                  />

                  <input
                    id="email"
                    type="email"
                    autoComplete="email"
                    placeholder="Enter your email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="h-14 w-full border border-white/10 bg-[#101827] pl-12 pr-4 text-sm outline-none transition placeholder:text-white/25 focus:border-[#c6a66b]/70"
                  />
                </div>
              </div>

              {/* PASSWORD */}
              <div>
                <label
                  htmlFor="password"
                  className="mb-3 block text-[10px] font-semibold tracking-[2px] text-white/60"
                >
                  PASSWORD
                </label>

                <div className="relative">
                  <LockKeyhole
                    size={17}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30"
                  />

                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="new-password"
                    placeholder="Create a password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    minLength={8}
                    className="h-14 w-full border border-white/10 bg-[#101827] pl-12 pr-12 text-sm outline-none transition placeholder:text-white/25 focus:border-[#c6a66b]/70"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-white/35 hover:text-[#c6a66b]"
                  >
                    {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                  </button>
                </div>

                <p className="mt-2 text-[10px] text-white/30">
                  Use at least 8 characters.
                </p>
              </div>

              {/* CONFIRM PASSWORD */}
              <div>
                <label
                  htmlFor="confirmPassword"
                  className="mb-3 block text-[10px] font-semibold tracking-[2px] text-white/60"
                >
                  CONFIRM PASSWORD
                </label>

                <div className="relative">
                  <LockKeyhole
                    size={17}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30"
                  />

                  <input
                    id="confirmPassword"
                    type={showConfirmPassword ? "text" : "password"}
                    autoComplete="new-password"
                    placeholder="Confirm your password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    required
                    className="h-14 w-full border border-white/10 bg-[#101827] pl-12 pr-12 text-sm outline-none transition placeholder:text-white/25 focus:border-[#c6a66b]/70"
                  />

                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    aria-label={showConfirmPassword ? "Hide password" : "Show password"}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-white/35 hover:text-[#c6a66b]"
                  >
                    {showConfirmPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                  </button>
                </div>
              </div>

              {/* ERROR */}
              {error && (
                <div
                  role="alert"
                  className="border border-red-500/20 bg-red-500/[0.07] px-4 py-3 text-xs leading-6 text-red-400"
                >
                  {error}
                </div>
              )}

              {/* SUBMIT */}
              <button
                type="submit"
                disabled={loading}
                className="flex h-14 w-full items-center justify-center gap-3 bg-[#c6a66b] text-[10px] font-semibold tracking-[2px] text-[#080d16] transition duration-300 hover:bg-[#d5b77e] disabled:cursor-not-allowed disabled:opacity-50"
              >
                {loading ? "CREATING ACCOUNT..." : "CREATE YOUR ACCOUNT"}

                {!loading && <ArrowRight size={16} />}
              </button>

            </form>

            <div className="mt-8 border-t border-white/10 pt-7">

              <p className="text-center text-sm text-white/40">
                Already have an account?
              </p>

              <Link
                href="/login"
                className="mt-4 flex h-13 w-full items-center justify-center border border-white/15 text-[10px] font-semibold tracking-[2px] text-white/70 transition hover:border-[#c6a66b]/60 hover:text-[#c6a66b]"
              >
                SIGN IN
              </Link>

            </div>

          </div>

        </div>

      </section>

    </main>
  );
}