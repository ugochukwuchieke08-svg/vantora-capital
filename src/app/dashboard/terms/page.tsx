import Link from "next/link";
import {
ArrowLeft,
ShieldCheck,
FileText,
AlertTriangle,
Wallet,
TrendingUp,
UserRound,
Scale,
} from "lucide-react";

export const instant = false;

const sections = [
{
number: "01",
title: "Acceptance of Terms",
icon: FileText,
content: [
"By accessing or using the Vantora Capital platform, you acknowledge that you have read, understood and agreed to these terms and conditions.",
"If you do not agree with these terms, you should discontinue use of the platform.",
"Vantora Capital reserves the right to update these terms when necessary. Any revised terms will be published on this page.",
],
},
{
number: "02",
title: "Account Registration",
icon: UserRound,
content: [
"Users must provide accurate, complete and current information when registering an account.",
"You are responsible for maintaining the confidentiality of your login credentials and for activities conducted through your account.",
"You must notify Vantora Capital if you suspect unauthorized access to your account.",
"Email verification and identity verification may be required to access certain platform features and services.",
],
},
{
number: "03",
title: "Investment Risk Disclosure",
icon: AlertTriangle,
content: [
"All investments involve risk. The value of financial assets can rise or fall, and you may lose some or all of the capital invested.",
"Digital assets, cryptocurrencies, foreign exchange, equities, commodities and real estate are subject to market volatility, liquidity constraints, regulatory changes and other risks.",
"Past performance and projected returns are not reliable indicators of future results.",
"No investment return or financial outcome is guaranteed unless expressly established in a valid, legally enforceable agreement.",
"Users should carefully consider their financial circumstances and risk tolerance before making investment decisions.",
],
},
{
number: "04",
title: "Investment Plans and Allocations",
icon: TrendingUp,
content: [
"Investment opportunities and portfolio categories may have different objectives, strategies, minimum allocations, maximum allocations and investment periods.",
"Each investment is subject to its applicable terms, conditions, eligibility requirements and supporting documentation.",
"Any projected weekly, monthly or annual returns are indicative figures and should not be interpreted as guaranteed profits or minimum payments.",
"Investment allocations and portfolio values may fluctuate depending on market conditions and the performance of the underlying assets.",
"Users are responsible for reviewing the relevant investment information and associated risks before committing capital.",
],
},
{
number: "05",
title: "Deposits and Payments",
icon: Wallet,
content: [
"Users must follow the payment instructions provided through authorized Vantora Capital channels.",
"A payment submission does not automatically establish that funds have been received, verified or credited.",
"Deposits may be subject to verification, compliance reviews and additional security checks.",
"Users should retain payment confirmations and transaction references for their records.",
"Never send funds to an account or wallet address that has not been verified through an authorized Vantora Capital communication channel.",
],
},
{
number: "06",
title: "Withdrawals and Transactions",
icon: ArrowLeft,
content: [
"Withdrawal requests may be subject to account verification, security checks and applicable processing requirements.",
"A submitted withdrawal request does not mean that payment has been completed.",
"Processing times may vary depending on the payment method, financial institution and applicable verification procedures.",
"Transaction records displayed in the account portal are provided for account information and reconciliation.",
"Users should report transactions they do not recognize as soon as possible.",
],
},
{
number: "07",
title: "Account Security and Suspension",
icon: ShieldCheck,
content: [
"Users must not attempt to access another person's account or interfere with the security or operation of the platform.",
"Users are responsible for protecting their account credentials and keeping their account information up to date.",
"Vantora Capital may restrict or suspend access where there are reasonable concerns involving fraud, unauthorized access, security threats or violations of these terms.",
"Where legally permitted, users may be asked to provide additional information to verify their identity or account activity.",
],
},
{
number: "08",
title: "Limitation of Responsibility",
icon: Scale,
content: [
"Information presented through the platform is provided for general informational purposes and should not be treated as personalized financial, investment, tax or legal advice.",
"Users are responsible for assessing their financial circumstances and obtaining independent professional advice where appropriate.",
"Vantora Capital does not guarantee investment performance or the achievement of any particular financial outcome.",
"Nothing in these terms excludes or limits liability where doing so would be unlawful.",
],
},
];

export default function InvestmentTermsPage() {
return (
<div className="mx-auto max-w-5xl">
{/* Header */}
<div className="mb-10">
<Link        href="/dashboard"        className="mb-7 inline-flex items-center gap-2 text-sm text-[#929ba8] transition hover\:text-[#c6a66b]"      >
<ArrowLeft size={16} />
Back to Dashboard
</Link>


    <div className="flex items-start gap-4">
      <div className="flex h-12 w-12 shrink-0 items-center justify-center border border-[#c6a66b]/30 bg-[#c6a66b]/10">
        <FileText size={22} className="text-[#c6a66b]" />
      </div>

      <div>
        <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.25em] text-[#c6a66b]">
          Vantora Capital
        </p>

        <h1 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
          Investment Terms & Conditions
        </h1>

        <p className="mt-2 max-w-2xl text-sm leading-6 text-[#929ba8]">
          Please review the terms and conditions governing your account,
          investments and use of the Vantora Capital platform.
        </p>
      </div>
    </div>
  </div>

  {/* Important Notice */}
  <div className="mb-8 rounded-xl border border-[#c6a66b]/25 bg-[#c6a66b]/[0.06] p-5 sm:p-6">
    <div className="flex items-start gap-3">
      <AlertTriangle
        size={20}
        className="mt-0.5 shrink-0 text-[#c6a66b]"
      />

      <div>
        <h2 className="text-sm font-semibold text-white">
          Important Investment Notice
        </h2>

        <p className="mt-2 text-sm leading-7 text-[#aab3c0]">
          All investments involve risk, including the possible loss of
          capital. Investment values and returns may fluctuate depending
          on market conditions. Past performance and projected returns
          do not guarantee future results.
        </p>
      </div>
    </div>
  </div>

  {/* Sections */}
  <div className="space-y-4">
    {sections.map((section) => {
      const Icon = section.icon;

      return (
        <section
          key={section.number}
          className="rounded-xl border border-white/[0.07] bg-[#101827] p-5 sm:p-7"
        >
          <div className="mb-5 flex items-center gap-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#c6a66b]/20 bg-[#c6a66b]/[0.07]">
              <Icon size={19} className="text-[#c6a66b]" />
            </div>

            <div>
              <p className="text-[10px] font-semibold tracking-[0.2em] text-[#c6a66b]">
                SECTION {section.number}
              </p>

              <h2 className="mt-1 text-base font-semibold text-white sm:text-lg">
                {section.title}
              </h2>
            </div>
          </div>

          <div className="space-y-3 pl-0 sm:pl-14">
            {section.content.map((paragraph, index) => (
              <p
                key={index}
                className="text-sm leading-7 text-[#929ba8]"
              >
                {paragraph}
              </p>
            ))}
          </div>
        </section>
      );
    })}
  </div>

  {/* Final Notice */}
  <div className="mt-8 rounded-xl border border-white/[0.07] bg-[#101827] p-5 sm:p-7">
    <h2 className="text-base font-semibold text-white">
      Questions About These Terms?
    </h2>

    <p className="mt-2 text-sm leading-7 text-[#929ba8]">
      For clarification regarding these terms, your investments or your
      account, contact the Vantora Capital support team through the
      official communication channels provided on the platform.
    </p>

    <Link
      href="/contact"
      className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#c6a66b] transition hover:text-[#d5b981]"
    >
      Contact Support
      <ArrowLeft size={15} className="rotate-180" />
    </Link>
  </div>
</div>


);
}
