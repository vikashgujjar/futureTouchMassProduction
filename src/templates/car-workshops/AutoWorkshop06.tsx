import { BatteryCharging, Cpu, Gauge, Leaf, PlugZap, ShieldCheck, Thermometer } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Reveal, Stagger, StaggerItem } from "@/components/animations/Reveal";
import { CountUp } from "@/components/animations/Motion";
import { getPhotos } from "@/lib/images";
import { Accordion } from "@/components/ui/Disclosure";

/* EV Care Hub — "Electric Future": clean white, electric green data accents, Space Grotesk. */

const p = getPhotos("auto-workshop-06");
const links = [
  { label: "Services", href: "#services" },
  { label: "Battery health", href: "#battery" },
  { label: "Brands", href: "#brands" },
  { label: "Book", href: "#book" },
];

function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-[#0d1f17]/10 bg-[#f7f9f8]/90 font-space-grotesk backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
        <a href="#top" className="flex items-center gap-2 text-lg font-bold text-[#0d1f17]">
          <span className="grid size-8 place-items-center rounded-lg bg-[#16c172] text-white">
            <PlugZap className="size-4" aria-hidden />
          </span>
          EV Care Hub
        </a>
        <nav aria-label="Primary" className="hidden gap-8 text-sm text-[#0d1f17]/70 md:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="hover:text-[#16c172]">
              {l.label}
            </a>
          ))}
        </nav>
        <a href="#book" className="hidden rounded-lg bg-[#0d1f17] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#16c172] md:inline-block">
          Book service
        </a>
        <MobileMenu links={links} variant="drawer" buttonClassName="text-[#0d1f17]" panelClassName="bg-[#f7f9f8] text-[#0d1f17]" linkClassName="font-space-grotesk text-2xl font-medium" />
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="bg-[#f7f9f8] px-5 py-16 font-space-grotesk md:py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-12">
        <Reveal variant="up" className="lg:col-span-5">
          <p className="inline-flex items-center gap-2 rounded-full border border-[#16c172]/30 bg-[#16c172]/10 px-3 py-1 text-xs font-medium text-[#0d1f17]">
            <span className="size-1.5 animate-pulse rounded-full bg-[#16c172]" /> India&apos;s first multi-brand EV-only workshop
          </p>
          <h1 className="mt-6 text-[clamp(2.6rem,5vw,4.4rem)] leading-[1.02] font-bold tracking-tight text-[#0d1f17]">
            Service built for <span className="text-[#16c172]">electric.</span>
          </h1>
          <p className="mt-6 text-lg text-[#0d1f17]/65">
            High-voltage certified technicians, cell-level battery diagnostics and software updates for Tata, MG, Hyundai, BYD, Kia and Mahindra EVs — at up to 40% less than dealer rates.
          </p>
          <div className="mt-8 flex gap-3">
            <a href="#book" className="rounded-lg bg-[#16c172] px-6 py-3.5 font-medium text-white hover:bg-[#0d1f17]">Book a health check</a>
            <a href="#battery" className="rounded-lg border border-[#0d1f17]/15 px-6 py-3.5 font-medium text-[#0d1f17] hover:border-[#16c172]">Sample report</a>
          </div>
        </Reveal>
        <div className="relative lg:col-span-7">
          <Reveal variant="scale">
            <Photo photo={p.hero} priority sizes="(min-width:1024px) 58vw, 100vw" frameClassName="aspect-[4/3] rounded-2xl" />
          </Reveal>
          <Reveal variant="up" delay={0.3} className="absolute -bottom-8 left-4 grid grid-cols-3 gap-px overflow-hidden rounded-xl bg-[#0d1f17]/10 shadow-xl md:left-8">
            {[
              ["SoH", "96%"],
              ["Cells Δ", "8 mV"],
              ["Range", "412 km"],
            ].map(([k, v]) => (
              <div key={k} className="bg-white px-5 py-3">
                <p className="text-[10px] tracking-widest text-[#0d1f17]/50 uppercase">{k}</p>
                <p className="text-xl font-bold text-[#0d1f17]">{v}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Services() {
  const s = [
    { icon: BatteryCharging, t: "Battery diagnostics", d: "Cell-balancing, SoH report and insulation testing.", photo: p.s.diagnostics },
    { icon: Cpu, t: "Software & OTA", d: "Firmware updates, BMS resets and feature coding.", photo: p.s.oil },
    { icon: Gauge, t: "Brakes & suspension", d: "Regen-aware brake service and heavier-load suspension.", photo: p.s.repair },
    { icon: Thermometer, t: "Thermal system", d: "Coolant loop flush and heat-pump servicing.", photo: p.s.tyres },
  ];
  return (
    <section id="services" className="bg-white px-5 pt-28 pb-24 font-space-grotesk">
      <div className="mx-auto max-w-7xl">
        <h2 className="max-w-xl text-4xl font-bold tracking-tight text-[#0d1f17]">Fewer moving parts. More expertise.</h2>
        <Stagger className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {s.map((x) => (
            <StaggerItem key={x.t} className="group overflow-hidden rounded-2xl border border-[#0d1f17]/10 bg-[#f7f9f8]">
              <Photo photo={x.photo} sizes="(min-width:1024px) 25vw, 50vw" frameClassName="aspect-[4/3]" className="transition duration-700 group-hover:scale-105" />
              <div className="p-5">
                <x.icon className="size-6 text-[#16c172]" aria-hidden />
                <h3 className="mt-3 text-lg font-bold text-[#0d1f17]">{x.t}</h3>
                <p className="mt-1 text-sm text-[#0d1f17]/60">{x.d}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function Battery() {
  const cells = [3.92, 3.91, 3.93, 3.92, 3.9, 3.92, 3.93, 3.91, 3.92, 3.89, 3.92, 3.93];
  return (
    <section id="battery" className="bg-[#0d1f17] px-5 py-24 font-space-grotesk text-white">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2">
        <div>
          <p className="font-medium text-[#16c172]">Battery health report</p>
          <h2 className="mt-3 text-4xl font-bold tracking-tight">Know exactly what&apos;s inside your pack.</h2>
          <p className="mt-4 text-white/60">Every service includes a module-level report you can share with insurers or a future buyer.</p>
          <dl className="mt-10 grid grid-cols-3 gap-6">
            {[
              { n: 2840, s: "+", l: "EVs serviced" },
              { n: 38, s: "%", l: "Avg. saving vs dealer" },
              { n: 12, s: "", l: "HV-certified techs" },
            ].map((x) => (
              <div key={x.l} className="border-t border-white/15 pt-4">
                <dd>
                  <CountUp to={x.n} suffix={x.s} className="text-3xl font-bold text-[#16c172]" />
                </dd>
                <dt className="text-xs text-white/50">{x.l}</dt>
              </div>
            ))}
          </dl>
        </div>
        <Reveal variant="up" className="rounded-2xl border border-white/10 bg-white/5 p-6">
          <div className="flex items-center justify-between text-sm">
            <span className="font-bold">Nexon EV · 40.5 kWh</span>
            <span className="rounded-full bg-[#16c172]/20 px-3 py-1 text-[#16c172]">Healthy</span>
          </div>
          <div className="mt-6 h-3 overflow-hidden rounded-full bg-white/10">
            <div className="h-full w-[96%] rounded-full bg-gradient-to-r from-[#16c172] to-[#7cf2b4]" />
          </div>
          <p className="mt-2 text-xs text-white/50">State of health 96% · 38,200 km · 412 cycles</p>
          <p className="mt-8 text-xs tracking-widest text-white/50 uppercase">Module voltages (V)</p>
          <ul className="mt-3 grid grid-cols-6 gap-2">
            {cells.map((v, i) => (
              <li key={i} className="rounded-lg bg-white/5 p-2 text-center">
                <span className="mx-auto block w-full rounded bg-[#16c172]" style={{ height: `${(v - 3.8) * 300}px` }} aria-hidden />
                <span className="mt-1 block font-plex-mono text-[10px] text-white/70">{v.toFixed(2)}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

function Brands() {
  return (
    <section id="brands" className="bg-[#f7f9f8] px-5 py-24 font-space-grotesk">
      <div className="mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2">
        <Reveal variant="clip">
          <Photo photo={p.about} sizes="(min-width:768px) 50vw, 100vw" frameClassName="aspect-[4/3] rounded-2xl" />
        </Reveal>
        <div>
          <h2 className="text-4xl font-bold tracking-tight text-[#0d1f17]">Every major EV on Indian roads</h2>
          <ul className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {["Tata", "MG", "Hyundai", "Kia", "BYD", "Mahindra", "Citroën", "Ather", "Ola"].map((b) => (
              <li key={b} className="rounded-xl border border-[#0d1f17]/10 bg-white px-4 py-3 text-center font-medium text-[#0d1f17]">
                {b}
              </li>
            ))}
          </ul>
          <ul className="mt-8 space-y-2 text-[#0d1f17]/70">
            <li className="flex items-center gap-2"><ShieldCheck className="size-4 text-[#16c172]" aria-hidden /> Your manufacturer warranty stays intact</li>
            <li className="flex items-center gap-2"><Leaf className="size-4 text-[#16c172]" aria-hidden /> 100% solar-powered workshop</li>
          </ul>
        </div>
      </div>
    </section>
  );
}

function Book() {
  return (
    <section id="book" className="bg-white px-5 py-24 font-space-grotesk">
      <div className="mx-auto max-w-3xl rounded-2xl border border-[#0d1f17]/10 bg-[#f7f9f8] p-8 md:p-12">
        <h2 className="text-3xl font-bold tracking-tight text-[#0d1f17]">Book an EV health check</h2>
        <p className="mt-2 text-[#0d1f17]/60">₹1,499 · 90 minutes · includes full battery report</p>
        <ContactForm
          className="mt-8"
          fields={[
            { name: "name", label: "Name", type: "text", required: true, half: true },
            { name: "phone", label: "Phone", type: "tel", required: true, half: true },
            { name: "model", label: "EV model", type: "select", options: ["Tata Nexon EV", "Tata Punch EV", "MG ZS EV", "MG Windsor", "Hyundai Ioniq 5", "Kia EV6", "BYD Atto 3", "Mahindra XUV400", "Other"], required: true, half: true },
            { name: "date", label: "Date", type: "date", required: true, half: true },
          ]}
          labelClassName="text-sm font-medium text-[#0d1f17]"
          inputClassName="rounded-lg border border-[#0d1f17]/15 bg-white px-4 py-3 text-[#0d1f17] focus:border-[#16c172]"
          buttonClassName="w-full rounded-lg bg-[#16c172] py-4 font-medium text-white hover:bg-[#0d1f17]"
          submitLabel="Book health check"
          successTitle="Booked ⚡"
          successMessage="We'll send a confirmation and pre-visit checklist by SMS."
        />
      </div>
    </section>
  );
}

function Plans() {
  const p = [
    ["Essential", "₹2,499", "/yr", ["Annual battery health report", "Brake & suspension check", "Software update assist"]],
    ["Plus", "₹5,999", "/yr", ["Everything in Essential", "Coolant & cabin filter", "Free pickup & drop, twice"]],
    ["Fleet", "Custom", "", ["Uptime-based SLA", "Telematics battery alerts", "Dedicated service bay"]],
  ] as const;
  return (
    <section id="plans" className="bg-[#0d1f17] px-5 py-24 font-space-grotesk text-white">
      <div className="mx-auto max-w-7xl">
        <h2 className="max-w-xl text-4xl font-bold tracking-tight">EV care plans</h2>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {p.map(([n, pr, per, f], i) => (
            <Reveal key={n} delay={i * 0.08} className={`rounded-2xl p-7 ${i === 1 ? "bg-[#16c172] text-[#0d1f17]" : "bg-white/5 ring-1 ring-white/10"}`}>
              <p className="font-plex-mono text-xs uppercase opacity-70">{n}</p>
              <p className="mt-4 text-5xl font-bold">
                {pr}
                <span className="text-base font-normal opacity-60">{per}</span>
              </p>
              <ul className="mt-6 space-y-2 text-sm">
                {f.map((x) => (
                  <li key={x} className="flex gap-2">
                    <span aria-hidden>⚡</span>
                    {x}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section id="faq" className="bg-[#f7f9f8] px-5 py-24 font-space-grotesk">
      <div className="mx-auto max-w-3xl">
        <h2 className="text-4xl font-bold tracking-tight text-[#0d1f17]">EV owners ask</h2>
        <Reveal className="mt-10">
          <Accordion
            items={[
              { title: "Will servicing outside the dealer void my warranty?", content: "No. Routine maintenance at an independent workshop doesn't void your warranty as long as approved parts and procedures are used. We document everything." },
              { title: "How do you test battery health?", content: "We read the battery management system data and measure cell-level voltages under load, then give you a written state-of-health report." },
              { title: "Can you repair a battery pack?", content: "For many packs, yes: we can replace faulty modules instead of the whole pack, often at a fraction of the cost." },
            ]}
            itemClassName="mb-3 rounded-xl border border-[#0d1f17]/10 bg-white px-5"
            buttonClassName="py-5 text-lg font-semibold text-[#0d1f17]"
            panelClassName="pb-5 text-[#0d1f17]/70"
          />
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-[#0d1f17]/10 bg-[#f7f9f8] px-5 py-12 font-space-grotesk text-sm text-[#0d1f17]/60">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 md:flex-row">
        <p className="font-bold text-[#0d1f17]">EV Care Hub</p>
        <p>Survey No. 61, Baner–Balewadi Road, Pune 411045</p>
        <p>
          <a href="tel:+912067112200" className="hover:text-[#16c172]">020 6711 2200</a> · <a href="mailto:service@evcarehub.in" className="hover:text-[#16c172]">service@evcarehub.in</a>
        </p>
        <p>© 2026 EV Care Hub</p>
      </div>
    </footer>
  );
}

export default function AutoWorkshop06() {
  return (
    <div className="bg-[#f7f9f8]">
      <Header />
      <main>
        <Hero />
        <Services />
        <Battery />
        <Brands />
        <Plans />
        <Faq />
        <Book />
      </main>
      <Footer />
    </div>
  );
}
