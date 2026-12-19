import { FlaskConical, Car, Package, HeartPulse, Atom } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Tabs, Accordion } from "@/components/ui/Disclosure";
import { Reveal, Stagger, StaggerItem } from "@/components/animations/Reveal";
import { Float, SplitWords, CountUp } from "@/components/animations/Motion";
import { getPhotos } from "@/lib/images";

/* Nova Polymers — "Material Science": white, violet, molecule dots, property tables. Sora. */

const p = getPhotos("b2b-04");
const links = [
  { label: "Grades", href: "#grades" },
  { label: "Applications", href: "#applications" },
  { label: "R&D lab", href: "#lab" },
  { label: "Request TDS", href: "#tds" },
];

const families = [
  { label: "PP compounds", rows: [["NP-PP 20GF", "20% glass-filled PP", "4.0", "78", "145"], ["NP-PP T30", "30% talc-filled PP", "12", "32", "118"], ["NP-PP IM", "Impact-modified PP", "18", "22", "95"]] },
  { label: "Engineering nylons", rows: [["NP-PA6 30GF", "30% GF Nylon 6", "—", "175", "210"], ["NP-PA66 FR", "Halogen-free FR PA66", "—", "85", "200"], ["NP-PA6 HS", "Heat-stabilised PA6", "—", "80", "180"]] },
  { label: "ABS & blends", rows: [["NP-ABS HG", "High-gloss ABS", "22", "45", "98"], ["NP-PC/ABS", "PC/ABS alloy", "16", "55", "118"], ["NP-ABS FR", "V-0 flame retardant ABS", "28", "40", "85"]] },
];

function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-[#6b2bd9]/10 bg-[#fbfaff]/90 font-sora backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-10">
        <a href="#top" className="flex items-center gap-2 text-lg font-bold text-[#150b33]">
          <Atom className="size-7 text-[#6b2bd9]" aria-hidden /> nova<span className="font-light">polymers</span>
        </a>
        <nav aria-label="Primary" className="hidden items-center gap-8 text-sm text-[#150b33]/70 md:flex">
          {links.slice(0, 3).map((l) => <a key={l.href} href={l.href} className="hover:text-[#6b2bd9]">{l.label}</a>)}
          <a href="#tds" className="rounded-full bg-[#6b2bd9] px-5 py-2.5 font-semibold text-white hover:bg-[#150b33]">Request TDS</a>
        </nav>
        <MobileMenu links={links} variant="dropdown" buttonClassName="text-[#150b33]" panelClassName="bg-white text-[#150b33] border-b border-[#6b2bd9]/10" linkClassName="text-xl font-semibold" />
      </div>
    </header>
  );
}

function Molecule() {
  const dots = [[20, 30], [55, 18], [80, 42], [62, 72], [30, 70], [45, 45]];
  return (
    <svg viewBox="0 0 100 90" className="size-full" aria-hidden>
      {dots.map(([x, y], i) => dots.slice(i + 1).filter(([a, b]) => Math.hypot(a - x, b - y) < 40).map(([a, b]) => <line key={`${i}-${a}-${b}`} x1={x} y1={y} x2={a} y2={b} stroke="#6b2bd9" strokeOpacity="0.35" strokeWidth="0.8" />))}
      {dots.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={i === 5 ? 6 : 4} fill={i === 5 ? "#6b2bd9" : "#c4b0f5"} />)}
    </svg>
  );
}

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-[#fbfaff] px-5 pt-16 pb-24 md:px-10">
      <div className="absolute -top-32 -right-32 size-[30rem] rounded-full bg-[#6b2bd9]/10 blur-3xl" aria-hidden />
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <Reveal><p className="text-sm font-semibold tracking-widest text-[#6b2bd9] uppercase">Polymer compounding · Vapi, Gujarat</p></Reveal>
          <h1 className="mt-5 font-sora text-[clamp(2.6rem,6vw,5rem)] leading-[1.05] font-semibold text-[#150b33]">
            <SplitWords text="Engineered plastics, tuned molecule by molecule." />
          </h1>
          <Reveal delay={0.3}>
            <p className="mt-6 max-w-lg font-sora text-lg font-light text-[#150b33]/65">Custom PP, nylon and ABS compounds for automotive, electrical and medical moulders. 60,000 TPA capacity across 9 twin-screw lines.</p>
            <a href="#grades" className="mt-8 inline-block rounded-full bg-[#150b33] px-8 py-4 font-sora font-semibold text-white hover:bg-[#6b2bd9]">Explore grades</a>
          </Reveal>
        </div>
        <Reveal variant="scale" className="relative">
          <div className="relative aspect-square overflow-hidden rounded-[3rem]">
            <Photo photo={p.gallery[2]} priority sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" frameClassName="absolute inset-0" />
          </div>
          <Float className="absolute -bottom-6 -left-6 w-40 rounded-3xl bg-white p-3 shadow-xl"><Molecule /></Float>
          <Float duration={5} className="absolute top-6 -right-4 rounded-2xl bg-[#6b2bd9] px-4 py-3 font-sora text-white shadow-lg">
            <p className="text-xs text-white/70">Batch consistency</p><p className="text-2xl font-semibold">Cpk 1.67</p>
          </Float>
        </Reveal>
      </div>
    </section>
  );
}

