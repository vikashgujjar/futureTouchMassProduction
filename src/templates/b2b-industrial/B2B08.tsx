import { Bot, Cpu, ScanEye, Workflow, ArrowRight } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Reveal, Stagger, StaggerItem } from "@/components/animations/Reveal";
import { CountUp, SplitWords, Tilt } from "@/components/animations/Motion";
import { getPhotos } from "@/lib/images";
import { Accordion } from "@/components/ui/Disclosure";

/* Kinetic Automation — "Automation Futurist": black, electric cyan, scanlines, live OEE panel. Unbounded + Manrope. */

const p = getPhotos("b2b-08");
const links = [
  { label: "Solutions", href: "#solutions" },
  { label: "Live OEE", href: "#oee" },
  { label: "Results", href: "#results" },
  { label: "Consult", href: "#consult" },
];
const scan = "[background-image:linear-gradient(#00e0ff0a_1px,transparent_1px)] [background-size:100%_4px]";

function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-[#00e0ff]/15 bg-[#06090c]/85 font-manrope backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-10">
        <a href="#top" className="font-unbounded text-lg font-bold tracking-tight text-[#e8f7fb]">KINETIC<span className="text-[#00e0ff]">/</span>AUTO</a>
        <nav aria-label="Primary" className="hidden items-center gap-8 text-sm text-[#e8f7fb]/65 md:flex">
          {links.slice(0, 3).map((l) => <a key={l.href} href={l.href} className="hover:text-[#00e0ff]">{l.label}</a>)}
          <a href="#consult" className="rounded-full border border-[#00e0ff] px-5 py-2 text-[#00e0ff] hover:bg-[#00e0ff] hover:text-[#06090c]">Book a consult</a>
        </nav>
        <MobileMenu links={links} variant="fullscreen" buttonClassName="text-[#00e0ff]" panelClassName="bg-[#06090c] text-[#e8f7fb]" linkClassName="font-unbounded text-3xl" />
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className={`relative overflow-hidden bg-[#06090c] px-5 pt-16 pb-24 md:px-10 ${scan}`}>
      <div className="absolute top-1/3 left-1/2 size-[40rem] -translate-x-1/2 rounded-full bg-[#00e0ff]/10 blur-[120px]" aria-hidden />
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <Reveal><p className="font-manrope text-xs tracking-[0.35em] text-[#00e0ff] uppercase">Robotics · PLC/SCADA · Machine vision</p></Reveal>
          <h1 className="mt-6 font-unbounded text-[clamp(2.3rem,5.5vw,4.6rem)] leading-[1.05] font-bold text-[#e8f7fb]">
            <SplitWords text="Your line, running itself." />
          </h1>
          <Reveal delay={0.3}>
            <p className="mt-6 max-w-lg font-manrope text-lg text-[#e8f7fb]/60">We design, build and commission turnkey robotic cells and smart-factory software for auto, pharma and FMCG plants. 320+ cells live across India.</p>
            <a href="#consult" className="group mt-8 inline-flex items-center gap-3 rounded-full bg-[#00e0ff] px-8 py-4 font-manrope font-bold text-[#06090c] shadow-[0_0_40px_#00e0ff66]">Get an automation audit <ArrowRight className="size-5 transition group-hover:translate-x-1" aria-hidden /></a>
          </Reveal>
        </div>
        <Reveal variant="scale" className="relative">
          <div className="relative aspect-square overflow-hidden rounded-[2rem] ring-1 ring-[#00e0ff]/30">
            <Photo photo={p.hero} priority sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" frameClassName="absolute inset-0" />
            <div className={`absolute inset-0 ${scan}`} />
          </div>
          <div className="absolute top-4 right-4 rounded-lg border border-[#00e0ff]/40 bg-[#06090c]/80 px-3 py-2 font-mono text-[11px] text-[#00e0ff] backdrop-blur">
            <p>CELL-07 · ONLINE</p><p className="text-[#e8f7fb]/70">cycle 4.2 s · 99.6% uptime</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Solutions() {
  const s = [
    [Bot, "Robotic cells", "Welding, palletising, machine tending and pick-and-place with FANUC, ABB and KUKA.", p.gallery[0]],
    [Cpu, "PLC & SCADA", "Siemens and Rockwell controls, HMI design and plant-wide SCADA.", p.s.factory],
    [ScanEye, "Machine vision", "AI defect detection at line speed, with 99.8% catch rate.", p.gallery[3]],
    [Workflow, "Intralogistics", "Conveyors, AMRs and sortation integrated with your WMS.", p.gallery[5]],
  ] as const;
  return (
    <section id="solutions" className="bg-[#06090c] px-5 py-24 md:px-10">
      <div className="mx-auto max-w-7xl">
        <Reveal><h2 className="font-unbounded text-3xl font-bold text-[#e8f7fb] md:text-5xl">Solutions</h2></Reveal>
        <Stagger className="mt-12 grid gap-5 sm:grid-cols-2">
          {s.map(([Icon, t, d, ph]) => (
            <StaggerItem key={t}>
              <Tilt>
                <article className="group grid overflow-hidden rounded-3xl border border-[#00e0ff]/15 bg-[#0b1116] sm:grid-cols-[1fr_1.2fr]">
                  <div className="relative aspect-[4/3] sm:aspect-auto"><Photo photo={ph} sizes="(min-width:640px) 22vw, 100vw" className="object-cover opacity-80 transition group-hover:opacity-100" frameClassName="absolute inset-0" /></div>
                  <div className="p-6 font-manrope">
                    <Icon className="size-7 text-[#00e0ff]" aria-hidden />
                    <h3 className="mt-4 font-unbounded text-lg font-semibold text-[#e8f7fb]">{t}</h3>
                    <p className="mt-2 text-sm text-[#e8f7fb]/60">{d}</p>
                  </div>
                </article>
              </Tilt>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function Oee() {
  const lines = [["Line A · Press", 87, 92], ["Line B · Weld", 91, 96], ["Line C · Paint", 74, 88], ["Line D · Assembly", 82, 90]] as const;
  return (
    <section id="oee" className={`bg-[#0b1116] px-5 py-24 md:px-10 ${scan}`}>
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
        <div>
          <Reveal>
            <h2 className="font-unbounded text-3xl font-bold text-[#e8f7fb] md:text-5xl">See every line, live.</h2>
            <p className="mt-4 font-manrope text-[#e8f7fb]/60">KineticOS connects to any PLC and turns raw signals into OEE, downtime reasons and energy per part, on any screen.</p>
          </Reveal>
          <div className="relative mt-8 aspect-[16/10] overflow-hidden rounded-2xl ring-1 ring-[#00e0ff]/20"><Photo photo={p.about} sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" frameClassName="absolute inset-0" /></div>
        </div>
        <Reveal variant="right" className="rounded-3xl border border-[#00e0ff]/25 bg-[#06090c] p-6 font-manrope shadow-[0_0_60px_#00e0ff1a]">
          <div className="flex items-center justify-between">
            <p className="font-unbounded text-sm text-[#e8f7fb]">Plant OEE · Chakan</p>
            <span className="flex items-center gap-2 text-xs text-[#00e0ff]"><span className="size-2 rounded-full bg-[#00e0ff] motion-safe:animate-pulse" /> LIVE</span>
          </div>
          <CountUp to={83.5} suffix="%" className="mt-4 block font-unbounded text-6xl font-bold text-[#00e0ff]" />
          <ul className="mt-6 space-y-4">
            {lines.map(([n, v, t]) => (
              <li key={n}>
                <div className="flex justify-between text-sm text-[#e8f7fb]/70"><span>{n}</span><span className="font-mono">{v}% <span className="text-[#e8f7fb]/35">/ {t}</span></span></div>
                <div className="relative mt-1.5 h-2 overflow-hidden rounded-full bg-white/5">
                  <span className="absolute inset-y-0 left-0" style={{ width: `${v}%` }}><Reveal variant="clip-x" as="span" className="block h-full rounded-full bg-gradient-to-r from-[#00e0ff]/40 to-[#00e0ff]"><span className="block h-2" /></Reveal></span>
                  <span className="absolute inset-y-0 w-0.5 bg-white/60" style={{ left: `${t}%` }} aria-hidden />
                </div>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-xs text-[#e8f7fb]/40">Target marker shows OEE goal per line.</p>
        </Reveal>
      </div>
    </section>
  );
}

function Results() {
  const r = [
    ["Tier-1 auto supplier, Pune", "Robotic MIG welding cell", "+38%", "throughput"],
    ["Pharma packaging, Baddi", "Vision inspection on blister line", "0 ppm", "customer complaints"],
    ["FMCG plant, Hosur", "Palletising + AMR fleet", "14 mo", "payback"],
  ];
  return (
    <section id="results" className="bg-[#06090c] px-5 py-24 md:px-10">
      <div className="mx-auto max-w-7xl">
        <Reveal><h2 className="font-unbounded text-3xl font-bold text-[#e8f7fb] md:text-5xl">Results, not slides.</h2></Reveal>
        <div className="mt-12 grid gap-px overflow-hidden rounded-3xl bg-[#00e0ff]/15 md:grid-cols-3">
          {r.map(([c, s, n, l], i) => (
            <Reveal key={c} delay={i * 0.08} className="bg-[#06090c] p-8 font-manrope">
              <p className="font-unbounded text-5xl font-bold text-[#00e0ff]">{n}</p>
              <p className="text-sm text-[#e8f7fb]/50">{l}</p>
              <h3 className="mt-6 font-semibold text-[#e8f7fb]">{s}</h3>
              <p className="text-sm text-[#e8f7fb]/55">{c}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Consult() {
  return (
    <section id="consult" className={`relative overflow-hidden bg-[#0b1116] px-5 py-24 md:px-10 ${scan}`}>
      <div className="relative mx-auto grid max-w-6xl gap-12 lg:grid-cols-2">
        <Reveal>
          <h2 className="font-unbounded text-3xl font-bold text-[#e8f7fb] md:text-5xl">Free automation audit</h2>
          <p className="mt-4 font-manrope text-[#e8f7fb]/60">Two engineers spend a day on your floor and map the three highest-ROI automation opportunities, with payback estimates.</p>
          <div className="relative mt-8 aspect-[16/10] overflow-hidden rounded-2xl"><Photo photo={p.s.production} sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" frameClassName="absolute inset-0" /></div>
        </Reveal>
        <ContactForm
          className="rounded-3xl border border-[#00e0ff]/20 bg-[#06090c] p-6 font-manrope md:p-8"
          fields={[
            { name: "company", label: "Company", type: "text", required: true, half: true },
            { name: "name", label: "Name", type: "text", required: true, half: true },
            { name: "email", label: "Work email", type: "email", required: true, half: true },
            { name: "phone", label: "Phone", type: "tel", required: true, half: true },
            { name: "industry", label: "Industry", type: "select", options: ["Automotive", "Pharma", "FMCG / food", "Electronics", "Metals", "Other"], required: true },
            { name: "challenge", label: "What would you automate first?", type: "textarea", rows: 3 },
          ]}
          labelClassName="text-sm text-[#e8f7fb]/70"
          inputClassName="rounded-xl border border-[#00e0ff]/20 bg-[#0b1116] px-4 py-3 text-[#e8f7fb] focus:border-[#00e0ff]"
          buttonClassName="w-full rounded-full bg-[#00e0ff] py-4 font-bold text-[#06090c] hover:shadow-[0_0_30px_#00e0ff88]"
          submitLabel="Book my audit"
          successClassName="text-[#e8f7fb]"
          successTitle="Audit requested"
          successMessage="A solutions engineer will call within one working day to schedule your plant visit."
        />
      </div>
    </section>
  );
}

function Stack() {
  const s = [
    ["Sense", "Vision cameras, vibration and energy sensors on every line."],
    ["Connect", "Edge gateways that speak to PLCs from any major vendor."],
    ["Decide", "Dashboards and alerts for downtime, scrap and changeovers."],
    ["Act", "Cobots, AMRs and automated quality rejection."],
  ];
  return (
    <section id="stack" className="bg-[#0b1116] px-5 py-24 font-manrope text-[#e8f7fb] md:px-10">
      <div className="mx-auto max-w-7xl">
        <h2 className="font-unbounded text-3xl font-bold text-[#e8f7fb] md:text-5xl">
          The <span className="text-[#00e0ff]">stack</span>
        </h2>
        <div className="mt-12 grid gap-4 md:grid-cols-4">
          {s.map(([t, d], i) => (
            <Reveal key={t} variant="up" delay={i * 0.1} className="relative rounded-xl border border-[#00e0ff]/30 bg-[#06090c] p-6 shadow-[0_0_40px_-20px_#00e0ff]">
              <p className="font-unbounded text-xs text-[#00e0ff]">L{i + 1}</p>
              <h3 className="mt-3 font-unbounded text-xl font-bold">{t}</h3>
              <p className="mt-2 text-sm text-[#e8f7fb]/65">{d}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section id="faq" className="bg-[#06090c] px-5 py-24 font-manrope text-[#e8f7fb] md:px-10">
      <div className="mx-auto max-w-4xl">
        <h2 className="font-unbounded text-3xl font-bold md:text-5xl">Plant-floor FAQ</h2>
        <Reveal className="mt-10">
          <Accordion
            items={[
              { title: "Will it work with our old machines?", content: "Usually, yes. Retrofit sensors and gateways connect to machines from the 1990s onwards without replacing controllers." },
              { title: "How long until we see results?", content: "A pilot line goes live in 6 to 8 weeks, and most plants see OEE gains within the first quarter." },
              { title: "Is our data secure?", content: "Data stays on your premises by default, with role-based access and encrypted cloud sync only if you choose." },
            ]}
            itemClassName="mb-3 rounded-xl border border-[#00e0ff]/20 bg-[#0b1116]"
            buttonClassName="px-6 py-5 font-semibold"
            panelClassName="px-6 pb-5 text-[#e8f7fb]/70"
          />
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-[#00e0ff]/15 bg-[#06090c] px-5 py-10 font-manrope text-sm text-[#e8f7fb]/45 md:px-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 md:flex-row">
        <p className="font-unbounded font-bold text-[#e8f7fb]">KINETIC<span className="text-[#00e0ff]">/</span>AUTO</p>
        <p>Kinetic Automation Systems Pvt. Ltd. · Chakan, Pune</p>
        <a href="mailto:solutions@kineticauto.in" className="hover:text-[#00e0ff]">solutions@kineticauto.in</a>
      </div>
    </footer>
  );
}

export default function B2B08() {
  return (
    <div className="bg-[#06090c]">
      <Header />
      <main>
        <Hero />
        <Solutions />
        <Oee />
        <Results />
        <Stack />
        <Faq />
        <Consult />
      </main>
      <Footer />
    </div>
  );
}
