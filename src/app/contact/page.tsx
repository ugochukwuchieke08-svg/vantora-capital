import {
  Mail,
  Globe2,
  ArrowRight,
  Building2,
  MessageSquare,
} from "lucide-react";
import Navbar from "@/components/Navbar";

const contactEmail = "info@vantoracapital.com";

const contactDetails = [
  {
    title: "General Enquiries",
    description: "For general questions and information about Vantora Capital.",
    icon: Mail,
    label: "GENERAL CORRESPONDENCE",
    subject: "General Enquiry",
  },
  {
    title: "Corporate Enquiries",
    description: "For institutional, corporate and strategic enquiries.",
    icon: Building2,
    label: "BUSINESS RELATIONS",
    subject: "Corporate Enquiry",
  },
  {
    title: "Media & Communications",
    description: "For media, press and communications-related enquiries.",
    icon: MessageSquare,
    label: "MEDIA RELATIONS",
    subject: "Media Enquiry",
  },
];

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-[#080d16] text-white">
      <Navbar />

      {/* HERO */}
      <section className="relative overflow-hidden border-b border-white/[0.08]">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(198,166,107,0.13),transparent_45%)]" />

        <div className="container-main relative pb-28 pt-44 md:pb-36">
          <p className="section-label">CONTACT VANTORA CAPITAL</p>

          <h1 className="serif mt-7 max-w-4xl text-5xl leading-[1.12] md:text-7xl">
            Conversations begin
            <span className="gold-text"> with perspective.</span>
          </h1>

          <p className="mt-8 max-w-2xl text-base leading-8 text-white/55 md:text-lg">
            We welcome enquiries relating to Vantora Capital,
            our corporate vision and areas of strategic focus.
          </p>

          <div className="mt-12 flex items-center gap-3 text-xs tracking-[2px] text-[#c6a66b]">
            <span className="h-px w-12 bg-[#c6a66b]" />
            CONNECT WITH US
          </div>
        </div>
      </section>

      {/* CONTACT INFORMATION */}
      <section className="section-padding">
        <div className="container-main">
          <div className="mb-16">
            <p className="section-label">GET IN TOUCH</p>

            <h2 className="serif mt-5 text-4xl md:text-5xl">
              How can we help?
            </h2>

            <p className="mt-5 max-w-xl text-sm leading-7 text-white/45">
              Select the appropriate enquiry category to help direct
              your correspondence.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {contactDetails.map((item) => {
              const Icon = item.icon;

              return (
                <a
                  key={item.title}
                  href={`mailto:${contactEmail}?subject=${encodeURIComponent(item.subject)}`}
                  className="group block border border-white/[0.08] bg-[#101827]/50 p-7 transition duration-300 hover:border-[#c6a66b]/40 hover:bg-[#101827]"
                >
                  <div className="flex items-start justify-between">
                    <Icon
                      size={27}
                      strokeWidth={1.2}
                      className="text-[#c6a66b]"
                    />

                    <ArrowRight
                      size={18}
                      className="text-white/30 transition duration-300 group-hover:translate-x-1 group-hover:text-[#c6a66b]"
                    />
                  </div>

                  <p className="mt-10 text-[10px] font-semibold tracking-[2px] text-white/35">
                    {item.label}
                  </p>

                  <h3 className="serif mt-3 text-2xl">
                    {item.title}
                  </h3>

                  <p className="mt-5 text-sm leading-7 text-white/50">
                    {item.description}
                  </p>

                  <div className="mt-7 border-t border-white/[0.08] pt-5">
                    <p className="text-[10px] tracking-[1.5px] text-white/35">
                      EMAIL ADDRESS
                    </p>

                    <p className="mt-2 break-all text-sm text-[#c6a66b] transition group-hover:text-[#d5b981]">
                      {contactEmail}
                    </p>
                  </div>
                </a>
              );
            })}
          </div>
        </div>
      </section>

            {/* CORPORATE OFFICE */}
      <section className="border-y border-white/[0.08] py-24">
        <div className="container-main grid gap-12 md:grid-cols-2 md:items-center">
          <div>
            <p className="section-label">CORPORATE HEADQUARTERS</p>

            <h2 className="serif mt-6 text-4xl leading-tight md:text-5xl">
              Our presence in
              <span className="gold-text"> Luxembourg.</span>
            </h2>

            <p className="mt-6 max-w-md text-sm leading-8 text-white/50">
              Vantora Capital's corporate headquarters is represented
              in Luxembourg, a leading international financial centre.
            </p>
          </div>

          <div className="border border-white/[0.08] bg-[#101827]/60 p-8 sm:p-10">
            <div className="flex items-center gap-3">
              <Building2
                size={25}
                strokeWidth={1.2}
                className="text-[#c6a66b]"
              />

              <p className="text-[10px] font-semibold tracking-[2px] text-[#c6a66b]">
                HEAD OFFICE
              </p>
            </div>

            <h3 className="serif mt-8 text-2xl">
              Vantora Capital
            </h3>

            <address className="mt-5 space-y-2 text-sm leading-7 not-italic text-white/55">
              <p>534 Rue de Neudorf,</p>
              <p>L-2220 Luxembourg.</p>
              <p>UTA Building,</p>
            </address>

            <div className="mt-8 border-t border-white/[0.08] pt-6">
              <p className="text-[10px] tracking-[2px] text-white/35">
                COUNTRY
              </p>
              <p className="mt-2 text-sm text-white/75">
                Luxembourg
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* GLOBAL PRESENCE */}
      <section className="border-y border-white/[0.08] bg-[#101827]/40 py-24">
        <div className="container-main grid gap-12 md:grid-cols-2 md:items-center">
          <div>
            <p className="section-label">GLOBAL PERSPECTIVE</p>

            <h2 className="serif mt-6 text-4xl leading-tight md:text-5xl">
              Looking beyond
              <span className="gold-text"> borders.</span>
            </h2>
          </div>

          <div>
            <Globe2
              size={35}
              strokeWidth={1.1}
              className="text-[#c6a66b]"
            />

            <p className="mt-7 text-sm leading-8 text-white/50">
              Vantora Capital maintains a global outlook, with an
              interest in international financial markets and the
              opportunities shaping the global economy.
            </p>

            <p className="mt-5 text-sm leading-8 text-white/50">
              For corporate and general correspondence, please
              use the appropriate contact channel.
            </p>
          </div>
        </div>
      </section>

      {/* CLOSING */}
      <section className="section-padding">
        <div className="container-main text-center">
          <p className="section-label">VANTORA CAPITAL</p>

          <h2 className="serif mx-auto mt-6 max-w-3xl text-4xl leading-tight md:text-6xl">
            Built around a broader
            <span className="gold-text"> perspective.</span>
          </h2>

          <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-white/45">
            Discover the principles and strategic areas that
            shape our corporate vision.
          </p>

          <a
            href="/strategies"
            className="mt-10 inline-flex items-center gap-3 border border-[#c6a66b] px-8 py-4 text-[10px] font-semibold tracking-[2px] text-[#c6a66b] transition hover:bg-[#c6a66b] hover:text-[#080d16]"
          >
            EXPLORE OUR STRATEGIES
            <ArrowRight size={16} />
          </a>
        </div>
      </section>
    </main>
  );
}