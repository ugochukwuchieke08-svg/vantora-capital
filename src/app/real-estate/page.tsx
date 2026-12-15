import Link from "next/link";
import {
  ArrowRight,
  Building2,
  House,
  MapPinned,
  Trees,
  Landmark,
} from "lucide-react";
import Navbar from "@/components/Navbar";

const propertyAreas = [
  {
    number: "01",
    title: "Residential Real Estate",
    category: "RESIDENTIAL PROPERTY",
    description:
      "Exploring residential property across different markets, from individual homes and apartments to larger residential developments.",
    icon: House,
  },
  {
    number: "02",
    title: "Commercial Properties",
    category: "COMMERCIAL REAL ESTATE",
    description:
      "Examining commercial property categories, including office spaces, retail developments, industrial facilities and mixed-use projects.",
    icon: Building2,
  },
  {
    number: "03",
    title: "Strategic Land Acquisition",
    category: "LAND INVESTMENTS",
    description:
      "Studying land opportunities through location analysis, infrastructure considerations, development potential and long-term market outlook.",
    icon: MapPinned,
  },
  {
    number: "04",
    title: "Land Banking",
    category: "LONG-TERM LAND STRATEGY",
    description:
      "Exploring the concept of acquiring and holding strategically located land with consideration for future development and changing land-use patterns.",
    icon: Trees,
  },
  {
    number: "05",
    title: "Property Development",
    category: "REAL ASSET DEVELOPMENT",
    description:
      "Examining property development opportunities, project feasibility, construction considerations and the factors that influence real estate value.",
    icon: Landmark,
  },
];

export default function RealEstatePage() {
  return (
    <main className="min-h-screen bg-[#080d16] text-white">
      <Navbar />

      {/* HERO */}
      <section className="relative flex min-h-[650px] items-center overflow-hidden border-b border-white/[0.06]">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "linear-gradient(90deg, rgba(5,10,18,0.96) 0%, rgba(5,10,18,0.82) 55%, rgba(5,10,18,0.42) 100%), url('https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=85&w=2200&auto=format&fit=crop')",
          }}
        />

        <div className="absolute inset-0 bg-gradient-to-t from-[#080d16] via-transparent to-[#080d16]/30" />

        <div className="container-main relative z-10 py-40">
          <div className="max-w-3xl">
            <div className="mb-8 flex items-center gap-4">
              <span className="h-px w-12 bg-[#c6a66b]" />
              <p className="section-label">REAL ASSETS & PROPERTY</p>
            </div>

            <h1 className="serif text-5xl leading-[1.15] sm:text-6xl lg:text-7xl">
              A tangible
              <br />
              <span className="italic text-[#c6a66b]">
                perspective on value.
              </span>
            </h1>

            <p className="mt-8 max-w-xl text-sm leading-8 text-white/60 sm:text-base">
              Exploring real estate and land opportunities
              through location analysis, development potential
              and a long-term perspective on tangible assets.
            </p>

            <Link
              href="#property-universe"
              className="btn btn-primary mt-10"
            >
              EXPLORE REAL ASSETS
              <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="section-padding">
        <div className="container-main grid gap-14 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="section-label">THE REAL ASSET PERSPECTIVE</p>

            <h2 className="serif mt-7 text-4xl leading-tight sm:text-5xl">
              Beyond the
              <br />
              <span className="italic text-[#c6a66b]">
                financial markets.
              </span>
            </h2>
          </div>

          <div>
            <p className="text-sm leading-8 text-white/55">
              Real estate occupies a distinctive position within
              the global asset landscape. Location, infrastructure,
              economic development and demographic changes can
              all influence property markets.
            </p>

            <p className="mt-5 text-sm leading-8 text-white/55">
              Vantora Capital's real asset perspective explores
              property and land opportunities with attention to
              fundamentals, development potential and the
              complexities of real estate markets.
            </p>
          </div>
        </div>
      </section>

      {/* PROPERTY AREAS */}
      <section
        id="property-universe"
        className="section-padding border-y border-white/[0.06] bg-[#0c1421]"
      >
        <div className="container-main">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <div>
              <p className="section-label">AREAS OF FOCUS</p>

              <h2 className="serif mt-6 text-4xl sm:text-5xl">
                The real estate
                <br />
                <span className="italic text-[#c6a66b]">
                  landscape.
                </span>
              </h2>
            </div>

            <p className="max-w-[390px] text-sm leading-7 text-white/50">
              Exploring different segments of the property
              market, from residential assets to strategic
              land and development opportunities.
            </p>
          </div>

          <div className="mt-16 grid gap-px bg-white/10 sm:grid-cols-2">
            {propertyAreas.map((area) => {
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

      {/* REAL ESTATE CONSIDERATIONS */}
      <section className="section-padding">
        <div className="container-main grid gap-14 lg:grid-cols-2 lg:items-center">
          <div className="relative min-h-[430px] overflow-hidden border border-white/10">
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{
                backgroundImage:
                  "url('https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=85&w=1200&auto=format&fit=crop')",
              }}
            />

            <div className="absolute inset-0 bg-gradient-to-t from-[#05080d]/90 via-transparent to-[#05080d]/10" />

            <div className="absolute bottom-8 left-8">
              <p className="section-label">PROPERTY & DEVELOPMENT</p>

              <h3 className="serif mt-3 text-3xl">
                Location shapes potential.
              </h3>
            </div>
          </div>

          <div>
            <p className="section-label">A FUNDAMENTAL APPROACH</p>

            <h2 className="serif mt-7 text-4xl leading-tight sm:text-5xl">
              Understanding
              <br />
              <span className="italic text-[#c6a66b]">
                property value.
              </span>
            </h2>

            <p className="mt-7 text-sm leading-8 text-white/55">
              Real estate analysis involves evaluating more
              than the physical characteristics of a property.
              Its location, legal status, infrastructure,
              surrounding economy and development potential
              all matter.
            </p>

            <div className="mt-9 space-y-5">
              {[
                ["01", "Location and accessibility"],
                ["02", "Infrastructure and development"],
                ["03", "Legal and ownership considerations"],
                ["04", "Market demand and valuation"],
                ["05", "Long-term property outlook"],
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

      {/* CTA */}
      <section className="border-y border-white/10 bg-[#101827] py-24">
        <div className="container-main text-center">
          <p className="section-label">VANTORA CAPITAL</p>

          <h2 className="serif mt-7 text-4xl sm:text-5xl">
            Explore a broader
            <br />
            <span className="italic text-[#c6a66b]">
              investment perspective.
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-lg text-sm leading-7 text-white/50">
            Discover the wider range of markets and asset
            classes within Vantora Capital's areas of focus.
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