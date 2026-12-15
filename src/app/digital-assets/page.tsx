import Link from "next/link";
import {
  ArrowRight,
  Bitcoin,
  Blocks,
  Cpu,
  Network,
  ShieldCheck,
} from "lucide-react";
import Navbar from "@/components/Navbar";

const digitalAreas = [
  {
    number: "01",
    title: "Cryptocurrency Markets",
    category: "DIGITAL CURRENCIES",
    description:
      "Exploring Bitcoin, Ethereum and other digital assets while examining market behaviour, adoption trends, liquidity and the evolving cryptocurrency ecosystem.",
    icon: Bitcoin,
  },
  {
    number: "02",
    title: "Decentralised Finance",
    category: "DEFI ECOSYSTEM",
    description:
      "Studying decentralised financial protocols, blockchain-based applications, digital lending structures and emerging financial infrastructure.",
    icon: Network,
  },
  {
    number: "03",
    title: "Blockchain Infrastructure",
    category: "DIGITAL INFRASTRUCTURE",
    description:
      "Examining blockchain networks, distributed ledger technology, network development and the infrastructure supporting decentralised systems.",
    icon: Blocks,
  },
  {
    number: "04",
    title: "Cryptocurrency Mining",
    category: "COMPUTATIONAL INFRASTRUCTURE",
    description:
      "Exploring cryptocurrency mining operations, computational infrastructure, energy requirements and the economics of blockchain network participation.",
    icon: Cpu,
  },
  {
    number: "05",
    title: "Emerging Technologies",
    category: "DIGITAL INNOVATION",
    description:
      "Following developments in tokenisation, digital ownership, Web3 applications and other technologies shaping the future of digital finance.",
    icon: ShieldCheck,
  },
];

