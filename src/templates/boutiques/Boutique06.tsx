import { Ruler, Scissors, Shirt, Truck } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Reveal, Stagger, StaggerItem } from "@/components/animations/Reveal";
import { ScrollZoom } from "@/components/animations/Motion";
import { getPhotos } from "@/lib/images";

/* Monochrome Men — "Tailored Menswear": charcoal & camel, Gloock + Inter Tight, made-to-measure process. */

const p = getPhotos("boutique-06");
const links = [
  { label: "Suiting", href: "#suiting" },
  { label: "Made to measure", href: "#mtm" },
  { label: "Fabrics", href: "#fabrics" },
  { label: "Book a fitting", href: "#fitting" },
];

function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-[#c19a6b]/25 bg-[#1b1b1d]/95 font-inter-tight backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
        <a href="#top" className="font-gloock text-2xl text-[#f2efe9]">Monochrome<span className="text-[#c19a6b]">.</span></a>
        <nav aria-label="Primary" className="hidden gap-8 text-sm text-[#f2efe9]/70 md:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="hover:text-[#c19a6b]">{l.label}</a>
          ))}
        </nav>
        <MobileMenu links={links} variant="drawer" buttonClassName="text-[#f2efe9]" panelClassName="bg-[#1b1b1d] text-[#f2efe9]" linkClassName="font-gloock text-3xl" />
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="bg-[#1b1b1d] text-[#f2efe9]">
      <div className="mx-auto grid max-w-7xl lg:grid-cols-2">
        <div className="flex flex-col justify-center px-5 py-20 lg:py-0 lg:pr-16">
          <Reveal variant="up">
            <p className="font-inter-tight text-xs tracking-[0.35em] text-[#c19a6b] uppercase">Tailors since 1986 · Mumbai</p>
            <h1 className="mt-6 font-gloock text-[clamp(3rem,6vw,5.6rem)] leading-[0.98]">Cut for you. Not for a size chart.</h1>
            <p className="mt-6 max-w-md font-inter-tight text-lg text-[#f2efe9]/65">Made-to-measure suits, shirts and bandhgalas — 28 measurements, two fittings, Italian and English cloth.</p>
            <div className="mt-8 flex gap-3 font-inter-tight text-sm">
              <a href="#fitting" className="bg-[#c19a6b] px-7 py-4 font-semibold text-[#1b1b1d] hover:bg-[#f2efe9]">Book a fitting</a>
              <a href="#mtm" className="border border-[#f2efe9]/25 px-7 py-4 hover:border-[#c19a6b]">How it works</a>
            </div>
          </Reveal>
        </div>
        <ScrollZoom from={1.1} to={1} className="relative min-h-[520px] overflow-hidden">
          <Photo photo={p.tall} priority sizes="(min-width:1024px) 50vw, 100vw" frameClassName="absolute inset-0" />
        </ScrollZoom>
      </div>
    </section>
  );
}

