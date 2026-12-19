import { Building2, Factory, Hospital, GraduationCap, ShieldCheck, FileCheck2, Users, Leaf } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Tabs, Accordion } from "@/components/ui/Disclosure";
import { Reveal, Stagger, StaggerItem } from "@/components/animations/Reveal";
import { CountUp } from "@/components/animations/Motion";
import { getPhotos } from "@/lib/images";

/* OfficePro Facility Services — "Commercial Facility": slate, emerald, sector tabs, compliance badges. Manrope. */

const p = getPhotos("home-service-08");
const links = [
  { label: "Services", href: "#services" },
  { label: "Sectors", href: "#sectors" },
  { label: "Compliance", href: "#compliance" },
  { label: "Get a proposal", href: "#proposal" },
];

const sectors = [
  { label: "Corporate offices", icon: Building2, ph: p.gallery[0], d: "Day-shift housekeeping, pantry management, washroom hygiene and front-desk support for IT parks and HQs.", sites: "140+ offices" },
  { label: "Warehouses & plants", icon: Factory, ph: p.gallery[2], d: "Industrial floor scrubbing, epoxy floor care, dock cleaning and 5S support for manufacturing sites.", sites: "60+ sites" },
  { label: "Healthcare", icon: Hospital, ph: p.gallery[1], d: "NABH-aligned housekeeping with colour-coded protocols, bio-medical waste segregation and OT cleaning.", sites: "22 hospitals" },
  { label: "Education", icon: GraduationCap, ph: p.gallery[3], d: "Campus housekeeping, hostel maintenance, landscaping and pest control for schools and universities.", sites: "35 campuses" },
];

function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-[#0f1f2e]/10 bg-white font-manrope">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-10">
        <a href="#top" className="flex items-center gap-2 text-lg font-extrabold text-[#0f1f2e]">
          <span className="grid size-9 place-items-center rounded-md bg-[#059669] text-white"><Building2 className="size-5" aria-hidden /></span>
          OfficePro <span className="font-medium text-[#0f1f2e]/50">Facility Services</span>
        </a>
        <nav aria-label="Primary" className="hidden items-center gap-7 text-sm font-semibold text-[#0f1f2e]/70 md:flex">
          {links.slice(0, 3).map((l) => <a key={l.href} href={l.href} className="hover:text-[#059669]">{l.label}</a>)}
          <a href="#proposal" className="rounded-md bg-[#0f1f2e] px-5 py-2.5 text-white hover:bg-[#059669]">Get a proposal</a>
        </nav>
        <MobileMenu links={links} variant="dropdown" buttonClassName="text-[#0f1f2e]" panelClassName="bg-white text-[#0f1f2e] border-b border-[#0f1f2e]/10" linkClassName="text-xl font-bold" />
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="bg-[#f4f6f8] px-5 pt-14 pb-20 md:px-10">
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
        <Reveal>
          <p className="font-manrope text-sm font-bold tracking-wider text-[#059669] uppercase">Integrated facility management · Pan-India</p>
          <h1 className="mt-4 font-manrope text-[clamp(2.6rem,5vw,4.4rem)] leading-[1.05] font-extrabold text-[#0f1f2e]">Spotless, compliant workplaces — managed end to end.</h1>
          <p className="mt-5 max-w-lg font-manrope text-lg text-[#0f1f2e]/65">Housekeeping, technical maintenance and support staff for 250+ sites in 18 cities, with audited SLAs and a single monthly invoice.</p>
          <div className="mt-8 flex flex-wrap gap-3 font-manrope font-bold">
            <a href="#proposal" className="rounded-md bg-[#059669] px-7 py-4 text-white hover:bg-[#0f1f2e]">Request a site audit</a>
            <a href="#sectors" className="rounded-md border border-[#0f1f2e]/15 bg-white px-7 py-4 text-[#0f1f2e] hover:border-[#059669]">Sectors we serve</a>
          </div>
        </Reveal>
        <Reveal variant="clip" className="relative aspect-[4/3] overflow-hidden rounded-xl">
          <Photo photo={p.hero} priority sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" frameClassName="absolute inset-0" />
        </Reveal>
      </div>
      <Reveal delay={0.1} className="mx-auto mt-14 grid max-w-7xl grid-cols-2 gap-px overflow-hidden rounded-xl bg-[#0f1f2e]/10 md:grid-cols-4">
        {[[250, "+", "sites managed"], [6800, "", "trained staff"], [18, "", "cities"], [99.2, "%", "SLA adherence"]].map(([n, s, l]) => (
          <div key={l as string} className="bg-white p-6 font-manrope">
            <CountUp to={n as number} suffix={s as string} className="text-3xl font-extrabold text-[#0f1f2e]" />
            <p className="text-sm text-[#0f1f2e]/55">{l as string}</p>
          </div>
        ))}
      </Reveal>
    </section>
  );
}

