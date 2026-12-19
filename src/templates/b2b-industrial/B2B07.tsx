import { Wheat, Sprout, Factory, Ship, Leaf, BadgeCheck } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Reveal, Stagger, StaggerItem } from "@/components/animations/Reveal";
import { Parallax } from "@/components/animations/Motion";
import { getPhotos } from "@/lib/images";
import { Accordion } from "@/components/ui/Disclosure";

/* AgroPure Foods — "Agri Wholesale": fresh green, harvest yellow, wavy field lines, farm-to-pack chain. Young Serif + Rubik. */

const p = getPhotos("b2b-07");
const links = [
  { label: "Products", href: "#products" },
  { label: "Farm to pack", href: "#chain" },
  { label: "Calendar", href: "#calendar" },
  { label: "Bulk enquiry", href: "#enquiry" },
];

const products = [
  ["Basmati rice", "1121 Sella, Pusa, Traditional", "25 t", "#e9c46a"],
  ["Wheat & atta", "MP Sharbati, Lokwan, chakki atta", "20 t", "#d4a373"],
  ["Pulses", "Toor, moong, chana, masoor dal", "10 t", "#f4a261"],
  ["Whole spices", "Cumin, coriander, turmeric fingers", "5 t", "#bc6c25"],
  ["Maize", "Feed and starch grade, < 14% moisture", "50 t", "#ffd166"],
  ["Oilseeds", "Mustard, soybean, groundnut", "20 t", "#8a9a5b"],
];
const months = ["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"];
const crops: [string, number[]][] = [["Wheat", [2, 3, 4]], ["Basmati", [9, 10, 11]], ["Maize", [8, 9, 10]], ["Chana", [1, 2, 3]], ["Mustard", [1, 2]], ["Turmeric", [0, 1, 2]]];

