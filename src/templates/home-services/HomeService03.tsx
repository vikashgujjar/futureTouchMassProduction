import { Snowflake, Thermometer, Wind, Wrench, Gauge, Zap } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Reveal, Stagger, StaggerItem } from "@/components/animations/Reveal";
import { Float, CountUp } from "@/components/animations/Motion";
import { getPhotos } from "@/lib/images";
import { Accordion } from "@/components/ui/Disclosure";

/* CoolAir HVAC — "Cool Tech": ice blue, navy, frosted glass panels, thermostat readout, AMC tiers. Space Grotesk. */

const p = getPhotos("home-service-03");
const links = [
  { label: "Services", href: "#services" },
  { label: "AMC plans", href: "#amc" },
  { label: "Brands", href: "#brands" },
  { label: "Book", href: "#book" },
];

function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-[#2563eb]/10 bg-[#eef6ff]/80 font-space-grotesk backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-10">
        <a href="#top" className="flex items-center gap-2 text-xl font-bold text-[#0b1d3d]">
          <Snowflake className="size-6 text-[#2563eb]" aria-hidden /> CoolAir<span className="text-[#2563eb]">HVAC</span>
        </a>
        <nav aria-label="Primary" className="hidden items-center gap-7 text-sm font-medium text-[#0b1d3d]/70 md:flex">
          {links.slice(0, 3).map((l) => <a key={l.href} href={l.href} className="hover:text-[#2563eb]">{l.label}</a>)}
          <a href="#book" className="rounded-lg bg-[#2563eb] px-5 py-2.5 font-semibold text-white hover:bg-[#0b1d3d]">Book a service</a>
        </nav>
        <MobileMenu links={links} variant="dropdown" buttonClassName="text-[#0b1d3d]" panelClassName="bg-white/95 text-[#0b1d3d] backdrop-blur" linkClassName="text-2xl font-semibold" />
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-gradient-to-br from-[#eef6ff] via-[#dbeafe] to-[#eef6ff] px-5 pt-14 pb-24 md:px-10">
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
        <Reveal>
          <p className="font-space-grotesk text-sm font-semibold text-[#2563eb]">AC · Central HVAC · VRF · Chillers</p>
          <h1 className="mt-4 font-space-grotesk text-[clamp(2.8rem,6vw,5.2rem)] leading-[1] font-bold tracking-tight text-[#0b1d3d]">Stay cool. <span className="text-[#2563eb]">Pay less</span> for it.</h1>
          <p className="mt-6 max-w-lg font-space-grotesk text-lg text-[#0b1d3d]/65">Same-day AC repair, gas top-ups and annual maintenance for homes and offices across Hyderabad. A clean AC uses up to 25% less power.</p>
          <div className="mt-8 flex flex-wrap gap-3 font-space-grotesk font-semibold">
            <a href="#book" className="rounded-lg bg-[#2563eb] px-7 py-4 text-white hover:bg-[#0b1d3d]">Book same-day repair</a>
            <a href="#amc" className="rounded-lg border border-[#0b1d3d]/15 bg-white/60 px-7 py-4 text-[#0b1d3d] backdrop-blur hover:border-[#2563eb]">See AMC plans</a>
          </div>
        </Reveal>
        <Reveal variant="scale" className="relative">
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl">
            <Photo photo={p.gallery[2]} priority sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" frameClassName="absolute inset-0" />
          </div>
          <Float className="absolute -bottom-8 left-4 w-56 rounded-2xl border border-white/60 bg-white/70 p-5 font-space-grotesk shadow-xl backdrop-blur-xl">
            <p className="flex items-center gap-2 text-xs font-semibold text-[#0b1d3d]/60"><Thermometer className="size-4" aria-hidden /> Living room</p>
            <p className="mt-1 text-5xl font-bold text-[#0b1d3d]">24<span className="text-2xl text-[#2563eb]">°C</span></p>
            <p className="mt-1 flex items-center gap-1 text-xs text-[#0b1d3d]/60"><Zap className="size-3.5 text-[#22c55e]" aria-hidden /> Eco mode · 1.1 kWh today</p>
          </Float>
        </Reveal>
      </div>
    </section>
  );
}

