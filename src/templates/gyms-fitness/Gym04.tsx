import { Activity, FlaskConical, HeartPulse, Timer, TrendingUp, Wind } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Accordion } from "@/components/ui/Disclosure";
import { Reveal, Stagger, StaggerItem } from "@/components/animations/Reveal";
import { CountUp } from "@/components/animations/Motion";
import { getPhotos } from "@/lib/images";

/* Peak Performance Lab — "Sports Science": clinical white, signal blue, Sora + Plex Mono metric cards. */

const p = getPhotos("gym-04");
const links = [
  { label: "Testing", href: "#testing" },
  { label: "Protocols", href: "#protocols" },
  { label: "Athletes", href: "#athletes" },
  { label: "Book a test", href: "#book" },
];

function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-[#0b1a33]/10 bg-white/90 font-sora backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
        <a href="#top" className="flex items-center gap-2 font-semibold text-[#0b1a33]">
          <TrendingUp className="size-5 text-[#1f6bff]" aria-hidden /> Peak<span className="font-light">Performance Lab</span>
        </a>
        <nav aria-label="Primary" className="hidden gap-8 text-sm text-[#0b1a33]/65 md:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="hover:text-[#1f6bff]">{l.label}</a>
          ))}
        </nav>
        <MobileMenu links={links} variant="drawer" buttonClassName="text-[#0b1a33]" panelClassName="bg-white text-[#0b1a33]" linkClassName="font-sora text-2xl" />
      </div>
    </header>
  );
}

function Metric({ label, value, unit, delta }: { label: string; value: string; unit: string; delta: string }) {
  return (
    <div className="rounded-xl border border-[#0b1a33]/10 bg-white p-4 shadow-sm">
      <p className="font-plex-mono text-[10px] tracking-widest text-[#0b1a33]/50 uppercase">{label}</p>
      <p className="mt-1 font-sora text-2xl font-semibold text-[#0b1a33]">{value}<span className="ml-1 text-sm font-normal text-[#0b1a33]/50">{unit}</span></p>
      <p className="font-plex-mono text-xs text-emerald-600">{delta}</p>
    </div>
  );
}

function Hero() {
  return (
    <section id="top" className="bg-[#f4f7fb] px-5 py-16 md:py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
        <Reveal variant="up">
          <p className="font-plex-mono text-xs text-[#1f6bff]">SPORTS SCIENCE · HYDERABAD</p>
          <h1 className="mt-4 font-sora text-[clamp(2.6rem,5vw,4.4rem)] leading-[1.05] font-semibold tracking-tight text-[#0b1a33]">Train on data, not guesswork.</h1>
          <p className="mt-6 max-w-lg font-sora text-lg font-light text-[#0b1a33]/65">VO₂max, lactate threshold, force-plate and body-composition testing — turned into a programme by sports scientists who&apos;ve worked with state and national squads.</p>
          <div className="mt-8 flex gap-3 font-sora">
            <a href="#book" className="rounded-lg bg-[#1f6bff] px-6 py-3.5 text-white hover:bg-[#0b1a33]">Book a baseline test</a>
            <a href="#protocols" className="rounded-lg border border-[#0b1a33]/15 px-6 py-3.5 text-[#0b1a33] hover:border-[#1f6bff]">View protocols</a>
          </div>
        </Reveal>
        <div className="relative">
          <Reveal variant="scale">
            <Photo photo={p.hero} priority sizes="(min-width:1024px) 50vw, 100vw" frameClassName="aspect-[4/3] rounded-2xl" />
          </Reveal>
          <div className="absolute -bottom-8 -left-4 grid w-[85%] grid-cols-3 gap-2">
            <Metric label="VO₂max" value="58.4" unit="ml/kg" delta="▲ 6.1 in 12 wk" />
            <Metric label="LT2 pace" value="4:12" unit="/km" delta="▲ 18 s" />
            <Metric label="CMJ" value="41" unit="cm" delta="▲ 4 cm" />
          </div>
        </div>
      </div>
    </section>
  );
}