function Header() {
  return (
    <header className="bg-[#f6f8ee] font-rubik">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 md:px-10">
        <a href="#top" className="flex items-center gap-2 font-young-serif text-2xl text-[#1d2a14]">
          <span className="grid size-10 place-items-center rounded-full bg-[#3f7d20] text-[#f6f8ee]"><Sprout className="size-5" aria-hidden /></span> AgroPure
        </a>
        <nav aria-label="Primary" className="hidden items-center gap-7 text-sm font-medium text-[#1d2a14]/70 md:flex">
          {links.slice(0, 3).map((l) => <a key={l.href} href={l.href} className="hover:text-[#3f7d20]">{l.label}</a>)}
          <a href="#enquiry" className="rounded-full bg-[#3f7d20] px-5 py-2.5 text-white hover:bg-[#1d2a14]">Bulk enquiry</a>
        </nav>
        <MobileMenu links={links} variant="sheet" buttonClassName="text-[#1d2a14]" panelClassName="rounded-t-[2rem] bg-[#f6f8ee] text-[#1d2a14]" linkClassName="font-young-serif text-3xl" />
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-[#1d2a14]">
      <Parallax offset={60} className="absolute inset-0"><Photo photo={p.gallery[5]} priority sizes="100vw" className="object-cover" frameClassName="absolute -inset-16" /></Parallax>
      <div className="absolute inset-0 bg-gradient-to-r from-[#1d2a14]/90 via-[#1d2a14]/60 to-transparent" />
      <div className="relative mx-auto max-w-7xl px-5 py-28 md:px-10 md:py-36">
        <Reveal className="max-w-2xl">
          <p className="inline-flex items-center gap-2 rounded-full bg-[#ffd166] px-4 py-1.5 font-rubik text-sm font-medium text-[#1d2a14]"><Wheat className="size-4" aria-hidden /> Rabi 2026 wheat arrivals open</p>
          <h1 className="mt-6 font-young-serif text-[clamp(3rem,7vw,6rem)] leading-[1] text-[#f6f8ee]">From 9,000 farms to your factory floor.</h1>
          <p className="mt-6 font-rubik text-lg text-[#f6f8ee]/80">Cleaned, graded and sortexed grains, pulses and spices for food processors, exporters and institutional buyers.</p>
          <div className="mt-8 flex flex-wrap gap-3 font-rubik font-medium">
            <a href="#products" className="rounded-full bg-[#ffd166] px-7 py-4 text-[#1d2a14] hover:bg-white">View products</a>
            <a href="#enquiry" className="rounded-full border border-[#f6f8ee]/50 px-7 py-4 text-[#f6f8ee] hover:bg-[#f6f8ee]/10">Request samples</a>
          </div>
        </Reveal>
      </div>
      <svg viewBox="0 0 1440 60" className="relative block w-full text-[#f6f8ee]" preserveAspectRatio="none" aria-hidden><path d="M0 40 C240 0 480 60 720 30 C960 0 1200 50 1440 20 V60 H0Z" fill="currentColor" /></svg>
    </section>
  );
}

function Products() {
  return (
    <section id="products" className="bg-[#f6f8ee] px-5 py-24 md:px-10">
      <div className="mx-auto max-w-7xl">
        <Reveal className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="font-young-serif text-5xl text-[#1d2a14]">What we supply</h2>
          <p className="font-rubik text-sm text-[#1d2a14]/60">Minimum order shown per lot · ex-Indore warehouse</p>
        </Reveal>
        <Stagger className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {products.map(([n, d, moq, c]) => (
            <StaggerItem key={n} as="article" className="relative overflow-hidden rounded-3xl bg-white p-6 font-rubik shadow-sm">
              <span className="absolute -top-8 -right-8 size-28 rounded-full opacity-60" style={{ background: c }} aria-hidden />
              <Wheat className="relative size-8 text-[#3f7d20]" aria-hidden />
              <h3 className="relative mt-4 font-young-serif text-2xl text-[#1d2a14]">{n}</h3>
              <p className="relative mt-1 text-[#1d2a14]/65">{d}</p>
              <p className="relative mt-5 inline-block rounded-full bg-[#3f7d20]/10 px-3 py-1 text-sm font-medium text-[#3f7d20]">MOQ {moq}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function Chain() {
  const c = [
    [Sprout, "Sourced", "Direct from 9,000 farmers via 42 FPOs in MP and Rajasthan.", p.gallery[3]],
    [Wheat, "Harvested", "Moisture-checked at the farm gate; paid within 48 hours.", p.gallery[2]],
    [Factory, "Processed", "Destoned, sortexed and graded in our Indore plant.", p.hero],
    [Ship, "Shipped", "Bagged in 25–50 kg PP or jumbo bags, by rail, road or container.", p.cta],
  ] as const;
  return (
    <section id="chain" className="bg-[#3f7d20] px-5 py-24 md:px-10">
      <div className="mx-auto max-w-7xl">
        <Reveal><h2 className="font-young-serif text-5xl text-[#f6f8ee]">Farm to pack, fully traced</h2></Reveal>
        <div className="mt-12 grid gap-6 md:grid-cols-4">
          {c.map(([Icon, t, d, ph], i) => (
            <Reveal key={t} delay={i * 0.08} className="font-rubik">
              <div className="relative aspect-square overflow-hidden rounded-[2rem]"><Photo photo={ph} sizes="(min-width:768px) 24vw, 100vw" className="object-cover" frameClassName="absolute inset-0" /></div>
              <p className="mt-5 flex items-center gap-2 text-sm font-medium text-[#ffd166]"><Icon className="size-4" aria-hidden /> Step {i + 1}</p>
              <h3 className="mt-1 font-young-serif text-2xl text-[#f6f8ee]">{t}</h3>
              <p className="mt-1 text-sm text-[#f6f8ee]/75">{d}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Calendar() {
  return (
    <section id="calendar" className="bg-[#f6f8ee] px-5 py-24 md:px-10">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1fr_1.6fr]">
        <Reveal>
          <h2 className="font-young-serif text-5xl text-[#1d2a14]">Harvest calendar</h2>
          <p className="mt-4 font-rubik text-[#1d2a14]/65">Fresh-crop arrival windows. Book forward contracts 60 days ahead for the best rates.</p>
          <ul className="mt-8 space-y-3 font-rubik text-sm">
            {[[BadgeCheck, "FSSAI licensed · APEDA registered"], [Leaf, "India Organic & NPOP certified lots"], [BadgeCheck, "Lab reports for aflatoxin & pesticide residue"]].map(([Icon, t]) => {
              const I = Icon as typeof Leaf;
              return <li key={t as string} className="flex items-center gap-3 text-[#1d2a14]"><I className="size-5 text-[#3f7d20]" aria-hidden />{t as string}</li>;
            })}
          </ul>
        </Reveal>
        <Reveal delay={0.1} className="overflow-x-auto rounded-3xl bg-white p-5 shadow-sm">
          <table className="w-full min-w-[520px] font-rubik text-sm">
            <thead><tr><th className="py-2 text-left font-medium text-[#1d2a14]/60">Crop</th>{months.map((m, i) => <th key={i} className="w-8 py-2 text-center font-medium text-[#1d2a14]/60">{m}</th>)}</tr></thead>
            <tbody>
              {crops.map(([c, on]) => (
                <tr key={c} className="border-t border-[#1d2a14]/5">
                  <td className="py-3 font-medium text-[#1d2a14]">{c}</td>
                  {months.map((_, i) => <td key={i} className="py-3"><span className={`mx-auto block h-4 rounded-full ${on.includes(i) ? "bg-[#3f7d20]" : "bg-[#1d2a14]/5"}`} /></td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </Reveal>
      </div>
    </section>
  );
}

function Enquiry() {
  return (
    <section id="enquiry" className="bg-[#ffd166] px-5 py-24 md:px-10">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2">
        <Reveal>
          <h2 className="font-young-serif text-5xl text-[#1d2a14]">Bulk enquiry & samples</h2>
          <p className="mt-4 font-rubik text-[#1d2a14]/75">1 kg samples couriered free to registered buyers. Daily rate sheet by WhatsApp.</p>
          <div className="relative mt-8 aspect-[16/10] overflow-hidden rounded-[2rem]"><Photo photo={p.s.warehouse} sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" frameClassName="absolute inset-0" /></div>
        </Reveal>
        <ContactForm
          className="rounded-[2rem] bg-[#f6f8ee] p-6 font-rubik md:p-8"
          fields={[
            { name: "company", label: "Company", type: "text", required: true, half: true },
            { name: "phone", label: "WhatsApp number", type: "tel", required: true, half: true },
            { name: "product", label: "Product", type: "select", options: products.map((x) => x[0]), required: true, half: true },
            { name: "qty", label: "Monthly quantity (t)", type: "number", required: true, half: true },
            { name: "buyer", label: "You are a", type: "select", options: ["Food processor", "Exporter", "Wholesaler", "Institution / caterer"] },
            { name: "spec", label: "Grade, packing & delivery", type: "textarea", rows: 3 },
          ]}
          labelClassName="text-sm font-medium text-[#1d2a14]"
          inputClassName="rounded-xl border border-[#1d2a14]/15 bg-white px-4 py-3 text-[#1d2a14] focus:border-[#3f7d20]"
          buttonClassName="w-full rounded-full bg-[#3f7d20] py-4 font-medium text-white hover:bg-[#1d2a14]"
          submitLabel="Send enquiry"
          successClassName="text-[#1d2a14]"
          successTitle="Thank you 🌾"
          successMessage="Our trade desk will WhatsApp today's rates and arrange samples."
        />
      </div>
    </section>
  );
}

function Quality() {
  const q = [
    ["Moisture tested", "Every lot checked below 12% before packing."],
    ["Sortex cleaned", "Optical sorting removes stones, husk and discoloured grain."],
    ["Pesticide screened", "Residue testing at an accredited third-party lab."],
    ["Lot traceability", "Batch code links each bag to its farm cluster and harvest date."],
  ];
  return (
    <section id="quality" className="bg-[#f6f8ee] px-5 py-24 font-rubik md:px-10">
      <div className="mx-auto max-w-6xl">
        <h2 className="font-young-serif text-5xl text-[#1d2a14]">Quality you can trace</h2>
        <Stagger className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {q.map(([t, d]) => (
            <StaggerItem key={t} className="rounded-[2rem] border-2 border-[#3f7d20]/30 bg-white p-7">
              <span className="inline-block rounded-full bg-[#ffd166] px-3 py-1 text-xs font-semibold text-[#1d2a14]">Checked</span>
              <h3 className="mt-4 font-young-serif text-xl text-[#1d2a14]">{t}</h3>
              <p className="mt-2 text-sm text-[#1d2a14]/70">{d}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section id="faq" className="bg-[#3f7d20] px-5 py-24 font-rubik text-[#f6f8ee] md:px-10">
      <div className="mx-auto max-w-3xl">
        <h2 className="font-young-serif text-5xl">Buyer questions</h2>
        <Reveal className="mt-10">
          <Accordion
            items={[
              { title: "What's the minimum order?", content: "One tonne per product for domestic buyers, and one 20-ft container for export." },
              { title: "Do you offer private labelling?", content: "Yes. We pack in your branded bags from 1 kg to 50 kg, with FSSAI labelling handled by us." },
              { title: "Can I get a sample first?", content: "Free 1 kg samples of up to three products, couriered within two days." },
            ]}
            itemClassName="mb-3 rounded-3xl bg-[#f6f8ee]/10"
            buttonClassName="px-6 py-5 font-semibold"
            panelClassName="px-6 pb-5 text-[#f6f8ee]/80"
          />
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#1d2a14] px-5 py-10 font-rubik text-sm text-[#f6f8ee]/55 md:px-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 md:flex-row">
        <p className="font-young-serif text-xl text-[#f6f8ee]">AgroPure Foods Pvt. Ltd.</p>
        <p>Sanwer Road Industrial Area, Indore 452015</p>
        <p>FSSAI Lic. 11425998000312</p>
      </div>
    </footer>
  );
}

export default function B2B07() {
  return (
    <div className="bg-[#f6f8ee]">
      <Header />
      <main>
        <Hero />
        <Products />
        <Chain />
        <Calendar />
        <Quality />
        <Faq />
        <Enquiry />
      </main>
      <Footer />
    </div>
  );
}
