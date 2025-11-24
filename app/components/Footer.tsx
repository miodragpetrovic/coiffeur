import Link from "next/link";

const productLinks = [
  { href: "#funktionen", label: "Funktionen" },
  { href: "#vorlagen", label: "Salon-Vorlagen" },
  { href: "#preise", label: "Preise" },
];

const salonLinks = [
  { href: "#demo", label: "Demo anfragen" },
  { href: "#faq", label: "Häufige Fragen" },
  { href: "#kontakt", label: "Kontakt" },
];

const companyLinks = [
  { href: "#ueber-uns", label: "Über uns" },
  { href: "#partner", label: "Partner" },
];

const legalLinks = [
  { href: "/impressum", label: "Impressum" },
  { href: "/datenschutz", label: "Datenschutz" },
  { href: "/agb", label: "AGB" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200 bg-slate-50">
      {/* Top CTA bar */}
      <div className="border-b border-slate-200/80 bg-gradient-to-r from-amber-50 via-white to-amber-50">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-6 md:flex-row md:items-center md:justify-between md:px-6 lg:px-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-amber-500">
              Für moderne Friseursalons
            </p>
            <p className="mt-1 text-base font-medium text-slate-900 md:text-lg">
              Bereit für mehr Online-Buchungen und Stammkunden?
            </p>
            <p className="text-sm text-slate-600">
              Professionelle Website inklusive Terminbuchung, optimiert für Ihr Studio.
            </p>
          </div>

          <div className="flex gap-3 md:items-center">
            <Link
              href="#demo"
              className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-amber-300 via-amber-400 to-yellow-400 px-5 py-2.5 text-sm font-semibold text-slate-900 shadow-sm shadow-amber-200/70 transition hover:brightness-110 hover:-translate-y-[1px]"
            >
              Demo anfragen
            </Link>
          </div>
        </div>
      </div>

      {/* Main footer content */}
      <div className="mx-auto max-w-6xl px-4 py-10 md:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-4">
          {/* Brand */}
          <div className="md:col-span-1">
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

            <p className="mt-4 text-sm text-slate-600">
              Wir erstellen verkaufsstarke Webseiten, damit Sie sich auf das Wesentliche
              konzentrieren können: Ihre Kunden im Salon.
            </p>
          </div>

          {/* Produkt */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
              Produkt
            </h3>
            <ul className="mt-4 space-y-2 text-sm text-slate-600">
              {productLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="hover:text-amber-600 hover:underline underline-offset-4 decoration-amber-300/80 transition"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Für Salons */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
              Für Salons
            </h3>
            <ul className="mt-4 space-y-2 text-sm text-slate-600">
              {salonLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="hover:text-amber-600 hover:underline underline-offset-4 decoration-amber-300/80 transition"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Unternehmen / Rechtliches */}
          <div className="space-y-6">
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
                Unternehmen
              </h3>
              <ul className="mt-4 space-y-2 text-sm text-slate-600">
                {companyLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="hover:text-amber-600 hover:underline underline-offset-4 decoration-amber-300/80 transition"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
                Rechtliches
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-slate-600">
                {legalLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="hover:text-amber-600 hover:underline underline-offset-4 decoration-amber-300/80 transition"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-8 border-t border-slate-200 pt-4 text-xs text-slate-500 flex flex-col gap-2 justify-between md:flex-row">
          <p>© {year} SalonPages. Alle Rechte vorbehalten.</p>
          <p className="text-slate-400">
            Entwickelt für Friseursalons, die online genauso stark wirken wollen wie im Salon.
          </p>
        </div>
      </div>
    </footer>
  );
}