function Suiting() {
  const s = [
    { t: "Two-piece suit", pr: "from ₹48,000", photo: p.s.menswear },
    { t: "Bandhgala", pr: "from ₹38,000", photo: p.gallery[4] },
    { t: "Overshirt & jacket", pr: "from ₹18,500", photo: p.gallery[2] },
    { t: "Dress shoes", pr: "from ₹14,000", photo: p.gallery[5] },
  ];
  return (
    <section id="suiting" className="bg-[#f2efe9] px-5 py-24">
      <div className="mx-auto max-w-7xl">
        <div className="flex items-end justify-between">
          <h2 className="font-gloock text-5xl text-[#1b1b1d]">The wardrobe</h2>
          <p className="hidden font-inter-tight text-sm text-[#1b1b1d]/55 md:block">All made to measure in 3–4 weeks</p>
        </div>
        <Stagger className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {s.map((x) => (
            <StaggerItem key={x.t} className="group">
              <Photo photo={x.photo} sizes="(min-width:1024px) 25vw, 50vw" frameClassName="aspect-[3/4]" className="grayscale-[0.4] transition duration-700 group-hover:scale-105 group-hover:grayscale-0" />
              <div className="mt-4 flex items-baseline justify-between border-t border-[#1b1b1d] pt-3">
                <h3 className="font-gloock text-xl text-[#1b1b1d]">{x.t}</h3>
                <p className="font-inter-tight text-sm text-[#1b1b1d]/60">{x.pr}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function Mtm() {
  const steps = [
    { icon: Ruler, t: "Measure", d: "28 measurements and posture notes, at our store or your office." },
    { icon: Shirt, t: "Choose", d: "Cloth, lining, lapel, buttons, monogram. 400+ swatches." },
    { icon: Scissors, t: "Cut & baste", d: "Your own paper pattern, hand-cut and basted for the first fitting." },
    { icon: Truck, t: "Final fit", d: "Second fitting, final pressing and delivery in 3–4 weeks." },
  ];
  return (
    <section id="mtm" className="bg-[#1b1b1d] px-5 py-24 text-[#f2efe9]">
      <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h2 className="font-gloock text-5xl">Made to measure, in four fittings of patience.</h2>
          <div className="mt-10 grid grid-cols-2 gap-3">
            <Reveal variant="clip"><Photo photo={p.gallery[0]} sizes="20vw" frameClassName="aspect-square" /></Reveal>
            <Reveal variant="clip" delay={0.1}><Photo photo={p.gallery[3]} sizes="20vw" frameClassName="aspect-square" /></Reveal>
          </div>
        </div>
        <ol className="grid gap-px bg-[#c19a6b]/25 sm:grid-cols-2 lg:col-span-7">
          {steps.map((s, i) => (
            <Reveal as="li" key={s.t} delay={i * 0.08} className="bg-[#1b1b1d] p-8">
              <p className="font-gloock text-6xl text-[#c19a6b]/40">0{i + 1}</p>
              <s.icon className="mt-4 size-6 text-[#c19a6b]" aria-hidden />
              <h3 className="mt-3 font-gloock text-2xl">{s.t}</h3>
              <p className="mt-2 font-inter-tight text-sm text-[#f2efe9]/60">{s.d}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Fabrics() {
  const f = [
    ["Vitale Barberis Canonico", "Super 130s wool", "Italy", "#3a3d44"],
    ["Holland & Sherry", "Crispaire", "England", "#5b4a3a"],
    ["Loro Piana", "Tasmanian wool", "Italy", "#28303d"],
    ["Raymond Ultimate", "Linen-wool", "India", "#a68b6a"],
    ["Dormeuil", "Amadeus 365", "England", "#1f1f22"],
  ];
  return (
    <section id="fabrics" className="bg-[#f2efe9] px-5 py-24">
      <div className="mx-auto max-w-5xl">
        <h2 className="font-gloock text-5xl text-[#1b1b1d]">The cloth room</h2>
        <ul className="mt-10 divide-y divide-[#1b1b1d]/15 border-y border-[#1b1b1d]/15 font-inter-tight">
          {f.map(([mill, cloth, origin, c]) => (
            <li key={mill} className="grid grid-cols-12 items-center gap-3 py-5">
              <span className="col-span-2 h-10 md:col-span-1" style={{ background: c }} aria-hidden />
              <span className="col-span-10 font-gloock text-xl text-[#1b1b1d] md:col-span-5">{mill}</span>
              <span className="col-span-8 text-sm text-[#1b1b1d]/65 md:col-span-4">{cloth}</span>
              <span className="col-span-4 text-right text-sm text-[#c19a6b] md:col-span-2">{origin}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Fitting() {
  return (
    <section id="fitting" className="grid bg-[#1b1b1d] text-[#f2efe9] lg:grid-cols-2">
      <Photo photo={p.gallery[1]} sizes="(min-width:1024px) 50vw, 100vw" frameClassName="min-h-[420px]" />
      <div className="px-5 py-16 md:px-14">
        <h2 className="font-gloock text-5xl">Book a fitting</h2>
        <p className="mt-3 font-inter-tight text-[#f2efe9]/60">Store, office or home visit across Mumbai.</p>
        <ContactForm
          className="mt-8 font-inter-tight"
          fields={[
            { name: "name", label: "Name", type: "text", required: true, half: true },
            { name: "phone", label: "Phone", type: "tel", required: true, half: true },
            { name: "garment", label: "Garment", type: "select", options: ["Suit", "Bandhgala", "Shirts", "Wedding wardrobe", "Alterations"], required: true, half: true },
            { name: "where", label: "Where", type: "select", options: ["Colaba store", "My office", "My home"], required: true, half: true },
            { name: "date", label: "Date", type: "date", required: true },
          ]}
          labelClassName="text-xs tracking-[0.25em] text-[#f2efe9]/50 uppercase"
          inputClassName="border-0 border-b border-[#f2efe9]/25 bg-transparent px-0 py-3 text-[#f2efe9] focus:border-[#c19a6b]"
          buttonClassName="bg-[#c19a6b] px-10 py-4 text-sm font-semibold text-[#1b1b1d] hover:bg-[#f2efe9]"
          submitLabel="Request fitting"
          successTitle="Appointment noted."
          successMessage="Your tailor will call to confirm the time and address."
        />
      </div>
    </section>
  );
}

function Guide() {
  const g = [
    ["Shoulders", "The seam should sit where your shoulder ends, with no dimple below it."],
    ["Sleeve", "Show a quarter to half an inch of shirt cuff when your arms hang."],
    ["Jacket length", "Covers the seat of your trousers, ending around the knuckles."],
    ["Trouser break", "A slight or no break for a clean line; more for a classic look."],
  ];
  return (
    <section id="fit-guide" className="bg-[#f2efe9] px-5 py-24 font-inter-tight">
      <div className="mx-auto max-w-7xl">
        <h2 className="font-gloock text-5xl text-[#1b1b1d]">How a suit should fit</h2>
        <div className="mt-12 grid gap-8 md:grid-cols-4">
          {g.map(([t, d], i) => (
            <Reveal key={t} delay={i * 0.08} className="border-t-2 border-[#c19a6b] pt-6">
              <p className="font-gloock text-4xl text-[#c19a6b]">{String(i + 1).padStart(2, "0")}</p>
              <h3 className="mt-3 text-lg font-semibold text-[#1b1b1d]">{t}</h3>
              <p className="mt-2 text-sm text-[#1b1b1d]/70">{d}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Clients() {
  const q = [
    ["Three suits in, and they still remember I stand with one shoulder lower. That's what tailoring means.", "Karthik, Bengaluru"],
    ["My wedding bandhgala was finished in five weeks and fit perfectly at the last fitting.", "Nikhil, Mumbai"],
  ];
  return (
    <section id="clients" className="bg-[#1b1b1d] px-5 py-24 font-inter-tight text-[#f2efe9]">
      <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-2">
        {q.map(([t, n], i) => (
          <Reveal key={n} variant="fade" delay={i * 0.12}>
            <p className="font-gloock text-3xl leading-snug">&ldquo;{t}&rdquo;</p>
            <p className="mt-6 text-sm tracking-widest text-[#c19a6b] uppercase">{n}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-[#c19a6b]/25 bg-[#141416] px-5 py-12 font-inter-tight text-sm text-[#f2efe9]/55">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 md:flex-row">
        <p className="font-gloock text-2xl text-[#f2efe9]">Monochrome<span className="text-[#c19a6b]">.</span></p>
        <p>4 Mereweather Road, Colaba, Mumbai 400001</p>
        <a href="tel:+912222875500" className="hover:text-[#c19a6b]">022 2287 5500</a>
        <p>© 2026 Monochrome Men</p>
      </div>
    </footer>
  );
}

export default function Boutique06() {
  return (
    <div className="bg-[#1b1b1d]">
      <Header />
      <main>
        <Hero />
        <Suiting />
        <Mtm />
        <Fabrics />
        <Guide />
        <Clients />
        <Fitting />
      </main>
      <Footer />
    </div>
  );
}
