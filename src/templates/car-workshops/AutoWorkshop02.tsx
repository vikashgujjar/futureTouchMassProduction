import { ArrowUpRight } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Tabs } from "@/components/ui/Disclosure";
import { Reveal } from "@/components/animations/Reveal";
import { ScrollZoom } from "@/components/animations/Motion";
import { getPhotos } from "@/lib/images";

/* Precision Motorworks — "Performance Luxury": graphite, racing red, wide-tracked Michroma. */

const p = getPhotos("auto-workshop-02");
const links = [
  { label: "Marques", href: "#marques" },
  { label: "Services", href: "#services" },
  { label: "Atelier", href: "#atelier" },
  { label: "Appointment", href: "#appointment" },
];

function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-40 bg-gradient-to-b from-[#16171a] to-transparent">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6">
        <a href="#top" className="font-michroma text-[11px] tracking-[0.2em] text-[#eaeaea] uppercase sm:text-sm sm:tracking-[0.35em]">
          Precision<span className="text-[#d7262e]">/</span>Motorworks
        </a>
        <nav aria-label="Primary" className="hidden gap-10 font-manrope text-xs tracking-[0.3em] text-[#eaeaea]/70 uppercase lg:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="hover:text-[#eaeaea]">
              {l.label}
            </a>
          ))}
        </nav>
        <MobileMenu
          links={links}
          variant="drawer"
          buttonClassName="text-[#eaeaea]"
          panelClassName="bg-[#16171a] text-[#eaeaea]"
          linkClassName="font-michroma text-xl uppercase tracking-[0.2em]"
        />
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative h-svh min-h-[640px] overflow-hidden bg-[#16171a] text-[#eaeaea]">
      <ScrollZoom from={1.12} to={1} className="absolute inset-0">
        <Photo photo={p.hero} priority sizes="100vw" frameClassName="h-full w-full" />
      </ScrollZoom>
      <div className="absolute inset-0 bg-gradient-to-r from-[#16171a] via-[#16171a]/70 to-transparent" />
      <div className="relative mx-auto flex h-full max-w-7xl flex-col justify-center px-6">
        <Reveal variant="left">
          <span className="block h-1 w-16 bg-[#d7262e]" />
          <h1 className="mt-8 max-w-3xl font-michroma text-[clamp(2rem,4.6vw,4rem)] leading-[1.15] tracking-[0.04em] uppercase">
            German engineering deserves German precision.
          </h1>
          <p className="mt-6 max-w-md font-manrope text-lg text-[#eaeaea]/65">
            Independent specialists for BMW, Mercedes-Benz, Audi and Porsche. Factory tooling, OEM parts, master technicians — without the dealership queue.
          </p>
          <a href="#appointment" className="mt-10 inline-flex items-center gap-4 border border-[#eaeaea]/30 py-4 pr-4 pl-8 font-manrope text-xs tracking-[0.3em] uppercase hover:border-[#d7262e]">
            Request appointment
            <span className="grid size-10 place-items-center bg-[#d7262e]">
              <ArrowUpRight className="size-4" aria-hidden />
            </span>
          </a>
        </Reveal>
      </div>
      <div className="absolute right-6 bottom-8 hidden font-manrope text-xs tracking-[0.3em] text-[#eaeaea]/50 uppercase md:block">Gurugram · Sector 18</div>
    </section>
  );
}

function Marques() {
  const m = ["BMW", "Mercedes-Benz", "Audi", "Porsche", "MINI", "Volkswagen"];
  return (
    <section id="marques" className="border-y border-[#eaeaea]/10 bg-[#16171a] px-6 py-12">
      <ul className="mx-auto grid max-w-7xl grid-cols-2 gap-6 text-center font-michroma text-sm tracking-[0.25em] text-[#eaeaea]/45 uppercase md:grid-cols-6">
        {m.map((x) => (
          <li key={x} className="hover:text-[#eaeaea]">
            {x}
          </li>
        ))}
      </ul>
    </section>
  );
}

