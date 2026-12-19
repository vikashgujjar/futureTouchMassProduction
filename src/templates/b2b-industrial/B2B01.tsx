import { Crosshair, Gauge, ShieldCheck, Cog, ArrowUpRight } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Reveal, Stagger, StaggerItem } from "@/components/animations/Reveal";
import { CountUp, Parallax } from "@/components/animations/Motion";
import { getPhotos } from "@/lib/images";

/* Apex Precision Engineering — "Engineering Precision": steel grey, safety orange, drawing-sheet grid, mono tolerances. IBM Plex Sans + JetBrains Mono. */

const p = getPhotos("b2b-01");
const links = [
  { label: "Capabilities", href: "#capabilities" },
  { label: "Machines", href: "#machines" },
  { label: "Quality", href: "#quality" },
  { label: "RFQ", href: "#rfq" },
];
const grid = "[background-image:linear-gradient(#14181c0d_1px,transparent_1px),linear-gradient(90deg,#14181c0d_1px,transparent_1px)] [background-size:24px_24px]";

const machines = [
  ["DMG MORI DMU 65", "5-axis VMC", "650 × 650 × 560", "±0.005"],
  ["Mazak Integrex i-200", "Mill-turn", "Ø658 × 1,519", "±0.008"],
  ["Haas VF-4SS", "3-axis VMC", "1,270 × 508 × 635", "±0.010"],
  ["Citizen L32", "Swiss-type lathe", "Ø32 bar", "±0.005"],
  ["Trumpf TruLaser 3030", "Fibre laser", "3,000 × 1,500", "±0.050"],
  ["Zeiss Contura", "CMM", "700 × 1,000 × 600", "1.8 µm"],
];

function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-[#14181c]/15 bg-[#eef0f2]/95 font-plex-sans backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-10">
        <a href="#top" className="flex items-center gap-2.5 font-semibold text-[#14181c]">
          <Crosshair className="size-6 text-[#ff5f1f]" aria-hidden />
          <span>APEX <span className="font-jetbrains text-xs text-[#14181c]/50">PRECISION ENGG.</span></span>
        </a>
        <nav aria-label="Primary" className="hidden items-center gap-8 font-jetbrains text-xs tracking-wider text-[#14181c]/70 uppercase md:flex">
          {links.slice(0, 3).map((l, i) => <a key={l.href} href={l.href} className="hover:text-[#ff5f1f]"><span className="text-[#ff5f1f]">0{i + 1}</span> {l.label}</a>)}
          <a href="#rfq" className="bg-[#14181c] px-4 py-2.5 text-white hover:bg-[#ff5f1f]">Submit RFQ</a>
        </nav>
        <MobileMenu links={links} variant="dropdown" buttonClassName="text-[#14181c]" panelClassName="bg-[#eef0f2] text-[#14181c] border-b border-[#14181c]/15" linkClassName="font-jetbrains text-lg uppercase" />
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className={`relative bg-[#eef0f2] px-5 pt-14 pb-20 md:px-10 ${grid}`}>
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1fr_1.1fr]">
        <Reveal>
          <p className="font-jetbrains text-xs tracking-widest text-[#ff5f1f] uppercase">DWG No. APX-001 · Rev C · Pune, MH</p>
          <h1 className="mt-5 font-plex-sans text-[clamp(2.6rem,5.5vw,4.8rem)] leading-[1.02] font-semibold text-[#14181c]">Precision CNC machining to <span className="font-jetbrains text-[#ff5f1f]">±0.005</span> mm.</h1>
          <p className="mt-6 max-w-lg font-plex-sans text-lg text-[#14181c]/65">Prototype to production runs of 50,000 parts for aerospace, medical and automotive OEMs. AS9100D and ISO 13485 certified.</p>
          <div className="mt-8 flex flex-wrap gap-3 font-jetbrains text-sm uppercase">
            <a href="#rfq" className="flex items-center gap-2 bg-[#ff5f1f] px-6 py-4 text-white hover:bg-[#14181c]">Request a quote <ArrowUpRight className="size-4" aria-hidden /></a>
            <a href="#machines" className="border border-[#14181c]/25 px-6 py-4 text-[#14181c] hover:border-[#ff5f1f]">Machine list</a>
          </div>
          <dl className="mt-12 grid max-w-lg grid-cols-3 border-t border-[#14181c]/15 pt-6 font-jetbrains">
            {[["Lead time", "7", " days"], ["First-pass yield", "99.4", "%"], ["Parts shipped", "2.1", "M"]].map(([l, n, s]) => (
              <div key={l}><dt className="text-[10px] tracking-widest text-[#14181c]/50 uppercase">{l}</dt><dd className="mt-1 text-2xl text-[#14181c]">{n}<span className="text-[#ff5f1f]">{s}</span></dd></div>
            ))}
          </dl>
        </Reveal>
        <Reveal variant="clip" className="relative">
          <div className="relative aspect-[4/3] overflow-hidden border border-[#14181c]/20">
            <Photo photo={p.hero} priority sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" frameClassName="absolute inset-0" />
          </div>
          <div className="absolute top-4 left-4 border border-white/40 bg-[#14181c]/80 px-3 py-2 font-jetbrains text-[11px] text-white backdrop-blur">
            <p>Ø 24.000 <span className="text-[#ff5f1f]">+0.005 / −0.000</span></p>
            <p>Ra 0.4 µm · 17-4 PH H900</p>
          </div>
          <span className="absolute -right-2 -bottom-2 size-6 border-r-2 border-b-2 border-[#ff5f1f]" aria-hidden />
          <span className="absolute -top-2 -left-2 size-6 border-t-2 border-l-2 border-[#ff5f1f]" aria-hidden />
        </Reveal>
      </div>
    </section>
  );
}

