import { CircuitBoard, Gauge, Lightbulb, PlugZap, ShieldCheck, Zap } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Reveal, Stagger, StaggerItem } from "@/components/animations/Reveal";
import { Marquee } from "@/components/animations/Marquee";
import { getPhotos } from "@/lib/images";

/* Volt & Wire Electricals — "Blueprint Tech": navy blueprint grid, cyan linework, spec sheets. */

const p = getPhotos("plumber-02");
const grid = "bg-[linear-gradient(rgba(56,225,255,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(56,225,255,0.08)_1px,transparent_1px)] bg-[size:40px_40px]";
const links = [
  { label: "Services", href: "#services" },
  { label: "Projects", href: "#projects" },
  { label: "Standards", href: "#standards" },
  { label: "Contact", href: "#contact" },
];

const specs = [
  { code: "SVC-01", icon: CircuitBoard, t: "Distribution boards", d: "DB upgrades, RCCB/ELCB protection and load balancing.", photo: p.s.panel, spec: ["Up to 100A", "1Ø / 3Ø", "IS 8828"] },
  { code: "SVC-02", icon: PlugZap, t: "Complete rewiring", d: "Concealed FRLS copper wiring for homes and offices.", photo: p.s.wiring, spec: ["FRLS-H", "ISI copper", "Conduit"] },
  { code: "SVC-03", icon: Lightbulb, t: "Lighting design", d: "Layered LED schemes, dimming and cove lighting.", photo: p.s.lights, spec: ["2700–6500K", "DALI ready", "CRI 90+"] },
  { code: "SVC-04", icon: Gauge, t: "Energy audits", d: "Thermal scanning and power-quality analysis.", photo: p.gallery[2], spec: ["FLIR imaging", "THD report", "Load study"] },
];

function Corner({ className }: { className: string }) {
  return <span aria-hidden className={`absolute size-5 border-[#38e1ff] ${className}`} />;
}

