import { Building2, CheckCircle2, FileText, Gauge, Wrench } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Reveal, Stagger, StaggerItem } from "@/components/animations/Reveal";
import { CountUp } from "@/components/animations/Motion";
import { LeaseCalculator } from "@/templates/widgets";
import { getPhotos } from "@/lib/images";
import { Accordion } from "@/components/ui/Disclosure";

/* FleetLease Corporate — "Corporate Lease": navy + sky, data tables, SLA grid, enterprise calm. IBM Plex Sans. */

const p = getPhotos("car-rental-09");
const links = [
  { label: "Solutions", href: "#solutions" },
  { label: "Calculator", href: "#calculator" },
  { label: "SLAs", href: "#sla" },
  { label: "Proposal", href: "#proposal" },
];

const sla = [
  ["Breakdown response (metro)", "≤ 60 min", "≤ 90 min", "≤ 45 min"],
  ["Replacement vehicle", "≤ 24 hrs", "≤ 8 hrs", "≤ 4 hrs"],
  ["Scheduled service pickup", "—", "Yes", "Yes, at your office"],
  ["Dedicated account manager", "Shared", "Yes", "Yes + quarterly review"],
  ["Telematics dashboard", "Basic", "Full", "Full + API"],
];

function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-[#0b1b33]/10 bg-white font-plex-sans">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-10">
        <a href="#top" className="flex items-center gap-2.5 text-lg font-semibold text-[#0b1b33]">
          <span className="grid size-8 place-items-center rounded bg-[#0a3d91] text-white"><Building2 className="size-4" aria-hidden /></span>
          FleetLease <span className="font-normal text-[#0b1b33]/50">Corporate</span>
        </a>
        <nav aria-label="Primary" className="hidden items-center gap-8 text-sm text-[#0b1b33]/75 md:flex">
          {links.slice(0, 3).map((l) => <a key={l.href} href={l.href} className="hover:text-[#0a3d91]">{l.label}</a>)}
          <a href="#proposal" className="rounded bg-[#0a3d91] px-4 py-2 font-medium text-white hover:bg-[#0b1b33]">Request proposal</a>
        </nav>
        <MobileMenu links={links} variant="dropdown" buttonClassName="text-[#0b1b33]" panelClassName="bg-white text-[#0b1b33] border-b border-[#0b1b33]/10" linkClassName="text-xl font-medium" />
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="bg-[#f3f7fb] px-5 pt-16 pb-20 md:px-10">
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
        <Reveal>
          <p className="font-plex-sans text-sm font-medium text-[#0a3d91]">Operating lease · Employee car schemes · Pool fleets</p>
          <h1 className="mt-4 font-plex-sans text-[clamp(2.5rem,5vw,4.25rem)] leading-[1.08] font-semibold text-[#0b1b33]">One monthly invoice for your entire corporate fleet.</h1>
          <p className="mt-5 max-w-lg font-plex-sans text-lg text-[#0b1b33]/65">Vehicles, insurance, maintenance and replacement cars — bundled into a fixed rental with contractual SLAs. From 5 to 5,000 vehicles.</p>
          <div className="mt-8 flex flex-wrap gap-3 font-plex-sans text-sm font-medium">
            <a href="#calculator" className="rounded bg-[#0a3d91] px-6 py-3.5 text-white hover:bg-[#0b1b33]">Estimate your fleet cost</a>
            <a href="#sla" className="rounded border border-[#0b1b33]/20 bg-white px-6 py-3.5 text-[#0b1b33] hover:border-[#0a3d91]">View SLAs</a>
          </div>
        </Reveal>
        <Reveal variant="clip" className="relative aspect-[4/3] overflow-hidden rounded-lg">
          <Photo photo={p.hero} priority sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" frameClassName="absolute inset-0" />
        </Reveal>
      </div>
      <Reveal delay={0.1} className="mx-auto mt-16 grid max-w-7xl grid-cols-2 gap-px overflow-hidden rounded-lg border border-[#0b1b33]/10 bg-[#0b1b33]/10 md:grid-cols-4">
        {[[11400, "", "vehicles under management"], [320, "+", "corporate clients"], [98, ".6%", "fleet uptime, FY25"], [42, "", "cities with service hubs"]].map(([n, s, l]) => (
          <div key={l as string} className="bg-white p-6 font-plex-sans">
            <CountUp to={n as number} suffix={s as string} className="text-3xl font-semibold text-[#0b1b33]" />
            <p className="mt-1 text-sm text-[#0b1b33]/55">{l as string}</p>
          </div>
        ))}
      </Reveal>
    </section>
  );
}

