import Link from "next/link";
import Navbar from "@/components/Navbar";
import {
  ArrowRight,
  Bitcoin,
  ChartNoAxesCombined,
  Coins,
  Globe2,
  Building2,
  Pickaxe,
  Landmark,
  Layers3,
  ShieldCheck,
} from "lucide-react";

const strategies = [
  {
    number: "01",
    title: "Digital Assets",
    category: "DIGITAL FINANCE",
    description:
      "Exploring cryptocurrencies, decentralised finance and the evolving blockchain ecosystem.",
    examples: ["Bitcoin & Ethereum", "Emerging Tokens", "DeFi Markets"],
    icon: Bitcoin,
  },
  {
    number: "02",
    title: "Global Equities",
    category: "PUBLIC MARKETS",
    description:
      "Examining international stock markets, publicly listed companies and global equity opportunities.",
    examples: ["International Stocks", "Growth Equities", "Emerging Markets"],
    icon: ChartNoAxesCombined,
  },
  {
    number: "03",
    title: "Foreign Exchange",
    category: "GLOBAL CURRENCIES",
    description:
      "Understanding currency markets, exchange-rate movements and international economic developments.",
    examples: ["Major Currency Pairs", "Minor Currency Pairs", "Emerging Currencies"],
    icon: Globe2,
  },
  {
    number: "04",
    title: "ETFs & Index Funds",
    category: "PORTFOLIO INVESTMENTS",
    description:
      "Exploring diversified investment vehicles covering broad markets and selected economic sectors.",
    examples: ["Exchange-Traded Funds", "Index Funds", "Sector Funds"],
    icon: Layers3,
  },
  {
    number: "05",
    title: "Precious Metals",
    category: "COMMODITIES",
    description:
      "Examining precious metals and commodity markets through global supply, demand and economic conditions.",
    examples: ["Gold", "Silver", "Energy Commodities"],
    icon: Coins,
  },
  {
    number: "06",
    title: "Real Estate & Land",
    category: "REAL ASSETS",
    description:
      "Exploring residential and commercial property, strategic land and property development.",
    examples: ["Residential Property", "Commercial Property", "Land Banking"],
    icon: Building2,
  },
  {
    number: "07",
    title: "Blockchain & Mining",
    category: "DIGITAL INFRASTRUCTURE",
    description:
      "Understanding decentralised networks, digital asset mining and blockchain infrastructure.",
    examples: ["Bitcoin Mining", "Mining Infrastructure", "Blockchain Technology"],
    icon: Pickaxe,
  },
  {
    number: "08",
    title: "Private Markets",
    category: "ALTERNATIVE ASSETS",
    description:
      "Exploring private businesses, emerging ventures and alternative investment markets.",
    examples: ["Private Equity", "Venture Capital", "Infrastructure"],
    icon: Landmark,
  },
];

