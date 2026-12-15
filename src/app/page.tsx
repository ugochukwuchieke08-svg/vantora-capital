import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  Menu,
  Globe2,
  ShieldCheck,
  ChartNoAxesCombined,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Reveal from "@/components/Reveal";
const strategies = [
  {
    number: "01",
    title: "Digital Assets",
    category: "DIGITAL FINANCE",
    description:
      "Exploring opportunities across Bitcoin, Ethereum, emerging cryptocurrencies, altcoins, meme coins and decentralised finance.",
  },
  {
    number: "02",
    title: "Global Equities",
    category: "PUBLIC MARKETS",
    description:
      "Equity market opportunities spanning established corporations, emerging businesses, technology companies and international stocks.",
  },
  {
    number: "03",
    title: "Foreign Exchange",
    category: "GLOBAL CURRENCIES",
    description:
      "Research and trading strategies across major, minor and emerging-market currency pairs.",
  },
  {
    number: "04",
    title: "ETFs & Index Funds",
    category: "PORTFOLIO INVESTMENTS",
    description:
      "Exploring diversified market exposure through exchange-traded funds, sector funds and global indices.",
  },
  {
    number: "05",
    title: "Precious Metals",
    category: "COMMODITIES",
    description:
      "Opportunities across gold, silver and selected commodities within the global resources market.",
  },
  {
    number: "06",
    title: "Real Estate & Land",
    category: "REAL ASSETS",
    description:
      "Residential and commercial property, strategic land acquisition, land banking and property development.",
  },
  {
    number: "07",
    title: "Blockchain & Mining",
    category: "DIGITAL INFRASTRUCTURE",
    description:
      "Cryptocurrency mining, blockchain infrastructure, mining operations and emerging decentralised technologies.",
  },
  {
    number: "08",
    title: "Private Markets",
    category: "ALTERNATIVE INVESTMENTS",
    description:
      "Exploring private equity, venture capital, infrastructure and opportunities in emerging businesses.",
  },
];
export default function Home() {
  return (
    <main className="min-h-screen bg-[#080d16] text-white">
     <Navbar />

      {/* HERO */}
      <section className="relative flex min-h-[760px] items-center overflow-hidden border-b border-white/[0.06] lg:min-h-[850px]">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "linear-gradient(90deg, rgba(5,10,18,0.96) 0%, rgba(5,10,18,0.83) 48%, rgba(5,10,18,0.40) 100%), url('https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=85&w=2400&auto=format&fit=crop')",
          }}
        />

        <div className="absolute inset-0 bg-gradient-to-t from-[#080d16] via-transparent to-[#080d16]/30" />

        <div className="container-main relative z-10 pb-16 pt-36">
          <div className="max-w-[850px]">
            <div className="mb-9 flex items-center gap-4 hero-animate hero-delay-1">
              <span className="h-px w-12 bg-[#c6a66b]" />
              <span className="section-label">
                GLOBAL INVESTMENT MANAGEMENT
              </span>
            </div>

            <h1 className="serif hero-animate hero-delay-2 text-5xl leading-[1.15] tracking-tight sm:text-6xl lg:text-[86px]">
              Capitalising on
              <br />
              <span className="italic text-[#c6a66b]">
                Tomorrow&apos;s
              </span>
              <br />
              Opportunities.
            </h1>

            <p className="hero-animate hero-delay-3 mt-8 max-w-[520px] text-sm leading-8 text-white/60 sm:text-base">
              Exploring opportunities across global financial markets,
              digital assets, real estate and alternative investment
              strategies through a disciplined approach to capital.
            </p>

            <div className="hero-animate hero-delay-4 mt-11 flex flex-wrap items-center gap-5">
              <Link
                href="/strategies"
                className="btn btn-primary group"
              >
                EXPLORE OUR STRATEGIES
                <ArrowRight
                  size={15}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>

              <Link
                href="/about"
                className="btn btn-secondary"
              >
                DISCOVER VANTORA
              </Link>
            </div>
          </div>

          <div className="mt-28 flex items-center justify-between border-t border-white/15 pt-7">
            <p className="text-[9px] tracking-[3px] text-white/40">
              STRATEGIC THINKING. DISCIPLINED CAPITAL.
            </p>

            <div className="hidden items-center gap-3 text-[9px] tracking-[2px] text-white/40 sm:flex">
              SCROLL TO EXPLORE
              <ArrowDown size={13} />
            </div>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section id="about" className="section-padding">
         <Reveal className="w-full">
        <div className="container-main grid gap-16 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="section-label">ABOUT VANTORA CAPITAL</p>

            <h2 className="serif mt-7 text-4xl leading-[1.25] sm:text-5xl">
              A broader perspective
              <br />
              on <span className="italic text-[#c6a66b]">capital.</span>
            </h2>
          </div>

          <div>
            <p className="text-sm leading-8 text-white/60">
              Financial markets are constantly evolving. New technologies,
              changing economic conditions and emerging asset classes
              continue to reshape the global investment landscape.
            </p>

            <p className="mt-5 text-sm leading-8 text-white/60">
              Vantora Capital is being developed around a multi-asset
              investment philosophy, exploring opportunities across
              traditional financial markets, digital assets and real-world
              investments.
            </p>

            <Link
              href="/about"
              className="btn btn-text mt-8"
            >
              MORE ABOUT US
              <ArrowRight size={15} />
            </Link>
          </div>
        </div>
        </Reveal>
      </section>

      {/* STRATEGIES */}
      <section id="strategies" className="section-padding border-y border-white/[0.06] bg-[#0c1421]">
       <Reveal className="w-full">
        <div className="container-main">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <div>
              <p className="section-label">OUR INVESTMENT UNIVERSE</p>
              <h2 className="serif mt-6 text-4xl sm:text-5xl">
                Diverse markets.
                <br />
                <span className="italic text-[#c6a66b]">
                  Distinct opportunities.
                </span>
              </h2>
            </div>

            <p className="max-w-[390px] text-sm leading-7 text-white/50">
              Exploring a broad range of asset classes through research,
              strategic analysis and disciplined investment thinking.
            </p>
          </div>

          <div className="mt-16 grid gap-px bg-white/10 sm:grid-cols-2">
            {strategies.map((strategy) => (
              <Link
                href="/strategies"
                key={strategy.number}
                className="group bg-[#0c1421] p-8 transition-colors duration-500 ease-out hover:bg-[#131f30] sm:p-11"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs tracking-[2px] text-[#c6a66b]">
                    {strategy.number}
                  </span>

                  <ArrowRight
                    size={18}
                    className="text-white/30 transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#c6a66b]"
                  />
                </div>

                <h3 className="serif mt-10 text-3xl transition-colors duration-300 group-hover:text-[#c6a66b]">
                  {strategy.title}
                </h3>

                <p className="mt-4 max-w-[390px] text-sm leading-7 text-white/50">
                  {strategy.description}
                </p>

                <span className="mt-8 block h-px w-10 bg-[#c6a66b] transition-all duration-500 group-hover:w-20" />
              </Link>
            ))}
          </div>
        </div>
        </Reveal>
      </section>

{/* GLOBAL MARKETS */}
<section className="section-padding bg-[#080d16]">
   <Reveal className="w-full">
  <div className="container-main">

    <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
      <div>
        <p className="section-label">GLOBAL FINANCIAL MARKETS</p>

        <h2 className="serif mt-6 text-4xl leading-tight sm:text-5xl">
          Accessing opportunity
          <br />
          across <span className="italic text-[#c6a66b]">global markets.</span>
        </h2>
      </div>

      <p className="max-w-[400px] text-sm leading-7 text-white/50">
        Exploring opportunities across international financial
        markets, currencies, equities, exchange-traded funds
        and precious metals.
      </p>
    </div>

    <div className="mt-16 grid gap-5 md:grid-cols-3">

      {/* EQUITIES */}
      <div className="group relative min-h-[390px] overflow-hidden border border-white/10">
        <div
          className="absolute inset-0 bg-cover bg-center transition duration-700 group-hover:scale-110"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?q=85&w=1000&auto=format&fit=crop')",
          }}
        />

        <div className="absolute inset-0 bg-gradient-to-t from-[#05080d] via-[#05080d]/60 to-transparent" />

        <div className="absolute bottom-0 p-8">
          <span className="section-label">01 / PUBLIC MARKETS</span>

          <h3 className="serif mt-5 text-3xl">
            Global Equities
          </h3>

          <p className="mt-4 text-sm leading-7 text-white/60">
            Exploring international stock markets, established
            corporations and emerging growth opportunities.
          </p>

          <Link
            href="/strategies"
            className="mt-7 inline-flex items-center gap-3 text-[10px] font-semibold tracking-[2px] text-[#c6a66b]"
          >
            EXPLORE MARKETS <ArrowRight size={14} />
          </Link>
        </div>
      </div>

      {/* FOREX */}
      <div className="group relative min-h-[390px] overflow-hidden border border-white/10">
        <div
          className="absolute inset-0 bg-cover bg-center transition duration-700 group-hover:scale-110"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=85&w=1000&auto=format&fit=crop')",
          }}
        />

        <div className="absolute inset-0 bg-gradient-to-t from-[#05080d] via-[#05080d]/60 to-transparent" />

        <div className="absolute bottom-0 p-8">
          <span className="section-label">02 / CURRENCY MARKETS</span>

          <h3 className="serif mt-5 text-3xl">
            Forex & ETFs
          </h3>

          <p className="mt-4 text-sm leading-7 text-white/60">
            Researching foreign exchange markets, currency
            movements and diversified exchange-traded funds.
          </p>

          <Link
            href="/strategies"
            className="mt-7 inline-flex items-center gap-3 text-[10px] font-semibold tracking-[2px] text-[#c6a66b]"
          >
            EXPLORE MARKETS <ArrowRight size={14} />
          </Link>
        </div>
      </div>

      {/* PRECIOUS METALS */}
      <div className="group relative min-h-[390px] overflow-hidden border border-white/10">
        <div
          className="absolute inset-0 bg-cover bg-center transition duration-700 group-hover:scale-110"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1610375461246-83df859d849d?q=85&w=1000&auto=format&fit=crop')",
          }}
        />

        <div className="absolute inset-0 bg-gradient-to-t from-[#05080d] via-[#05080d]/60 to-transparent" />

        <div className="absolute bottom-0 p-8">
          <span className="section-label">03 / COMMODITIES</span>

          <h3 className="serif mt-5 text-3xl">
            Gold & Metals
          </h3>

          <p className="mt-4 text-sm leading-7 text-white/60">
            Exploring precious metals, including gold and silver,
            alongside opportunities in global commodity markets.
          </p>

          <Link
            href="/strategies"
            className="mt-7 inline-flex items-center gap-3 text-[10px] font-semibold tracking-[2px] text-[#c6a66b]"
          >
            EXPLORE MARKETS <ArrowRight size={14} />
          </Link>
        </div>
      </div>

    </div>
  </div>
  </Reveal>
