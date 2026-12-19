import { BatteryCharging, IndianRupee, Leaf, Sun, Wrench } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Reveal, Stagger, StaggerItem } from "@/components/animations/Reveal";
import { CountUp, Parallax } from "@/components/animations/Motion";
import { getPhotos } from "@/lib/images";
import { SolarCalculator } from "@/templates/widgets";
import { Accordion } from "@/components/ui/Disclosure";

/* BrightSpark Solar — "Solar Energy": sunrise cream, orange & forest green, live savings calculator. */

const p = getPhotos("plumber-08");
const links = [
  { label: "Calculator", href: "#calculator" },
  { label: "How it works", href: "#process" },
  { label: "Installs", href: "#installs" },
  { label: "Get survey", href: "#survey" },
];

function Header() {
  return (
    <header className="absolute inset-x-0 top-0 z-40 font-outfit">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5">
        <a href="#top" className="flex items-center gap-2 text-xl font-bold text-white">
          <Sun className="size-7 animate-spin-slow text-[#ffb547]" aria-hidden /> BrightSpark
        </a>
        <nav aria-label="Primary" className="hidden gap-8 font-medium text-white/85 md:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="hover:text-[#ffb547]">
              {l.label}
            </a>
          ))}
        </nav>
        <a href="#calculator" className="hidden rounded-full bg-[#ff8a00] px-6 py-3 font-semibold text-white hover:bg-white hover:text-[#173b2b] md:inline-block">
          Calculate savings
        </a>
        <MobileMenu
          links={links}
          variant="fullscreen"
          buttonClassName="text-white"
          panelClassName="bg-[#173b2b] text-white"
          linkClassName="font-outfit text-4xl font-bold"
        />
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative flex min-h-[92svh] items-end overflow-hidden font-outfit text-white">
      <Parallax offset={70} className="absolute inset-0">
        <Photo photo={p.hero} priority sizes="100vw" frameClassName="absolute inset-0" />
      </Parallax>
      <div className="absolute inset-0 bg-gradient-to-t from-[#173b2b] via-[#173b2b]/50 to-[#ff8a00]/20" />
      <div className="relative mx-auto w-full max-w-7xl px-5 pt-32 pb-16">
        <Reveal variant="up" className="max-w-3xl">
          <p className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-sm backdrop-blur">
            <IndianRupee className="size-4" aria-hidden /> Up to ₹78,000 subsidy under PM Surya Ghar
          </p>
          <h1 className="mt-6 text-[clamp(2.8rem,6.5vw,5.8rem)] leading-[0.98] font-bold tracking-tight">
            Your roof could be paying <span className="text-[#ffb547]">your electricity bill.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg text-white/80">
            Rooftop solar for homes and businesses across Gujarat. MNRE-empanelled, net-metering paperwork handled,
            25-year panel warranty.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#calculator" className="rounded-full bg-[#ff8a00] px-8 py-4 font-semibold hover:bg-[#ffb547]">
              See my savings
            </a>
            <a href="#survey" className="rounded-full bg-white/15 px-8 py-4 font-semibold backdrop-blur hover:bg-white/25">
              Free site survey
            </a>
          </div>
        </Reveal>
        <div className="mt-14 grid max-w-3xl grid-cols-3 gap-6 border-t border-white/20 pt-6">
          {[
            { n: 3200, s: "+", l: "Rooftops powered" },
            { n: 18, s: " MW", l: "Installed capacity" },
            { n: 21000, s: " t", l: "CO₂ avoided / yr" },
          ].map((x) => (
            <div key={x.l}>
              <CountUp to={x.n} suffix={x.s} className="text-3xl font-bold text-[#ffb547] md:text-4xl" />
              <p className="text-sm text-white/70">{x.l}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Calculator() {
  return (
    <section id="calculator" className="bg-[#fff6e8] px-5 py-24 font-outfit">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mb-12 text-center">
          <p className="font-semibold text-[#ff8a00]">Solar savings calculator</p>
          <h2 className="mt-2 text-4xl font-bold tracking-tight text-[#173b2b] md:text-5xl">How much will you save?</h2>
        </Reveal>
        <SolarCalculator />
      </div>
    </section>
  );
}

function Process() {
  const steps = [
    { icon: Sun, t: "Free site survey", d: "Shadow analysis and structural check with a drone scan of your roof." },
    { icon: Wrench, t: "Install in 3 days", d: "Tier-1 mono-PERC panels, galvanised structure, certified electricians." },
    { icon: BatteryCharging, t: "Net meter & go live", d: "We file DISCOM paperwork and subsidy claims on your behalf." },
    { icon: Leaf, t: "Monitor & save", d: "Track generation live on the app. Free cleaning for the first year." },
  ];
  return (
    <section id="process" className="bg-white px-5 py-24 font-outfit">
      <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">
        <div>
          <h2 className="text-4xl font-bold tracking-tight text-[#173b2b] md:text-5xl">From survey to sunshine in 30 days</h2>
          <Stagger as="ol" className="mt-10 space-y-6">
            {steps.map((s, i) => (
              <StaggerItem as="li" key={s.t} className="flex gap-5">
                <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-[#fff6e8] text-[#ff8a00]">
                  <s.icon className="size-6" aria-hidden />
                </span>
                <div>
                  <h3 className="text-xl font-bold text-[#173b2b]">
                    <span className="mr-2 text-[#ff8a00]">{i + 1}.</span>
                    {s.t}
                  </h3>
                  <p className="mt-1 text-[#173b2b]/65">{s.d}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <Reveal variant="clip" className="col-span-2">
            <Photo photo={p.about} sizes="(min-width:1024px) 50vw, 100vw" frameClassName="aspect-[16/9] rounded-3xl" />
          </Reveal>
          <Reveal variant="clip" delay={0.1}>
            <Photo photo={p.s.panel} sizes="25vw" frameClassName="aspect-square rounded-3xl" />
          </Reveal>
          <Reveal variant="clip" delay={0.2}>
            <Photo photo={p.s.wiring} sizes="25vw" frameClassName="aspect-square rounded-3xl" />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Installs() {
  const items = [
    { t: "5 kW · Bungalow, Bodakdev", s: "Saves ₹5,100/month", photo: p.gallery[0] },
    { t: "50 kW · Textile unit, Surat", s: "Saves ₹4.6 L/year", photo: p.gallery[1] },
    { t: "3 kW · Row house, Vadodara", s: "Saves ₹3,050/month", photo: p.gallery[2] },
    { t: "120 kW · School campus, Gandhinagar", s: "Saves ₹11 L/year", photo: p.gallery[3] },
  ];
  return (
    <section id="installs" className="bg-[#173b2b] px-5 py-24 font-outfit text-white">
      <div className="mx-auto max-w-7xl">
        <h2 className="text-4xl font-bold tracking-tight md:text-5xl">Recent installs</h2>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((x, i) => (
            <Reveal key={x.t} delay={i * 0.08} className={`group ${i % 2 ? "lg:mt-12" : ""}`}>
              <Photo photo={x.photo} sizes="(min-width:1024px) 25vw, 50vw" frameClassName="aspect-[3/4] rounded-3xl" className="transition duration-700 group-hover:scale-105" />
              <h3 className="mt-4 font-semibold">{x.t}</h3>
              <p className="text-sm text-[#ffb547]">{x.s}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Survey() {
  return (
    <section id="survey" className="bg-gradient-to-br from-[#ff8a00] to-[#ffb547] px-5 py-24 font-outfit">
      <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
        <div className="text-[#173b2b]">
          <h2 className="text-4xl font-bold tracking-tight md:text-5xl">Book your free rooftop survey</h2>
          <p className="mt-4 text-lg text-[#173b2b]/80">A solar engineer visits within 48 hours with a written proposal, subsidy estimate and EMI options from 0%.</p>
        </div>
        <ContactForm
          className="rounded-[2rem] bg-white p-8"
          fields={[
            { name: "name", label: "Name", type: "text", required: true, half: true },
            { name: "phone", label: "Mobile", type: "tel", required: true, half: true },
            { name: "city", label: "City", type: "select", options: ["Ahmedabad", "Gandhinagar", "Surat", "Vadodara", "Rajkot", "Other"], required: true, half: true },
            { name: "type", label: "Property", type: "select", options: ["Home", "Housing society", "Shop / office", "Factory"], required: true, half: true },
            { name: "bill", label: "Average monthly bill (₹)", type: "number", required: true },
          ]}
          inputClassName="rounded-xl border border-[#173b2b]/15 bg-[#fff6e8] px-4 py-3 text-[#173b2b]"
          labelClassName="text-sm font-semibold text-[#173b2b]"
          buttonClassName="w-full rounded-full bg-[#173b2b] py-4 font-semibold text-white hover:bg-[#ff8a00]"
          submitLabel="Book free survey"
          successTitle="Survey booked ☀️"
          successMessage="An engineer will call to confirm a time within 48 hours."
        />
      </div>
    </section>
  );
}

function Subsidy() {
  const rows = [
    ["1 kW", "₹30,000"],
    ["2 kW", "₹60,000"],
    ["3 kW and above", "₹78,000 (maximum)"],
  ];
  return (
    <section id="subsidy" className="bg-[#fff6e8] px-5 py-24 font-outfit">
      <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
        <Reveal>
          <p className="text-sm font-semibold tracking-widest text-[#ff8a00] uppercase">Government subsidy</p>
          <h2 className="mt-2 text-4xl font-bold tracking-tight text-[#173b2b] md:text-5xl">We file the paperwork. You get the subsidy.</h2>
          <p className="mt-4 text-[#173b2b]/70">Homes installing rooftop solar can claim a central government subsidy, paid directly to your bank account after commissioning. We handle the portal registration, DISCOM approval and net-meter application.</p>
        </Reveal>
        <Reveal delay={0.1} className="overflow-hidden rounded-3xl bg-white shadow-xl shadow-[#ff8a00]/10">
          <div className="bg-[#173b2b] px-6 py-4 text-sm font-semibold text-white">Residential subsidy by system size</div>
          {rows.map(([k, v]) => (
            <div key={k} className="flex justify-between border-b border-[#173b2b]/10 px-6 py-4 last:border-0">
              <span className="text-[#173b2b]">{k}</span>
              <span className="font-bold text-[#ff8a00]">{v}</span>
            </div>
          ))}
          <p className="px-6 pb-5 text-xs text-[#173b2b]/55">Indicative figures for grid-connected homes. Final amount is set by the scheme at the time of approval.</p>
        </Reveal>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section id="faq" className="bg-white px-5 py-24 font-outfit">
      <div className="mx-auto max-w-3xl">
        <h2 className="text-center text-4xl font-bold tracking-tight text-[#173b2b] md:text-5xl">Solar questions</h2>
        <Reveal className="mt-10">
          <Accordion
            items={[
              { title: "Will it work on cloudy or rainy days?", content: "Yes, at lower output. Over a year, monsoon months are balanced by strong summers. Our generation estimates already include local weather data." },
              { title: "What happens during a power cut?", content: "Grid-tied systems switch off for safety during outages. Add a hybrid inverter with batteries if you need backup." },
              { title: "How long do panels last?", content: "Panels carry a 25-year performance warranty and usually keep producing well beyond that. Inverters typically last 10–12 years." },
              { title: "Do I need my society's permission?", content: "For a shared roof, yes. We prepare the structural note and NOC draft your society committee needs." },
            ]}
            itemClassName="mb-3 rounded-2xl bg-[#fff6e8] px-6"
            buttonClassName="py-5 text-lg font-semibold text-[#173b2b]"
            panelClassName="pb-5 text-[#173b2b]/70"
          />
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#0f2a1e] px-5 py-14 font-outfit text-white/60">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 md:flex-row md:justify-between">
        <div>
          <p className="flex items-center gap-2 text-xl font-bold text-white">
            <Sun className="size-6 text-[#ffb547]" aria-hidden /> BrightSpark Solar
          </p>
          <p className="mt-2 text-sm">MNRE empanelled vendor · GEDA registered</p>
        </div>
        <div className="text-sm">
          <p>3rd Floor, Shivalik Shilp, Iscon Cross Road, Ahmedabad 380015</p>
          <p className="mt-1">
            <a href="tel:+917940055500" className="hover:text-white">079 4005 5500</a> · <a href="mailto:solar@brightspark.in" className="hover:text-white">solar@brightspark.in</a>
          </p>
        </div>
      </div>
      <p className="mx-auto mt-10 max-w-7xl text-xs text-white/40">© 2026 BrightSpark Solar Energy Pvt. Ltd.</p>
    </footer>
  );
}

export default function Plumber08() {
  return (
    <div className="bg-[#fff6e8]">
      <Header />
      <main>
        <Hero />
        <Calculator />
        <Process />
        <Installs />
        <Subsidy />
        <Faq />
        <Survey />
      </main>
      <Footer />
    </div>
  );
}