export default function DigitalAssetsPage() {
  return (
    <main className="min-h-screen bg-[#080d16] text-white">
      <Navbar />

      {/* HERO */}
      <section className="relative flex min-h-[650px] items-center overflow-hidden border-b border-white/[0.06]">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "linear-gradient(90deg, rgba(5,10,18,0.97) 0%, rgba(5,10,18,0.86) 55%, rgba(5,10,18,0.45) 100%), url('https://images.unsplash.com/photo-1639762681485-074b7f938ba0?q=85&w=2200&auto=format&fit=crop')",
          }}
        />

        <div className="absolute inset-0 bg-gradient-to-t from-[#080d16] via-transparent to-[#080d16]/30" />

        <div className="container-main relative z-10 py-40">
          <div className="max-w-3xl">
            <div className="mb-8 flex items-center gap-4">
              <span className="h-px w-12 bg-[#c6a66b]" />
              <p className="section-label">DIGITAL ASSETS & BLOCKCHAIN</p>
            </div>

            <h1 className="serif text-5xl leading-[1.15] sm:text-6xl lg:text-7xl">
              Exploring the
              <br />
              <span className="italic text-[#c6a66b]">
                digital frontier.
              </span>
            </h1>

            <p className="mt-8 max-w-xl text-sm leading-8 text-white/60 sm:text-base">
              Examining the evolving relationship between digital
              assets, blockchain infrastructure and the next
              generation of financial technology.
            </p>

            <Link
              href="#digital-universe"
              className="btn btn-primary mt-10"
            >
              EXPLORE DIGITAL ASSETS
              <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="section-padding">
        <div className="container-main grid gap-14 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="section-label">THE DIGITAL ECONOMY</p>

            <h2 className="serif mt-7 text-4xl leading-tight sm:text-5xl">
              Technology is
              <br />
              reshaping <span className="italic text-[#c6a66b]">finance.</span>
            </h2>
          </div>

          <div>
            <p className="text-sm leading-8 text-white/55">
              Digital assets and blockchain technology have
              introduced new ways of representing value,
              transferring information and coordinating
              financial activity.
            </p>

            <p className="mt-5 text-sm leading-8 text-white/55">
              From cryptocurrency markets to decentralised
              applications, this developing ecosystem presents
              complex technological, economic and regulatory
              considerations.
            </p>
          </div>
        </div>
      </section>

      {/* DIGITAL AREAS */}
      <section
        id="digital-universe"
        className="section-padding border-y border-white/[0.06] bg-[#0c1421]"
      >
        <div className="container-main">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <div>
              <p className="section-label">AREAS OF FOCUS</p>

              <h2 className="serif mt-6 text-4xl sm:text-5xl">
                The digital asset
                <br />
                <span className="italic text-[#c6a66b]">
                  ecosystem.
                </span>
              </h2>
            </div>

            <p className="max-w-[390px] text-sm leading-7 text-white/50">
              Exploring the technologies, infrastructure
              and market developments contributing to
              the evolution of digital finance.
            </p>
          </div>

          <div className="mt-16 grid gap-px bg-white/10 sm:grid-cols-2">
            {digitalAreas.map((area) => {
              const Icon = area.icon;

              return (
                <div
                  key={area.number}
                  className="group bg-[#0c1421] p-8 transition-colors duration-500 hover:bg-[#131f30] sm:p-11"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs tracking-[2px] text-[#c6a66b]">
                      {area.number}
                    </span>

                    <Icon
                      size={23}
                      className="text-white/35 transition-colors duration-300 group-hover:text-[#c6a66b]"
                    />
                  </div>

                  <p className="mt-10 text-[10px] font-semibold tracking-[2px] text-[#c6a66b]/70">
                    {area.category}
                  </p>

                  <h3 className="serif mt-4 text-3xl transition-colors duration-300 group-hover:text-[#c6a66b]">
                    {area.title}
                  </h3>

                  <p className="mt-5 max-w-[420px] text-sm leading-7 text-white/50">
                    {area.description}
                  </p>

                  <span className="mt-8 block h-px w-10 bg-[#c6a66b] transition-all duration-500 group-hover:w-20" />
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* TECHNOLOGY */}
      <section className="section-padding">
        <div className="container-main grid gap-14 lg:grid-cols-2 lg:items-center">
          <div className="relative min-h-[450px] overflow-hidden border border-white/10">
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{
                backgroundImage:
                  "url('https://images.unsplash.com/photo-1635070041078-e363dbe005cb?q=85&w=1200&auto=format&fit=crop')",
              }}
            />

            <div className="absolute inset-0 bg-gradient-to-t from-[#05080d]/90 via-[#05080d]/25 to-transparent" />

            <div className="absolute bottom-8 left-8">
              <p className="section-label">BLOCKCHAIN INFRASTRUCTURE</p>

              <h3 className="serif mt-3 text-3xl">
                Infrastructure behind innovation.
              </h3>
            </div>
          </div>

          <div>
            <p className="section-label">BEYOND DIGITAL CURRENCIES</p>

            <h2 className="serif mt-7 text-4xl leading-tight sm:text-5xl">
              Understanding
              <br />
              the <span className="italic text-[#c6a66b]">technology.</span>
            </h2>

            <p className="mt-7 text-sm leading-8 text-white/55">
              The digital asset landscape extends beyond
              cryptocurrency prices. Its underlying
              infrastructure, security models, consensus
              mechanisms and applications are equally
              important to understanding its development.
            </p>

            <div className="mt-9 space-y-5">
              {[
                ["01", "Distributed ledger technology"],
                ["02", "Blockchain network architecture"],
                ["03", "Digital asset security"],
                ["04", "Tokenisation and digital ownership"],
                ["05", "Decentralised applications"],
              ].map(([number, title]) => (
                <div
                  key={number}
                  className="flex items-center gap-5 border-b border-white/10 pb-5"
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
        </div>
      </section>

      {/* RISK AND REGULATION */}
      <section className="border-y border-white/10 bg-[#101827] py-20">
        <div className="container-main grid gap-8 md:grid-cols-[1fr_2fr] md:items-start">
          <div>
            <p className="section-label">RISK & REGULATION</p>

            <h2 className="serif mt-6 text-3xl sm:text-4xl">
              Innovation requires
              <br />
              <span className="italic text-[#c6a66b]">
                awareness.
              </span>
            </h2>
          </div>

          <div>
            <p className="text-sm leading-8 text-white/55">
              Digital asset markets can involve significant
              volatility, technological vulnerabilities,
              liquidity constraints and regulatory uncertainty.
              Understanding these risks is essential when
              evaluating developments in this space.
            </p>

            <p className="mt-5 text-sm leading-8 text-white/55">
              Vantora Capital's perspective recognises the
              importance of research, risk awareness and
              evolving regulatory frameworks when examining
              digital asset markets.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding">
        <div className="container-main text-center">
          <p className="section-label">VANTORA CAPITAL</p>

          <h2 className="serif mt-7 text-4xl sm:text-5xl">
            Explore the wider
            <br />
            <span className="italic text-[#c6a66b]">
              investment landscape.
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-lg text-sm leading-7 text-white/50">
            Discover the broader range of asset classes
            and market perspectives within Vantora Capital.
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

            <Link href="/markets" className="hover:text-[#c6a66b]">
              Markets
            </Link>

            <Link href="/real-estate" className="hover:text-[#c6a66b]">
              Real Estate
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