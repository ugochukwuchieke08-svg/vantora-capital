import Link from "next/link";
import Navbar from "@/components/Navbar";
import {
  ArrowRight,
  ShieldCheck,
  Globe2,
  Scale,
  Target,
  ChartNoAxesCombined,
  Compass,
  Landmark,
} from "lucide-react";

const principles = [
  {
    number: "01",
    title: "Discipline",
    description:
      "A structured approach to evaluating opportunities, managing uncertainty and maintaining consistency in decision-making.",
    icon: Target,
  },
  {
    number: "02",
    title: "Risk Awareness",
    description:
      "Recognising that every investment opportunity involves uncertainty and that understanding risk is fundamental to sound investment thinking.",
    icon: ShieldCheck,
  },
  {
    number: "03",
    title: "Transparency",
    description:
      "Clear communication, responsible representation and an emphasis on accountability.",
    icon: Scale,
  },
  {
    number: "04",
    title: "Global Perspective",
    description:
      "Looking beyond individual markets to understand international developments, economic trends and interconnected opportunities.",
    icon: Globe2,
  },
];

const philosophy = [
  {
    title: "Research",
    description:
      "Understanding market developments through informed analysis and continuous learning.",
    icon: ChartNoAxesCombined,
  },
  {
    title: "Risk Awareness",
    description:
      "Recognising uncertainty and considering potential downside alongside opportunity.",
    icon: ShieldCheck,
  },
  {
    title: "Long-Term Thinking",
    description:
      "Maintaining a broader perspective when examining financial markets and economic developments.",
    icon: Compass,
  },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#080d16] text-white">
      <Navbar />

      {/* HERO */}
      <section className="relative flex min-h-[680px] items-center overflow-hidden border-b border-white/[0.07]">
        <div className="absolute inset-0">
          <div className="absolute right-[-10%] top-[-20%] h-[650px] w-[650px] rounded-full bg-[#c6a66b]/[0.07] blur-[130px]" />
          <div className="absolute bottom-[-35%] left-[20%] h-[500px] w-[500px] rounded-full bg-blue-900/[0.10] blur-[130px]" />
          <div className="absolute inset-0 bg-[linear-gradient(115deg,#080d16_10%,rgba(8,13,22,0.94)_55%,rgba(8,13,22,0.65)_100%)]" />
          <div className="absolute inset-0 opacity-[0.035] [background-image:linear-gradient(rgba(255,255,255,0.3)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.3)_1px,transparent_1px)] [background-size:80px_80px]" />
        </div>

        <div className="container-main relative z-10 py-36">
          <div className="max-w-5xl">
            <div className="flex items-center gap-4">
              <span className="h-px w-10 bg-[#c6a66b]" />
              <p className="section-label">ABOUT VANTORA CAPITAL</p>
            </div>

            <h1 className="serif mt-9 max-w-5xl text-5xl leading-[1.12] sm:text-6xl lg:text-8xl">
              A broader vision.
              <br />
              <span className="text-[#c6a66b]">
                A global perspective.
              </span>
            </h1>

            <p className="mt-9 max-w-2xl text-sm leading-8 text-white/55 sm:text-base">
              Vantora Capital represents a forward-looking perspective on
              global investment markets, strategic thinking and the evolving
              landscape of financial opportunities.
            </p>

            <div className="mt-12 flex flex-wrap items-center gap-6">
              <Link href="/strategies" className="btn btn-primary group">
                EXPLORE OUR STRATEGIES
                <ArrowRight
                  size={15}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>

              <Link href="/contact" className="btn btn-secondary">
                GET IN TOUCH
              </Link>
            </div>
          </div>

          <div className="mt-24 flex items-center justify-between border-t border-white/[0.10] pt-7">
            <span className="text-[9px] tracking-[2.5px] text-white/35">
              CORPORATE IDENTITY
            </span>
            <span className="text-[9px] tracking-[2.5px] text-white/35">
              ESTABLISHED AROUND A GLOBAL VISION
            </span>
          </div>
        </div>
      </section>

      {/* WHO WE ARE */}
      <section className="section-padding">
        <div className="container-main grid gap-16 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <p className="section-label">WHO WE ARE</p>

            <h2 className="serif mt-7 text-4xl leading-[1.2] sm:text-5xl lg:text-6xl">
              Thinking beyond
              <span className="text-[#c6a66b]">
                {" "}conventional boundaries.
              </span>
            </h2>

            <div className="mt-9 h-px w-20 bg-[#c6a66b]" />
          </div>

          <div className="space-y-7">
            <p className="text-sm leading-8 text-white/60 sm:text-base">
              Vantora Capital is built around a broad perspective of the
              global investment landscape. Our vision encompasses traditional
              financial markets, emerging asset classes and opportunities
              shaped by technological and economic change.
            </p>

            <p className="text-sm leading-8 text-white/45">
              We believe meaningful investment decisions begin with research,
              an understanding of risk and a disciplined evaluation of market
              conditions.
            </p>

            <div className="flex items-center gap-4 border-t border-white/[0.08] pt-7">
              <div className="flex h-12 w-12 items-center justify-center border border-[#c6a66b]/30">
                <Landmark
                  size={21}
                  strokeWidth={1.2}
                  className="text-[#c6a66b]"
                />
              </div>

              <div>
                <p className="text-xs font-semibold tracking-[1.5px]">
                  INSTITUTIONAL THINKING
                </p>
                <p className="mt-2 text-xs text-white/40">
                  Guided by perspective, discipline and responsibility.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PHILOSOPHY */}
      <section className="relative overflow-hidden border-y border-white/[0.07] bg-[#0d1522] py-28">
        <div className="absolute right-0 top-0 h-full w-1/2 bg-[radial-gradient(ellipse_at_center,rgba(198,166,107,0.06),transparent_65%)]" />

        <div className="container-main relative">
          <div className="max-w-3xl">
            <p className="section-label">OUR PHILOSOPHY</p>

            <h2 className="serif mt-7 text-4xl leading-tight sm:text-5xl lg:text-6xl">
              Perspective before
              <span className="text-[#c6a66b]"> opportunity.</span>
            </h2>

            <p className="mt-8 max-w-2xl text-sm leading-8 text-white/50">
              Financial markets are constantly evolving. Our philosophy
              centres on understanding the forces behind those changes,
              evaluating opportunities objectively and recognising the
              importance of risk in every investment decision.
            </p>
          </div>

          <div className="mt-20 grid gap-10 md:grid-cols-3">
            {philosophy.map((item, index) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="border-t border-[#c6a66b]/50 pt-8"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs tracking-[2px] text-[#c6a66b]">
                      0{index + 1}
                    </span>
                    <Icon
                      size={25}
                      strokeWidth={1.2}
                      className="text-[#c6a66b]"
                    />
                  </div>

                  <h3 className="serif mt-9 text-2xl sm:text-3xl">
                    {item.title}
                  </h3>

                  <p className="mt-5 max-w-sm text-sm leading-7 text-white/45">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* PRINCIPLES */}
      <section className="section-padding">
        <div className="container-main">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="section-label">WHAT GUIDES US</p>

              <h2 className="serif mt-6 text-4xl leading-tight sm:text-5xl">
                Our guiding principles
              </h2>
            </div>

            <p className="max-w-md text-sm leading-7 text-white/45">
              The principles behind our perspective on markets, opportunity
              and responsible investment thinking.
            </p>
          </div>

          <div className="mt-16 grid gap-px bg-white/[0.08] md:grid-cols-2">
            {principles.map((principle) => {
              const Icon = principle.icon;

              return (
                <article
                  key={principle.number}
                  className="group bg-[#0b1320] p-9 transition-colors duration-500 hover:bg-[#111d2c] sm:p-12"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs tracking-[3px] text-[#c6a66b]">
                      {principle.number}
                    </span>

                    <Icon
                      size={27}
                      strokeWidth={1.2}
                      className="text-[#c6a66b] transition-transform duration-300 group-hover:scale-110"
                    />
                  </div>

                  <h3 className="serif mt-12 text-3xl transition-colors duration-300 group-hover:text-[#c6a66b]">
                    {principle.title}
                  </h3>

                  <p className="mt-5 max-w-md text-sm leading-7 text-white/45">
                    {principle.description}
                  </p>

                  <div className="mt-9 h-px w-10 bg-[#c6a66b]/50 transition-all duration-500 group-hover:w-20 group-hover:bg-[#c6a66b]" />
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* GLOBAL PERSPECTIVE */}
      <section className="relative overflow-hidden border-y border-white/[0.07] bg-[#0d1522] py-28">
        <div className="absolute -left-40 top-0 h-[500px] w-[500px] rounded-full bg-blue-900/[0.08] blur-[130px]" />

        <div className="container-main relative grid gap-14 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="section-label">A GLOBAL PERSPECTIVE</p>

            <h2 className="serif mt-7 text-4xl leading-tight sm:text-5xl lg:text-6xl">
              Connected to an
              <span className="text-[#c6a66b]"> evolving world.</span>
            </h2>
          </div>

          <div>
            <p className="text-sm leading-8 text-white/55 sm:text-base">
              Investment markets do not operate in isolation. Global
              economic conditions, technological developments, monetary
              policy and geopolitical changes all influence the financial
              landscape.
            </p>

            <p className="mt-7 text-sm leading-8 text-white/45">
              Our perspective considers these interconnected forces when
              examining opportunities across international markets and
              different asset classes.
            </p>

            <Link
              href="/markets"
              className="btn btn-text group mt-9"
            >
              EXPLORE GLOBAL MARKETS
              <ArrowRight
                size={15}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding">
        <div className="container-main">
          <div className="relative overflow-hidden border border-[#c6a66b]/20 bg-[#101827] px-8 py-20 text-center sm:px-16">
            <div className="absolute left-1/2 top-0 h-px w-40 -translate-x-1/2 bg-[#c6a66b]" />

            <div className="absolute -right-24 -top-32 h-80 w-80 rounded-full bg-[#c6a66b]/[0.06] blur-[90px]" />

            <div className="relative">
              <p className="section-label">VANTORA CAPITAL</p>

              <h2 className="serif mx-auto mt-7 max-w-4xl text-4xl leading-tight sm:text-5xl lg:text-6xl">
                A broader vision.
                <br />
                <span className="text-[#c6a66b]">
                  A disciplined perspective.
                </span>
              </h2>

              <p className="mx-auto mt-7 max-w-xl text-sm leading-8 text-white/45">
                Explore the investment areas and principles that shape the
                Vantora Capital vision.
              </p>

              <div className="mt-10 flex flex-wrap justify-center gap-4">
                <Link href="/strategies" className="btn btn-primary group">
                  EXPLORE OUR STRATEGIES
                  <ArrowRight
                    size={15}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </Link>

                <Link href="/contact" className="btn btn-secondary">
                  CONTACT VANTORA
                </Link>
              </div>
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

          <div className="flex flex-wrap gap-x-7 gap-y-4 text-[10px] tracking-[1.5px] text-white/45">
            <Link href="/about" className="transition-colors hover:text-[#c6a66b]">
              ABOUT
            </Link>
            <Link href="/strategies" className="transition-colors hover:text-[#c6a66b]">
              STRATEGIES
            </Link>
            <Link href="/markets" className="transition-colors hover:text-[#c6a66b]">
              MARKETS
            </Link>
            <Link href="/insights" className="transition-colors hover:text-[#c6a66b]">
              INSIGHTS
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