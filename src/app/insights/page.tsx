import Link from "next/link";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import {
  ArrowRight,
  BookOpen,
  Globe2,
  TrendingUp,
  Building2,
  Cpu,
} from "lucide-react";

const insights = [
  {
    number: "01",
    category: "MARKET PERSPECTIVES",
    title: "Understanding Global Market Dynamics",
    description:
      "Explore the economic forces, market structures and developments that influence investment environments across the world.",
    icon: TrendingUp,
  },
  {
    number: "02",
    category: "GLOBAL ECONOMY",
    title: "The Forces Shaping the Global Economy",
    description:
      "Examine monetary policy, international trade, inflation and other factors influencing economic conditions.",
    icon: Globe2,
  },
  {
    number: "03",
    category: "REAL ASSETS",
    title: "Understanding Real Estate as an Asset Class",
    description:
      "Explore property markets, valuation principles, income potential and the considerations behind real asset allocation.",
    icon: Building2,
  },
  {
    number: "04",
    category: "DIGITAL FINANCE",
    title: "The Evolution of Digital Financial Infrastructure",
    description:
      "Discover the technologies and financial systems influencing the development of digital asset markets.",
    icon: Cpu,
  },
];

export default function InsightsPage() {
  return (
    <main className="min-h-screen bg-[#080d16] text-white">
      <Navbar />

      {/* HERO */}
      <section className="relative flex min-h-[620px] items-center overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab"
            alt="Modern global financial district"
            fill
            priority
            className="object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-[#080d16]/75" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#080d16] via-[#080d16]/85 to-[#080d16]/35" />
        </div>

        <div className="container-main relative z-10 py-32">
          <p className="section-label">KNOWLEDGE & PERSPECTIVES</p>

          <h1 className="serif mt-8 max-w-4xl text-5xl leading-[1.12] sm:text-6xl lg:text-7xl">
            Ideas that shape
            <br />
            <span className="text-[#c6a66b]">investment thinking.</span>
          </h1>

          <p className="mt-8 max-w-2xl text-sm leading-8 text-white/60 sm:text-base">
            Explore perspectives on global markets, economic developments,
            real assets and the evolving financial landscape.
          </p>

          <Link href="#perspectives" className="btn btn-primary mt-10">
            EXPLORE PERSPECTIVES
            <ArrowRight size={15} />
          </Link>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="section-padding">
        <div className="container-main grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
          <div>
            <p className="section-label">OUR EDITORIAL FOCUS</p>
            <h2 className="serif mt-6 text-4xl leading-tight sm:text-5xl">
              A broader view of
              <span className="text-[#c6a66b]"> changing markets.</span>
            </h2>
          </div>

          <p className="max-w-2xl text-sm leading-8 text-white/55">
            Financial markets are influenced by interconnected economic,
            political, technological and structural developments. Our
            editorial focus is designed to examine these themes and make
            complex financial topics easier to understand.
          </p>
        </div>
      </section>

      {/* INSIGHT CATEGORIES */}
      <section
        id="perspectives"
        className="section-padding border-y border-white/[0.07] bg-[#0b1320]"
      >
        <div className="container-main">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <p className="section-label">AREAS OF INTEREST</p>
              <h2 className="serif mt-5 text-4xl sm:text-5xl">
                Perspectives & Research
              </h2>
            </div>

            <p className="max-w-md text-sm leading-7 text-white/45">
              Explore the subjects that inform our broader understanding of
              investment environments.
            </p>
          </div>

          <div className="mt-16 grid gap-px bg-white/[0.08] md:grid-cols-2">
            {insights.map((item) => {
              const Icon = item.icon;

              return (
                <article
                  key={item.number}
                  className="group bg-[#0b1320] p-8 transition-colors duration-300 hover:bg-[#111d2d] sm:p-11"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs tracking-[3px] text-[#c6a66b]">
                      {item.number}
                    </span>

                    <Icon
                      size={24}
                      strokeWidth={1.2}
                      className="text-[#c6a66b] transition-transform duration-300 group-hover:scale-110"
                    />
                  </div>

                  <p className="mt-12 text-[10px] font-semibold tracking-[2.5px] text-[#c6a66b]">
                    {item.category}
                  </p>

                  <h3 className="serif mt-5 max-w-md text-2xl leading-snug transition-colors duration-300 group-hover:text-[#c6a66b] sm:text-3xl">
                    {item.title}
                  </h3>

                  <p className="mt-5 max-w-md text-sm leading-7 text-white/50">
                    {item.description}
                  </p>

                  <div className="mt-9 flex items-center gap-3 text-[10px] font-semibold tracking-[2px] text-white/35">
                    <BookOpen size={14} />
                    EDITORIAL TOPIC
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* EDITORIAL STATUS */}
      <section className="section-padding">
        <div className="container-main">
          <div className="relative overflow-hidden border border-white/[0.08] bg-[#101827] px-8 py-16 text-center sm:px-16 sm:py-20">
            <div className="absolute left-1/2 top-0 h-px w-40 -translate-x-1/2 bg-[#c6a66b]" />

            <p className="section-label">THE VANTORA JOURNAL</p>

            <h2 className="serif mx-auto mt-6 max-w-2xl text-4xl leading-tight sm:text-5xl">
              Thoughtful perspectives.
              <span className="text-[#c6a66b]"> In development.</span>
            </h2>

            <p className="mx-auto mt-7 max-w-xl text-sm leading-8 text-white/50">
              Our editorial publication is currently being developed.
              Original articles and research commentary will be introduced
              as they become available.
            </p>

            <Link href="/contact" className="btn btn-secondary mt-10">
              CONTACT VANTORA
              <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/[0.08]">
        <div className="container-main flex flex-col justify-between gap-5 py-10 sm:flex-row sm:items-center">
          <Link
            href="/"
            className="serif text-2xl font-semibold tracking-wide"
          >
            VANTORA<span className="text-[#c6a66b]">.</span>
          </Link>

          <div className="flex flex-wrap gap-6 text-[10px] tracking-[1.5px] text-white/45">
            <Link href="/about" className="transition-colors hover:text-[#c6a66b]">
              ABOUT
            </Link>
            <Link href="/strategies" className="transition-colors hover:text-[#c6a66b]">
              STRATEGIES
            </Link>
            <Link href="/contact" className="transition-colors hover:text-[#c6a66b]">
              CONTACT
            </Link>
          </div>
        </div>

        <div className="container-main space-y-5 border-t border-white/[0.06] py-7 text-[10px] leading-6 text-white/30">
          <div className="flex flex-col justify-between gap-3 sm:flex-row">
            <p>© 2026 Vantora Capital. All rights reserved.</p>
            <p>Investment involves risk, including possible loss of capital.</p>
          </div>

         
        </div>
      </footer>
    </main>
  );
}