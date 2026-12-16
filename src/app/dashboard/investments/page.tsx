import { redirect } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import {
  ArrowRight,
  Clock,
  ShieldCheck,
  TrendingUp,
  Wallet,
} from "lucide-react";

export const instant = false;

const portfolios = [
  {
    name: "Digital Assets Portfolio",
    category: "Digital Assets",
    description:
      "A portfolio focused on opportunities across digital asset markets and related investment sectors.",
    minimum: 2500,
    maximum: 100000,
    duration: 30,
    proposedReturn: 20,
    icon: TrendingUp,
  },
  {
    name: "Global Equity Portfolio",
    category: "Global Equities",
    description:
      "A portfolio focused on opportunities across global equity markets and publicly traded companies.",
    minimum: 120000,
    maximum: 250000,
    duration: 30,
    proposedReturn: 20,
    icon: ShieldCheck,
  },
  {
    name: "Real Estate Portfolio",
    category: "Real Estate",
    description:
      "A portfolio focused on real estate investment opportunities across selected property markets.",
    minimum: 60000,
    maximum: 1000000,
    duration: 30,
    proposedReturn: 20,
    icon: Wallet,
  },
];

export default async function InvestmentsPage() {
  const supabase = await createClient();

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error || !user) {
    redirect("/login");
  }

  const formatMoney = (amount: number) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0,
    }).format(amount);

  return (
    <main className="min-h-screen bg-[#080d16] px-5 py-8 text-white sm:px-8 md:px-10 md:py-10">
      <div className="mx-auto max-w-7xl">
        <Link
          href="/dashboard"
          className="inline-flex items-center gap-2 text-sm text-[#929ba8] transition hover:text-[#c6a66b]"
        >
          <ArrowRight size={15} className="rotate-180" />
          Back to Dashboard
        </Link>

        {/* Page Heading */}
        <div className="mt-9 border-b border-white/10 pb-8">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#c6a66b]">
            Vantora Capital
          </p>

          <h1 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
            Investment Portfolios
          </h1>

          <p className="mt-3 max-w-2xl text-sm leading-7 text-[#929ba8]">
            Explore our portfolio categories, review investment
            requirements, and learn about their proposed terms.
          </p>
        </div>

        {/* Portfolio Summary */}
        <section className="mt-8 grid gap-4 sm:grid-cols-3">
          <div className="rounded-xl border border-white/10 bg-[#101827] p-5">
            <p className="text-xs uppercase tracking-wider text-[#929ba8]">
              Available Portfolios
            </p>
            <p className="mt-3 text-2xl font-semibold">03</p>
          </div>

          <div className="rounded-xl border border-white/10 bg-[#101827] p-5">
            <p className="text-xs uppercase tracking-wider text-[#929ba8]">
              Investment Duration
            </p>
            <p className="mt-3 text-2xl font-semibold">30 Days</p>
          </div>

          <div className="rounded-xl border border-white/10 bg-[#101827] p-5">
            <p className="text-xs uppercase tracking-wider text-[#929ba8]">
              Investment Return
            </p>
            <p className="mt-3 text-2xl font-semibold text-[#c6a66b]">
              20%
            </p>
          </div>
        </section>

        {/* Portfolio List */}
        <section className="mt-12">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-[#929ba8]">
                Explore Opportunities
              </p>
              <h2 className="mt-2 text-xl font-semibold">
                Our Investment Plans
              </h2>
            </div>

            <span className="text-sm text-[#929ba8]">
              {portfolios.length} portfolios
            </span>
          </div>

          <div className="mt-6 grid gap-6 lg:grid-cols-2 xl:grid-cols-3">
            {portfolios.map((portfolio) => {
              const Icon = portfolio.icon;

              return (
                <article
                  key={portfolio.name}
                  className="flex flex-col rounded-xl border border-white/10 bg-[#101827] p-6 transition duration-300 hover:border-[#c6a66b]/40 sm:p-7"
                >
                  {/* Card Heading */}
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#c6a66b]/20 bg-[#c6a66b]/10 text-[#c6a66b]">
                      <Icon size={22} />
                    </div>

                    <span className="rounded-full border border-[#c6a66b]/20 bg-[#c6a66b]/10 px-3 py-1 text-xs text-[#c6a66b]">
                      {portfolio.category}
                    </span>
                  </div>

                  <h3 className="mt-6 text-xl font-semibold">
                    {portfolio.name}
                  </h3>

                  <p className="mt-3 min-h-[72px] text-sm leading-6 text-[#929ba8]">
                    {portfolio.description}
                  </p>

                  {/*  Return */}
                  <div className="mt-7 rounded-xl border border-[#c6a66b]/20 bg-[#c6a66b]/5 p-5">
                    <p className="text-xs uppercase tracking-wider text-[#929ba8]">
                      Investment Return
                    </p>

                    <div className="mt-2 flex items-end justify-between">
                      <p className="text-4xl font-semibold text-[#c6a66b]">
                        {portfolio.proposedReturn}%
                      </p>

                      <span className="pb-1 text-xs text-[#929ba8]">
                        {portfolio.duration} days
                      </span>
                    </div>
                  </div>

                  {/* Investment Requirements */}
                  <div className="mt-7 space-y-5">
                    <div>
                      <p className="text-xs text-[#929ba8]">
                        Minimum Investment
                      </p>
                      <p className="mt-2 text-lg font-semibold">
                        {formatMoney(portfolio.minimum)}
                      </p>
                    </div>

                    <div className="border-t border-white/10 pt-5">
                      <p className="text-xs text-[#929ba8]">
                        Maximum Investment
                      </p>
                      <p className="mt-2 text-lg font-semibold">
                        {formatMoney(portfolio.maximum)}
                      </p>
                    </div>

                    <div className="flex items-center gap-2 border-t border-white/10 pt-5 text-sm text-[#929ba8]">
                      <Clock size={17} className="text-[#c6a66b]" />
                      Investment Duration: {portfolio.duration} Days
                    </div>
                  </div>

                  <div className="mt-auto border-t border-white/10 pt-6">
                    <p className="text-xs leading-6 text-[#929ba8]">
                      Review the portfolio terms and associated
                      investment risks before making any decision.
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

      </div>
    </main>
  );
}