</section>

{/* DIGITAL FRONTIER */}
<section className="relative overflow-hidden border-y border-white/10 bg-[#0c1421]">
 <Reveal className="w-full">

  <div className="container-main grid gap-14 py-24 lg:grid-cols-2 lg:items-center">

    <div>
      <p className="section-label">THE DIGITAL FRONTIER</p>

      <h2 className="serif mt-7 text-4xl leading-tight sm:text-6xl">
        The future of
        <br />
        finance is
        <br />
        <span className="italic text-[#c6a66b]">evolving.</span>
      </h2>

      <p className="mt-7 max-w-[480px] text-sm leading-8 text-white/55">
        Digital assets and blockchain technology are reshaping
        the financial landscape. Vantora Capital explores this
        evolving ecosystem through cryptocurrency markets,
        digital asset research and blockchain infrastructure.
      </p>

      <Link
        href="/digital-assets"
       className="btn btn-secondary mt-9"
      >
        EXPLORE DIGITAL ASSETS
        <ArrowRight size={15} />
      </Link>
    </div>

    <div className="relative min-h-[450px] overflow-hidden border border-white/10">

      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1639762681485-074b7f938ba0?q=85&w=1200&auto=format&fit=crop')",
        }}
      />

      <div className="absolute inset-0 bg-gradient-to-t from-[#05080d]/95 via-[#05080d]/30 to-[#05080d]/10" />

      <div className="absolute bottom-0 left-0 w-full p-8">

        <span className="section-label">
          DIGITAL ASSET ECOSYSTEM
        </span>

        <div className="mt-7 grid grid-cols-2 gap-3">

          {[
            "Cryptocurrency",
            "Meme Coins",
            "Blockchain",
            "Mining Operations",
            "Digital Assets",
            "DeFi Markets",
          ].map((item) => (
            <div
              key={item}
              className="border border-white/15 bg-black/30 px-4 py-4 text-xs text-white/80 backdrop-blur-sm"
            >
              {item}
            </div>
          ))}

        </div>
      </div>

    </div>

  </div>
   </Reveal>
