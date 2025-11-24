import type { Metadata } from "next";
import Image from "next/image";
import Script from "next/script";
import HeroSlider from "./components/HeroSlider";

export const metadata: Metadata = {
  title: "Friseursalon Lumière in München – Modern Hair Studio",
  description:
    "Friseursalon Lumière in München: moderne Haarschnitte, Balayage, Colorationen und Styling in hellem, minimalistischem Ambiente. Damen, Herren & Kinder.",
  keywords: [
    "Friseur München",
    "Modernes Hair Studio München",
    "Balayage München",
    "Haarfarbe München",
    "Herrenfriseur München",
    "Friseur Termin München",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Friseursalon Lumière – Modernes Hair Studio in München",
    description:
      "Light, clean, modern: präzise Schnitte, natürliche Farbe & ruhige Atmosphäre im Herzen von München.",
    url: "https://www.dein-salon.de", // promijeni na svoj domen
    siteName: "Friseursalon Lumière",
    locale: "de_DE",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Friseursalon Lumière in München",
    description:
      "Minimalistisches Hair Studio für moderne Schnitte, Balayage & pflegende Treatments.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function HomePage() {
  const hairSalonJsonLd = {
    "@context": "https://schema.org",
    "@type": "HairSalon",
    name: "Friseursalon Lumière",
    image: "https://www.dein-salon.de/images/slider-1.jpg",
    url: "https://www.dein-salon.de",
    telephone: "+49 89 1234567",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Musterstraße 12",
      addressLocality: "München",
      postalCode: "80331",
      addressCountry: "DE",
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
        ],
        opens: "09:00",
        closes: "19:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: "Saturday",
        opens: "09:00",
        closes: "16:00",
      },
    ],
    priceRange: "€€",
  };

  const sliderSlides = [
    {
      id: 1,
      image: "/images/slider-1.jpg",
      title: "Balayage mit weichen Übergängen",
      subtitle: "Lumière Color Studio",
    },
    {
      id: 2,
      image: "/images/slider-2.jpg",
      title: "Soft Layers für natürliche Bewegung",
      subtitle: "Signature Cuts",
    },
    {
      id: 3,
      image: "/images/slider-3.jpg",
      title: "Brautstyling mit Airy Waves",
      subtitle: "Bridal & Events",
    },
  ];

  return (
    <div className="bg-white text-slate-900">
      {/* JSON-LD za lokalni SEO */}
      <Script
        id="ld-json-hairsalon"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(hairSalonJsonLd),
        }}
      />

      {/* HERO – fullscreen-ish sa sliderom */}
      <section className="relative border-b border-slate-200/80 bg-[radial-gradient(circle_at_top,_#FDE68A33,_transparent_60%),_linear-gradient(to_bottom,_#FAF7F2,_#FFFFFF)]">
        <div className="mx-auto flex min-h-[70vh] max-w-6xl flex-col gap-10 px-4 pb-16 pt-10 md:flex-row md:items-center md:justify-between md:px-6 lg:px-8 lg:pb-24 lg:pt-16">
          <div className="max-w-xl space-y-6">
            <p className="text-[11px] font-medium uppercase tracking-[0.3em] text-slate-600">
              FRISÖR · MÜNCHEN ALTSTADT
            </p>
            <h1 className="text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl lg:text-[2.8rem]">
              Lumière
              <span className="block text-[2rem] font-normal text-slate-600 sm:text-[2.2rem]">
                modern hair studio for everyday luxury.
              </span>
            </h1>
            <p className="text-sm leading-relaxed text-slate-600 sm:text-[0.95rem]">
              Ein lichtdurchfluteter Salon mit klaren Linien, reduzierter Einrichtung
              und viel Raum pro Platz. Wir verbinden präzise Schnitte, natürliche Farbe
              und pflegende Treatments mit ruhigen, gut geplanten Terminen.
            </p>

            <div className="flex flex-wrap gap-3">
              <a
                href="/kontakt"
                className="inline-flex items-center justify-center rounded-full bg-slate-900 px-6 py-2.5 text-sm font-semibold text-amber-50 shadow-[0_18px_40px_rgba(15,23,42,0.35)] transition hover:-translate-y-[1px] hover:bg-black"
              >
                Termin anfragen
              </a>
              <a
                href="/leistungen"
                className="inline-flex items-center justify-center rounded-full border border-slate-300 bg-white/80 px-5 py-2 text-sm font-medium text-slate-800 shadow-sm transition hover:border-slate-900 hover:text-slate-900"
              >
                Leistungen ansehen
              </a>
            </div>

            <div className="grid gap-4 text-[11px] text-slate-500 sm:grid-cols-3">
              <div>
                <p className="font-semibold text-slate-800">
                  Damen · Herren · Kinder
                </p>
                <p>Typgerechte Schnitte mit Fokus auf Alltagstauglichkeit.</p>
              </div>
              <div>
                <p className="font-semibold text-slate-800">Color &amp; Balayage</p>
                <p>Sanfte Verläufe, Glossing &amp; Pflege in einem Termin.</p>
              </div>
              <div>
                <p className="font-semibold text-slate-800">Vier Plätze</p>
                <p>weniger Hektik, mehr Aufmerksamkeit pro Termin.</p>
              </div>
            </div>
          </div>

          {/* SLIDER */}
          <div className="mt-4 flex w-full justify-center md:mt-0 md:justify-end">
            <HeroSlider slides={sliderSlides} />
          </div>
        </div>
      </section>

      {/* SECTION 1 – EDITORIAL GRID (looks / text / image) */}
      <section className="border-b border-slate-100 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-14 md:px-6 lg:px-8 lg:py-18">
          <div className="grid gap-10 md:grid-cols-[1.4fr_1.6fr] md:items-center">
            <div className="space-y-4">
              <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-slate-500">
                Looks & Linien
              </p>
              <h2 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
                Clean Cuts, weiche Farbe, luftige Texturen.
              </h2>
              <p className="text-sm text-slate-600 sm:text-[0.95rem]">
                Wir arbeiten mit wenigen, klaren Linien statt einer unendlichen
                Service-Liste. Jede Linie lässt sich auf Haarstruktur, Gesicht und
                Alltag anpassen – vom „Office Bob“ bis zu Airy Waves fürs Wochenende.
              </p>

              <div className="grid gap-4 text-sm text-slate-700 sm:grid-cols-2">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
                    CUT
                  </p>
                  <p className="mt-1 font-semibold text-slate-900">
                    Präzise, aber nicht streng.
                  </p>
                  <p className="mt-1 text-xs text-slate-600">
                    Blunt Cuts, Soft Layers, Curtain Bangs – immer mit einem Plan,
                    wie sie zuhause fallen sollen.
                  </p>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
                    COLOR
                  </p>
                  <p className="mt-1 font-semibold text-slate-900">
                    Helle Akzente, die wachsen dürfen.
                  </p>
                  <p className="mt-1 text-xs text-slate-600">
                    Balayage, Face Framing und Glossing mit Fokus auf gesunde Struktur
                    und natürliche Übergänge.
                  </p>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
                    TEXTURE
                  </p>
                  <p className="mt-1 font-semibold text-slate-900">
                    Airy, undone, aber geplant.
                  </p>
                  <p className="mt-1 text-xs text-slate-600">
                    Wellen, Volumen oder Sleek – Styling, das nicht nur für das
                    Abschlussfoto funktioniert.
                  </p>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
                    CARE
                  </p>
                  <p className="mt-1 font-semibold text-slate-900">
                    Treatments, die bleiben.
                  </p>
                  <p className="mt-1 text-xs text-slate-600">
                    Aufbaukuren, Kopfhautpflege &amp; Glanz-Treatments als Basis für
                    jede Farbe.
                  </p>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="absolute -inset-6 -z-10 rounded-[2.5rem] bg-gradient-to-tr from-slate-100 via-amber-50 to-white blur-2xl" />
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="h-40 rounded-3xl border border-slate-200 bg-slate-50 p-4 shadow-[0_16px_40px_rgba(15,23,42,0.06)]">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500">
                    Before / After
                  </p>
                  <p className="mt-2 text-sm font-semibold text-slate-900">
                    Dezente Typveränderungen statt radikaler Brüche.
                  </p>
                  <p className="mt-1 text-xs text-slate-600">
                    Wir arbeiten in Nuancen – so, dass Sie sich in Ihrem Spiegelbild
                    wieder erkennen, nur entspannter.
                  </p>
                </div>
                <div className="relative h-40 overflow-hidden rounded-3xl border border-slate-200 bg-slate-900">
                  <Image
                    src="/images/detail-1.jpg"
                    alt="Detailaufnahme von Haar und Schere"
                    fill
                    className="object-cover opacity-80"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
                  <p className="absolute bottom-3 left-4 text-[11px] text-slate-100">
                    Präzise Linienführung &amp; kontrollierte Texturen.
                  </p>
                </div>
                <div className="relative h-40 overflow-hidden rounded-3xl border border-slate-200 bg-slate-900 sm:col-span-2">
                  <Image
                    src="/images/detail-2.jpg"
                    alt="Farbe und Balayage im Friseursalon"
                    fill
                    className="object-cover opacity-80"
                  />
                  <div className="absolute inset-0 bg-gradient-to-tr from-slate-950 via-slate-950/30 to-transparent" />
                  <div className="absolute bottom-3 left-4 right-4 text-[11px] text-slate-100">
                    Balayage &amp; Color im Lumière Stil: kontrolliert, pflegend und
                    immer mit einem Plan, wie die Farbe herauswächst.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2 – EXPERIENCE TIMELINE */}
      <section className="border-b border-slate-100 bg-slate-50/80">
        <div className="mx-auto max-w-6xl px-4 py-14 md:px-6 lg:px-8 lg:py-18">
          <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-slate-500">
                Der Besuch
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
                Ein geplanter Ablauf statt Zufall am Stuhl.
              </h2>
            </div>
            <p className="max-w-md text-[11px] text-slate-500">
              Von der ersten Nachricht bis zum Nachtermin: Wir halten die Kommunikation
              klar, die Abläufe ruhig und die Ergebnisse nachvollziehbar.
            </p>
          </div>

          <ol className="space-y-4">
            <VisitStep
              number="01"
              title="Anfrage & Einordnung"
              text="Kurze Nachricht mit Wunschzeitraum und gewünschter Richtung. Wir melden uns mit 2–3 Vorschlägen und einer ersten Einschätzung."
            />
            <VisitStep
              number="02"
              title="Beratung im Salon"
              text="Wir nehmen uns zu Beginn des Termins Zeit, Ihre Routinen, Haarstruktur und Wünsche zu verstehen – mit Bildern, aber nicht nur."
            />
            <VisitStep
              number="03"
              title="Umsetzung & Pflegeplan"
              text="Schnitt / Farbe / Treatment werden so aufgebaut, dass das Ergebnis auch nach Wochen noch stimmig ist – inkl. Produktempfehlung ohne Druck."
            />
            <VisitStep
              number="04"
              title="Nachbetreuung & Folgetermine"
              text="Auf Wunsch planen wir den nächsten Termin grob ein oder melden uns bei relevanten Pflege-Updates."
            />
          </ol>
        </div>
      </section>

      {/* SECTION 3 – BLACK BAND: STUDIO & CITY */}
      <section className="border-b border-slate-100 bg-white">
        <div className="mx-auto max-w-6xl overflow-hidden rounded-[2.2rem] border border-slate-100 bg-slate-950 text-slate-50 shadow-[0_24px_70px_rgba(15,23,42,0.5)] md:my-10 md:px-0">
          <div className="grid gap-0 md:grid-cols-[1.8fr_1.4fr]">
            <div className="p-6 sm:p-8 lg:p-10">
              <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-slate-400">
                Studio & Stadt
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
                München draußen, Ruhe drinnen.
              </h2>
              <p className="mt-3 text-sm text-slate-300 sm:text-[0.95rem]">
                Zwischen Altstadt-Trubel und Coffee Spots liegt unser Studio in einer
                ruhigen Seitenstraße. Vier Plätze, große Fenster, viel Luft – damit der
                Besuch sich eher wie ein Reset anfühlt als wie ein weiterer Termin im
                Kalender.
              </p>

              <div className="mt-6 grid gap-4 text-xs text-slate-200 sm:grid-cols-3">
                <StudioStat
                  label="Lage"
                  value="3 Min."
                  sub="zu Fuß vom Marienplatz"
                />
                <StudioStat
                  label="ÖPNV"
                  value="U3 / U6"
                  sub="Station Marienplatz & Umgebung"
                />
                <StudioStat
                  label="Plätze"
                  value="4"
                  sub="Stühle im aktiven Betrieb"
                />
              </div>

              <p className="mt-6 text-[11px] text-slate-400">
                Parkhäuser in Laufweite · Fahrradstellplätze direkt vor der Tür.
              </p>
            </div>

            <div className="relative h-64 overflow-hidden bg-slate-900 sm:h-80">
              <Image
                src="/images/salon-city.jpg"
                alt="Münchner Altstadt in der Nähe des Salons"
                width={640}
                height={480}
                className="h-full w-full object-cover opacity-80"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/50 to-transparent" />
              <div className="absolute bottom-4 left-5 right-5 text-[11px] text-slate-100">
                <p className="font-semibold">Altstadt · München</p>
                <p>
                  Zwischen kleinen Boutiquen, Cafés und Galerien – perfekt für einen
                  Spaziergang vor oder nach Ihrem Termin.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4 – CTA STRIP (link ka /kontakt) */}
      <section className="bg-[#FAFAF9]">
        <div className="mx-auto max-w-6xl px-4 py-12 md:px-6 lg:px-8 lg:py-16">
          <div className="flex flex-col gap-6 rounded-[2rem] border border-slate-200 bg-white/90 px-6 py-7 shadow-[0_16px_40px_rgba(15,23,42,0.08)] md:flex-row md:items-center md:justify-between md:px-9">
            <div className="max-w-xl space-y-3">
              <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-slate-500">
                Nächster Schritt
              </p>
              <h2 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-[1.6rem]">
                Eine Nachricht reicht, wir kümmern uns um den Rest.
              </h2>
              <p className="text-sm text-slate-600 sm:text-[0.95rem]">
                Auf der Kontaktseite können Sie uns in wenigen Sätzen Ihren Wunsch
                schildern. Wir melden uns mit Terminvorschlägen und einer ehrlichen
                Einschätzung, was möglich ist.
              </p>
              <div className="grid gap-3 text-sm text-slate-700 sm:grid-cols-2">
                <div>
                  <p className="font-semibold text-slate-900">Telefon</p>
                  <a
                    href="tel:+49891234567"
                    className="text-slate-700 underline-offset-2 hover:underline"
                  >
                    +49 89 1234567
                  </a>
                </div>
                <div>
                  <p className="font-semibold text-slate-900">E-Mail</p>
                  <a
                    href="mailto:hallo@dein-salon.de"
                    className="text-slate-700 underline-offset-2 hover:underline"
                  >
                    hallo@dein-salon.de
                  </a>
                </div>
              </div>
            </div>

            <div className="w-full max-w-xs">
              <a
                href="/kontakt"
                className="inline-flex w-full items-center justify-center rounded-full bg-slate-900 px-5 py-2.5 text-sm font-semibold text-amber-50 shadow-[0_16px_40px_rgba(15,23,42,0.35)] transition hover:-translate-y-[1px] hover:bg-black"
              >
                Zur Kontaktseite
              </a>
              <p className="mt-3 text-[11px] text-slate-500">
                Dort finden Sie auch unsere genauen Öffnungszeiten und eine Karte zur
                Anfahrt.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

/* pomoćne komponente (bez onClick, sve čist server-side) */

function VisitStep({
  number,
  title,
  text,
}: {
  number: string;
  title: string;
  text: string;
}) {
  return (
    <li className="grid grid-cols-[auto,1fr] gap-4">
      <div className="flex flex-col items-center">
        <div className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-300 bg-white text-[11px] font-semibold text-slate-800">
          {number}
        </div>
        <div className="mt-1 h-full w-px flex-1 bg-gradient-to-b from-slate-300/70 to-transparent" />
      </div>
      <div>
        <h3 className="text-sm font-semibold text-slate-900">{title}</h3>
        <p className="mt-1 text-sm text-slate-600">{text}</p>
      </div>
    </li>
  );
}

function StudioStat({
  label,
  value,
  sub,
}: {
  label: string;
  value: string;
  sub: string;
}) {
  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900/60 px-3 py-3">
      <p className="text-[11px] font-medium text-slate-400">{label}</p>
      <p className="mt-1 text-lg font-semibold text-amber-200">{value}</p>
      <p className="mt-0.5 text-[11px] text-slate-400">{sub}</p>
    </div>
  );
}
