import { Truck, Container, Warehouse, FileCheck2, Radio, Clock } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Reveal, Stagger, StaggerItem } from "@/components/animations/Reveal";
import { CountUp } from "@/components/animations/Motion";
import { ShipmentTracker } from "@/templates/widgets";
import { getPhotos } from "@/lib/images";
import { Accordion } from "@/components/ui/Disclosure";

/* FreightLink Logistics — "Logistics Map": navy, signal orange, animated route map, live tracker. Barlow Condensed + Inter Tight. */

const p = getPhotos("b2b-06");
const links = [
  { label: "Track", href: "#track" },
  { label: "Services", href: "#services" },
  { label: "Network", href: "#network" },
  { label: "Get a rate", href: "#rate" },
];

// Rough positions of hub cities on a 400×440 India-shaped canvas.
const hubs: Record<string, [number, number]> = {
  Delhi: [168, 120], Ludhiana: [150, 82], Ahmedabad: [92, 206], Mumbai: [104, 268], Pune: [122, 284],
  Bengaluru: [168, 360], Chennai: [214, 356], Hyderabad: [182, 300], Kolkata: [300, 210], Nagpur: [188, 228], Guwahati: [356, 150],
};
const lanes = [["Delhi", "Mumbai"], ["Mumbai", "Bengaluru"], ["Bengaluru", "Chennai"], ["Delhi", "Kolkata"], ["Kolkata", "Guwahati"], ["Ludhiana", "Delhi"], ["Ahmedabad", "Delhi"], ["Nagpur", "Hyderabad"], ["Hyderabad", "Chennai"], ["Pune", "Nagpur"], ["Mumbai", "Ahmedabad"]];

function RouteMap() {
  return (
    <svg viewBox="0 0 400 440" className="size-full" role="img" aria-label="FreightLink network map with 11 hubs and daily linehaul lanes across India">
      <path d="M150 30 L200 40 L215 80 L260 110 L330 120 L380 130 L380 170 L330 180 L320 230 L270 260 L240 300 L225 360 L190 420 L165 400 L150 350 L120 300 L95 270 L70 230 L55 200 L90 170 L110 130 L130 90 Z" fill="#12294a" stroke="#ff7a00" strokeOpacity="0.25" strokeWidth="1.5" />
      {lanes.map(([a, b], i) => {
        const [x1, y1] = hubs[a];
        const [x2, y2] = hubs[b];
        return (
          <g key={a + b}>
            <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#ff7a00" strokeOpacity="0.35" strokeWidth="1.5" />
            <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#ff7a00" strokeWidth="2" strokeDasharray="6 14" className="motion-safe:animate-[dash_2s_linear_infinite]" style={{ animationDelay: `${i * 0.2}s` }} />
          </g>
        );
      })}
      {Object.entries(hubs).map(([n, [x, y]]) => (
        <g key={n}>
          <circle cx={x} cy={y} r="9" fill="#ff7a00" fillOpacity="0.2" className="motion-safe:animate-ping" style={{ transformOrigin: `${x}px ${y}px`, animationDuration: "3s" }} />
          <circle cx={x} cy={y} r="4.5" fill="#ff7a00" />
          <text x={x + 8} y={y - 6} fill="#eef3f9" fontSize="11" fontFamily="var(--font-inter-tight)">{n}</text>
        </g>
      ))}
      <style>{`@keyframes dash { to { stroke-dashoffset: -40; } }`}</style>
    </svg>
  );
}