function Capabilities() {
  const c = [
    [p.gallery[3], "5-axis milling", "Complex prismatic parts in one setup: impellers, manifolds, housings."],
    [p.gallery[4], "Mill-turn & Swiss", "Shafts, pins and implants from Ø1 to Ø300 mm bar."],
    [p.gallery[0], "Laser & sheet metal", "Fibre laser cutting and CNC bending up to 12 mm MS."],
    [p.gallery[5], "Finishing & assembly", "Anodising, passivation, laser marking and kitting."],
  ] as const;
  return (
    <section id="capabilities" className="bg-white px-5 py-24 md:px-10">
      <div className="mx-auto max-w-7xl">
        <Reveal className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="font-plex-sans text-4xl font-semibold text-[#14181c] md:text-5xl">Capabilities</h2>
          <p className="font-jetbrains text-xs tracking-widest text-[#14181c]/50 uppercase">Al · SS · Ti · Inconel · PEEK · Brass</p>
        </Reveal>
        <Stagger className="mt-12 grid gap-px bg-[#14181c]/15 sm:grid-cols-2 lg:grid-cols-4">
          {c.map(([ph, t, d], i) => (
            <StaggerItem key={t} as="article" className="group bg-white p-5">
              <p className="font-jetbrains text-xs text-[#ff5f1f]">CAP-0{i + 1}</p>
              <div className="relative mt-3 aspect-[4/3] overflow-hidden">
                <Photo photo={ph} sizes="(min-width:1024px) 24vw, (min-width:640px) 48vw, 100vw" className="object-cover grayscale transition duration-500 group-hover:grayscale-0" frameClassName="absolute inset-0" />
              </div>
              <h3 className="mt-4 font-plex-sans text-xl font-semibold text-[#14181c]">{t}</h3>
              <p className="mt-1 text-sm text-[#14181c]/60">{d}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function Machines() {
  return (
    <section id="machines" className="bg-[#14181c] px-5 py-24 md:px-10">
      <div className="mx-auto max-w-7xl">
        <Reveal><h2 className="font-plex-sans text-4xl font-semibold text-white md:text-5xl">Machine list</h2></Reveal>
        <Reveal delay={0.1} className="mt-10 overflow-x-auto">
          <table className="w-full min-w-[640px] text-left font-jetbrains text-sm text-white/80">
            <thead>
              <tr className="border-b border-[#ff5f1f] text-xs tracking-widest text-[#ff5f1f] uppercase">
                <th className="py-3 pr-4 font-normal">Machine</th><th className="py-3 pr-4 font-normal">Type</th><th className="py-3 pr-4 font-normal">Envelope (mm)</th><th className="py-3 font-normal">Tolerance (mm)</th>
              </tr>
            </thead>
            <tbody>
              {machines.map(([m, t, e, tol]) => (
                <tr key={m} className="border-b border-white/10 hover:bg-white/5">
                  <td className="py-4 pr-4 text-white">{m}</td><td className="py-4 pr-4">{t}</td><td className="py-4 pr-4">{e}</td><td className="py-4 text-[#ff5f1f]">{tol}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Reveal>
        <div className="mt-14 grid gap-6 md:grid-cols-[1fr_1.4fr]">
          <Reveal className="relative aspect-[4/3] overflow-hidden"><Parallax offset={30} className="absolute inset-0"><Photo photo={p.s.machinery} sizes="(min-width:768px) 40vw, 100vw" className="object-cover" frameClassName="absolute -inset-8" /></Parallax></Reveal>
          <Reveal delay={0.1} className="grid grid-cols-2 gap-px self-center bg-white/10">
            {[[42, "", "CNC machines"], [3, "", "shifts, 24 × 6"], [68000, "", "sq ft plant"], [180, "+", "OEM customers"]].map(([n, s, l]) => (
              <div key={l as string} className="bg-[#14181c] p-6">
                <CountUp to={n as number} suffix={s as string} className="font-jetbrains text-4xl text-white" />
                <p className="mt-1 font-plex-sans text-sm text-white/55">{l as string}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Quality() {
  const q = [
    [ShieldCheck, "AS9100D · ISO 13485 · IATF 16949", "Certified quality systems audited annually by TÜV SÜD."],
    [Gauge, "100% CMM on critical features", "Zeiss CMM reports and PPAP Level 3 documentation with every first article."],
    [Cog, "Full material traceability", "Mill test certificates and heat numbers tracked to each serialised part."],
  ] as const;
  return (
    <section id="quality" className={`bg-[#eef0f2] px-5 py-24 md:px-10 ${grid}`}>
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2">
        <Reveal className="relative aspect-[4/3] overflow-hidden border border-[#14181c]/20"><Photo photo={p.gallery[2]} sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" frameClassName="absolute inset-0" /></Reveal>
        <div>
          <Reveal><h2 className="font-plex-sans text-4xl font-semibold text-[#14181c] md:text-5xl">Measured, not assumed.</h2></Reveal>
          <ul className="mt-8 space-y-4">
            {q.map(([Icon, t, d], i) => (
              <Reveal as="li" key={t} delay={i * 0.08} className="flex gap-4 border-l-2 border-[#ff5f1f] bg-white p-5">
                <Icon className="size-6 shrink-0 text-[#ff5f1f]" aria-hidden />
                <div><h3 className="font-semibold text-[#14181c]">{t}</h3><p className="mt-1 text-sm text-[#14181c]/60">{d}</p></div>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Rfq() {
  return (
    <section id="rfq" className="bg-white px-5 py-24 md:px-10">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1fr_1.3fr]">
        <Reveal>
          <p className="font-jetbrains text-xs tracking-widest text-[#ff5f1f] uppercase">Request for quotation</p>
          <h2 className="mt-3 font-plex-sans text-4xl font-semibold text-[#14181c] md:text-5xl">Quote in 48 hours.</h2>
          <p className="mt-4 text-[#14181c]/65">Share a drawing link (STEP, IGES or PDF) with quantities. All files are covered by our standard NDA.</p>
          <p className="mt-8 font-jetbrains text-sm text-[#14181c]">rfq@apexprecision.in<br />+91 20 6712 4400</p>
        </Reveal>
        <ContactForm
          className="border border-[#14181c]/15 bg-[#eef0f2] p-6 font-plex-sans md:p-8"
          fields={[
            { name: "company", label: "Company", type: "text", required: true, half: true },
            { name: "name", label: "Engineer / buyer", type: "text", required: true, half: true },
            { name: "email", label: "Email", type: "email", required: true, half: true },
            { name: "material", label: "Material", type: "select", options: ["Aluminium 6061 / 7075", "Stainless 304 / 316 / 17-4", "Titanium Gr 5", "Inconel 718", "Engineering plastics", "Other"], required: true, half: true },
            { name: "qty", label: "Quantity", type: "number", required: true, half: true },
            { name: "tol", label: "Tightest tolerance (mm)", type: "text", placeholder: "e.g. ±0.01", half: true },
            { name: "drawing", label: "Drawing link", type: "text", placeholder: "Drive / Dropbox / WeTransfer URL" },
            { name: "notes", label: "Notes", type: "textarea", rows: 3 },
          ]}
          labelClassName="font-jetbrains text-[11px] tracking-widest text-[#14181c]/70 uppercase"
          inputClassName="border border-[#14181c]/20 bg-white px-3.5 py-2.5 text-[#14181c] focus:border-[#ff5f1f]"
          buttonClassName="w-full bg-[#ff5f1f] py-4 font-jetbrains text-sm tracking-widest text-white uppercase hover:bg-[#14181c]"
          submitLabel="Submit RFQ"
          successClassName="text-[#14181c]"
          successTitle="RFQ logged"
          successMessage="An applications engineer will review your drawing and send a quote within 48 hours."
        />
      </div>
    </section>
  );
}

function Industries() {
  const i = [
    ["IND-01", "Automotive", "Transmission shafts, brake components, EV motor housings"],
    ["IND-02", "Aerospace", "Brackets and fittings in titanium and 7075 aluminium"],
    ["IND-03", "Medical", "Implant-grade stainless and PEEK instrument parts"],
    ["IND-04", "Energy", "Valve bodies, flanges and turbine components"],
  ];
  return (
    <section id="industries" className="bg-[#eef0f2] px-5 py-24 font-plex-sans md:px-10">
      <div className="mx-auto max-w-7xl">
        <p className="font-jetbrains text-xs tracking-widest text-[#ff5f1f] uppercase">{"// sectors served"}</p>
        <h2 className="mt-3 font-plex-sans text-4xl font-semibold text-[#14181c] md:text-5xl">Industries we machine for</h2>
        <div className="mt-12 grid gap-px border border-[#14181c]/15 bg-[#14181c]/15 sm:grid-cols-2 lg:grid-cols-4">
          {i.map(([c, t, d], n) => (
            <Reveal key={c} delay={n * 0.08} className="bg-white p-6">
              <p className="font-jetbrains text-xs text-[#ff5f1f]">{c}</p>
              <h3 className="mt-3 text-xl font-semibold text-[#14181c]">{t}</h3>
              <p className="mt-2 text-sm text-[#14181c]/70">{d}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Workflow() {
  const s = [
    ["01", "Drawing review", "DFM feedback within 24 hours of your RFQ."],
    ["02", "First article", "Sample parts with a full dimensional report."],
    ["03", "Production", "SPC on critical dimensions, every batch."],
    ["04", "Dispatch", "Packed to spec with CoC and material certs."],
  ];
  return (
    <section id="workflow" className="bg-[#14181c] px-5 py-24 font-plex-sans text-white md:px-10">
      <div className="mx-auto max-w-7xl">
        <h2 className="font-plex-sans text-4xl font-semibold md:text-5xl">From drawing to dispatch</h2>
        <div className="mt-12 grid gap-6 md:grid-cols-4">
          {s.map(([n, t, d], i) => (
            <Reveal key={n} variant="right" delay={i * 0.08} className="border-l border-dashed border-[#ff5f1f]/60 pl-5">
              <p className="font-jetbrains text-3xl text-[#ff5f1f]">{n}</p>
              <h3 className="mt-3 text-lg font-semibold">{t}</h3>
              <p className="mt-2 text-sm text-white/65">{d}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#14181c] px-5 py-10 font-jetbrains text-xs text-white/50 md:px-10">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-3 md:flex-row">
        <p className="text-white">APEX PRECISION ENGINEERING PVT. LTD.</p>
        <p>Plot 14, MIDC Chakan Phase II, Pune 410501</p>
        <p>GSTIN 27AAKCA4412M1Z8</p>
      </div>
    </footer>
  );
}

export default function B2B01() {
  return (
    <div className="bg-[#eef0f2]">
      <Header />
      <main>
        <Hero />
        <Capabilities />
        <Machines />
        <Quality />
        <Industries />
        <Workflow />
        <Rfq />
      </main>
      <Footer />
    </div>
  );
}