export default function StrategiesPage() {
  return (
    <main className="min-h-screen bg-[#080d16] text-white">
      <Navbar />

      {/* HERO */}
      <section className="relative overflow-hidden border-b border-white/[0.07]">
        <div className="absolute right-0 top-0 h-[450px] w-[450px] rounded-full bg-[#c6a66b]/[0.06] blur-[130px]" />

        <div className="container-main relative py-36 md:py-44">
          <p className="section-label">OUR INVESTMENT LANDSCAPE</p>

          <h1 className="serif mt-8 max-w-4xl text-5xl leading-[1.15] sm:text-6xl lg:text-7xl">
            A broader view of
            <span className="text-[#c6a66b]"> opportunity.</span>
          </h1>

          <p className="mt-8 max-w-xl text-sm leading-8 text-white/50 sm:text-base">
            Explore the global markets, asset classes and emerging sectors
            that shape the Vantora Capital vision.
          </p>

          <Link
            href="#investment-areas"
            className="btn btn-primary group mt-10"
          >
            EXPLORE OUR FOCUS AREAS
            <ArrowRight
              size={15}
              className="transition-transform group-hover:translate-x-1"
            />
          </Link>
        </div>
      </section>

      {/* INVESTMENT AREAS */}
      <section id="investment-areas" className="section-padding">
        <div className="container-main">
          <div className="mb-16 max-w-2xl">
            <p className="section-label">AREAS OF INTEREST</p>

            <h2 className="serif mt-6 text-4xl leading-tight sm:text-5xl">
              The investment landscape
            </h2>

            <p className="mt-6 text-sm leading-8 text-white/45">
              Our areas of interest span traditional financial markets,
              alternative assets, real estate and emerging technologies.
            </p>
          </div>

          <div className="grid gap-7 md:grid-cols-2 lg:gap-9">
            {strategies.map((strategy) => {
              const Icon = strategy.icon;

              return (
                <article
                  key={strategy.number}
                  className="group relative border border-white/[0.08] bg-[#0c1421] p-9 transition-all duration-500 hover:border-[#c6a66b]/40 hover:bg-[#101a29] sm:p-12"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs tracking-[3px] text-[#c6a66b]">
                      {strategy.number}
                    </span>

                    <Icon
                      size={28}
                      strokeWidth={1.2}
                      className="text-[#c6a66b] transition-transform duration-300 group-hover:scale-110"
                    />
                  </div>

                  <p className="mt-12 text-[10px] font-semibold tracking-[2px] text-white/35">
                    {strategy.category}
                  </p>

                  <h3 className="serif mt-4 text-3xl sm:text-4xl">
                    {strategy.title}
                  </h3>

                  <p className="mt-6 max-w-md text-sm leading-8 text-white/50">
                    {strategy.description}
                  </p>

                  <div className="mt-9 border-t border-white/[0.08] pt-7">
                    <p className="mb-5 text-[9px] font-semibold tracking-[2px] text-white/35">
                      COVERAGE
                    </p>

                    <div className="flex flex-wrap gap-3">
                      {strategy.examples.map((example) => (
                        <span
                          key={example}
                          className="text-xs text-white/45"
                        >
                          {example}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-9 h-px w-10 bg-[#c6a66b]/50 transition-all duration-500 group-hover:w-16" />
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* PHILOSOPHY */}
      <section className="border-y border-white/[0.07] bg-[#0c1421] py-24 md:py-28">
        <div className="container-main grid gap-12 md:grid-cols-2 md:items-center">
          <div>
            <p className="section-label">OUR PERSPECTIVE</p>

            <h2 className="serif mt-7 text-4xl leading-tight sm:text-5xl">
              Opportunity requires
              <span className="text-[#c6a66b]"> perspective.</span>
            </h2>
          </div>

          <div>
            <p className="text-sm leading-8 text-white/50">
              Markets evolve. Technologies advance. Economic conditions
              shift. Understanding these changes requires research,
              discipline and an appreciation of investment risk.
            </p>

            <Link
              href="/about"
              className="btn btn-text group mt-9"
            >
              DISCOVER OUR APPROACH
              <ArrowRight
                size={15}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>
          </div>
        </div>
      </section>

      {/* RISK NOTICE */}
      <section className="py-16">
        <div className="container-main flex flex-col gap-6 md:flex-row md:items-start">
          <ShieldCheck
            size={25}
            strokeWidth={1.2}
            className="shrink-0 text-[#c6a66b]"
          />

          <div>
            <p className="text-xs font-semibold tracking-[2px] text-white/65">
              INVESTMENT RISK
            </p>

            <p className="mt-4 max-w-3xl text-xs leading-7 text-white/40">
              All investments involve risk, including possible loss of
              capital. The areas presented represent Vantora Capital&apos;s
              investment interests and do not constitute currently available
              investment products or services.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="pb-24 pt-10">
        <div className="container-main">
          <div className="mx-auto max-w-4xl border border-white/[0.08] bg-[#0c1421] px-7 py-16 text-center sm:px-12 sm:py-20">
            <p className="section-label">VANTORA CAPITAL</p>

            <h2 className="serif mx-auto mt-7 max-w-2xl text-4xl leading-tight sm:text-5xl">
              A strategic perspective on a changing world.
            </h2>

            <p className="mx-auto mt-6 max-w-lg text-sm leading-7 text-white/45">
              Discover the vision and principles behind Vantora Capital.
            </p>

            <div className="mt-9 flex flex-wrap justify-center gap-4">
              <Link href="/about" className="btn btn-primary">
                ABOUT VANTORA
                <ArrowRight size={15} />
              </Link>

              <Link href="/contact" className="btn btn-secondary">
                CONTACT US
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/[0.08]">
        <div className="container-main flex flex-col justify-between gap-7 py-10 md:flex-row md:items-center">
          <Link
            href="/"
            className="serif text-2xl font-semibold tracking-wide"
          >
            VANTORA<span className="text-[#c6a66b]">.</span>
          </Link>

          <div className="flex flex-wrap gap-x-7 gap-y-4 text-[10px] tracking-[1.5px] text-white/40">
            <Link href="/about" className="hover:text-[#c6a66b]">
              ABOUT
            </Link>
            <Link href="/markets" className="hover:text-[#c6a66b]">
              MARKETS
            </Link>
            <Link href="/real-estate" className="hover:text-[#c6a66b]">
              REAL ESTATE
            </Link>
            <Link href="/digital-assets" className="hover:text-[#c6a66b]">
              DIGITAL ASSETS
            </Link>
            <Link href="/insights" className="hover:text-[#c6a66b]">
              INSIGHTS
            </Link>
            <Link href="/contact" className="hover:text-[#c6a66b]">
              CONTACT
            </Link>
          </div>
        </div>

        <div className="container-main space-y-4 border-t border-white/[0.06] py-7 text-[10px] leading-6 text-white/30">
          <div className="flex flex-col justify-between gap-3 sm:flex-row">
            <p>© 2026 Vantora Capital. All rights reserved.</p>
            <p>Investment involves risk, including possible loss of capital.</p>
          </div>

         
        </div>
      </footer>
    </main>
  );
}