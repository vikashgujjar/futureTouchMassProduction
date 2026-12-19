import { ArrowRight, Building2, Factory, HardHat, Hospital, Hotel, ShieldCheck } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Reveal, Stagger, StaggerItem } from "@/components/animations/Reveal";
import { CountUp } from "@/components/animations/Motion";
import { getPhotos } from "@/lib/images";

/* PipeLine Masters — "Corporate Utility": slate & safety orange, MEP contractor credentials. */

const p = getPhotos("plumber-07");
const links = [
  { label: "Capabilities", href: "#capabilities" },
  { label: "Sectors", href: "#sectors" },
  { label: "Projects", href: "#projects" },
  { label: "Safety", href: "#safety" },
  { label: "Contact", href: "#contact" },
];

function Header() {
  return (
    <header className="sticky top-0 z-40 font-manrope">
      <div className="hidden bg-[#141b23] text-xs text-white/60 md:block">
        <div className="mx-auto flex max-w-7xl justify-between px-5 py-2">
          <p>ISO 9001:2015 · ISO 45001:2018 · CPWD Class-I Contractor</p>
          <p>
            <a href="tel:+912266554400" className="hover:text-white">+91 22 6655 4400</a> · <a href="mailto:tenders@pipelinemasters.com" className="hover:text-white">tenders@pipelinemasters.com</a>
          </p>
        </div>
      </div>
      <div className="border-b border-white/10 bg-[#1e2833]">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
          <a href="#top" className="flex items-center gap-3 text-white">
            <span className="flex gap-0.5" aria-hidden>
              <span className="h-7 w-2 bg-[#ff7a1a]" />
              <span className="h-7 w-2 bg-[#ff7a1a]/60" />
              <span className="h-7 w-2 bg-[#ff7a1a]/30" />
            </span>
            <span className="leading-none font-extrabold tracking-tight">
              PIPELINE
              <br />
              <span className="text-xs font-semibold tracking-[0.3em] text-white/60">MASTERS</span>
            </span>
          </a>
          <nav aria-label="Primary" className="hidden gap-7 text-sm font-semibold text-white/75 lg:flex">
            {links.map((l) => (
              <a key={l.href} href={l.href} className="hover:text-[#ff7a1a]">
                {l.label}
              </a>
            ))}
          </nav>
          <a href="#contact" className="hidden bg-[#ff7a1a] px-5 py-3 text-sm font-bold text-[#1e2833] hover:bg-white lg:inline-block">
            Request a proposal
          </a>
          <MobileMenu
            links={links}
            variant="dropdown"
            buttonClassName="text-white"
            panelClassName="bg-[#1e2833] text-white"
            linkClassName="font-manrope text-lg font-semibold"
          />
        </div>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative bg-[#1e2833] font-manrope text-white">
      <div className="mx-auto grid max-w-7xl lg:grid-cols-12">
        <div className="px-5 py-20 lg:col-span-6 lg:py-28 lg:pr-12">
          <Reveal variant="up">
            <p className="flex items-center gap-2 text-sm font-bold tracking-widest text-[#ff7a1a] uppercase">
              <HardHat className="size-4" aria-hidden /> MEP contractors since 1996
            </p>
            <h1 className="mt-5 text-[clamp(2.5rem,4.8vw,4.2rem)] leading-[1.05] font-extrabold tracking-tight">
              Plumbing & electrical infrastructure for buildings that can&apos;t afford downtime.
            </h1>
            <p className="mt-6 max-w-lg text-lg text-white/65">
              Design-build MEP for hospitals, hotels, IT parks and factories. 340+ projects delivered across 14 states
              — on programme, to spec, with zero lost-time incidents since 2019.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <a href="#contact" className="inline-flex items-center gap-2 bg-[#ff7a1a] px-7 py-4 font-bold text-[#1e2833] hover:bg-white">
                Request a proposal <ArrowRight className="size-4" aria-hidden />
              </a>
              <a href="#projects" className="border border-white/30 px-7 py-4 font-bold hover:border-[#ff7a1a]">
                View projects
              </a>
            </div>
          </Reveal>
        </div>
        <Reveal variant="clip-x" className="relative min-h-[360px] lg:col-span-6">
          <Photo photo={p.hero} priority sizes="(min-width:1024px) 50vw, 100vw" frameClassName="absolute inset-0" />
        </Reveal>
      </div>
      <div className="border-t border-white/10 bg-[#141b23]">
        <div className="mx-auto grid max-w-7xl grid-cols-2 md:grid-cols-4">
          {[
            { n: 340, s: "+", l: "Projects delivered" },
            { n: 28, s: "", l: "Years in operation" },
            { n: 1150, s: "", l: "Skilled workforce" },
            { n: 14, s: "", l: "States served" },
          ].map((x) => (
            <div key={x.l} className="border-r border-white/10 px-5 py-8 last:border-r-0">
              <CountUp to={x.n} suffix={x.s} className="text-4xl font-extrabold text-[#ff7a1a]" />
              <p className="mt-1 text-sm text-white/55">{x.l}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Capabilities() {
  const c = [
    { t: "Plumbing & drainage", d: "Water supply, STP/WTP connections, storm water and sanitary systems.", photo: p.s.pipes },
    { t: "HT/LT electrical", d: "Substations, LT panels, bus ducts, DG synchronisation and cabling.", photo: p.s.panel },
    { t: "Fire protection", d: "Hydrants, sprinklers, pump rooms and NOC liaison.", photo: p.s.fixtures },
    { t: "Building management", d: "BMS integration, energy metering and lighting control.", photo: p.s.wiring },
  ];
  return (
    <section id="capabilities" className="bg-[#f2f4f6] px-5 py-24 font-manrope">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 className="max-w-lg text-4xl font-extrabold tracking-tight text-[#1e2833]">Integrated MEP capabilities</h2>
          <p className="max-w-md text-[#1e2833]/65">Single-point responsibility from design coordination and BOQ to testing, commissioning and AMC.</p>
        </div>
        <Stagger className="mt-12 grid gap-px bg-[#1e2833]/10 md:grid-cols-2 lg:grid-cols-4">
          {c.map((x, i) => (
            <StaggerItem key={x.t} className="group bg-white">
              <Photo photo={x.photo} sizes="(min-width:1024px) 25vw, 50vw" frameClassName="aspect-[4/3]" className="transition duration-700 group-hover:scale-105" />
              <div className="p-6">
                <p className="text-sm font-bold text-[#ff7a1a]">0{i + 1}</p>
                <h3 className="mt-2 text-xl font-extrabold text-[#1e2833]">{x.t}</h3>
                <p className="mt-2 text-sm text-[#1e2833]/65">{x.d}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function Sectors() {
  const s = [
    { icon: Hospital, t: "Healthcare", n: "62 projects" },
    { icon: Hotel, t: "Hospitality", n: "48 projects" },
    { icon: Building2, t: "Commercial & IT", n: "117 projects" },
    { icon: Factory, t: "Industrial", n: "71 projects" },
  ];
  return (
    <section id="sectors" className="bg-white px-5 py-24 font-manrope">
      <div className="mx-auto max-w-7xl">
        <h2 className="text-4xl font-extrabold tracking-tight text-[#1e2833]">Sectors we serve</h2>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {s.map((x, i) => (
            <Reveal key={x.t} delay={i * 0.08} className="group border-l-4 border-[#ff7a1a] bg-[#f2f4f6] p-8 transition hover:bg-[#1e2833] hover:text-white">
              <x.icon className="size-9 text-[#ff7a1a]" aria-hidden />
              <h3 className="mt-6 text-2xl font-extrabold">{x.t}</h3>
              <p className="mt-1 text-sm opacity-60">{x.n}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Projects() {
  const rows = [
    ["Lilavati Hospital — Tower B expansion", "Healthcare", "Mumbai", "₹48 Cr", "2025"],
    ["Hyatt Centric, Gachibowli", "Hospitality", "Hyderabad", "₹22 Cr", "2024"],
    ["Embassy Tech Village Block 9", "Commercial", "Bengaluru", "₹61 Cr", "2024"],
    ["Mahindra Auto Components Plant", "Industrial", "Chakan", "₹35 Cr", "2023"],
  ];
  return (
    <section id="projects" className="bg-[#1e2833] px-5 py-24 font-manrope text-white">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-6 md:grid-cols-3">
          {[p.about, p.gallery[0], p.gallery[1]].map((ph, i) => (
            <Reveal key={ph.id || i} variant="clip" delay={i * 0.1}>
              <Photo photo={ph} sizes="(min-width:768px) 33vw, 100vw" frameClassName="aspect-[4/3]" />
            </Reveal>
          ))}
        </div>
        <h2 className="mt-16 text-4xl font-extrabold tracking-tight">Selected projects</h2>
        <div className="mt-8 overflow-x-auto">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead className="border-b border-white/20 text-xs tracking-widest text-white/50 uppercase">
              <tr>
                {["Project", "Sector", "City", "MEP value", "Year"].map((h) => (
                  <th key={h} scope="col" className="py-3 pr-4 font-semibold">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r[0]} className="border-b border-white/10 hover:bg-white/5">
                  {r.map((c, i) => (
                    <td key={c} className={`py-5 pr-4 ${i === 0 ? "font-bold" : "text-white/70"} ${i === 3 ? "text-[#ff7a1a]" : ""}`}>
                      {c}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

function Safety() {
  return (
    <section id="safety" className="bg-[#f2f4f6] px-5 py-24 font-manrope">
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
        <Reveal variant="clip">
          <Photo photo={p.gallery[2]} sizes="(min-width:1024px) 50vw, 100vw" frameClassName="aspect-[4/3]" />
        </Reveal>
        <Reveal variant="right">
          <ShieldCheck className="size-10 text-[#ff7a1a]" aria-hidden />
          <h2 className="mt-5 text-4xl font-extrabold tracking-tight text-[#1e2833]">Safety is the first line item.</h2>
          <p className="mt-4 text-[#1e2833]/70">
            Every site runs a dedicated HSE officer, daily toolbox talks and permit-to-work for hot work and live
            electrical. Our LTIFR is 0.00 across 6.2 million man-hours since 2019.
          </p>
          <dl className="mt-8 grid grid-cols-2 gap-6">
            {[
              ["6.2M", "Safe man-hours"],
              ["0.00", "LTIFR since 2019"],
              ["100%", "Workers insured"],
              ["48 hrs", "Induction per worker"],
            ].map(([v, l]) => (
              <div key={l} className="border-t-2 border-[#1e2833] pt-3">
                <dt className="text-sm text-[#1e2833]/60">{l}</dt>
                <dd className="text-3xl font-extrabold text-[#1e2833]">{v}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="bg-white px-5 py-24 font-manrope">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <h2 className="text-4xl font-extrabold tracking-tight text-[#1e2833]">Request a proposal</h2>
          <p className="mt-4 text-[#1e2833]/65">Share drawings or a brief and our estimation team will revert with a budgetary proposal in 5 working days.</p>
          <div className="mt-8 space-y-4 text-sm text-[#1e2833]">
            <p><strong>Head office</strong><br />14th Floor, Lodha Excelus, Mahalaxmi, Mumbai 400011</p>
            <p><strong>Regional offices</strong><br />Pune · Bengaluru · Hyderabad · Delhi NCR</p>
          </div>
        </div>
        <ContactForm
          className="bg-[#f2f4f6] p-8 lg:col-span-8"
          fields={[
            { name: "name", label: "Full name", type: "text", required: true, half: true },
            { name: "company", label: "Company", type: "text", required: true, half: true },
            { name: "email", label: "Work email", type: "email", required: true, half: true },
            { name: "phone", label: "Phone", type: "tel", required: true, half: true },
            { name: "sector", label: "Sector", type: "select", options: ["Healthcare", "Hospitality", "Commercial & IT", "Industrial", "Residential high-rise"], required: true, half: true },
            { name: "value", label: "Approx. project size", type: "select", options: ["Under 50,000 sq ft", "50,000–2 lakh sq ft", "2–5 lakh sq ft", "Over 5 lakh sq ft"], half: true },
            { name: "scope", label: "Scope summary", type: "textarea", rows: 4, required: true },
          ]}
          inputClassName="border border-[#1e2833]/15 bg-white px-4 py-3 text-[#1e2833] focus:border-[#ff7a1a]"
          labelClassName="text-sm font-bold text-[#1e2833]"
          buttonClassName="bg-[#ff7a1a] px-8 py-4 font-bold text-[#1e2833] hover:bg-[#1e2833] hover:text-white"
          submitLabel="Submit enquiry"
          successTitle="Enquiry received"
          successMessage="Reference PLM-ENQ has been created. A business development manager will contact you within 2 working days."
        />
      </div>
    </section>
  );
}

function Delivery() {
  const phases = [
    ["Design & BIM", "Clash-checked MEP models coordinated with the architect and structure."],
    ["Prefabrication", "Pipe spools and risers built off-site under controlled conditions."],
    ["Installation", "Sequenced crews with daily progress and QA logs on site."],
    ["Testing & commissioning", "Hydro-tests, balancing and witnessed commissioning."],
    ["O&M handover", "As-built drawings, manuals and a 12-month defects-liability team."],
  ];
  return (
    <section id="delivery" className="bg-[#f2f4f6] px-5 py-24 font-manrope">
      <div className="mx-auto max-w-7xl">
        <h2 className="max-w-lg text-4xl font-extrabold tracking-tight text-[#1e2833]">Our delivery model</h2>
        <ol className="mt-12 grid gap-4 md:grid-cols-5">
          {phases.map(([t, d], i) => (
            <Reveal as="li" key={t} delay={i * 0.07} className="relative border-t-4 border-[#ff7a1a] bg-white p-5 shadow-sm">
              <span className="text-xs font-bold tracking-widest text-[#ff7a1a]">PHASE {i + 1}</span>
              <h3 className="mt-3 text-lg font-extrabold text-[#1e2833]">{t}</h3>
              <p className="mt-2 text-sm text-[#1e2833]/65">{d}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#141b23] px-5 py-14 font-manrope text-sm text-white/55">
      <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-4">
        <div className="md:col-span-2">
          <p className="text-lg font-extrabold text-white">PipeLine Masters Engineering Ltd.</p>
          <p className="mt-2 max-w-sm">CIN U45200MH1996PLC102233 · MEP design-build, testing & commissioning and AMC.</p>
        </div>
        <nav aria-label="Footer" className="flex flex-col gap-2">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="hover:text-[#ff7a1a]">
              {l.label}
            </a>
          ))}
        </nav>
        <div>
          <p className="font-bold text-white">Certifications</p>
          <p className="mt-2">ISO 9001 · ISO 14001 · ISO 45001</p>
          <p>CPWD Class-I · MSEDCL licensed</p>
        </div>
      </div>
      <p className="mx-auto mt-10 max-w-7xl border-t border-white/10 pt-6 text-xs">© 2026 PipeLine Masters Engineering Ltd. All rights reserved.</p>
    </footer>
  );
}

export default function Plumber07() {
  return (
    <div className="bg-white">
      <Header />
      <main>
        <Hero />
        <Capabilities />
        <Sectors />
        <Projects />
        <Safety />
        <Delivery />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