function Services() {
  const s = [
    [p.gallery[4], "Soft services", "Housekeeping, pantry, washroom hygiene, waste management."],
    [p.gallery[5], "Technical services", "MEP maintenance, HVAC, DG sets, lifts and fire systems."],
    [p.s.hvac, "Energy management", "Chiller optimisation and monthly energy dashboards."],
    [p.s.pest, "Pest & sanitisation", "Licensed pest control and deep disinfection services."],
  ] as const;
  return (
    <section id="services" className="bg-white px-5 py-24 md:px-10">
      <div className="mx-auto max-w-7xl">
        <Reveal><h2 className="font-manrope text-4xl font-extrabold text-[#0f1f2e]">Services</h2></Reveal>
        <Stagger className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {s.map(([ph, t, d]) => (
            <StaggerItem key={t} as="article" className="overflow-hidden rounded-xl border border-[#0f1f2e]/10 font-manrope">
              <div className="relative aspect-[4/3]"><Photo photo={ph} sizes="(min-width:1024px) 24vw, (min-width:640px) 48vw, 100vw" className="object-cover" frameClassName="absolute inset-0" /></div>
              <div className="p-5">
                <h3 className="font-bold text-[#0f1f2e]">{t}</h3>
                <p className="mt-1 text-sm text-[#0f1f2e]/60">{d}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function Sectors() {
  return (
    <section id="sectors" className="bg-[#0f1f2e] px-5 py-24 md:px-10">
      <div className="mx-auto max-w-7xl">
        <Reveal><h2 className="font-manrope text-4xl font-extrabold text-white">Sector coverage</h2></Reveal>
        <Tabs
          listClassName="mt-8 flex flex-wrap gap-2 font-manrope"
          tabClassName="rounded-md border border-white/15 px-4 py-2.5 text-sm font-semibold text-white/70"
          activeClassName="text-white! border-transparent"
          indicatorClassName="rounded-md bg-[#059669]"
          panelClassName="mt-10"
          tabs={sectors.map((s) => ({
            label: s.label,
            content: (
              <div className="grid items-center gap-10 md:grid-cols-2">
                <div className="relative aspect-[16/10] overflow-hidden rounded-xl"><Photo photo={s.ph} sizes="(min-width:768px) 45vw, 100vw" className="object-cover" frameClassName="absolute inset-0" /></div>
                <div className="font-manrope">
                  <s.icon className="size-10 text-[#34d399]" aria-hidden />
                  <h3 className="mt-4 text-3xl font-extrabold text-white">{s.label}</h3>
                  <p className="mt-3 text-white/70">{s.d}</p>
                  <p className="mt-6 inline-block rounded-md bg-white/10 px-4 py-2 font-bold text-[#34d399]">{s.sites}</p>
                </div>
              </div>
            ),
          }))}
        />
      </div>
    </section>
  );
}

function Compliance() {
  const c = [
    [ShieldCheck, "ISO 9001 · 14001 · 45001", "Quality, environmental and safety management certified."],
    [FileCheck2, "Statutory compliance", "PF, ESIC, minimum wages and CLRA licences — audited monthly, shared with you."],
    [Users, "Background-verified staff", "Police verification and 3-day induction for every associate."],
    [Leaf, "Green chemicals", "Biodegradable, GS-certified cleaning agents by default."],
  ] as const;
  return (
    <section id="compliance" className="bg-[#f4f6f8] px-5 py-24 md:px-10">
      <div className="mx-auto max-w-7xl">
        <Reveal className="max-w-2xl"><h2 className="font-manrope text-4xl font-extrabold text-[#0f1f2e]">Compliance you never have to chase</h2></Reveal>
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {c.map(([Icon, t, d], i) => (
            <Reveal key={t} delay={i * 0.06} className="rounded-xl border-t-4 border-[#059669] bg-white p-6 font-manrope">
              <Icon className="size-7 text-[#059669]" aria-hidden />
              <h3 className="mt-4 font-bold text-[#0f1f2e]">{t}</h3>
              <p className="mt-2 text-sm text-[#0f1f2e]/60">{d}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Proposal() {
  return (
    <section id="proposal" className="bg-white px-5 py-24 md:px-10">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2">
        <Reveal>
          <h2 className="font-manrope text-4xl font-extrabold text-[#0f1f2e]">Request a free site audit</h2>
          <p className="mt-4 font-manrope text-[#0f1f2e]/65">Our operations team surveys your site, benchmarks current costs and proposes a staffing plan within 7 days.</p>
          <div className="relative mt-8 aspect-[16/10] overflow-hidden rounded-xl"><Photo photo={p.about} sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" frameClassName="absolute inset-0" /></div>
        </Reveal>
        <ContactForm
          className="rounded-xl border border-[#0f1f2e]/10 bg-[#f4f6f8] p-6 font-manrope md:p-8"
          fields={[
            { name: "company", label: "Company", type: "text", required: true, half: true },
            { name: "name", label: "Contact person", type: "text", required: true, half: true },
            { name: "email", label: "Work email", type: "email", required: true, half: true },
            { name: "phone", label: "Phone", type: "tel", required: true, half: true },
            { name: "sector", label: "Sector", type: "select", options: sectors.map((s) => s.label), required: true, half: true },
            { name: "area", label: "Built-up area (sq ft)", type: "number", half: true },
            { name: "notes", label: "Cities & services needed", type: "textarea", rows: 3 },
          ]}
          labelClassName="text-sm font-semibold text-[#0f1f2e]"
          inputClassName="rounded-md border border-[#0f1f2e]/15 bg-white px-3.5 py-2.5 text-[#0f1f2e] focus:border-[#059669]"
          buttonClassName="w-full rounded-md bg-[#059669] py-3.5 font-bold text-white hover:bg-[#0f1f2e]"
          submitLabel="Request audit"
          successClassName="text-[#0f1f2e]"
          successTitle="Request received"
          successMessage="A regional operations head will contact you within one business day."
        />
      </div>
    </section>
  );
}

function Metrics() {
  const s = [
    { to: 4, suffix: "M+", label: "sq ft cleaned every day" },
    { to: 1800, suffix: "+", label: "trained staff on site" },
    { to: 99, suffix: "%", label: "audit scores met" },
    { to: 15, suffix: " min", label: "average response to issues" },
  ];
  return (
    <section id="metrics" className="bg-[#0f1f2e] px-5 py-24 font-manrope text-white md:px-10">
      <div className="mx-auto max-w-7xl">
        <h2 className="font-manrope text-4xl font-extrabold">Measured, reported, monthly</h2>
        <div className="mt-12 grid grid-cols-2 gap-8 md:grid-cols-4">
          {s.map((x, i) => (
            <Reveal key={x.label} delay={i * 0.08} className="border-t-2 border-[#34d399] pt-5">
              <p className="text-4xl font-extrabold text-[#34d399]">
                <CountUp to={x.to} suffix={x.suffix} />
              </p>
              <p className="mt-2 text-sm text-white/65">{x.label}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section id="faq" className="bg-[#f4f6f8] px-5 py-24 font-manrope md:px-10">
      <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-[1fr_2fr]">
        <h2 className="font-manrope text-4xl font-extrabold text-[#0f1f2e]">Buyer FAQ</h2>
        <Reveal>
          <Accordion
            items={[
              { title: "How quickly can you mobilise a new site?", content: "Typically in 10 to 14 days, including staff deployment, equipment and SOP sign-off." },
              { title: "Are staff on your payroll?", content: "Yes. All staff are employed directly with PF, ESI and minimum-wage compliance, with monthly challans shared." },
              { title: "How is quality tracked?", content: "QR-code checklists at every washroom and zone, with live dashboards and monthly audits." },
            ]}
            itemClassName="mb-3 rounded-xl bg-white"
            buttonClassName="px-5 py-4 font-bold text-[#0f1f2e]"
            panelClassName="px-5 pb-5 text-[#0f1f2e]/70"
          />
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#0f1f2e] px-5 py-10 font-manrope text-sm text-white/55 md:px-10">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-3 md:flex-row">
        <p className="font-bold text-white">OfficePro Facility Services Pvt. Ltd.</p>
        <p>Corporate office: Hiranandani Gardens, Powai, Mumbai</p>
        <a href="mailto:business@officepro.in" className="hover:text-white">business@officepro.in</a>
      </div>
    </footer>
  );
}

export default function HomeService08() {
  return (
    <div className="bg-white">
      <Header />
      <main>
        <Hero />
        <Services />
        <Sectors />
        <Compliance />
        <Metrics />
        <Faq />
        <Proposal />
      </main>
      <Footer />
    </div>
  );
}
