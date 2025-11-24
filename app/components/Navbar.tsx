"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const navLinks = [
  { href: "#leistungen", label: "Leistungen" },
  { href: "#salon", label: "Unser Salon" },
  { href: "#preise", label: "Preise" },
  { href: "#kontakt", label: "Kontakt" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all ${
        isScrolled
          ? "backdrop-blur-md bg-white/90 shadow-[0_8px_30px_rgba(15,23,42,0.08)]"
          : "bg-white/95"
      }`}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 md:px-6 lg:px-8">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-tr from-amber-200 via-amber-300 to-yellow-400 text-slate-900 font-semibold shadow-sm">
            SP
          </div>
          <div className="flex flex-col leading-tight">
            <span className="text-[11px] font-semibold uppercase tracking-[0.28em] text-slate-500">
              SalonPages
            </span>
            <span className="text-sm text-slate-800">
              Exklusive Websites für Friseursalons
            </span>
          </div>
        </Link>

        {/* Desktop links */}
        <div className="hidden items-center gap-10 md:flex">
          <ul className="flex items-center gap-6 text-sm font-medium text-slate-700">
            {navLinks.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="text-sm text-slate-700 hover:text-amber-600 hover:underline underline-offset-4 decoration-amber-400/80 transition"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <Link
            href="#demo"
            className="rounded-full bg-gradient-to-r from-amber-300 via-amber-400 to-yellow-400 px-5 py-2 text-sm font-semibold text-slate-900 shadow-sm shadow-amber-200/80 transition hover:brightness-110 hover:-translate-y-[1px]"
          >
            Demo anfragen
          </Link>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-full border border-slate-200 bg-white px-3 py-2 text-slate-700 shadow-sm md:hidden"
          aria-label="Menü öffnen"
        >
          <div className="flex flex-col gap-1.5">
            <span
              className={`h-0.5 w-5 rounded-full bg-slate-800 transition-transform ${
                isOpen ? "translate-y-1.5 rotate-45" : ""
              }`}
            />
            <span
              className={`h-0.5 w-4 rounded-full bg-slate-500 transition-opacity ${
                isOpen ? "opacity-0" : "opacity-100"
              }`}
            />
            <span
              className={`h-0.5 w-5 rounded-full bg-slate-800 transition-transform ${
                isOpen ? "-translate-y-1.5 -rotate-45" : ""
              }`}
            />
          </div>
        </button>
      </nav>

      {/* Mobile menu panel */}
      {isOpen && (
        <div className="border-t border-slate-100 bg-white/95 backdrop-blur md:hidden">
          <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-4">
            <ul className="flex flex-col gap-2 text-sm font-medium text-slate-800">
              {navLinks.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    className="block rounded-lg px-2 py-2 hover:bg-slate-50 hover:text-amber-600 transition"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>

            <Link
              href="#demo"
              onClick={() => setIsOpen(false)}
              className="w-full rounded-full bg-gradient-to-r from-amber-300 via-amber-400 to-yellow-400 px-4 py-2 text-center text-sm font-semibold text-slate-900 shadow-sm shadow-amber-200/80 transition hover:brightness-110"
            >
              Demo anfragen
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