</section>

{/* REAL ASSETS */}
<section className="section-padding">
   <Reveal className="w-full">

  <div className="container-main">

    <div className="grid gap-14 lg:grid-cols-2 lg:items-center">

      <div className="relative min-h-[480px] overflow-hidden">

        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=85&w=1200&auto=format&fit=crop')",
          }}
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />

        <div className="absolute bottom-8 left-8">
          <p className="section-label">REAL-WORLD INVESTMENTS</p>
          <p className="serif mt-3 text-3xl">
            Tangible assets. Long-term perspective.
          </p>
        </div>

      </div>

      <div>

        <p className="section-label">REAL ESTATE & LAND BANKING</p>

        <h2 className="serif mt-7 text-4xl leading-tight sm:text-5xl">
          Investing beyond
          <br />
          financial <span className="italic text-[#c6a66b]">markets.</span>
        </h2>

        <p className="mt-7 text-sm leading-8 text-white/55">
          Real estate represents another dimension of the global
          investment landscape. Our areas of focus include property
          opportunities, strategic land acquisition and real
          estate development.
        </p>

        <div className="mt-9 space-y-5">

          {[
            ["01", "Residential Real Estate"],
            ["02", "Commercial Properties"],
            ["03", "Strategic Land Acquisition"],
            ["04", "Land Banking"],
            ["05", "Property Development"],
          ].map(([number, title]) => (
            <div
              key={number}
              className="flex items-center gap-5 border-b border-white/10 pb-5"
            >
              <span className="text-xs text-[#c6a66b]">
                {number}
              </span>

              <span className="text-sm text-white/80">
                {title}
              </span>

              <ArrowRight
                size={15}
                className="ml-auto text-white/30"
              />
            </div>
          ))}

        </div>

        <Link
          href="/real-estate"
          className="btn btn-primary mt-9"
        >
          EXPLORE REAL ESTATE
          <ArrowRight size={15} />
        </Link>

      </div>

    </div>

  </div>
 </Reveal>
