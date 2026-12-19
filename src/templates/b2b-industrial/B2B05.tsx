import { Globe2 } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Reveal, Stagger, StaggerItem } from "@/components/animations/Reveal";
import { CountUp, Parallax } from "@/components/animations/Motion";
import { Marquee } from "@/components/animations/Marquee";
import { getPhotos } from "@/lib/images";

/* Shree Textile Mills — "Textile Heritage": cream and indigo, woven-grid patterns, heritage timeline. Cormorant Garamond + Archivo. */

const p = getPhotos("b2b-05");
const links = [
  { label: "Heritage", href: "#heritage" },
  { label: "Fabrics", href: "#fabrics" },
  { label: "Export", href: "#export" },
  { label: "Enquire", href: "#enquire" },
];
const weave = "[background-image:repeating-linear-gradient(0deg,#233d7a14_0,#233d7a14_2px,transparent_2px,transparent_8px),repeating-linear-gradient(90deg,#233d7a14_0,#233d7a14_2px,transparent_2px,transparent_8px)]";

function Header() {
  return (
    <header className="bg-[#f4efe4] font-archivo">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-6 md:px-10">
        <a href="#top" className="text-center leading-none">
          <span className="block font-cormorant text-3xl font-semibold text-[#233d7a] italic">Shree</span>
          <span className="block text-[10px] tracking-[0.45em] text-[#1a1d2b] uppercase">Textile Mills · 1952</span>
        </a>
        <nav aria-label="Primary" className="hidden items-center gap-9 text-xs tracking-[0.2em] text-[#1a1d2b]/70 uppercase md:flex">
          {links.slice(0, 3).map((l) => <a key={l.href} href={l.href} className="hover:text-[#233d7a]">{l.label}</a>)}
          <a href="#enquire" className="border border-[#233d7a] px-5 py-2.5 text-[#233d7a] hover:bg-[#233d7a] hover:text-[#f4efe4]">Trade enquiry</a>
        </nav>
        <MobileMenu links={links} variant="fullscreen" buttonClassName="text-[#233d7a]" panelClassName="bg-[#233d7a] text-[#f4efe4]" linkClassName="font-cormorant text-5xl italic" />
      </div>
      <div className={`h-3 ${weave}`} aria-hidden />
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="bg-[#f4efe4] px-5 pt-16 pb-24 md:px-10">
      <div className="mx-auto max-w-7xl">
        <Reveal className="text-center">
          <p className="font-archivo text-xs tracking-[0.4em] text-[#233d7a] uppercase">Spinning · Weaving · Processing · Export</p>
          <h1 className="mx-auto mt-6 max-w-5xl font-cormorant text-[clamp(3rem,8vw,7.5rem)] leading-[0.95] font-medium text-[#1a1d2b]">Seventy years of <em className="text-[#233d7a]">thread,</em> woven into every metre.</h1>
        </Reveal>
        <div className="mt-14 grid grid-cols-1 gap-4 md:grid-cols-[1fr_1.6fr_1fr] [&>*]:min-w-0">
          <Reveal variant="clip" className="relative hidden aspect-[3/4] overflow-hidden md:block"><Photo photo={p.gallery[5]} sizes="25vw" className="object-cover" frameClassName="absolute inset-0" /></Reveal>
          <Reveal variant="clip" delay={0.1} className="relative aspect-[4/3] overflow-hidden md:aspect-auto"><Photo photo={p.gallery[3]} priority sizes="(min-width:768px) 45vw, 100vw" className="object-cover" frameClassName="absolute inset-0" /></Reveal>
          <Reveal variant="clip" delay={0.2} className="relative hidden aspect-[3/4] overflow-hidden md:block"><Photo photo={p.gallery[0]} sizes="25vw" className="object-cover" frameClassName="absolute inset-0" /></Reveal>
        </div>
      </div>
    </section>
  );
}

