import { TrendingUp, TrendingDown, Truck, Scissors, BadgeCheck, Phone } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Reveal, Stagger, StaggerItem } from "@/components/animations/Reveal";
import { Marquee } from "@/components/animations/Marquee";
import { ScrollZoom } from "@/components/animations/Motion";
import { SteelCalc } from "@/templates/widgets";
import { getPhotos } from "@/lib/images";

/* Bharat Steel Traders — "Heavy Industry": black, hazard yellow, steel grey, price ticker, weight calculator. Anton + Inter Tight. */

const p = getPhotos("b2b-02");
const links = [
  { label: "Products", href: "#products" },
  { label: "Prices", href: "#prices" },
  { label: "Calculator", href: "#calculator" },
  { label: "Enquiry", href: "#enquiry" },
];
const prices: [string, string, number, number][] = [
  ["TMT Fe-550D", "8–32 mm", 56400, 1.2],
  ["HR Coil", "IS 2062 E250", 54900, -0.6],
  ["MS Plate", "5–40 mm", 61200, 0.8],
  ["MS Angle", "50×50×6", 58300, 0.4],
  ["ERW Pipe", "IS 1239", 66800, -0.3],
  ["GP Sheet", "0.5 mm Z120", 71500, 1.6],
];

function Header() {
  return (
    <header className="sticky top-0 z-30 bg-[#0d0d0d] font-inter-tight">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-10">
        <a href="#top" className="font-anton text-3xl tracking-wide text-[#e9e9e9] uppercase">Bharat<span className="text-[#ffcc00]">Steel</span></a>
        <nav aria-label="Primary" className="hidden items-center gap-7 text-sm font-semibold text-[#e9e9e9]/70 uppercase md:flex">
          {links.slice(0, 3).map((l) => <a key={l.href} href={l.href} className="hover:text-[#ffcc00]">{l.label}</a>)}
          <a href="tel:+912227571100" className="flex items-center gap-2 bg-[#ffcc00] px-5 py-2.5 font-bold text-[#0d0d0d] hover:bg-white"><Phone className="size-4" aria-hidden /> 022 2757 1100</a>
        </nav>
        <MobileMenu links={links} variant="fullscreen" buttonClassName="text-[#ffcc00]" panelClassName="bg-[#0d0d0d] text-[#e9e9e9]" linkClassName="font-anton text-5xl uppercase" />
      </div>
      <div className="border-y border-[#ffcc00]/30 bg-[#161616] py-2">
        <Marquee speed={45}>
          {prices.map(([n, , pr, ch]) => (
            <span key={n} className="mx-6 flex items-center gap-2 font-mono text-xs text-[#e9e9e9]">
              {n} <span className="text-white">₹{pr.toLocaleString("en-IN")}/t</span>
              <span className={ch > 0 ? "text-[#4ade80]" : "text-[#f87171]"}>{ch > 0 ? "▲" : "▼"} {Math.abs(ch)}%</span>
            </span>
          ))}
        </Marquee>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-[#0d0d0d]">
      <ScrollZoom from={1.15} to={1} className="absolute inset-0">
        <Photo photo={p.hero} priority sizes="100vw" className="object-cover opacity-45" frameClassName="absolute inset-0" />
      </ScrollZoom>
      <div className="absolute inset-0 bg-gradient-to-r from-[#0d0d0d] via-[#0d0d0d]/70 to-transparent" />
      <div className="relative mx-auto max-w-7xl px-5 py-28 md:px-10 md:py-40">
        <Reveal>
          <p className="inline-block bg-[#ffcc00] px-3 py-1 text-sm font-bold text-[#0d0d0d] uppercase">Since 1978 · Kalamboli Steel Market, Navi Mumbai</p>
          <h1 className="mt-6 font-anton text-[clamp(3.5rem,11vw,10rem)] leading-[0.88] text-[#e9e9e9] uppercase">Steel.<br />By the <span className="text-[#ffcc00]">tonne.</span></h1>
          <p className="mt-6 max-w-xl font-inter-tight text-lg text-[#e9e9e9]/70">Authorised stockist for SAIL, JSW and Tata Steel. 18,000 tonnes in stock, cut to size and delivered across Maharashtra and Gujarat within 48 hours.</p>
          <div className="mt-8 flex flex-wrap gap-3 font-anton text-xl tracking-wide uppercase">
            <a href="#enquiry" className="bg-[#ffcc00] px-8 py-4 text-[#0d0d0d] hover:bg-white">Get today&apos;s rate</a>
            <a href="#calculator" className="border-2 border-[#e9e9e9]/40 px-8 py-4 text-[#e9e9e9] hover:border-[#ffcc00] hover:text-[#ffcc00]">Weight calculator</a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Products() {
  const s = [
    [p.s.materials, "Plates & coils", "HR, CR and chequered plates. 1.6 – 100 mm."],
    [p.gallery[4], "Pipes & tubes", "ERW, seamless and GI. ½ in to 24 in."],
    [p.s.factory, "Structurals", "Beams, channels, angles and flats in IS 2062."],
    [p.s.machinery, "Processing", "Plasma cutting, shearing, slitting and drilling."],
  ] as const;
  return (
    <section id="products" className="bg-[#e9e9e9] px-5 py-24 md:px-10">
      <div className="mx-auto max-w-7xl">
        <Reveal><h2 className="font-anton text-6xl text-[#0d0d0d] uppercase md:text-8xl">Products</h2></Reveal>
        <Stagger className="mt-12 grid gap-1 bg-[#0d0d0d] sm:grid-cols-2 lg:grid-cols-4">
          {s.map(([ph, t, d], i) => (
            <StaggerItem key={t} as="article" className="group relative aspect-[3/4] overflow-hidden bg-[#0d0d0d]">
              <Photo photo={ph} sizes="(min-width:1024px) 25vw, (min-width:640px) 50vw, 100vw" className="object-cover opacity-70 transition duration-500 group-hover:scale-105 group-hover:opacity-90" frameClassName="absolute inset-0" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0d0d0d] to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6">
                <p className="font-anton text-5xl text-[#ffcc00]">0{i + 1}</p>
                <h3 className="font-anton text-3xl text-white uppercase">{t}</h3>
                <p className="mt-1 text-sm text-white/70">{d}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function Prices() {
  return (
    <section id="prices" className="bg-[#0d0d0d] px-5 py-24 md:px-10">
      <div className="mx-auto max-w-7xl">
        <Reveal className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="font-anton text-5xl text-[#e9e9e9] uppercase md:text-7xl">Today&apos;s board</h2>
          <p className="font-mono text-xs text-[#e9e9e9]/50">Ex-yard Kalamboli · ₹ per tonne · excl. GST · updated 10:30 IST</p>
        </Reveal>
        <div className="mt-10 grid gap-px bg-[#e9e9e9]/15 sm:grid-cols-2 lg:grid-cols-3">
          {prices.map(([n, spec, pr, ch], i) => (
            <Reveal key={n} delay={i * 0.04} className="bg-[#0d0d0d] p-6">
              <div className="flex items-start justify-between">
                <div><h3 className="font-anton text-2xl text-[#e9e9e9] uppercase">{n}</h3><p className="text-sm text-[#e9e9e9]/50">{spec}</p></div>
                <span className={`flex items-center gap-1 font-mono text-sm ${ch > 0 ? "text-[#4ade80]" : "text-[#f87171]"}`}>
                  {ch > 0 ? <TrendingUp className="size-4" aria-hidden /> : <TrendingDown className="size-4" aria-hidden />}{ch > 0 ? "+" : ""}{ch}%
                </span>
              </div>
              <p className="mt-4 font-anton text-5xl text-[#ffcc00]">₹{pr.toLocaleString("en-IN")}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Calculator() {
  return (
    <section id="calculator" className="bg-[#161616] px-5 py-24 md:px-10">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mb-10">
          <h2 className="font-anton text-5xl text-[#e9e9e9] uppercase md:text-7xl">Weight calculator</h2>
          <p className="mt-2 text-[#e9e9e9]/60">Theoretical weight at 7.85 g/cc. Actual mill weight may vary ±2.5%.</p>
        </Reveal>
        <SteelCalc />
      </div>
    </section>
  );
}

function Why() {
  const w = [
    [BadgeCheck, "Mill test certificates", "Every lot ships with original MTCs from SAIL, JSW or Tata."],
    [Scissors, "Cut to size", "CNC plasma and shearing in-house — no wastage billed."],
    [Truck, "Own fleet of 34 trucks", "Including trailers for 12 m lengths. Delivery in 48 hours."],
  ] as const;
  return (
    <section className="bg-[#ffcc00] px-5 py-20 md:px-10">
      <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-[1fr_2fr]">
        <Reveal className="relative aspect-square overflow-hidden"><Photo photo={p.cta} sizes="(min-width:768px) 33vw, 100vw" className="object-cover" frameClassName="absolute inset-0" /></Reveal>
        <div className="grid gap-6 sm:grid-cols-3">
          {w.map(([Icon, t, d], i) => (
            <Reveal key={t} delay={i * 0.08} className="border-t-4 border-[#0d0d0d] pt-5">
              <Icon className="size-8 text-[#0d0d0d]" aria-hidden />
              <h3 className="mt-3 font-anton text-2xl text-[#0d0d0d] uppercase">{t}</h3>
              <p className="mt-2 text-[#0d0d0d]/75">{d}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Enquiry() {
  return (
    <section id="enquiry" className="bg-[#0d0d0d] px-5 py-24 md:px-10">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2">
        <Reveal>
          <h2 className="font-anton text-6xl text-[#e9e9e9] uppercase md:text-7xl">Bulk enquiry</h2>
          <p className="mt-4 text-[#e9e9e9]/65">Firm rates by WhatsApp within 2 working hours. Credit terms available for registered contractors.</p>
          <div className="mt-8 flex items-center gap-4">
            <span className="relative size-16 overflow-hidden"><Photo photo={p.team[2]} sizes="64px" className="object-cover" frameClassName="absolute inset-0" /></span>
            <p className="text-sm text-[#e9e9e9]/70"><span className="block font-semibold text-white">Rakesh Agarwal</span>Sales head · +91 98200 31544</p>
          </div>
        </Reveal>
        <ContactForm
          className="border-2 border-[#ffcc00] p-6 font-inter-tight md:p-8"
          fields={[
            { name: "company", label: "Company / site", type: "text", required: true, half: true },
            { name: "phone", label: "Mobile", type: "tel", required: true, half: true },
            { name: "product", label: "Product", type: "select", options: prices.map((x) => x[0]), required: true, half: true },
            { name: "tonnes", label: "Quantity (tonnes)", type: "number", required: true, half: true },
            { name: "site", label: "Delivery location", type: "text", required: true },
            { name: "spec", label: "Sizes & grades", type: "textarea", rows: 3 },
          ]}
          labelClassName="text-xs font-semibold tracking-wider text-[#e9e9e9]/70 uppercase"
          inputClassName="border border-[#e9e9e9]/25 bg-[#161616] px-3.5 py-3 text-white focus:border-[#ffcc00]"
          buttonClassName="w-full bg-[#ffcc00] py-4 font-anton text-xl tracking-wide text-[#0d0d0d] uppercase hover:bg-white"
          submitLabel="Get firm rate"
          successClassName="text-[#e9e9e9]"
          successTitle="Enquiry received"
          successMessage="Our sales desk will WhatsApp you a firm rate within 2 working hours."
        />
      </div>
    </section>
  );
}

function Delivery() {
  const d = [
    ["Within city", "Same day", "Orders confirmed before 12 noon"],
    ["Within state", "24–48 hrs", "Own fleet of 18 trucks and trailers"],
    ["Pan-India", "3–6 days", "Through our transport partners, insured"],
  ];
  return (
    <section id="delivery" className="bg-[#e9e9e9] px-5 py-24 font-inter-tight md:px-10">
      <div className="mx-auto max-w-7xl">
        <h2 className="font-anton text-6xl text-[#0d0d0d] uppercase md:text-8xl">
          Delivery <span className="bg-[#ffcc00] px-2">times</span>
        </h2>
        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {d.map(([z, t, n], i) => (
            <Reveal key={z} variant="up" delay={i * 0.1} className="border-4 border-[#0d0d0d] bg-white p-7">
              <p className="text-sm font-bold tracking-widest uppercase">{z}</p>
              <p className="mt-3 font-anton text-6xl text-[#0d0d0d]">{t}</p>
              <p className="mt-3 text-[#0d0d0d]/70">{n}</p>
            </Reveal>
          ))}
        </div>
        <p className="mt-6 text-sm text-[#0d0d0d]/60">Cut-to-length and bending available on request. Loading and unloading by crane at site.</p>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-[#ffcc00]/30 bg-[#0d0d0d] px-5 py-10 font-inter-tight text-sm text-[#e9e9e9]/50 md:px-10">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-3 md:flex-row">
        <p className="font-anton text-2xl text-[#e9e9e9] uppercase">Bharat<span className="text-[#ffcc00]">Steel</span> Traders</p>
        <p>Plot D-112, Steel Market, Kalamboli, Navi Mumbai 410218</p>
        <p>© 2026</p>
      </div>
    </footer>
  );
}

export default function B2B02() {
  return (
    <div className="bg-[#0d0d0d]">
      <Header />
      <main>
        <Hero />
        <Products />
        <Prices />
        <Calculator />
        <Why />
        <Delivery />
        <Enquiry />
      </main>
      <Footer />
    </div>
  );
}
