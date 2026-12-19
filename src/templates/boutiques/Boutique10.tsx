import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Reveal, Stagger, StaggerItem } from "@/components/animations/Reveal";
import { Marquee } from "@/components/animations/Marquee";
import { getPhotos } from "@/lib/images";
import { Accordion } from "@/components/ui/Disclosure";

/* Rang Mahal Textiles — "Vibrant Bazaar": saffron, rani pink & teal colour blocks, Abril Fatface + Poppins. */

const p = getPhotos("boutique-10");
const links = [
  { label: "Weaves", href: "#weaves" },
  { label: "Weavers", href: "#weavers" },
  { label: "Bulk orders", href: "#bulk" },
];
const blocks = ["#ff9f1c", "#e6007e", "#0b5563", "#ffd23f"];

function Header() {
  return (
    <header className="sticky top-0 z-40 font-poppins">
      <div className="flex h-2" aria-hidden>
        {blocks.map((c) => <span key={c} className="flex-1" style={{ background: c }} />)}
      </div>
      <div className="bg-[#fff3e0]">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
          <a href="#top" className="font-abril text-3xl text-[#e6007e]">Rang Mahal</a>
          <nav aria-label="Primary" className="hidden gap-8 text-sm font-semibold text-[#0b5563] md:flex">
            {links.map((l) => (
              <a key={l.href} href={l.href} className="hover:text-[#e6007e]">{l.label}</a>
            ))}
          </nav>
          <MobileMenu links={links} variant="dropdown" buttonClassName="text-[#0b5563]" panelClassName="bg-[#0b5563] text-white" linkClassName="font-abril text-3xl" />
        </div>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="grid bg-[#fff3e0] lg:grid-cols-2">
      <div className="flex flex-col justify-center bg-[#e6007e] px-5 py-16 text-white md:px-12">
        <Reveal variant="up">
          <p className="font-poppins text-sm font-semibold tracking-widest uppercase">Handloom · Since 1958 · Ahmedabad</p>
          <h1 className="mt-5 font-abril text-[clamp(3rem,7vw,6.2rem)] leading-[0.95]">A riot of colour, woven by hand.</h1>
          <p className="mt-6 max-w-md font-poppins text-white/85">Ikat, ajrakh, bandhani, kalamkari and khadi — over 4,000 bolts by the metre, straight from the looms of Gujarat, Odisha and Andhra.</p>
          <div className="mt-8 flex flex-wrap gap-3 font-poppins text-sm font-semibold">
            <a href="#weaves" className="bg-[#ffd23f] px-7 py-4 text-[#0b5563] hover:bg-white">Explore weaves</a>
            <a href="#bulk" className="border-2 border-white px-7 py-4 hover:bg-white hover:text-[#e6007e]">Bulk & designers</a>
          </div>
        </Reveal>
      </div>
      <div className="grid grid-cols-2 grid-rows-2">
        <Photo photo={p.hero} priority sizes="(min-width:1024px) 50vw, 100vw" frameClassName="col-span-2 min-h-[280px]" />
        <Photo photo={p.gallery[1]} sizes="25vw" frameClassName="min-h-[200px]" />
        <div className="flex items-center justify-center bg-[#0b5563] p-6 text-center font-abril text-3xl text-[#ffd23f]">4,000+ bolts in stock</div>
      </div>
    </section>
  );
}

function Strip() {
  return (
    <Marquee className="bg-[#ff9f1c] py-4 font-abril text-4xl text-[#0b5563]" speed={35}>
      {["Ikat", "Ajrakh", "Bandhani", "Kalamkari", "Khadi", "Patola", "Jamdani", "Leheriya"].map((t, i) => (
        <span key={t} className="mx-8" style={{ color: i % 2 ? "#e6007e" : "#0b5563" }}>{t} ✺</span>
      ))}
    </Marquee>
  );
}