function Heritage() {
  const t = [
    ["1952", "Founded in Bhiwandi", "Seth Ramnath Agarwal starts with 24 handlooms and a single dye vat."],
    ["1978", "First power looms", "Expansion to 200 Sulzer looms; first shipment of grey cloth to Dubai."],
    ["1996", "Integrated mill", "Spinning and processing added at Ichalkaranji, 60,000 spindles."],
    ["2014", "Air-jet weaving", "380 Toyota air-jet looms. GOTS and OEKO-TEX certification."],
    ["2026", "Today", "45 million metres a year, exported to 32 countries."],
  ];
  return (
    <section id="heritage" className={`bg-[#233d7a] px-5 py-24 md:px-10`}>
      <div className="mx-auto max-w-6xl">
        <Reveal className="text-center"><h2 className="font-cormorant text-5xl text-[#f4efe4] italic md:text-6xl">The thread of our story</h2></Reveal>
        <ol className="relative mt-16 grid gap-10 md:grid-cols-5 md:gap-6">
          <span className="absolute top-3 right-0 left-0 hidden h-px bg-[#f4efe4]/30 md:block" aria-hidden />
          {t.map(([y, h, d], i) => (
            <Reveal as="li" key={y} delay={i * 0.08} className="relative font-archivo">
              <span className="relative z-10 block size-6 rotate-45 border-2 border-[#f4efe4] bg-[#233d7a]" aria-hidden />
              <p className="mt-5 font-cormorant text-4xl text-[#f4efe4]">{y}</p>
              <h3 className="mt-1 text-sm font-semibold tracking-wider text-[#f4efe4] uppercase">{h}</h3>
              <p className="mt-2 text-sm text-[#f4efe4]/65">{d}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Fabrics() {
  const f = [
    [p.gallery[1], "Cotton shirtings", "40s – 120s, poplin, oxford, dobby", "From 3,000 m"],
    [p.gallery[4], "Dyed yarns", "Combed cotton 20s – 80s, dyed to shade", "From 500 kg"],
    [p.gallery[2], "Home textiles", "Sheeting, upholstery & drapery", "From 2,000 m"],
    [p.s.factory, "Greige fabric", "Loom-state for processors", "From 10,000 m"],
  ] as const;
  return (
    <section id="fabrics" className={`bg-[#f4efe4] px-5 py-24 md:px-10 ${weave}`}>
      <div className="mx-auto max-w-7xl">
        <Reveal className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="font-cormorant text-5xl text-[#1a1d2b] md:text-6xl">Our fabric range</h2>
          <p className="font-archivo text-xs tracking-[0.25em] text-[#233d7a] uppercase">Minimum order quantities shown</p>
        </Reveal>
        <Stagger className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {f.map(([ph, t, d, moq]) => (
            <StaggerItem key={t} as="article" className="bg-[#f4efe4] font-archivo">
              <div className="relative aspect-[3/4] overflow-hidden"><Photo photo={ph} sizes="(min-width:1024px) 24vw, (min-width:640px) 48vw, 100vw" className="object-cover transition duration-700 hover:scale-105" frameClassName="absolute inset-0" /></div>
              <h3 className="mt-4 font-cormorant text-2xl font-semibold text-[#1a1d2b]">{t}</h3>
              <p className="text-sm text-[#1a1d2b]/60">{d}</p>
              <p className="mt-2 text-xs tracking-widest text-[#233d7a] uppercase">{moq}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function Export() {
  return (
    <section id="export" className="relative overflow-hidden bg-[#1a1d2b] px-5 py-24 md:px-10">
      <Parallax offset={60} className="absolute inset-0 opacity-25"><Photo photo={p.hero} sizes="100vw" className="object-cover" frameClassName="absolute -inset-16" /></Parallax>
      <div className="relative mx-auto max-w-7xl">
        <Reveal className="flex items-center gap-3 font-archivo text-xs tracking-[0.3em] text-[#f4efe4]/70 uppercase"><Globe2 className="size-5" aria-hidden /> Export house · Star status</Reveal>
        <div className="mt-8 grid grid-cols-2 gap-8 md:grid-cols-4">
          {[[45, "M", "metres a year"], [32, "", "export countries"], [3800, "", "people employed"], [70, "+", "years of weaving"]].map(([n, s, l]) => (
            <Reveal key={l as string}>
              <CountUp to={n as number} suffix={s as string} className="font-cormorant text-6xl text-[#f4efe4] md:text-7xl" />
              <p className="mt-1 font-archivo text-sm text-[#f4efe4]/60">{l as string}</p>
            </Reveal>
          ))}
        </div>
      </div>
      <div className="relative mt-16 border-y border-[#f4efe4]/20 py-5">
        <Marquee speed={40}>
          {["United Kingdom", "Germany", "UAE", "Bangladesh", "Sri Lanka", "USA", "Italy", "Japan", "South Africa", "Turkey"].map((c) => (
            <span key={c} className="mx-8 font-cormorant text-3xl text-[#f4efe4] italic">{c} ·</span>
          ))}
        </Marquee>
      </div>
    </section>
  );
}

function Enquire() {
  return (
    <section id="enquire" className="bg-[#f4efe4] px-5 py-24 md:px-10">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2">
        <Reveal>
          <h2 className="font-cormorant text-5xl text-[#1a1d2b] md:text-6xl">Trade enquiry</h2>
          <p className="mt-4 font-archivo text-[#1a1d2b]/65">Swatch cards and price lists for buying houses, garment exporters and home-textile brands. FOB Nhava Sheva or CIF.</p>
          <p className="mt-8 font-archivo text-sm leading-7 text-[#1a1d2b]/75">Export desk: +91 22 2201 8890<br />export@shreetextilemills.com</p>
        </Reveal>
        <ContactForm
          className="border border-[#233d7a]/30 bg-white p-6 font-archivo md:p-8"
          fields={[
            { name: "company", label: "Company", type: "text", required: true, half: true },
            { name: "country", label: "Country", type: "text", required: true, half: true },
            { name: "email", label: "Email", type: "email", required: true, half: true },
            { name: "range", label: "Fabric range", type: "select", options: ["Cotton shirtings", "Dyed yarns", "Home textiles", "Greige fabric"], required: true, half: true },
            { name: "qty", label: "Quantity per style (metres)", type: "number" },
            { name: "spec", label: "Construction, width, finish", type: "textarea", rows: 3 },
          ]}
          labelClassName="text-[11px] tracking-[0.2em] text-[#233d7a] uppercase"
          inputClassName="border-b border-[#1a1d2b]/25 bg-transparent px-1 py-2.5 text-[#1a1d2b] focus:border-[#233d7a]"
          buttonClassName="w-full bg-[#233d7a] py-4 text-xs tracking-[0.3em] text-[#f4efe4] uppercase hover:bg-[#1a1d2b]"
          submitLabel="Request swatch card"
          successClassName="text-[#1a1d2b]"
          successTitle="Thank you"
          successMessage="Our export desk will send swatch cards and a price list within two working days."
        />
      </div>
    </section>
  );
}

function Process() {
  const s = [
    ["Spinning", "Combed cotton yarn, 30s to 100s count."],
    ["Weaving", "220 air-jet looms running three shifts."],
    ["Dyeing", "Reactive and vat dyes with an effluent treatment plant."],
    ["Finishing", "Mercerising, sanforising and soft finishes."],
    ["Inspection", "Four-point fabric inspection on every roll."],
  ];
  return (
    <section id="process" className="relative overflow-hidden bg-[#1a1d2b] px-5 py-24 font-archivo text-[#f4efe4] md:px-10">
      <div className="mx-auto max-w-7xl">
        <h2 className="font-cormorant text-5xl text-[#f4efe4] italic md:text-6xl">Fibre to finished roll</h2>
        <div className="mt-12 grid gap-px bg-[#f4efe4]/15 sm:grid-cols-2 lg:grid-cols-5">
          {s.map(([t, d], i) => (
            <Reveal key={t} variant="fade" delay={i * 0.08} className="bg-[#1a1d2b] p-6">
              <p className="font-cormorant text-4xl text-[#f4efe4]/40 italic">{String(i + 1).padStart(2, "0")}</p>
              <h3 className="mt-3 text-lg font-semibold">{t}</h3>
              <p className="mt-2 text-sm text-[#f4efe4]/65">{d}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Buyers() {
  const b = [
    ["Shirting brands", "Poplin, oxford and twill in 1,200+ shades."],
    ["Home textiles", "Sateen and percale for bedding exporters."],
    ["Uniform makers", "Poly-cotton blends tested for 100 industrial washes."],
  ];
  return (
    <section id="buyers" className="bg-[#f4efe4] px-5 py-24 font-archivo md:px-10">
      <div className="mx-auto max-w-7xl">
        <h2 className="font-cormorant text-5xl text-[#1a1d2b] italic md:text-6xl">Who we weave for</h2>
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {b.map(([t, d], i) => (
            <Reveal key={t} delay={i * 0.1} className="border-t-2 border-[#233d7a] pt-6">
              <h3 className="font-cormorant text-3xl text-[#233d7a]">{t}</h3>
              <p className="mt-2 text-[#1a1d2b]/70">{d}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#233d7a] font-archivo text-sm text-[#f4efe4]/60">
      <div className={`h-3 ${weave}`} aria-hidden />
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-5 py-10 md:flex-row md:px-10">
        <p className="font-cormorant text-2xl text-[#f4efe4] italic">Shree Textile Mills</p>
        <p>Ichalkaranji, Maharashtra · Bhiwandi · Mumbai</p>
        <p>© 2026</p>
      </div>
    </footer>
  );
}

export default function B2B05() {
  return (
    <div className="bg-[#f4efe4]">
      <Header />
      <main>
        <Hero />
        <Heritage />
        <Fabrics />
        <Export />
        <Process />
        <Buyers />
        <Enquire />
      </main>
      <Footer />
    </div>
  );
}