function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-white/10 bg-[#0b1c33]/95 font-inter-tight backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-10">
        <a href="#top" className="flex items-center gap-2 font-barlow-condensed text-2xl font-bold tracking-wide text-white uppercase">
          <span className="grid size-9 place-items-center bg-[#ff7a00]"><Truck className="size-5" aria-hidden /></span> FreightLink
        </a>
        <nav aria-label="Primary" className="hidden items-center gap-7 text-sm font-medium text-white/70 md:flex">
          {links.slice(0, 3).map((l) => <a key={l.href} href={l.href} className="hover:text-[#ff7a00]">{l.label}</a>)}
          <a href="#rate" className="bg-[#ff7a00] px-5 py-2.5 font-barlow-condensed text-lg font-bold tracking-wide text-white uppercase hover:bg-white hover:text-[#0b1c33]">Get a rate</a>
        </nav>
        <MobileMenu links={links} variant="drawer" buttonClassName="text-white" panelClassName="bg-[#0b1c33] text-white" linkClassName="font-barlow-condensed text-4xl font-bold uppercase" />
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-[#0b1c33] px-5 pt-14 pb-20 md:px-10">
      <div className="absolute inset-0 opacity-20">
        <Photo photo={p.hero} priority sizes="100vw" className="object-cover" frameClassName="absolute inset-0" />
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-[#0b1c33]/70 to-[#0b1c33]" />
      <div id="track" className="relative mx-auto grid max-w-7xl scroll-mt-24 items-center gap-12 lg:grid-cols-[1.1fr_1fr]">
        <Reveal>
          <p className="flex items-center gap-2 font-inter-tight text-sm font-semibold text-[#ff7a00]"><Radio className="size-4 motion-safe:animate-pulse" aria-hidden /> 1,240 trucks live on GPS right now</p>
          <h1 className="mt-5 font-barlow-condensed text-[clamp(3.4rem,8vw,7rem)] leading-[0.9] font-bold text-white uppercase">Every lane.<br />Every load.<br /><span className="text-[#ff7a00]">On the map.</span></h1>
          <p className="mt-6 max-w-lg font-inter-tight text-lg text-white/70">Full-truckload, part-load, container and warehousing across 11 hubs and 640 pin codes. Track any consignment in real time.</p>
        </Reveal>
        <Reveal variant="right" delay={0.15}><ShipmentTracker /></Reveal>
      </div>
    </section>
  );
}

function Services() {
  const s = [
    [Truck, "Full truckload (FTL)", "Dedicated 19–40 ft trucks with assured transit times.", p.gallery[2]],
    [Container, "Container & port", "Import/export drayage from JNPT, Mundra and Chennai.", p.s.logistics],
    [Warehouse, "Warehousing", "1.2 M sq ft of grade-A space with WMS integration.", p.s.warehouse],
    [FileCheck2, "Customs & e-way bills", "Licensed CHA team and automated e-way bill generation.", p.cta],
  ] as const;
  return (
    <section id="services" className="bg-[#eef3f9] px-5 py-24 md:px-10">
      <div className="mx-auto max-w-7xl">
        <Reveal><h2 className="font-barlow-condensed text-5xl font-bold text-[#0b1c33] uppercase md:text-6xl">Services</h2></Reveal>
        <Stagger className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {s.map(([Icon, t, d, ph]) => (
            <StaggerItem key={t} as="article" className="group overflow-hidden bg-white">
              <div className="relative aspect-[4/3] overflow-hidden"><Photo photo={ph} sizes="(min-width:1024px) 24vw, (min-width:640px) 48vw, 100vw" className="object-cover transition duration-500 group-hover:scale-105" frameClassName="absolute inset-0" /></div>
              <div className="border-t-4 border-[#ff7a00] p-5 font-inter-tight">
                <Icon className="size-6 text-[#ff7a00]" aria-hidden />
                <h3 className="mt-3 font-barlow-condensed text-2xl font-bold text-[#0b1c33] uppercase">{t}</h3>
                <p className="mt-1 text-sm text-[#0b1c33]/65">{d}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function Network() {
  return (
    <section id="network" className="bg-[#0b1c33] px-5 py-24 md:px-10">
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
        <Reveal variant="scale" className="mx-auto w-full max-w-md"><RouteMap /></Reveal>
        <div>
          <Reveal><h2 className="font-barlow-condensed text-5xl font-bold text-white uppercase md:text-6xl">11 hubs. 38 daily lanes.</h2></Reveal>
          <div className="mt-10 grid grid-cols-2 gap-px bg-white/10">
            {[[1240, "", "trucks on GPS"], [640, "", "pin codes served"], [98.1, "%", "on-time delivery"], [24, "/7", "control tower"]].map(([n, s, l]) => (
              <Reveal key={l as string} className="bg-[#0b1c33] p-6">
                <CountUp to={n as number} suffix={s as string} className="font-barlow-condensed text-5xl font-bold text-[#ff7a00]" />
                <p className="mt-1 font-inter-tight text-sm text-white/60">{l as string}</p>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.1} className="mt-8 flex items-center gap-4 border border-white/10 p-4">
            <span className="relative size-16 shrink-0 overflow-hidden"><Photo photo={p.tall} sizes="64px" className="object-cover" frameClassName="absolute inset-0" /></span>
            <p className="font-inter-tight text-sm text-white/70"><Clock className="mr-1 inline size-4 text-[#ff7a00]" aria-hidden />Our Bhiwandi control tower flags delays before they happen, and calls you first.</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Rate() {
  return (
    <section id="rate" className="bg-[#eef3f9] px-5 py-24 md:px-10">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2">
        <Reveal>
          <h2 className="font-barlow-condensed text-5xl font-bold text-[#0b1c33] uppercase md:text-6xl">Get a freight rate</h2>
          <p className="mt-4 font-inter-tight text-[#0b1c33]/65">Spot and contract rates within 30 minutes during business hours. Volume discounts from 20 loads a month.</p>
          <div className="relative mt-8 aspect-[16/10] overflow-hidden"><Photo photo={p.gallery[0]} sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" frameClassName="absolute inset-0" /></div>
        </Reveal>
        <ContactForm
          className="bg-white p-6 font-inter-tight shadow-lg md:p-8"
          fields={[
            { name: "company", label: "Company", type: "text", required: true, half: true },
            { name: "phone", label: "Phone", type: "tel", required: true, half: true },
            { name: "from", label: "Pickup city", type: "text", required: true, half: true },
            { name: "to", label: "Delivery city", type: "text", required: true, half: true },
            { name: "mode", label: "Mode", type: "select", options: ["FTL", "Part load (LTL)", "Container", "Warehousing"], required: true, half: true },
            { name: "weight", label: "Weight (tonnes)", type: "number", half: true },
            { name: "notes", label: "Material & frequency", type: "textarea", rows: 3 },
          ]}
          labelClassName="text-sm font-semibold text-[#0b1c33]"
          inputClassName="border border-[#0b1c33]/15 bg-[#eef3f9] px-3.5 py-2.5 text-[#0b1c33] focus:border-[#ff7a00]"
          buttonClassName="w-full bg-[#ff7a00] py-4 font-barlow-condensed text-xl font-bold tracking-wide text-white uppercase hover:bg-[#0b1c33]"
          submitLabel="Get my rate"
          successClassName="text-[#0b1c33]"
          successTitle="Rate request received"
          successMessage="A lane manager will send rates within 30 minutes during business hours."
        />
      </div>
    </section>
  );
}

function Stats() {
  const s = [
    { to: 1200, suffix: "+", label: "trucks on the network" },
    { to: 28, suffix: "", label: "states and UTs covered" },
    { to: 97, suffix: "%", label: "on-time delivery" },
    { to: 14, suffix: "", label: "warehouses, 1.2M sq ft" },
  ];
  return (
    <section id="stats" className="bg-[#ff7a00] px-5 py-20 font-inter-tight text-[#0b1c33] md:px-10">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 md:grid-cols-4">
        {s.map((x, i) => (
          <Reveal key={x.label} variant="up" delay={i * 0.08}>
            <p className="font-barlow-condensed text-6xl font-bold">
              <CountUp to={x.to} suffix={x.suffix} />
            </p>
            <p className="text-sm font-semibold uppercase">{x.label}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Industries() {
  const i = [
    ["FMCG", "Daily replenishment from DC to 4,000+ retail points."],
    ["Pharma", "GDP-compliant, temperature-controlled 2–8 °C lanes."],
    ["E-commerce", "Line-haul and returns for marketplaces."],
    ["Auto parts", "Milk runs and just-in-time to assembly lines."],
  ];
  return (
    <section id="industries" className="bg-[#0b1c33] px-5 py-24 font-inter-tight text-white md:px-10">
      <div className="mx-auto max-w-7xl">
        <h2 className="font-barlow-condensed text-5xl font-bold uppercase md:text-6xl">Industries we move</h2>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {i.map(([t, d], n) => (
            <Reveal key={t} delay={n * 0.08} className="rounded-lg border border-white/10 bg-[#12294a] p-6">
              <span className="font-barlow-condensed text-sm font-bold tracking-widest text-[#ff7a00]">LANE {String(n + 1).padStart(2, "0")}</span>
              <h3 className="mt-2 font-barlow-condensed text-3xl font-bold uppercase">{t}</h3>
              <p className="mt-2 text-sm text-white/65">{d}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section id="faq" className="bg-[#081428] px-5 py-24 font-inter-tight text-white md:px-10">
      <div className="mx-auto max-w-4xl">
        <h2 className="font-barlow-condensed text-5xl font-bold uppercase md:text-6xl">Shipper FAQ</h2>
        <Reveal className="mt-10">
          <Accordion
            items={[
              { title: "Do you handle part loads?", content: "Yes. LTL from 100 kg, consolidated on our daily routes between major hubs." },
              { title: "Is cargo insured?", content: "Transit insurance is available on every shipment, with claims settled within 21 days." },
              { title: "Can I integrate tracking with my ERP?", content: "Our API and EDI feeds push status updates and e-PODs straight into your system." },
            ]}
            itemClassName="mb-2 border-l-4 border-[#ff7a00] bg-[#12294a]"
            buttonClassName="px-5 py-4 font-barlow-condensed text-xl font-bold uppercase"
            panelClassName="px-5 pb-5 text-white/70"
          />
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#081428] px-5 py-10 font-inter-tight text-sm text-white/50 md:px-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 md:flex-row">
        <p className="font-barlow-condensed text-xl font-bold text-white uppercase">FreightLink Logistics</p>
        <p>Toll-free 1800 309 4400 · <a href="mailto:ops@freightlink.in" className="hover:text-[#ff7a00]">ops@freightlink.in</a></p>
        <p>© 2026</p>
      </div>
    </footer>
  );
}

export default function B2B06() {
  return (
    <div className="bg-[#0b1c33]">
      <Header />
      <main>
        <Hero />
        <Services />
        <Network />
        <Stats />
        <Industries />
        <Faq />
        <Rate />
      </main>
      <Footer />
    </div>
  );
}
