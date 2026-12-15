
"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, ArrowUpRight } from "lucide-react";

const navigation = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Strategies", href: "/strategies" },
  { name: "Markets", href: "/markets" },
  { name: "Real Estate", href: "/real-estate" },
  { name: "Insights", href: "/insights" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
   <header className="fixed left-0 right-0 top-0 z-50 w-full border-b border-white/[0.08] bg-[#080d16]/90 backdrop-blur-xl motion-safe:animate-[navbarEnter_700ms_ease-out_both]">
      <div className="container-main flex h-[88px] items-center justify-between">

        {/* BRAND */}
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center border border-[#c6a66b]/60 transition duration-300 hover:border-[#c6a66b] hover:bg-[#c6a66b]/10">
            <span className="serif text-2xl text-[#c6a66b]">V</span>
          </div>

          <div>
            <p className="text-[17px] font-semibold tracking-[3px]">
              VANTORA
            </p>
            <p className="mt-0.5 text-[9px] tracking-[5px] text-[#c6a66b]">
              CAPITAL
            </p>
          </div>
        </Link>

        {/* DESKTOP NAVIGATION */}
        <nav className="hidden items-center gap-7 lg:flex">
          {navigation.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="relative py-2 text-[11px] font-medium tracking-wide text-white/65 transition-colors duration-300 hover:text-[#c6a66b] after:absolute after:bottom-0 after:left-0 after:h-px after:w-0 after:bg-[#c6a66b] after:transition-all after:duration-300 hover:after:w-full"
            >
              {item.name}
            </Link>
          ))}
        </nav>

        {/* DESKTOP ACTIONS */}
        <div className="hidden items-center gap-5 md:flex">
          <Link
            href="/login"
            className="text-[11px] font-medium tracking-wide text-white/75 transition duration-300 hover:text-[#c6a66b]"
          >
            Client Login
          </Link>

          <Link
            href="/contact"
            className="btn btn-secondary"
          >
            Get in Touch
            <ArrowUpRight size={14} />
          </Link>
        </div>

        {/* MOBILE MENU BUTTON */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex h-11 w-11 items-center justify-center border border-white/10 text-white transition duration-300 hover:border-[#c6a66b]/60 hover:text-[#c6a66b] lg:hidden"
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
        >
          {isOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </div>

      {/* MOBILE NAVIGATION */}
      <div
        className={`grid overflow-hidden border-t border-white/[0.08] bg-[#080d16] transition-[grid-template-rows,opacity] duration-500 ease-in-out lg:hidden ${
          isOpen
            ? "grid-rows-[1fr] opacity-100"
            : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="min-h-0 overflow-hidden">
          <nav className="container-main flex flex-col px-5 py-7">
            {navigation.map((item, index) => (
              <Link
                key={item.name}
                href={item.href}
                onClick={() => setIsOpen(false)}
                style={{
                  transitionDelay: isOpen ? `${index * 45}ms` : "0ms",
                }}
                className={`flex items-center justify-between border-b border-white/[0.07] py-5 text-sm text-white/75 transition-all duration-300 hover:text-[#c6a66b] ${
                  isOpen
                    ? "translate-y-0 opacity-100"
                    : "-translate-y-2 opacity-0"
                }`}
              >
                <span>{item.name}</span>
                <ArrowUpRight
                  size={16}
                  className="text-[#c6a66b]/70"
                />
              </Link>
            ))}

            <Link
              href="/login"
              onClick={() => setIsOpen(false)}
              className="mt-7 border border-white/15 py-4 text-center text-[11px] font-medium tracking-[2px] text-white/80 transition duration-300 hover:border-[#c6a66b] hover:text-[#c6a66b]"
            >
              CLIENT LOGIN
            </Link>

            <Link
              href="/contact"
              onClick={() => setIsOpen(false)}
              className="btn btn-primary mt-3 w-full"
            >
              GET IN TOUCH
              <ArrowUpRight size={15} />
            </Link>
          </nav>
        </div>
      </div>
    
    </header>
  );
}
