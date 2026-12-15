import Link from "next/link";
import {
  ArrowRight,
  Globe2,
  TrendingUp,
  Coins,
  BarChart3,
} from "lucide-react";
import Navbar from "@/components/Navbar";

const markets = [
  {
    number: "01",
    title: "Global Equities",
    category: "PUBLIC MARKETS",
    description:
      "Exploring publicly traded companies across developed and emerging economies, with attention to market structure, industry trends and long-term business fundamentals.",
    icon: TrendingUp,
  },
  {
    number: "02",
    title: "Foreign Exchange",
    category: "GLOBAL CURRENCIES",
    description:
      "Studying currency markets, international monetary conditions and the factors influencing major, minor and emerging-market currency pairs.",
    icon: Globe2,
  },
  {
    number: "03",
    title: "Exchange-Traded Funds",
    category: "DIVERSIFIED EXPOSURE",
    description:
      "Examining ETFs and index-based instruments that provide exposure to broad markets, sectors and selected investment themes.",
    icon: BarChart3,
  },
  {
    number: "04",
    title: "Precious Metals",
    category: "COMMODITIES",
    description:
      "Exploring gold, silver and other selected commodities within the context of global economic conditions and changing market dynamics.",
    icon: Coins,
  },
];

export default function MarketsPage() {
  return (
    <main className="min-h-screen bg-[#080d16] text-white">
      <Navbar />

      {/* HERO */}
      <section className="relative flex min-h-[620px] items-center overflow-hidden border-b border-white/[0.06]">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "linear-gradient(90deg, rgba(5,10,18,0.97) 0%, rgba(5,10,18,0.85) 55%, rgba(5,10,18,0.55) 100%), url('https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?q=85&w=2000&auto=format&fit=crop')",
          }}
        />

        <div className="absolute inset-0 bg-gradient-to-t from-[#080d16] via-transparent to-[#080d16]/30" />

        <div className="container-main relative z-10 py-40">
          <div className="max-w-3xl">
            <div className="mb-8 flex items-center gap-4">
              <span className="h-px w-12 bg-[#c6a66b]" />
              <p className="section-label">GLOBAL FINANCIAL MARKETS</p>
            </div>

            <h1 className="serif text-5xl leading-[1.15] sm:text-6xl lg:text-7xl">
              A global view of
              <br />
              <span className="italic text-[#c6a66b]">
                financial markets.
              </span>
            </h1>

            <p className="mt-8 max-w-xl text-sm leading-8 text-white/60 sm:text-base">
              Exploring the forces, instruments and opportunities
              shaping international financial markets through
              research and strategic analysis.
            </p>

            <Link
              href="#market-universe"
              className="btn btn-primary mt-10"
            >
              EXPLORE MARKETS
              <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="section-padding">
        <div className="container-main grid gap-12 lg:grid-cols-2">
          <div>
            <p className="section-label">MARKET PERSPECTIVE</p>

            <h2 className="serif mt-7 text-4xl leading-tight sm:text-5xl">
              Understanding the
              <br />
              <span className="italic text-[#c6a66b]">
                interconnected world.
              </span>
            </h2>
          </div>

          <div>
            <p className="text-sm leading-8 text-white/55">
              Financial markets do not operate in isolation.
              Economic policy, technological developments,
              geopolitical conditions and investor behaviour
              influence how markets evolve.
            </p>

            <p className="mt-5 text-sm leading-8 text-white/55">
              Vantora Capital's market perspective considers
              these interconnected forces while exploring
              opportunities across different financial
              instruments and global regions.
            </p>
          </div>
        </div>
      </section>

      {/* MARKET UNIVERSE */}
      <section
        id="market-universe"
        className="section-padding border-y border-white/[0.06] bg-[#0c1421]"
      >
        <div className="container-main">
          <div className="max-w-2xl">
            <p className="section-label">AREAS OF FOCUS</p>

            <h2 className="serif mt-6 text-4xl sm:text-5xl">
              The global market
              <br />
              <span className="italic text-[#c6a66b]">
                landscape.
              </span>
            </h2>
          </div>

          <div className="mt-16 grid gap-px bg-white/10 sm:grid-cols-2">
            {markets.map((market) => {
              const Icon = market.icon;

              return (
                <div
                  key={market.number}
                  className="group bg-[#0c1421] p-9 transition-colors duration-500 hover:bg-[#131f30] sm:p-12"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs tracking-[2px] text-[#c6a66b]">
                      {market.number}
                    </span>

                    <Icon
                      size={23}
                      className="text-white/35 transition-colors duration-300 group-hover:text-[#c6a66b]"
                    />
                  </div>

                  <p className="mt-10 text-[10px] font-semibold tracking-[2px] text-[#c6a66b]/70">
                    {market.category}
                  </p>

                  <h3 className="serif mt-4 text-3xl transition-colors duration-300 group-hover:text-[#c6a66b]">
                    {market.title}
                  </h3>

                  <p className="mt-5 max-w-[420px] text-sm leading-7 text-white/50">
                    {market.description}
                  </p>

                  <span className="mt-9 block h-px w-10 bg-[#c6a66b] transition-all duration-500 group-hover:w-20" />
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* MARKET APPROACH */}
      <section className="section-padding">
        <div className="container-main grid gap-14 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="section-label">A DISCIPLINED PERSPECTIVE</p>

            <h2 className="serif mt-7 text-4xl leading-tight sm:text-5xl">
              Research before
              <br />
              <span className="italic text-[#c6a66b]">
                opportunity.
              </span>
            </h2>

            <p className="mt-7 text-sm leading-8 text-white/55">
              Evaluating financial markets requires more than
              observing price movements. It involves understanding
              economic conditions, assessing uncertainty and
              considering the risks associated with different
              asset classes.
            </p>
          </div>

          <div className="border border-white/10 bg-[#101827] p-9 sm:p-12">
            {[
              ["01", "Macroeconomic developments"],
              ["02", "Market structure and trends"],
              ["03", "Asset allocation perspectives"],
              ["04", "Risk and volatility considerations"],
            ].map(([number, title]) => (
              <div
                key={number}
                className="flex items-center gap-5 border-b border-white/10 py-6 first:pt-0 last:border-0 last:pb-0"
              >
                <span className="text-xs text-[#c6a66b]">
                  {number}
                </span>

                <span className="text-sm text-white/75">
                  {title}
                </span>

                <ArrowRight
                  size={15}
                  className="ml-auto text-white/30"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-y border-white/10 bg-[#101827] py-24">
        <div className="container-main text-center">
          <p className="section-label">VANTORA CAPITAL</p>

          <h2 className="serif mt-7 text-4xl sm:text-5xl">
            Explore our wider
            <br />
            <span className="italic text-[#c6a66b]">
              investment universe.
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-lg text-sm leading-7 text-white/50">
            Discover the broader areas of focus shaping
            Vantora Capital's investment philosophy.
          </p>

          <Link
            href="/strategies"
            className="btn btn-primary mt-10"
          >
            VIEW STRATEGIES
            <ArrowRight size={15} />
          </Link>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-12">
        <div className="container-main flex flex-col justify-between gap-6 border-b border-white/10 pb-10 md:flex-row md:items-center">
          <div>
            <p className="text-sm font-semibold tracking-[3px]">
              VANTORA CAPITAL
            </p>

            <p className="mt-2 text-[10px] tracking-[2px] text-[#c6a66b]">
              CAPITAL. STRATEGY. OPPORTUNITY.
            </p>
          </div>

          <div className="flex flex-wrap gap-7 text-xs text-white/50">
            <Link href="/about" className="hover:text-[#c6a66b]">
              About
            </Link>
            <Link href="/strategies" className="hover:text-[#c6a66b]">
              Strategies
            </Link>
            <Link href="/contact" className="hover:text-[#c6a66b]">
              Contact
            </Link>
          </div>
        </div>

        <div className="container-main space-y-5 pt-7 text-[10px] leading-6 text-white/30">
          <div className="flex flex-col justify-between gap-3 sm:flex-row">
            <p>
              © 2026 Vantora Capital. All rights reserved.
            </p>
            <p>
              Investment involves risk, including possible loss of capital.
            </p>
          </div>

        </div>
      </footer>
    </main>
  );
}