function Weaves() {
  const w = [
    { t: "Ikat", r: "Pochampally, Telangana", pr: "₹680/m", photo: p.gallery[4] },
    { t: "Ajrakh", r: "Kutch, Gujarat", pr: "₹540/m", photo: p.gallery[5] },
    { t: "Bandhani", r: "Jamnagar, Gujarat", pr: "₹420/m", photo: p.s.ethnic },
    { t: "Khadi", r: "Ponduru, Andhra", pr: "₹380/m", photo: p.gallery[2] },
    { t: "Patola", r: "Patan, Gujarat", pr: "₹2,400/m", photo: p.s.bridal },
    { t: "Ready sarees", r: "All regions", pr: "from ₹2,900", photo: p.tall },
  ];
  return (
    <section id="weaves" className="bg-[#fff3e0] px-5 py-24">
      <div className="mx-auto max-w-7xl">
        <h2 className="font-abril text-6xl text-[#0b5563]">The weaves</h2>
        <Stagger className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {w.map((x, i) => (
            <StaggerItem key={x.t} className="group overflow-hidden" >
              <div className="relative">
                <Photo photo={x.photo} sizes="(min-width:1024px) 33vw, 50vw" frameClassName="aspect-[4/3]" className="transition duration-700 group-hover:scale-105" />
                <span className="absolute top-0 left-0 px-3 py-1 font-poppins text-xs font-bold text-white" style={{ background: blocks[i % 4] === "#ffd23f" ? "#0b5563" : blocks[i % 4] }}>{x.pr}</span>
              </div>
              <div className="flex items-baseline justify-between p-4 text-white" style={{ background: i % 2 ? "#0b5563" : "#e6007e" }}>
                <h3 className="font-abril text-3xl">{x.t}</h3>
                <p className="font-poppins text-xs">{x.r}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function Weavers() {
  return (
    <section id="weavers" className="bg-[#0b5563] px-5 py-24 text-white">
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
        <div className="grid grid-cols-2 gap-3">
          <Reveal variant="clip" className="col-span-2">
            <Photo photo={p.gallery[3]} sizes="(min-width:1024px) 50vw, 100vw" frameClassName="aspect-[16/9]" />
          </Reveal>
          <Reveal variant="clip" delay={0.1}><Photo photo={p.gallery[0]} sizes="25vw" frameClassName="aspect-square" /></Reveal>
          <div className="flex flex-col justify-center bg-[#ffd23f] p-6 text-[#0b5563]">
            <p className="font-abril text-5xl">312</p>
            <p className="font-poppins text-sm font-semibold">weaver families paid fair-trade rates</p>
          </div>
        </div>
        <div>
          <h2 className="font-abril text-5xl">Meet the hands behind the cloth</h2>
          <p className="mt-6 font-poppins leading-relaxed text-white/80">Founded by Hiralal Patel in Manek Chowk in 1958, Rang Mahal still buys every bolt directly from weaving clusters. Each tag names the village, the weaver and the days it took on the loom.</p>
          <ul className="mt-8 grid grid-cols-2 gap-3 font-poppins text-sm font-semibold">
            {["Handloom Mark certified", "Natural & AZO-free dyes", "No power-loom copies", "Direct-to-weaver payment"].map((x, i) => (
              <li key={x} className="px-4 py-3 text-[#0b5563]" style={{ background: i % 2 ? "#ffd23f" : "#fff3e0" }}>{x}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Bulk() {
  return (
    <section id="bulk" className="bg-[#ffd23f] px-5 py-24">
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-2">
        <div>
          <h2 className="font-abril text-5xl text-[#0b5563]">Designers & bulk buyers</h2>
          <p className="mt-4 font-poppins text-[#0b5563]/80">Swatch books couriered in 48 hours. Trade pricing from 50 metres. Custom colourways from 200 metres.</p>
          <Photo photo={p.about} sizes="(min-width:768px) 50vw, 100vw" frameClassName="mt-8 aspect-[16/10]" />
        </div>
        <ContactForm
          className="bg-white p-8 font-poppins"
          fields={[
            { name: "name", label: "Name", type: "text", required: true, half: true },
            { name: "company", label: "Label / company", type: "text", half: true },
            { name: "email", label: "Email", type: "email", required: true, half: true },
            { name: "phone", label: "Phone", type: "tel", required: true, half: true },
            { name: "weave", label: "Weave", type: "select", options: ["Ikat", "Ajrakh", "Bandhani", "Khadi", "Patola", "Mixed"], required: true, half: true },
            { name: "metres", label: "Quantity (metres)", type: "number", required: true, half: true },
            { name: "notes", label: "Colours / notes", type: "textarea", rows: 3 },
          ]}
          labelClassName="text-sm font-semibold text-[#0b5563]"
          inputClassName="border-2 border-[#0b5563]/20 px-4 py-3 text-[#0b5563] focus:border-[#e6007e]"
          buttonClassName="w-full bg-[#e6007e] py-4 font-semibold text-white hover:bg-[#0b5563]"
          submitLabel="Request swatch book"
          successTitle="Swatches on the way!"
          successMessage="Our trade desk will confirm courier details within a day."
        />
      </div>
    </section>
  );
}

function Process() {
  const s = [
    ["Spin", "Cotton and silk yarn hand-spun on the charkha.", "#ff9f1c"],
    ["Dye", "Natural dyes: indigo, madder, turmeric and pomegranate.", "#e6007e"],
    ["Weave", "Pit looms in Varanasi, Chanderi and Pochampally.", "#0b5563"],
    ["Finish", "Washed, sun-dried and checked metre by metre.", "#ffd23f"],
  ];
  return (
    <section id="process" className="bg-[#fff3e0] px-5 py-24 font-poppins">
      <div className="mx-auto max-w-7xl">
        <h2 className="font-abril text-6xl text-[#0b5563]">From yarn to bolt</h2>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {s.map(([t, d, c], i) => (
            <Reveal key={t} variant="up" delay={i * 0.08} className="h-full">
              <div className="h-full rounded-3xl p-8" style={{ background: c, color: c === "#0b5563" || c === "#e6007e" ? "#fff" : "#0b0b0b" }}>
                <p className="font-abril text-5xl">{i + 1}</p>
                <h3 className="mt-4 text-2xl font-bold">{t}</h3>
                <p className="mt-2 text-sm opacity-85">{d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Prices() {
  const t = [
    ["10–49 m", "List price"],
    ["50–199 m", "12% off"],
    ["200–499 m", "20% off"],
    ["500 m +", "Quoted per order"],
  ];
  return (
    <section id="trade-prices" className="bg-[#0b5563] px-5 py-24 font-poppins text-white">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2">
        <div>
          <h2 className="font-abril text-6xl">Trade pricing</h2>
          <p className="mt-4 max-w-md text-white/75">For boutiques, designers and interior studios. Mix weaves within one order; the discount applies to the total metres.</p>
        </div>
        <div className="overflow-hidden rounded-3xl border-2 border-[#ffd23f]">
          {t.map(([q, d], i) => (
            <Reveal key={q} variant="right" delay={i * 0.07} className={`flex justify-between px-6 py-5 ${i % 2 ? "bg-white/5" : ""}`}>
              <span className="font-semibold">{q}</span>
              <span className="text-[#ffd23f]">{d}</span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section id="faq" className="bg-[#fff3e0] px-5 py-24 font-poppins">
      <div className="mx-auto max-w-4xl">
        <h2 className="font-abril text-6xl text-[#e6007e]">Good to know</h2>
        <Reveal className="mt-10">
          <Accordion
            items={[
              { title: "Can I order swatches first?", content: "Yes. A swatch card of up to 12 weaves costs ₹600, refunded on your first bulk order." },
              { title: "How long does a bulk order take?", content: "In-stock weaves ship in 5 days. Custom colours take 4–6 weeks on the loom." },
              { title: "Will colours match between batches?", content: "Natural dyes vary slightly. Order everything you need in one batch for a perfect match." },
            ]}
            itemClassName="mb-3 rounded-2xl border-2 border-[#0b5563] bg-white"
            buttonClassName="px-6 py-4 font-semibold text-[#0b5563]"
            panelClassName="px-6 pb-5 text-[#0b5563]/75"
          />
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#0b5563] font-poppins text-sm text-white/70">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 px-5 py-12 md:flex-row md:items-center">
        <p className="font-abril text-4xl text-[#ffd23f]">Rang Mahal</p>
        <p>Manek Chowk, Old City, Ahmedabad 380001</p>
        <a href="tel:+917922143958" className="hover:text-white">079 2214 3958</a>
        <p>© 2026 Rang Mahal Textiles</p>
      </div>
      <div className="flex h-3" aria-hidden>
        {blocks.map((c) => <span key={c} className="flex-1" style={{ background: c }} />)}
      </div>
    </footer>
  );
}

export default function Boutique10() {
  return (
    <div className="bg-[#fff3e0]">
      <Header />
      <main>
        <Hero />
        <Strip />
        <Weaves />
        <Weavers />
        <Process />
        <Prices />
        <Faq />
        <Bulk />
      </main>
      <Footer />
    </div>
  );
}