function Services() {
  const panel = (photo: typeof p.hero, title: string, body: string, specs: string[]) => (
    <div className="grid items-center gap-10 lg:grid-cols-2">
      <Photo photo={photo} sizes="(min-width:1024px) 50vw, 100vw" frameClassName="aspect-[16/10]" />
      <div>
        <h3 className="font-michroma text-2xl tracking-wider text-[#eaeaea] uppercase">{title}</h3>
        <p className="mt-4 font-manrope text-[#eaeaea]/65">{body}</p>
        <ul className="mt-8 divide-y divide-[#eaeaea]/10 border-y border-[#eaeaea]/10 font-manrope text-sm text-[#eaeaea]/80">
          {specs.map((s) => (
            <li key={s} className="flex items-center gap-3 py-3">
              <span className="size-1.5 bg-[#d7262e]" aria-hidden /> {s}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
  return (
    <section id="services" className="bg-[#16171a] px-6 py-28">
      <div className="mx-auto max-w-7xl">
        <p className="font-manrope text-xs tracking-[0.35em] text-[#d7262e] uppercase">Services</p>
        <h2 className="mt-4 font-michroma text-3xl tracking-wider text-[#eaeaea] uppercase md:text-4xl">Dealer standard. Specialist care.</h2>
        <Tabs
          listClassName="mt-12 mb-12 flex flex-wrap gap-8 border-b border-[#eaeaea]/10"
          tabClassName="pb-4 font-manrope text-xs tracking-[0.3em] text-[#eaeaea]/50 uppercase"
          activeClassName="text-[#eaeaea]!"
          indicatorClassName="top-auto! h-0.5 bg-[#d7262e]"
          tabs={[
            { label: "Diagnostics", content: panel(p.s.diagnostics, "Factory-level diagnostics", "ISTA, XENTRY, ODIS and PIWIS — the same systems your dealer uses, run by technicians who've used them for 15 years.", ["Coding & retrofits", "Fault tracing & live data", "Software updates", "Pre-purchase inspections"]) },
            { label: "Servicing", content: panel(p.s.oil, "Scheduled servicing", "Condition-based service resets, OEM-spec oils and filters, with a digital service record your warranty will honour.", ["Inspection I & II", "Brake fluid & coolant", "Spark plugs & filters", "Digital service booklet"]) },
            { label: "Performance", content: panel(p.s.repair, "Performance & track", "Stage 1–2 ECU calibrations, suspension geometry and brake upgrades — dyno-verified and road-tested.", ["Dyno tuning", "Corner weighting", "Big brake kits", "Track-day preparation"]) },
            { label: "Bodywork", content: panel(p.s.paint, "Body & paint", "Factory-colour matched refinishing in a downdraft booth, with ADAS recalibration after repair.", ["Colour-code matching", "Paintless dent repair", "ADAS calibration", "Ceramic protection"]) },
          ]}
        />
      </div>
    </section>
  );
}

function Atelier() {
  return (
    <section id="atelier" className="bg-[#eaeaea] px-6 py-28 text-[#16171a]">
      <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-12">
        <div className="md:col-span-5">
          <p className="font-manrope text-xs tracking-[0.35em] text-[#d7262e] uppercase">The atelier</p>
          <h2 className="mt-4 font-michroma text-3xl leading-snug tracking-wider uppercase">Six bays. Four master technicians. One standard.</h2>
          <p className="mt-6 font-manrope text-[#16171a]/70">
            We cap our workload at eighteen cars a week so every car gets a technician, not a queue number. You&apos;ll receive photos and a video walk-round before we touch anything.
          </p>
          <dl className="mt-10 grid grid-cols-3 gap-4 font-manrope">
            {[
              ["18", "Cars / week"],
              ["2 yr", "Parts warranty"],
              ["98%", "Return clients"],
            ].map(([v, l]) => (
              <div key={l} className="border-t border-[#16171a] pt-3">
                <dt className="text-xs tracking-widest text-[#16171a]/50 uppercase">{l}</dt>
                <dd className="mt-1 font-michroma text-2xl">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="grid grid-cols-2 gap-4 md:col-span-7">
          <Reveal variant="clip" className="col-span-2">
            <Photo photo={p.about} sizes="(min-width:768px) 58vw, 100vw" frameClassName="aspect-[16/9]" />
          </Reveal>
          <Reveal variant="clip" delay={0.1}>
            <Photo photo={p.gallery[0]} sizes="30vw" frameClassName="aspect-square" />
          </Reveal>
          <Reveal variant="clip" delay={0.2}>
            <Photo photo={p.gallery[1]} sizes="30vw" frameClassName="aspect-square" />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Appointment() {
  return (
    <section id="appointment" className="bg-[#16171a] px-6 py-28 text-[#eaeaea]">
      <div className="mx-auto max-w-3xl text-center">
        <h2 className="font-michroma text-3xl tracking-wider uppercase md:text-4xl">Request an appointment</h2>
        <p className="mt-4 font-manrope text-[#eaeaea]/60">Concierge collection and delivery across Delhi NCR.</p>
      </div>
      <ContactForm
        className="mx-auto mt-12 max-w-3xl font-manrope"
        fields={[
          { name: "name", label: "Name", type: "text", required: true, half: true },
          { name: "phone", label: "Phone", type: "tel", required: true, half: true },
          { name: "marque", label: "Marque", type: "select", options: ["BMW", "Mercedes-Benz", "Audi", "Porsche", "MINI", "Volkswagen"], required: true, half: true },
          { name: "model", label: "Model & year", type: "text", required: true, half: true },
          { name: "concern", label: "Service or concern", type: "textarea", rows: 3 },
        ]}
        labelClassName="text-xs tracking-[0.3em] text-[#eaeaea]/50 uppercase"
        inputClassName="border-0 border-b border-[#eaeaea]/20 bg-transparent px-0 py-3 text-[#eaeaea] focus:border-[#d7262e]"
        buttonClassName="mx-auto block bg-[#d7262e] px-12 py-4 text-xs tracking-[0.3em] text-white uppercase hover:bg-[#eaeaea] hover:text-[#16171a]"
        submitLabel="Submit request"
        successTitle="Request received"
        successMessage="Your service advisor will call within two working hours to arrange collection."
      />
    </section>
  );
}

function Protocol() {
  const s = [
    ["Diagnose", "Factory-level scan, data logging and a road test with the technician."],
    ["Specify", "A written work order with OEM part numbers and a fixed price."],
    ["Execute", "Torque-spec'd work, photographed at every stage."],
    ["Validate", "Second road test and a signed report before handover."],
  ];
  return (
    <section id="protocol" className="bg-[#101113] px-6 py-28 text-[#eaeaea]">
      <div className="mx-auto max-w-7xl">
        <p className="font-manrope text-xs tracking-[0.4em] text-[#d7262e] uppercase">Workshop protocol</p>
        <h2 className="mt-4 font-michroma text-3xl tracking-wider uppercase md:text-4xl">Four checkpoints</h2>
        <div className="mt-14 grid gap-px bg-[#eaeaea]/10 md:grid-cols-4">
          {s.map(([t, d], i) => (
            <Reveal key={t} delay={i * 0.08} className="bg-[#101113] p-8">
              <div className="h-0.5 w-10 bg-[#d7262e]" />
              <p className="mt-6 font-michroma text-xs text-[#eaeaea]/40">0{i + 1}</p>
              <h3 className="mt-2 font-michroma text-lg tracking-wider uppercase">{t}</h3>
              <p className="mt-3 font-manrope text-sm text-[#eaeaea]/60">{d}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Owners() {
  return (
    <section id="owners" className="bg-[#eaeaea] px-6 py-28 text-[#16171a]">
      <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-2">
        {[
          ["The only independent I trust with the 911. They found a coolant pipe the dealer missed twice.", "S. Malhotra", "Porsche 911 Carrera S"],
          ["Brake job, alignment and a proper detail. Drove like it was new off the transporter.", "A. Rao", "BMW M340i"],
        ].map(([q, n, c], i) => (
          <Reveal key={n} delay={i * 0.1} as="figure" className="border-t-2 border-[#d7262e] pt-8">
            <blockquote className="font-manrope text-2xl leading-snug font-light">“{q}”</blockquote>
            <figcaption className="mt-6 font-michroma text-xs tracking-wider uppercase">
              {n} <span className="text-[#16171a]/50">· {c}</span>
            </figcaption>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-[#eaeaea]/10 bg-[#101113] px-6 py-12 font-manrope text-xs tracking-[0.2em] text-[#eaeaea]/50 uppercase">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <p className="font-michroma text-[#eaeaea]">
          Precision<span className="text-[#d7262e]">/</span>Motorworks
        </p>
        <p>Plot 112, Udyog Vihar Phase IV, Gurugram 122015</p>
        <a href="tel:+911244567800" className="hover:text-[#eaeaea]">+91 124 456 7800</a>
        <p>© 2026</p>
      </div>
    </footer>
  );
}

export default function AutoWorkshop02() {
  return (
    <div className="bg-[#16171a]">
      <Header />
      <main>
        <Hero />
        <Marques />
        <Services />
        <Atelier />
        <Protocol />
        <Owners />
        <Appointment />
      </main>
      <Footer />
    </div>
  );
}