function Services() {
  const s = [
    [Wrench, "Repair in 4 hours", "Not cooling, leaking, tripping or noisy — diagnosed and fixed on the first visit in 87% of cases.", p.gallery[0]],
    [Wind, "Jet-pump deep clean", "Coil and blower cleaned with a foam jet. Restores airflow and kills mould.", p.s.hvac],
    [Gauge, "Gas charging", "Leak test, vacuum and R32/R410A top-up with pressure readings on your invoice.", p.gallery[1]],
    [Snowflake, "Installation", "Split, cassette and VRF installation with copper piping and vibration pads.", p.gallery[5]],
  ] as const;
  return (
    <section id="services" className="bg-white px-5 py-24 md:px-10">
      <div className="mx-auto max-w-7xl">
        <Reveal><h2 className="font-space-grotesk text-4xl font-bold text-[#0b1d3d] md:text-5xl">Services</h2></Reveal>
        <Stagger className="mt-12 grid gap-5 md:grid-cols-2">
          {s.map(([Icon, t, d, ph]) => (
            <StaggerItem key={t} as="article" className="grid grid-cols-[7rem_1fr] gap-5 rounded-3xl border border-[#0b1d3d]/8 bg-[#eef6ff] p-4 sm:grid-cols-[10rem_1fr]">
              <div className="relative aspect-square overflow-hidden rounded-2xl">
                <Photo photo={ph} sizes="160px" className="object-cover" frameClassName="absolute inset-0" />
              </div>
              <div className="py-2 font-space-grotesk">
                <Icon className="size-6 text-[#2563eb]" aria-hidden />
                <h3 className="mt-2 text-lg font-bold text-[#0b1d3d]">{t}</h3>
                <p className="mt-1 text-sm text-[#0b1d3d]/65">{d}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function Amc() {
  const plans = [
    ["Basic", "₹1,499", "per AC / year", ["2 preventive services", "Free gas leak check", "10% off spares"]],
    ["Comprehensive", "₹3,999", "per AC / year", ["3 services incl. jet wash", "Gas top-up included", "Spares & PCB covered", "4-hour response"]],
    ["Commercial", "Custom", "VRF, ducted & chillers", ["Monthly PPM visits", "Energy audit report", "On-site technician option", "2-hour SLA"]],
  ] as const;
  return (
    <section id="amc" className="bg-[#0b1d3d] px-5 py-24 md:px-10">
      <div className="mx-auto max-w-7xl">
        <Reveal className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="font-space-grotesk text-4xl font-bold text-white md:text-5xl">Annual maintenance contracts</h2>
          <p className="font-space-grotesk text-white/60"><CountUp to={8400} suffix="+" className="font-bold text-[#93c5fd]" /> ACs under AMC</p>
        </Reveal>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {plans.map(([n, pr, u, f], i) => (
            <Reveal key={n} delay={i * 0.08} className={`rounded-3xl p-7 font-space-grotesk ${i === 1 ? "bg-gradient-to-b from-[#2563eb] to-[#1e40af] text-white" : "border border-white/10 bg-white/5 text-white"}`}>
              <h3 className="text-xl font-bold">{n}</h3>
              <p className="mt-4 text-4xl font-bold">{pr}</p>
              <p className="text-sm text-white/60">{u}</p>
              <ul className="mt-6 space-y-2.5 text-sm text-white/85">
                {f.map((x) => <li key={x} className="flex gap-2"><Snowflake className="size-4 shrink-0 text-[#93c5fd]" aria-hidden />{x}</li>)}
              </ul>
              <a href="#book" className={`mt-8 block rounded-lg py-3 text-center text-sm font-semibold ${i === 1 ? "bg-white text-[#1e40af] hover:bg-[#eef6ff]" : "border border-white/20 hover:bg-white/10"}`}>{i === 2 ? "Request a site survey" : "Choose plan"}</a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Brands() {
  return (
    <section id="brands" className="bg-[#eef6ff] px-5 py-20 md:px-10">
      <div className="mx-auto max-w-7xl">
        <Reveal className="text-center">
          <h2 className="font-space-grotesk text-3xl font-bold text-[#0b1d3d]">We service every major brand</h2>
          <p className="mt-2 font-space-grotesk text-[#0b1d3d]/60">Genuine spares, factory-trained technicians.</p>
        </Reveal>
        <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8">
          {["Daikin", "Voltas", "Blue Star", "LG", "Samsung", "Hitachi", "Carrier", "Mitsubishi"].map((b) => (
            <div key={b} className="rounded-2xl border border-white bg-white/70 py-5 text-center font-space-grotesk font-bold text-[#0b1d3d]/70 backdrop-blur">{b}</div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Book() {
  return (
    <section id="book" className="bg-white px-5 py-24 md:px-10">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2">
        <Reveal>
          <h2 className="font-space-grotesk text-4xl font-bold text-[#0b1d3d] md:text-5xl">Book a technician</h2>
          <p className="mt-4 font-space-grotesk text-[#0b1d3d]/65">Visiting charge ₹299, waived if you go ahead with the repair. Mon – Sun, 8am – 9pm.</p>
          <div className="relative mt-8 aspect-[16/10] overflow-hidden rounded-3xl">
            <Photo photo={p.gallery[4]} sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" frameClassName="absolute inset-0" />
          </div>
        </Reveal>
        <ContactForm
          className="rounded-3xl border border-[#0b1d3d]/10 bg-[#eef6ff] p-6 font-space-grotesk md:p-8"
          fields={[
            { name: "name", label: "Name", type: "text", required: true, half: true },
            { name: "phone", label: "Phone", type: "tel", required: true, half: true },
            { name: "issue", label: "What's wrong?", type: "select", options: ["Not cooling", "Water leaking", "Noise / smell", "Service / deep clean", "New installation", "AMC enquiry"], required: true, half: true },
            { name: "units", label: "Number of ACs", type: "number", required: true, half: true },
            { name: "date", label: "Preferred date", type: "date", required: true, half: true },
            { name: "brand", label: "Brand", type: "text", half: true },
          ]}
          labelClassName="text-sm font-semibold text-[#0b1d3d]"
          inputClassName="rounded-lg border border-[#0b1d3d]/15 bg-white px-4 py-3 text-[#0b1d3d] focus:border-[#2563eb]"
          buttonClassName="w-full rounded-lg bg-[#2563eb] py-4 font-semibold text-white hover:bg-[#0b1d3d]"
          submitLabel="Book technician"
          successClassName="text-[#0b1d3d]"
          successTitle="Booked ❄️"
          successMessage="Your technician's name and ETA will arrive by SMS."
        />
      </div>
    </section>
  );
}

function Signs() {
  const s = [
    ["Weak cooling", "Room takes over 30 minutes to cool, or never quite gets there."],
    ["Water dripping", "Leaks from the indoor unit usually mean a blocked drain pipe."],
    ["Strange noises", "Rattling, buzzing or squealing from either unit."],
    ["Rising bills", "A clogged coil can raise power use by 15% or more."],
  ];
  return (
    <section id="signs" className="bg-[#eef6ff] px-5 py-24 font-space-grotesk md:px-10">
      <div className="mx-auto max-w-6xl">
        <h2 className="font-space-grotesk text-4xl font-bold text-[#0b1d3d] md:text-5xl">Signs your AC needs a service</h2>
        <Stagger className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {s.map(([t, d]) => (
            <StaggerItem key={t} className="rounded-2xl border border-white/60 bg-white/60 p-6 shadow-[0_10px_40px_-20px_#2563eb] backdrop-blur">
              <h3 className="text-lg font-bold text-[#1e40af]">{t}</h3>
              <p className="mt-2 text-sm text-[#0b1d3d]/70">{d}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section id="faq" className="bg-white px-5 py-24 font-space-grotesk md:px-10">
      <div className="mx-auto max-w-3xl">
        <h2 className="text-center font-space-grotesk text-4xl font-bold text-[#0b1d3d] md:text-5xl">AC questions</h2>
        <Reveal className="mt-10">
          <Accordion
            items={[
              { title: "How often should I service my AC?", content: "Every 3 to 4 months in heavy summer use, and before the season starts. Filters should be rinsed every two weeks." },
              { title: "Is a gas top-up needed every year?", content: "No. A sealed system shouldn't lose gas. If it's low, there's a leak, and we find and fix it first." },
              { title: "Do you service all brands?", content: "Yes, split, window and cassette units from all major brands, plus inverter models." },
            ]}
            itemClassName="mb-3 rounded-2xl bg-[#eef6ff]"
            buttonClassName="px-6 py-5 font-semibold text-[#0b1d3d]"
            panelClassName="px-6 pb-5 text-[#0b1d3d]/70"
          />
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#0b1d3d] px-5 py-10 font-space-grotesk text-sm text-white/55 md:px-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 md:flex-row">
        <p className="flex items-center gap-2 font-bold text-white"><Snowflake className="size-5 text-[#93c5fd]" aria-hidden /> CoolAir HVAC</p>
        <a href="tel:+914023401199" className="hover:text-white">040 2340 1199</a>
        <p>© 2026 · Hyderabad</p>
      </div>
    </footer>
  );
}

export default function HomeService03() {
  return (
    <div className="bg-[#eef6ff]">
      <Header />
      <main>
        <Hero />
        <Services />
        <Amc />
        <Brands />
        <Signs />
        <Faq />
        <Book />
      </main>
      <Footer />
    </div>
  );
}
