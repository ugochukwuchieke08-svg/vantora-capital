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
  ShieldCheck,
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleLogin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setError("");
    setLoading(true);

    try {
      const supabase = createClient();

      const { error } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });

      if (error) {
        setError(
          error.message === "Invalid login credentials"
            ? "Incorrect email address or password."
            : error.message
        );
        return;
      }

      router.replace("/dashboard");
      router.refresh();
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="flex min-h-screen bg-[#080d16] text-white">

      {/* LEFT PANEL */}
      <section className="relative hidden w-1/2 overflow-hidden border-r border-white/[0.08] lg:flex lg:flex-col lg:justify-between lg:p-16 xl:p-20">

        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(198,166,107,0.12),transparent_40%)]" />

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
            CLIENT ACCESS
          </p>

          <h1 className="serif mt-8 text-5xl leading-[1.2] xl:text-7xl">
            A clearer view
            <br />
            of your financial
            <br />
            <span className="italic text-[#c6a66b]">
              world.
            </span>
          </h1>

          <p className="mt-8 max-w-md text-sm leading-8 text-white/50">
            Access your personal investment dashboard, explore
            portfolio information and manage your account through
            the Vantora Capital client platform.
          </p>

          <div className="mt-14 flex items-center gap-4 border-t border-white/10 pt-7">

            <ShieldCheck
              size={22}
              className="text-[#c6a66b]"
            />

            <div>
              <p className="text-xs font-medium">
                Secure Client Environment
              </p>

              <p className="mt-1 text-[10px] text-white/40">
                Account access protected by authentication.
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

        <div className="flex items-center justify-between p-6 sm:p-10">

          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs text-white/50 transition hover:text-[#c6a66b]"
          >
            <ArrowLeft size={15} />
            BACK TO WEBSITE
          </Link>

          <div className="lg:hidden">
            <span className="serif text-xl text-[#c6a66b]">
              VANTORA
            </span>
          </div>

        </div>

        <div className="flex flex-1 items-center justify-center px-6 pb-16 sm:px-12">

          <div className="w-full max-w-[430px]">

            <div className="mb-10">

              <p className="section-label">
                WELCOME BACK
              </p>

              <h2 className="serif mt-5 text-4xl sm:text-5xl">
                Client login
              </h2>

              <p className="mt-5 text-sm leading-7 text-white/45">
                Sign in to access your Vantora Capital account.
              </p>

            </div>

            <form onSubmit={handleLogin} className="space-y-7">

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
                    onChange={(event) => setEmail(event.target.value)}
                    required
                    className="h-14 w-full border border-white/10 bg-[#101827] pl-12 pr-4 text-sm text-white outline-none transition placeholder:text-white/25 focus:border-[#c6a66b]/70"
                  />

                </div>

              </div>

              {/* PASSWORD */}
              <div>

                <div className="mb-3 flex items-center justify-between">

                  <label
                    htmlFor="password"
                    className="text-[10px] font-semibold tracking-[2px] text-white/60"
                  >
                    PASSWORD
                  </label>

                  <Link
                    href="/forgot-password"
                    className="text-xs text-[#c6a66b] transition hover:text-white"
                  >
                    Forgot password?
                  </Link>

                </div>

                <div className="relative">

                  <LockKeyhole
                    size={17}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30"
                  />

                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="current-password"
                    placeholder="Enter your password"
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    required
                    className="h-14 w-full border border-white/10 bg-[#101827] pl-12 pr-12 text-sm text-white outline-none transition placeholder:text-white/25 focus:border-[#c6a66b]/70"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-white/35 transition hover:text-[#c6a66b]"
                  >
                    {showPassword ? (
                      <EyeOff size={17} />
                    ) : (
                      <Eye size={17} />
                    )}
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
                {loading ? "AUTHENTICATING..." : "SIGN IN TO YOUR ACCOUNT"}

                {!loading && <ArrowRight size={16} />}
              </button>

            </form>

            {/* REGISTRATION */}
            <div className="mt-9 border-t border-white/10 pt-8">

              <p className="text-center text-sm text-white/40">
                New to Vantora Capital?
              </p>

              <Link
                href="/register"
                className="mt-4 flex h-13 w-full items-center justify-center border border-white/15 text-[10px] font-semibold tracking-[2px] text-white/70 transition hover:border-[#c6a66b]/60 hover:text-[#c6a66b]"
              >
                CREATE AN ACCOUNT
              </Link>

            </div>

            <p className="mt-10 text-center text-[10px] leading-6 text-white/30">
              By signing in, you acknowledge that your account
              activity is subject to Vantora Capital&apos;s
              applicable terms and privacy policy.
            </p>

          </div>

        </div>

      </section>

    </main>
  );
}