function Grades() {
  return (
    <section id="grades" className="bg-white px-5 py-24 md:px-10">
      <div className="mx-auto max-w-7xl">
        <Reveal><h2 className="font-sora text-4xl font-semibold text-[#150b33] md:text-5xl">Grade finder</h2></Reveal>
        <Tabs
          listClassName="mt-8 inline-flex flex-wrap gap-1 rounded-full bg-[#f1ecff] p-1 font-sora"
          tabClassName="rounded-full px-5 py-2.5 text-sm font-medium text-[#150b33]/70"
          activeClassName="text-white!"
          indicatorClassName="rounded-full bg-[#6b2bd9]"
          panelClassName="mt-8"
          tabs={families.map((f) => ({
            label: f.label,
            content: (
              <div className="overflow-x-auto rounded-3xl border border-[#6b2bd9]/15">
                <table className="w-full min-w-[620px] text-left font-sora text-sm">
                  <thead className="bg-[#fbfaff] text-xs tracking-wider text-[#150b33]/55 uppercase">
                    <tr><th className="px-5 py-4 font-medium">Grade</th><th className="px-5 py-4 font-medium">Description</th><th className="px-5 py-4 font-medium">MFI (g/10 min)</th><th className="px-5 py-4 font-medium">Tensile (MPa)</th><th className="px-5 py-4 font-medium">HDT (°C)</th></tr>
                  </thead>
                  <tbody>
                    {f.rows.map(([g, d, mfi, ts, hdt]) => (
                      <tr key={g} className="border-t border-[#6b2bd9]/10">
                        <td className="px-5 py-4 font-semibold text-[#6b2bd9]">{g}</td><td className="px-5 py-4 text-[#150b33]">{d}</td><td className="px-5 py-4 tabular-nums">{mfi}</td><td className="px-5 py-4 tabular-nums">{ts}</td><td className="px-5 py-4 tabular-nums">{hdt}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ),
          }))}
        />
      </div>
    </section>
  );
}

function Applications() {
  const a = [
    [Car, "Automotive", "Bumper fascia, door trims and under-hood brackets.", p.s.production],
    [Package, "Consumer goods", "Crates, appliance housings and FR parts to UL 94 V-0.", p.s.warehouse],
    [HeartPulse, "Medical", "USP Class VI grades for device housings.", p.gallery[1]],
  ] as const;
  return (
    <section id="applications" className="bg-[#150b33] px-5 py-24 md:px-10">
      <div className="mx-auto max-w-7xl">
        <Reveal><h2 className="font-sora text-4xl font-semibold text-white md:text-5xl">Where our compounds go</h2></Reveal>
        <Stagger className="mt-12 grid gap-6 md:grid-cols-3">
          {a.map(([Icon, t, d, ph]) => (
            <StaggerItem key={t} as="article" className="overflow-hidden rounded-3xl bg-white/5 ring-1 ring-white/10">
              <div className="relative aspect-[4/3]"><Photo photo={ph} sizes="(min-width:768px) 32vw, 100vw" className="object-cover" frameClassName="absolute inset-0" /></div>
              <div className="p-6 font-sora">
                <Icon className="size-6 text-[#b794ff]" aria-hidden />
                <h3 className="mt-3 text-xl font-semibold text-white">{t}</h3>
                <p className="mt-1 text-sm font-light text-white/65">{d}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function Lab() {
  return (
    <section id="lab" className="bg-[#fbfaff] px-5 py-24 md:px-10">
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
        <Reveal variant="clip" className="relative aspect-[4/3] overflow-hidden rounded-[2.5rem]"><Photo photo={p.gallery[5]} sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" frameClassName="absolute inset-0" /></Reveal>
        <div>
          <Reveal>
            <FlaskConical className="size-9 text-[#6b2bd9]" aria-hidden />
            <h2 className="mt-4 font-sora text-4xl font-semibold text-[#150b33]">A custom grade in 21 days.</h2>
            <p className="mt-4 font-sora font-light text-[#150b33]/65">NABL-accredited lab with 40+ test methods. Send your part requirements; our formulators match colour, flow and mechanicals, then run a trial lot on your tool.</p>
          </Reveal>
          <ol className="mt-8 space-y-3 font-sora">
            {["Brief & target properties", "Lab formulation (3 iterations)", "Pilot batch, 500 kg", "Your moulding trial", "Commercial supply"].map((s, i) => (
              <Reveal as="li" key={s} delay={i * 0.06} className="flex items-center gap-4 rounded-2xl bg-white p-4 shadow-sm">
                <span className="grid size-9 shrink-0 place-items-center rounded-full bg-[#6b2bd9]/10 text-sm font-semibold text-[#6b2bd9]">{i + 1}</span>
                <span className="text-[#150b33]">{s}</span>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

function Tds() {
  return (
    <section id="tds" className="bg-white px-5 py-24 md:px-10">
      <div className="mx-auto max-w-4xl rounded-[2.5rem] bg-gradient-to-br from-[#6b2bd9] to-[#150b33] p-8 md:p-14">
        <Reveal className="text-center">
          <h2 className="font-sora text-4xl font-semibold text-white">Request a datasheet or sample</h2>
          <p className="mt-3 font-sora font-light text-white/75">TDS and MSDS by email within one working day. Samples of 5 kg dispatched free for qualified moulders.</p>
        </Reveal>
        <ContactForm
          className="mt-10 rounded-3xl bg-white p-6 font-sora md:p-8"
          fields={[
            { name: "company", label: "Company", type: "text", required: true, half: true },
            { name: "email", label: "Work email", type: "email", required: true, half: true },
            { name: "grade", label: "Grade of interest", type: "select", options: families.flatMap((f) => f.rows.map((r) => r[0])).concat("Custom development"), required: true, half: true },
            { name: "need", label: "I need", type: "select", options: ["TDS & MSDS", "5 kg sample", "Custom grade discussion"], required: true, half: true },
            { name: "app", label: "Application & annual volume", type: "textarea", rows: 3 },
          ]}
          labelClassName="text-sm font-medium text-[#150b33]"
          inputClassName="rounded-xl border border-[#6b2bd9]/20 bg-[#fbfaff] px-4 py-3 text-[#150b33] focus:border-[#6b2bd9]"
          buttonClassName="w-full rounded-full bg-[#6b2bd9] py-4 font-semibold text-white hover:bg-[#150b33]"
          submitLabel="Send request"
          successClassName="text-[#150b33]"
          successTitle="Request received"
          successMessage="A technical sales engineer will email the documents within one working day."
        />
      </div>
    </section>
  );
}

function Capacity() {
  const s = [
    { to: 48000, suffix: "", label: "tonnes per year compounding capacity" },
    { to: 6, suffix: "", label: "twin-screw extrusion lines" },
    { to: 120, suffix: "+", label: "custom grades in production" },
    { to: 72, suffix: " hr", label: "colour-match turnaround" },
  ];
  return (
    <section id="capacity" className="bg-[#150b33] px-5 py-24 font-sora text-white md:px-10">
      <div className="mx-auto max-w-7xl">
        <h2 className="font-sora text-4xl font-semibold md:text-5xl">Built to scale</h2>
        <div className="mt-12 grid grid-cols-2 gap-6 md:grid-cols-4">
          {s.map((x, i) => (
            <Reveal key={x.label} variant="scale" delay={i * 0.08} className="rounded-2xl border border-[#b794ff]/30 bg-white/5 p-6">
              <p className="text-3xl font-semibold text-[#b794ff] md:text-4xl">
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
    <section id="faq" className="bg-[#fbfaff] px-5 py-24 font-sora md:px-10">
      <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-[1fr_2fr]">
        <h2 className="font-sora text-4xl font-semibold text-[#150b33] md:text-5xl">Technical FAQ</h2>
        <Reveal>
          <Accordion
            items={[
              { title: "Can you develop a custom grade?", content: "Yes. Share the target properties and processing method, and our lab sends trial samples within three weeks." },
              { title: "What's the minimum order?", content: "One tonne for standard grades, and five tonnes for custom compounds and colour masterbatches." },
              { title: "Do you provide food-contact grades?", content: "Selected PP and HDPE grades are compliant for food contact, with a declaration of conformity on request." },
            ]}
            itemClassName="mb-3 rounded-2xl bg-white ring-1 ring-[#c4b0f5]/50"
            buttonClassName="px-6 py-5 font-semibold text-[#150b33]"
            panelClassName="px-6 pb-5 text-[#150b33]/70"
          />
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#150b33] px-5 py-10 font-sora text-sm text-white/55 md:px-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 md:flex-row">
        <p className="font-semibold text-white">Nova Polymers Ltd.</p>
        <p>GIDC Phase III, Vapi 396195 · ISO 9001 · IATF 16949</p>
        <a href="mailto:tech@novapolymers.in" className="hover:text-white">tech@novapolymers.in</a>
      </div>
    </footer>
  );
}

export default function B2B04() {
  return (
    <div className="bg-[#fbfaff]">
      <Header />
      <main>
        <Hero />
        <Grades />
        <Applications />
        <Lab />
        <Capacity />
        <Faq />
        <Tds />
      </main>
      <Footer />
    </div>
  );
}