function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-[#38e1ff]/25 bg-[#071425]/90 font-chakra backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
        <a href="#top" className="flex items-center gap-2 text-lg font-bold tracking-widest text-[#d8ecff] uppercase">
          <Zap className="size-5 fill-[#38e1ff] text-[#38e1ff]" aria-hidden /> Volt<span className="text-[#38e1ff]">&amp;</span>Wire
        </a>
        <nav aria-label="Primary" className="hidden gap-8 text-sm tracking-widest text-[#d8ecff]/70 uppercase md:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="hover:text-[#38e1ff]">
              [ {l.label} ]
            </a>
          ))}
        </nav>
        <span className="hidden border border-[#38e1ff]/40 px-3 py-1 font-plex-sans text-xs text-[#38e1ff] lg:inline">Lic. No. EL/KA/2011/4471</span>
        <MobileMenu
          links={links}
          variant="drawer"
          buttonClassName="text-[#38e1ff]"
          panelClassName={`bg-[#071425] text-[#d8ecff] border-l border-[#38e1ff]/30 ${grid}`}
          linkClassName="font-chakra text-3xl uppercase tracking-widest"
        />
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className={`relative overflow-hidden bg-[#071425] text-[#d8ecff] ${grid}`}>
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 py-20 lg:grid-cols-2 lg:py-28">
        <Reveal variant="fade">
          <p className="font-plex-sans text-sm text-[#38e1ff]">{"// Licensed electrical contractors · Bengaluru"}</p>
          <h1 className="mt-5 font-chakra text-[clamp(2.8rem,6vw,5.4rem)] leading-[0.95] font-bold uppercase">
            Wiring done
            <br />
            <span className="text-[#38e1ff]">to spec.</span>
            <br />
            Every time.
          </h1>
          <p className="mt-6 max-w-lg font-plex-sans text-lg text-[#d8ecff]/70">
            Residential and commercial electrical works designed, installed and certified by graduate engineers. No
            loose ends — literally.
          </p>
          <dl className="mt-10 grid max-w-md grid-cols-3 border border-[#38e1ff]/30 font-plex-sans text-sm">
            {[
              ["Voltage", "230/415V"],
              ["Standard", "IS 732"],
              ["Warranty", "5 years"],
            ].map(([k, v]) => (
              <div key={k} className="border-r border-[#38e1ff]/30 p-3 last:border-r-0">
                <dt className="text-xs text-[#38e1ff]">{k}</dt>
                <dd className="mt-1 font-chakra font-semibold">{v}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
        <Reveal variant="scale" delay={0.15} className="relative p-4">
          <Corner className="top-0 left-0 border-t-2 border-l-2" />
          <Corner className="top-0 right-0 border-t-2 border-r-2" />
          <Corner className="bottom-0 left-0 border-b-2 border-l-2" />
          <Corner className="right-0 bottom-0 border-r-2 border-b-2" />
          <Photo photo={p.hero} priority sizes="(min-width:1024px) 50vw, 100vw" frameClassName="aspect-[4/3]" className="saturate-50" />
          <p className="mt-3 flex justify-between font-plex-sans text-xs text-[#38e1ff]/80">
            <span>FIG. 01 — Panel retrofit, Whitefield</span>
            <span>SCALE 1:1</span>
          </p>
        </Reveal>
      </div>
      <Marquee className="border-y border-[#38e1ff]/25 py-3 font-chakra text-sm tracking-[0.3em] text-[#38e1ff] uppercase" speed={40}>
        {["Residential", "Commercial", "Industrial", "EV charging", "Solar integration", "Earthing", "Surge protection", "CEIG approvals"].map((t) => (
          <span key={t} className="mx-6">
            ⏚ {t}
          </span>
        ))}
      </Marquee>
    </section>
  );
}

function Services() {
  return (
    <section id="services" className="bg-[#0a1b31] px-5 py-24 text-[#d8ecff]">
      <div className="mx-auto max-w-7xl">
        <Reveal className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <h2 className="font-chakra text-4xl font-bold uppercase md:text-5xl">Service spec sheets</h2>
          <p className="max-w-sm font-plex-sans text-[#d8ecff]/60">Each service ships with a single-line diagram and test report.</p>
        </Reveal>
        <Stagger className="grid gap-5 md:grid-cols-2">
          {specs.map((s) => (
            <StaggerItem key={s.code} className="group grid grid-cols-5 overflow-hidden border border-[#38e1ff]/25 bg-[#071425] transition hover:border-[#38e1ff]">
              <Photo photo={s.photo} sizes="(min-width:768px) 20vw, 40vw" frameClassName="col-span-2 min-h-[220px]" className="saturate-50 transition group-hover:saturate-100" />
              <div className="col-span-3 flex flex-col p-6">
                <div className="flex items-center justify-between font-plex-sans text-xs text-[#38e1ff]">
                  <span>{s.code}</span>
                  <s.icon className="size-5" aria-hidden />
                </div>
                <h3 className="mt-4 font-chakra text-2xl font-semibold uppercase">{s.t}</h3>
                <p className="mt-2 flex-1 font-plex-sans text-sm text-[#d8ecff]/65">{s.d}</p>
                <ul className="mt-4 flex flex-wrap gap-2 font-plex-sans text-xs">
                  {s.spec.map((x) => (
                    <li key={x} className="border border-[#38e1ff]/40 px-2 py-1 text-[#38e1ff]">
                      {x}
                    </li>
                  ))}
                </ul>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function Projects() {
  const pr = [
    { t: "Tech park floor fit-out", l: "Outer Ring Road", k: "420 kW", d: "28 days", photo: p.about },
    { t: "Villa automation & rewiring", l: "Sarjapur", k: "38 kW", d: "12 days", photo: p.gallery[0] },
    { t: "Restaurant kitchen 3-phase", l: "Indiranagar", k: "75 kW", d: "6 days", photo: p.gallery[1] },
  ];
  return (
    <section id="projects" className={`bg-[#071425] px-5 py-24 text-[#d8ecff] ${grid}`}>
      <div className="mx-auto max-w-7xl">
        <h2 className="font-chakra text-4xl font-bold uppercase md:text-5xl">Recent projects</h2>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {pr.map((x, i) => (
            <Reveal key={x.t} delay={i * 0.1} className="border border-[#38e1ff]/25 bg-[#071425]/80 p-3">
              <Photo photo={x.photo} sizes="(min-width:768px) 33vw, 100vw" frameClassName="aspect-[4/3]" />
              <div className="p-3">
                <p className="font-plex-sans text-xs text-[#38e1ff]">PRJ-{2026 - i}-{17 + i * 9}</p>
                <h3 className="mt-2 font-chakra text-xl font-semibold uppercase">{x.t}</h3>
                <dl className="mt-4 grid grid-cols-3 gap-2 font-plex-sans text-xs">
                  <div><dt className="text-[#d8ecff]/50">Site</dt><dd>{x.l}</dd></div>
                  <div><dt className="text-[#d8ecff]/50">Load</dt><dd>{x.k}</dd></div>
                  <div><dt className="text-[#d8ecff]/50">Build</dt><dd>{x.d}</dd></div>
                </dl>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Standards() {
  const items = ["Class-A licensed contractor (KA)", "CEIG approval support", "IS 732 & NBC 2016 compliant", "Earth resistance tested < 1Ω", "Insulation resistance report", "5-year workmanship warranty"];
  return (
    <section id="standards" className="bg-[#0a1b31] px-5 py-24 text-[#d8ecff]">
      <div className="mx-auto grid max-w-7xl items-center gap-14 md:grid-cols-2">
        <Reveal>
          <ShieldCheck className="size-10 text-[#38e1ff]" aria-hidden />
          <h2 className="mt-6 font-chakra text-4xl font-bold uppercase">Built to standard. Tested before handover.</h2>
          <ul className="mt-8 space-y-3 font-plex-sans">
            {items.map((x, i) => (
              <li key={x} className="flex items-center gap-4 border-b border-[#38e1ff]/15 pb-3">
                <span className="font-chakra text-xs text-[#38e1ff]">{String(i + 1).padStart(2, "0")}</span> {x}
              </li>
            ))}
          </ul>
        </Reveal>
        <div className="grid grid-cols-2 gap-4">
          {p.team.slice(0, 2).map((t, i) => (
            <Reveal key={t.id || i} variant="up" delay={i * 0.15} className={i ? "mt-12" : ""}>
              <Photo photo={t} sizes="25vw" frameClassName="aspect-[3/4]" className="saturate-50" />
              <p className="mt-2 font-plex-sans text-xs text-[#38e1ff]">{["R. Venkatesh, B.E. — Lead engineer", "S. Nayak — Site supervisor"][i]}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className={`bg-[#071425] px-5 py-24 text-[#d8ecff] ${grid}`}>
      <div className="mx-auto max-w-4xl border border-[#38e1ff]/40 bg-[#071425] p-8 md:p-12">
        <p className="font-plex-sans text-sm text-[#38e1ff]">{"// REQUEST A SITE SURVEY"}</p>
        <h2 className="mt-3 font-chakra text-4xl font-bold uppercase">Tell us about the job</h2>
        <ContactForm
          className="mt-8 font-plex-sans"
          fields={[
            { name: "name", label: "Name", type: "text", required: true, half: true },
            { name: "phone", label: "Phone", type: "tel", required: true, half: true },
            { name: "type", label: "Property type", type: "select", options: ["Apartment", "Independent house / villa", "Office", "Retail / restaurant", "Industrial"], required: true, half: true },
            { name: "service", label: "Service", type: "select", options: specs.map((s) => `${s.code} — ${s.t}`), required: true, half: true },
            { name: "details", label: "Scope / load details", type: "textarea", rows: 4 },
          ]}
          labelClassName="text-xs uppercase tracking-widest text-[#38e1ff]"
          inputClassName="border border-[#38e1ff]/30 bg-[#0a1b31] px-4 py-3 text-[#d8ecff] focus:border-[#38e1ff]"
          buttonClassName="bg-[#38e1ff] px-8 py-4 font-chakra font-bold tracking-widest text-[#071425] uppercase hover:bg-white"
          submitLabel="Submit request"
          successTitle="Request logged."
          successMessage="An engineer will call within 4 working hours to schedule your survey."
        />
      </div>
    </section>
  );
}

function Procedure() {
  const steps = [
    ["SURVEY", "On-site inspection, IR thermal scan of the DB and earth-resistance test."],
    ["LOAD CALC", "Connected load and diversity worked out; cable and breaker sizes specified."],
    ["INSTALL", "Concealed or surface runs, colour-coded, labelled circuit by circuit."],
    ["TEST & CERTIFY", "Insulation resistance, RCD trip time and polarity, with a signed test sheet."],
  ];
  return (
    <section id="procedure" className="bg-[#071425] px-5 py-24 text-[#d8ecff] [background-image:linear-gradient(rgba(56,225,255,0.07)_1px,transparent_1px),linear-gradient(90deg,rgba(56,225,255,0.07)_1px,transparent_1px)] [background-size:32px_32px]">
      <div className="mx-auto max-w-7xl">
        <p className="font-plex-sans text-xs tracking-[0.3em] text-[#38e1ff]">SPEC 04 · METHOD STATEMENT</p>
        <h2 className="mt-2 font-chakra text-4xl font-bold uppercase md:text-5xl">How we wire it</h2>
        <ol className="mt-12 grid gap-px border border-[#38e1ff]/30 bg-[#38e1ff]/30 md:grid-cols-4">
          {steps.map(([t, d], i) => (
            <Reveal as="li" key={t} delay={i * 0.08} className="bg-[#0a1b31] p-6">
              <span className="font-chakra text-5xl font-bold text-[#38e1ff]/40">0{i + 1}</span>
              <h3 className="mt-4 font-chakra text-xl font-bold">{t}</h3>
              <p className="mt-2 font-plex-sans text-sm text-[#d8ecff]/70">{d}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

function RateCard() {
  const rates = [
    ["Point wiring (new)", "per point", "₹650"],
    ["DB upgrade with RCBO", "per DB", "from ₹7,800"],
    ["Earthing pit (chemical)", "per pit", "₹6,500"],
    ["EV charger point, 7.4 kW", "fixed", "₹9,900"],
    ["Fault-finding visit", "first hour", "₹499"],
  ];
  return (
    <section id="rates" className="bg-[#0a1b31] px-5 py-24 text-[#d8ecff]">
      <div className="mx-auto max-w-4xl">
        <h2 className="font-chakra text-4xl font-bold uppercase md:text-5xl">Rate card</h2>
        <Reveal className="mt-10 border border-[#38e1ff]/40">
          <table className="w-full font-plex-sans text-sm">
            <thead>
              <tr className="border-b border-[#38e1ff]/40 text-left text-xs tracking-widest text-[#38e1ff]">
                <th className="p-4 font-normal">ITEM</th>
                <th className="hidden p-4 font-normal sm:table-cell">UNIT</th>
                <th className="p-4 text-right font-normal">RATE</th>
              </tr>
            </thead>
            <tbody>
              {rates.map(([a, u, r]) => (
                <tr key={a} className="border-b border-[#38e1ff]/15 last:border-0">
                  <td className="p-4">{a}</td>
                  <td className="hidden p-4 text-[#d8ecff]/60 sm:table-cell">{u}</td>
                  <td className="p-4 text-right font-chakra text-lg text-[#38e1ff]">{r}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Reveal>
        <p className="mt-4 font-plex-sans text-xs text-[#d8ecff]/50">Rates exclude materials and GST. Materials are billed at MRP with receipts.</p>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-[#38e1ff]/25 bg-[#071425] px-5 py-12 font-plex-sans text-sm text-[#d8ecff]/60">
      <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-4">
        <p className="font-chakra text-lg font-bold tracking-widest text-[#d8ecff] uppercase">Volt&amp;Wire</p>
        <p>No. 88, 2nd Cross, HSR Layout Sector 6<br />Bengaluru 560102</p>
        <p>
          <a href="tel:+918049876543" className="hover:text-[#38e1ff]">+91 80 4987 6543</a>
          <br />
          <a href="mailto:projects@voltandwire.in" className="hover:text-[#38e1ff]">projects@voltandwire.in</a>
        </p>
        <p className="font-chakra text-xs tracking-widest text-[#38e1ff] uppercase md:text-right">12.9116° N, 77.6389° E</p>
      </div>
      <p className="mx-auto mt-10 max-w-7xl text-xs">© 2026 Volt &amp; Wire Electricals LLP</p>
    </footer>
  );
}

export default function Plumber02() {
  return (
    <div className="bg-[#071425]">
      <Header />
      <main>
        <Hero />
        <Services />
        <Projects />
        <Standards />
        <Procedure />
        <RateCard />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