function Solutions() {
  const items = [
    [p.s.luxury, "Leadership cars", "Premium sedans and SUVs for CXOs with chauffeur option."],
    [p.gallery[2], "Employee car scheme", "Tax-efficient leases via salary restructuring under Rule 3(2)."],
    [p.gallery[5], "Pool & site fleets", "SUVs and pickups for plants, project sites and field sales."],
  ] as const;
  return (
    <section id="solutions" className="bg-white px-5 py-24 md:px-10">
      <div className="mx-auto max-w-7xl">
        <Reveal><h2 className="font-plex-sans text-4xl font-semibold text-[#0b1b33]">Solutions</h2></Reveal>
        <Stagger className="mt-10 grid gap-6 md:grid-cols-3">
          {items.map(([ph, t, d]) => (
            <StaggerItem key={t} as="article" className="overflow-hidden rounded-lg border border-[#0b1b33]/10 font-plex-sans">
              <div className="relative aspect-[16/10]">
                <Photo photo={ph} sizes="(min-width:768px) 30vw, 100vw" className="object-cover" frameClassName="absolute inset-0" />
              </div>
              <div className="p-6">
                <h3 className="text-lg font-semibold text-[#0b1b33]">{t}</h3>
                <p className="mt-2 text-sm text-[#0b1b33]/65">{d}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function Calculator() {
  return (
    <section id="calculator" className="bg-[#f3f7fb] px-5 py-24 md:px-10">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mb-10">
          <h2 className="font-plex-sans text-4xl font-semibold text-[#0b1b33]">Fleet cost calculator</h2>
          <p className="mt-2 font-plex-sans text-[#0b1b33]/60">Indicative pricing. Your proposal will reflect credit terms and exact specifications.</p>
        </Reveal>
        <Reveal delay={0.1}><LeaseCalculator /></Reveal>
      </div>
    </section>
  );
}

function Sla() {
  return (
    <section id="sla" className="bg-white px-5 py-24 md:px-10">
      <div className="mx-auto max-w-6xl">
        <Reveal className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="font-plex-sans text-4xl font-semibold text-[#0b1b33]">Service levels, in writing</h2>
          <p className="flex items-center gap-2 font-plex-sans text-sm text-[#0b1b33]/60"><FileText className="size-4" aria-hidden /> Penalties credited automatically if missed</p>
        </Reveal>
        <Reveal delay={0.1} className="mt-10 overflow-x-auto rounded-lg border border-[#0b1b33]/10">
          <table className="w-full min-w-[640px] font-plex-sans text-sm">
            <thead className="bg-[#0b1b33] text-left text-white">
              <tr>
                <th className="px-5 py-4 font-medium">Commitment</th>
                <th className="px-5 py-4 font-medium">Essential</th>
                <th className="px-5 py-4 font-medium">Business</th>
                <th className="bg-[#0a3d91] px-5 py-4 font-medium">Enterprise</th>
              </tr>
            </thead>
            <tbody>
              {sla.map(([k, ...v], i) => (
                <tr key={k} className={i % 2 ? "bg-[#f3f7fb]" : "bg-white"}>
                  <td className="px-5 py-4 font-medium text-[#0b1b33]">{k}</td>
                  {v.map((x, j) => <td key={j} className={`px-5 py-4 ${j === 2 ? "font-semibold text-[#0a3d91]" : "text-[#0b1b33]/70"}`}>{x}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </Reveal>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {[
            [Gauge, "Telematics", "Live location, fuel and driver-score data per vehicle."],
            [Wrench, "Doorstep servicing", "Pickup and drop from your office car park."],
            [CheckCircle2, "Audit-ready", "GST-compliant invoices and ESG reporting for BRSR."],
          ].map(([Icon, t, d], i) => {
            const I = Icon as typeof Gauge;
            return (
              <Reveal key={t as string} delay={i * 0.08} className="flex gap-4 font-plex-sans">
                <I className="size-6 shrink-0 text-[#0a3d91]" aria-hidden />
                <div><h3 className="font-semibold text-[#0b1b33]">{t as string}</h3><p className="text-sm text-[#0b1b33]/60">{d as string}</p></div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Proposal() {
  return (
    <section id="proposal" className="bg-[#0b1b33] px-5 py-24 md:px-10">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2">
        <Reveal>
          <h2 className="font-plex-sans text-4xl font-semibold text-white">Request a formal proposal</h2>
          <p className="mt-4 font-plex-sans text-white/65">A fleet consultant will review your requirement and send a priced proposal within 3 business days.</p>
          <figure className="mt-10 rounded-lg border border-white/10 p-6 font-plex-sans">
            <blockquote className="text-white/85">“FleetLease took 140 cars off our balance sheet and our breakdown complaints dropped to almost zero.”</blockquote>
            <figcaption className="mt-4 flex items-center gap-3">
              <span className="relative size-11 overflow-hidden rounded-full">
                <Photo photo={p.team[0]} sizes="44px" className="object-cover" frameClassName="absolute inset-0" />
              </span>
              <span className="text-sm text-white/60"><span className="block font-medium text-white">Rakesh Menon</span>Head of Admin, a Pune-based IT services firm</span>
            </figcaption>
          </figure>
        </Reveal>
        <ContactForm
          className="rounded-lg bg-white p-6 font-plex-sans md:p-8"
          fields={[
            { name: "company", label: "Company", type: "text", required: true, half: true },
            { name: "name", label: "Your name", type: "text", required: true, half: true },
            { name: "email", label: "Work email", type: "email", required: true, half: true },
            { name: "phone", label: "Phone", type: "tel", required: true, half: true },
            { name: "size", label: "Fleet size", type: "select", options: ["5–20", "21–100", "101–500", "500+"], required: true, half: true },
            { name: "cities", label: "Cities", type: "text", half: true },
            { name: "notes", label: "Requirements", type: "textarea", rows: 3 },
          ]}
          labelClassName="text-sm font-medium text-[#0b1b33]"
          inputClassName="rounded border border-[#0b1b33]/20 bg-white px-3.5 py-2.5 text-[#0b1b33] focus:border-[#0a3d91]"
          buttonClassName="w-full rounded bg-[#0a3d91] py-3.5 font-medium text-white hover:bg-[#0b1b33]"
          submitLabel="Submit request"
          successClassName="text-[#0b1b33]"
          successTitle="Request received"
          successMessage="Reference FL-2026-0418. A consultant will contact you within one business day."
        />
      </div>
    </section>
  );
}

function Onboarding() {
  const s = [
    ["Week 1", "Fleet audit", "We review your current vehicles, costs and employee policy."],
    ["Week 2", "Proposal", "Car classes, lease terms and a fixed monthly cost per vehicle."],
    ["Weeks 3–5", "Delivery", "Vehicles registered, insured and delivered to each employee."],
    ["Ongoing", "Account manager", "One contact, monthly reports and quarterly reviews."],
  ];
  return (
    <section id="onboarding" className="bg-white px-5 py-24 font-plex-sans md:px-10">
      <div className="mx-auto max-w-7xl">
        <h2 className="font-plex-sans text-4xl font-semibold text-[#0b1b33]">From first call to keys</h2>
        <div className="mt-12 grid gap-px overflow-hidden rounded-lg border border-[#0b1b33]/10 bg-[#0b1b33]/10 md:grid-cols-4">
          {s.map(([w, t, d], i) => (
            <Reveal key={t} delay={i * 0.08} className="bg-[#f3f7fb] p-6">
              <p className="text-xs font-semibold tracking-widest text-[#0a3d91] uppercase">{w}</p>
              <h3 className="mt-3 text-xl font-semibold text-[#0b1b33]">{t}</h3>
              <p className="mt-2 text-sm text-[#0b1b33]/70">{d}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section id="faq" className="bg-[#f3f7fb] px-5 py-24 font-plex-sans md:px-10">
      <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-[1fr_2fr]">
        <h2 className="font-plex-sans text-4xl font-semibold text-[#0b1b33]">Procurement FAQ</h2>
        <Reveal>
          <Accordion
            items={[
              { title: "Is leasing GST-efficient?", content: "Lease rentals for business use are typically eligible for input tax credit. Your tax adviser can confirm for your company." },
              { title: "What's the minimum fleet size?", content: "Five vehicles. Fleets of 50 or more get a dedicated account manager and volume pricing." },
              { title: "What happens at the end of the term?", content: "Return, extend or replace with a new model. You can also buy the vehicle at a pre-agreed residual value." },
              { title: "Can employees choose their car?", content: "Yes. You set the allowed classes and budget, and employees pick from the approved list." },
            ]}
            itemClassName="border-b border-[#0b1b33]/15"
            buttonClassName="py-5 text-lg font-medium text-[#0b1b33]"
            panelClassName="pb-5 text-[#0b1b33]/70"
          />
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#0b1b33] px-5 py-10 font-plex-sans text-sm text-white/50 md:px-10">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-3 md:flex-row">
        <p className="font-semibold text-white">FleetLease Corporate Mobility Ltd.</p>
        <p>CIN U74999MH2012PLC000000 · BKC, Mumbai</p>
        <a href="mailto:enterprise@fleetlease.in" className="hover:text-white">enterprise@fleetlease.in</a>
      </div>
    </footer>
  );
}

export default function CarRental09() {
  return (
    <div className="bg-white">
      <Header />
      <main>
        <Hero />
        <Solutions />
        <Calculator />
        <Sla />
        <Onboarding />
        <Faq />
        <Proposal />
      </main>
      <Footer />
    </div>
  );
}