</section>

      {/* APPROACH */}
      <section id="approach" className="section-padding">
         <Reveal className="w-full">
        <div className="container-main">
          <div className="max-w-2xl">
            <p className="section-label">OUR PHILOSOPHY</p>

            <h2 className="serif mt-6 text-4xl leading-tight sm:text-5xl">
              Built around a
              <br />
              <span className="italic text-[#c6a66b]">
                disciplined perspective.
              </span>
            </h2>
          </div>

          <div className="mt-16 grid gap-12 md:grid-cols-3">
            <div>
              <Globe2 className="text-[#c6a66b]" size={29} />
              <h3 className="mt-7 text-lg font-medium">Global Perspective</h3>
              <p className="mt-4 text-sm leading-7 text-white/50">
                Exploring investment opportunities across international
                markets and multiple asset classes.
              </p>
            </div>

            <div>
              <ShieldCheck className="text-[#c6a66b]" size={29} />
              <h3 className="mt-7 text-lg font-medium">Risk Awareness</h3>
              <p className="mt-4 text-sm leading-7 text-white/50">
                Recognising market uncertainty and incorporating risk
                considerations into investment research.
              </p>
            </div>

            <div>
              <ChartNoAxesCombined className="text-[#c6a66b]" size={29} />
              <h3 className="mt-7 text-lg font-medium">Strategic Thinking</h3>
              <p className="mt-4 text-sm leading-7 text-white/50">
                Applying research and analytical thinking to evaluate
                evolving financial and alternative markets.
              </p>
            </div>
          </div>
        </div>
      </Reveal>
      </section>

      {/* CONTACT CTA */}
      <section id="contact" className="border-y border-white/10 bg-[#101827] py-24">
      <Reveal className="w-full">
        <div className="container-main text-center">
          <p className="section-label">VANTORA CAPITAL</p>

          <h2 className="serif mt-7 text-4xl sm:text-6xl">
            Explore a wider world
            <br />
            of <span className="italic text-[#c6a66b]">opportunity.</span>
          </h2>

         

          <Link
            href="/contact"
            className="btn btn-primary mt-10"
          >
            CONTACT VANTORA
            <ArrowRight size={15} />
          </Link>
        </div>
         </Reveal>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/[0.08] bg-[#060a12]">
       <Reveal className="w-full">
        <div className="container-main pt-16 pb-10 md:pt-20">
          <div className="grid gap-12 border-b border-white/[0.08] pb-14 md:grid-cols-[1.5fr_1fr_1fr] md:gap-16">
            
            {/* BRAND */}
      <div className="max-w-sm">
        <Link href="/" className="inline-flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center border border-[#c6a66b]/60 transition duration-300 hover:border-[#c6a66b] hover:bg-[#c6a66b]/10">
            <span className="serif text-2xl text-[#c6a66b]">V</span>
          </div>

          <div>
            <p className="text-[17px] font-semibold tracking-[3px] text-white">
              VANTORA
            </p>
            <p className="mt-0.5 text-[9px] tracking-[5px] text-[#c6a66b]">
              CAPITAL             
            </p>
          </div>
        </Link>

          <div className="mt-7 h-px w-12 bg-[#c6a66b]" />

          <p className="mt-5 text-sm leading-7 text-white/45">
            A global   perspective on investment, markets, and long-term opportunities.
          </p>
        </div>

            {/* NAVIGATION */}
            <div>
              <p className="mb-6 text-[10px] font-semibold uppercase tracking-[2.5px] text-[#c6a66b]">
                Explore
              </p>

              <div className="flex flex-col gap-4 text-sm text-white/50">
                <Link href="/about" className="transition-colors duration-300 hover:text-white">
                  About Vantora
                </Link>
                <Link href="/strategies" className="transition-colors duration-300 hover:text-white">
                  Strategies
                </Link>
                <Link href="/markets" className="transition-colors duration-300 hover:text-white">
                  Markets
                </Link>
                <Link href="/insights" className="transition-colors duration-300 hover:text-white">
                  Insights
                </Link>
              </div>
            </div>

            {/* CONTACT */}
            <div>
              <p className="mb-6 text-[10px] font-semibold uppercase tracking-[2.5px] text-[#c6a66b]">
                Connect
              </p>

              <div className="flex flex-col gap-4 text-sm text-white/50">
                <Link href="/contact" className="transition-colors duration-300 hover:text-white">
                  Contact
                </Link>
                <Link href="/login" className="transition-colors duration-300 hover:text-white">
                  Client Access
                </Link>
              </div>

              <p className="mt-8 text-xs leading-6 text-white/30">
                For general enquiries and further information, please get in touch.
              </p>
            </div>
          </div>

          {/* BOTTOM BAR */}
          <div className="flex flex-col justify-between gap-4 pt-7 text-[10px] tracking-wide text-white/30 sm:flex-row sm:items-center">
            <p>© 2026 Vantora Capital. All rights reserved.</p>

            <p className="uppercase tracking-[1.5px]">
              Built on discipline. Guided by perspective.
            </p>
          </div>
        </div>
         </Reveal>
      </footer>
    </main>
  );
}