import { redirect } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import {
  ArrowRight,
  Clock,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";

export default async function InvestmentsPage() {
  const supabase = await createClient();

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error || !user) {
    redirect("/login");
  }

  const { data: plans, error: plansError } = await supabase
    .from("investment_plans")
    .select(
      "id, name, slug, asset_class, description, minimum_amount, maximum_amount, duration_days, risk_level"
    )
    .eq("is_active", true)
    .order("display_order", { ascending: true });

  if (plansError) {
    throw new Error("Unable to load investment plans.");
  }

  const formatMoney = (amount: number | string) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0,
    }).format(Number(amount));

  const riskStyles: Record<string, string> = {
    low: "border-emerald-500/20 bg-emerald-500/10 text-emerald-400",
    moderate: "border-amber-500/20 bg-amber-500/10 text-amber-400",
    high: "border-red-500/20 bg-red-500/10 text-red-400",
  };

  return (
    <main className="min-h-screen bg-[#080d16] px-6 py-10 text-white md:px-10">
      <div className="mx-auto max-w-7xl">

        <Link
          href="/dashboard"
          className="text-sm text-[#929ba8] transition hover:text-[#c6a66b]"
        >
          ← Back to Dashboard
        </Link>

        <div className="mt-10 border-b border-white/10 pb-8">
          <p className="text-xs uppercase tracking-[0.25em] text-[#c6a66b]">
            Investment Opportunities
          </p>

          <h1 className="mt-4 text-3xl font-semibold md:text-4xl">
            Explore Investment Portfolios
          </h1>

          <p className="mt-3 max-w-2xl text-sm leading-7 text-[#929ba8]">
            Explore our investment portfolios, compare
            asset classes and review their configurations.
          </p>
        </div>

      

        <div className="mt-10 flex items-center justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-[#929ba8]">
              Available Portfolios
            </p>

            <h2 className="mt-2 text-xl font-medium">
              Investment Plans
            </h2>
          </div>

          <span className="text-sm text-[#929ba8]">
            {plans?.length ?? 0} portfolios
          </span>
        </div>

        {plans && plans.length > 0 ? (
          <div className="mt-6 grid gap-6 md:grid-cols-2">

            {plans.map((plan) => (
              <article
                key={plan.id}
                className="rounded-xl border border-white/10 bg-[#101827] p-7 transition hover:border-[#c6a66b]/40"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs uppercase tracking-wider text-[#c6a66b]">
                      {plan.asset_class}
                    </p>

                    <h3 className="mt-3 text-xl font-medium">
                      {plan.name}
                    </h3>
                  </div>

                  <span
                    className={`rounded-full border px-3 py-1 text-xs capitalize ${
                      riskStyles[plan.risk_level] ??
                      "border-white/10 text-[#929ba8]"
                    }`}
                  >
                    {plan.risk_level} Risk
                  </span>
                </div>

                <p className="mt-5 min-h-14 text-sm leading-7 text-[#929ba8]">
                  {plan.description}
                </p>

                <div className="mt-7 grid grid-cols-2 gap-4 border-t border-white/10 pt-6">

                  <div>
                    <p className="text-xs text-[#929ba8]">
                      Minimum Allocation
                    </p>

                    <p className="mt-2 text-lg font-medium">
                      {formatMoney(plan.minimum_amount)}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-[#929ba8]">
                      Maximum Allocation
                    </p>

                    <p className="mt-2 text-lg font-medium">
                      {plan.maximum_amount
                        ? formatMoney(plan.maximum_amount)
                        : "No limit"}
                    </p>
                  </div>

                  <div className="col-span-2 flex items-center gap-2 border-t border-white/10 pt-5 text-sm text-[#929ba8]">
                    <Clock size={16} className="text-[#c6a66b]" />
                    {plan.duration_days} days duration
                  </div>
                </div>

                <div className="mt-7 flex items-center justify-between border-t border-white/10 pt-5">
                  

                  <span className="flex items-center gap-2 text-sm text-[#c6a66b]">
                    Details
                    <ArrowRight size={16} />
                  </span>
                </div>
              </article>
            ))}

          </div>
        ) : (
          <div className="mt-8 rounded-xl border border-white/10 bg-[#101827] px-6 py-16 text-center">
            <TrendingUp
              size={30}
              className="mx-auto text-[#c6a66b]"
            />

            <h3 className="mt-5 text-lg font-medium">
              No portfolios available
            </h3>

            <p className="mt-2 text-sm text-[#929ba8]">
              There are currently no active investment plans.
            </p>
          </div>
        )}

      </div>
    </main>
  );
}