function Testing() {
  const t = [
    { icon: Wind, t: "VO₂max & ventilatory thresholds", d: "Metabolic cart on treadmill or bike.", photo: p.s.cardio },
    { icon: FlaskConical, t: "Blood lactate profiling", d: "Step tests to find your real training zones.", photo: p.s.coaching },
    { icon: Activity, t: "Force-plate & jump analysis", d: "CMJ, drop jump and asymmetry scores.", photo: p.s.strength },
    { icon: HeartPulse, t: "Body composition (DEXA)", d: "Lean mass, fat mass and bone density.", photo: p.s.yoga },
  ];
  return (
    <section id="testing" className="bg-white px-5 pt-28 pb-24">
      <div className="mx-auto max-w-7xl">
        <h2 className="font-sora text-4xl font-semibold tracking-tight text-[#0b1a33]">Lab testing suite</h2>
        <Stagger className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {t.map((x, i) => (
            <StaggerItem key={x.t} className="overflow-hidden rounded-2xl border border-[#0b1a33]/10">
              <Photo photo={x.photo} sizes="(min-width:1024px) 25vw, 50vw" frameClassName="aspect-[4/3]" />
              <div className="p-5">
                <div className="flex items-center justify-between">
                  <x.icon className="size-5 text-[#1f6bff]" aria-hidden />
                  <span className="font-plex-mono text-xs text-[#0b1a33]/40">T-0{i + 1}</span>
                </div>
                <h3 className="mt-3 font-sora font-semibold text-[#0b1a33]">{x.t}</h3>
                <p className="mt-1 font-sora text-sm text-[#0b1a33]/60">{x.d}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function Protocols() {
  return (
    <section id="protocols" className="bg-[#0b1a33] px-5 py-24 text-white">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2">
        <div>
          <p className="font-plex-mono text-xs text-[#6fa0ff]">{"// PROTOCOLS"}</p>
          <h2 className="mt-3 font-sora text-4xl font-semibold tracking-tight">Every test, published and repeatable.</h2>
          <div className="mt-10 grid grid-cols-3 gap-4">
            {[
              { n: 1840, s: "", l: "Athletes tested" },
              { n: 97, s: "%", l: "Re-test accuracy" },
              { n: 14, s: "", l: "Sports served" },
            ].map((x) => (
              <div key={x.l} className="border-t border-white/15 pt-3">
                <CountUp to={x.n} suffix={x.s} className="font-sora text-3xl font-semibold text-[#6fa0ff]" />
                <p className="font-plex-mono text-[11px] text-white/50">{x.l}</p>
              </div>
            ))}
          </div>
        </div>
        <Accordion
          defaultOpen={0}
          items={[
            { title: "Ramp VO₂max test", meta: "~25 min", content: "Speed or power increases every minute until volitional exhaustion. Breath-by-breath gas analysis on a COSMED Quark CPET." },
            { title: "Lactate step test", meta: "~45 min", content: "4-minute stages with a capillary blood sample between each stage to map LT1 and LT2." },
            { title: "Jump & strength battery", meta: "~30 min", content: "Countermovement jump, drop jump, IMTP and single-leg hop for asymmetry on dual force plates." },
            { title: "Re-test cycle", meta: "Every 8–12 wk", content: "Identical conditions, time of day and warm-up so changes reflect training, not noise." },
          ]}
          itemClassName="border-b border-white/10"
          buttonClassName="py-5 text-left font-sora text-lg"
          panelClassName="pb-5 font-sora text-sm text-white/65"
        />
      </div>
    </section>
  );
}

function Athletes() {
  const a = [
    { n: "Sprinting", r: "100 m PB 10.62 → 10.41", photo: p.gallery[0] },
    { n: "Cycling", r: "FTP 262 W → 301 W", photo: p.gallery[1] },
    { n: "Badminton", r: "Agility T-test −0.6 s", photo: p.gallery[2] },
  ];
  return (
    <section id="athletes" className="bg-[#f4f7fb] px-5 py-24">
      <div className="mx-auto max-w-7xl">
        <h2 className="font-sora text-4xl font-semibold tracking-tight text-[#0b1a33]">Results our athletes posted</h2>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {a.map((x, i) => (
            <Reveal key={x.n} delay={i * 0.1} className="rounded-2xl bg-white p-3 shadow-sm">
              <Photo photo={x.photo} sizes="(min-width:768px) 33vw, 100vw" frameClassName="aspect-[4/3] rounded-xl" />
              <div className="flex items-center justify-between p-3">
                <p className="font-sora font-semibold text-[#0b1a33]">{x.n}</p>
                <p className="flex items-center gap-1 font-plex-mono text-xs text-emerald-600"><Timer className="size-3" aria-hidden /> {x.r}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Book() {
  return (
    <section id="book" className="bg-white px-5 py-24">
      <div className="mx-auto max-w-3xl">
        <h2 className="font-sora text-4xl font-semibold tracking-tight text-[#0b1a33]">Book a baseline</h2>
        <p className="mt-2 font-sora text-[#0b1a33]/60">₹4,500 for the full battery · results report in 48 hours</p>
        <ContactForm
          className="mt-8 font-sora"
          fields={[
            { name: "name", label: "Name", type: "text", required: true, half: true },
            { name: "email", label: "Email", type: "email", required: true, half: true },
            { name: "sport", label: "Sport", type: "text", required: true, half: true },
            { name: "test", label: "Test", type: "select", options: ["Full battery", "VO₂max only", "Lactate only", "Jump & strength", "DEXA"], required: true, half: true },
            { name: "date", label: "Preferred date", type: "date", required: true },
          ]}
          labelClassName="font-plex-mono text-xs tracking-widest text-[#0b1a33]/60 uppercase"
          inputClassName="rounded-lg border border-[#0b1a33]/15 px-4 py-3 text-[#0b1a33] focus:border-[#1f6bff]"
          buttonClassName="rounded-lg bg-[#1f6bff] px-8 py-4 text-white hover:bg-[#0b1a33]"
          submitLabel="Request test slot"
          successTitle="Slot requested"
          successMessage="You'll get a pre-test checklist (sleep, food, caffeine) by email."
        />
      </div>
    </section>
  );
}

function Report() {
  const rows = [
    ["VO₂ max", "52.4", "ml/kg/min", 78],
    ["Lactate threshold", "164", "bpm", 66],
    ["Countermovement jump", "48.1", "cm", 84],
    ["Left/right force balance", "96", "%", 92],
  ] as const;
  return (
    <section id="report" className="bg-[#0b1a33] px-5 py-24 text-white">
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
        <div>
          <p className="font-plex-mono text-xs tracking-widest text-[#6fa0ff] uppercase">Sample output</p>
          <h2 className="mt-3 font-sora text-4xl font-semibold tracking-tight">What your report looks like</h2>
          <p className="mt-4 max-w-md text-white/70">Every test ends with a plain-language report, percentile bands for your sport and a 12-week focus list from your physiologist.</p>
        </div>
        <Reveal variant="right" className="rounded-2xl border border-white/10 bg-white/5 p-6 md:p-8">
          <div className="flex items-center justify-between font-plex-mono text-xs text-white/50">
            <span>ATHLETE #PPL-0412 · MIDFIELD</span>
            <span>Percentile</span>
          </div>
          <div className="mt-6 space-y-6">
            {rows.map(([k, v, u, pct]) => (
              <div key={k}>
                <div className="flex items-baseline justify-between">
                  <span className="text-sm text-white/80">{k}</span>
                  <span className="font-plex-mono text-lg">
                    {v} <span className="text-xs text-white/50">{u}</span>
                  </span>
                </div>
                <div className="mt-2 h-1.5 rounded-full bg-white/10">
                  <div className="h-full rounded-full bg-[#1f6bff]" style={{ width: `${pct}%` }} />
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Packages() {
  const p = [
    ["Baseline", "₹6,500", ["VO₂ max test", "Body composition scan", "45-min debrief"]],
    ["Season prep", "₹18,000", ["Everything in Baseline", "Force-plate jump profile", "Retest after 8 weeks"]],
    ["Team", "On request", ["Squad testing days", "Coach dashboard", "Return-to-play screening"]],
  ] as const;
  return (
    <section id="packages" className="bg-[#f4f7fb] px-5 py-24">
      <div className="mx-auto max-w-7xl">
        <h2 className="font-sora text-4xl font-semibold tracking-tight text-[#0b1a33]">Testing packages</h2>
        <Stagger className="mt-12 grid gap-6 md:grid-cols-3">
          {p.map(([name, price, items], i) => (
            <StaggerItem key={name} className={`rounded-2xl p-8 ${i === 1 ? "bg-[#1f6bff] text-white" : "bg-white text-[#0b1a33]"}`}>
              <p className="font-plex-mono text-xs tracking-widest uppercase opacity-70">{name}</p>
              <p className="mt-3 font-sora text-3xl font-semibold">{price}</p>
              <ul className="mt-6 space-y-2 text-sm">
                {items.map((x) => (
                  <li key={x} className="flex gap-2">
                    <span className="font-plex-mono opacity-60">+</span>
                    {x}
                  </li>
                ))}
              </ul>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-[#0b1a33]/10 bg-[#f4f7fb] px-5 py-10 font-plex-mono text-xs text-[#0b1a33]/55">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-3 md:flex-row">
        <p className="font-sora text-sm font-semibold text-[#0b1a33]">Peak Performance Lab</p>
        <p>Gachibowli Stadium Road, Hyderabad 500032</p>
        <p>lab@peakperformancelab.in</p>
        <p>© 2026</p>
      </div>
    </footer>
  );
}

export default function Gym04() {
  return (
    <div className="bg-white">
      <Header />
      <main>
        <Hero />
        <Testing />
        <Protocols />
        <Athletes />
        <Report />
        <Packages />
        <Book />
      </main>
      <Footer />
    </div>
  );
}
