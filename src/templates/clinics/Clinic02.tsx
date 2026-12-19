import { ShieldCheck, Home, FileCheck2, Microscope, Award } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Reveal, Stagger, StaggerItem } from "@/components/animations/Reveal";
import { CountUp } from "@/components/animations/Motion";
import { TestFinder } from "@/templates/widgets";
import { getPhotos } from "@/lib/images";
import { Accordion } from "@/components/ui/Disclosure";

/* PathLab Diagnostics — "Lab Precision": clinical white, cobalt, monospace data labels, grid lines. IBM Plex Sans + Plex Mono. */

const p = getPhotos("clinic-02");
const links = [
  { label: "Find a test", href: "#tests" },
  { label: "Packages", href: "#packages" },
  { label: "Quality", href: "#quality" },
  { label: "Home collection", href: "#book" },
];

const grid = "[background-image:linear-gradient(#1554e50d_1px,transparent_1px),linear-gradient(90deg,#1554e50d_1px,transparent_1px)] [background-size:32px_32px]";

function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-[#0a1a3a]/10 bg-white/95 font-plex-sans backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3.5 md:px-10">
        <a href="#top" className="flex items-center gap-2 text-lg font-semibold text-[#0a1a3a]">
          <Microscope className="size-6 text-[#1554e5]" aria-hidden /> PathLab<span className="font-plex-mono text-xs text-[#1554e5]">DIAGNOSTICS</span>
        </a>
        <nav aria-label="Primary" className="hidden items-center gap-7 text-sm text-[#0a1a3a]/70 md:flex">
          {links.slice(0, 3).map((l) => <a key={l.href} href={l.href} className="hover:text-[#1554e5]">{l.label}</a>)}
          <a href="#book" className="flex items-center gap-2 rounded-md bg-[#1554e5] px-4 py-2 font-medium text-white hover:bg-[#0a1a3a]"><Home className="size-4" aria-hidden /> Home collection</a>
        </nav>
        <MobileMenu links={links} variant="dropdown" buttonClassName="text-[#0a1a3a]" panelClassName="bg-white text-[#0a1a3a] border-b border-[#0a1a3a]/10" linkClassName="text-xl font-medium" />
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className={`bg-white px-5 pt-14 pb-20 md:px-10 ${grid}`}>
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.2fr_1fr]">
        <Reveal>
          <p className="font-plex-mono text-xs tracking-wider text-[#1554e5] uppercase">NABL accredited · ISO 15189:2022 · 42 collection centres</p>
          <h1 className="mt-5 font-plex-sans text-[clamp(2.6rem,5.5vw,4.6rem)] leading-[1.05] font-semibold text-[#0a1a3a]">Accurate reports. On time. <span className="text-[#1554e5]">Every time.</span></h1>
          <p className="mt-5 max-w-lg font-plex-sans text-lg text-[#0a1a3a]/65">Book 1,200+ tests online, get a phlebotomist at your door by 7am, and your reports on WhatsApp the same day.</p>
          <dl className="mt-10 grid max-w-lg grid-cols-3 border-y border-[#0a1a3a]/10 font-plex-sans">
            {[[99.7, "%", "on-time reports"], [18, " lakh", "tests a year"], [6, " hr", "median turnaround"]].map(([n, s, l], i) => (
              <div key={l as string} className={`py-4 ${i ? "border-l border-[#0a1a3a]/10 pl-4" : ""}`}>
                <dd><CountUp to={n as number} suffix={s as string} className="text-2xl font-semibold text-[#0a1a3a]" /></dd>
                <dt className="font-plex-mono text-[11px] text-[#0a1a3a]/55 uppercase">{l as string}</dt>
              </div>
            ))}
          </dl>
        </Reveal>
        <Reveal variant="clip" className="relative aspect-[4/3] overflow-hidden rounded-lg">
          <Photo photo={p.hero} priority sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" frameClassName="absolute inset-0" />
          <span className="absolute top-4 left-4 rounded bg-white/95 px-3 py-1.5 font-plex-mono text-xs text-[#0a1a3a]">SAMPLE ID · PL-24-0918-A</span>
        </Reveal>
      </div>
    </section>
  );
}

function Tests() {
  return (
    <section id="tests" className="bg-[#f5f8ff] px-5 py-24 md:px-10">
      <div className="mx-auto max-w-7xl">
        <Reveal className="mb-10">
          <h2 className="font-plex-sans text-4xl font-semibold text-[#0a1a3a]">Find a test</h2>
          <p className="mt-2 font-plex-sans text-[#0a1a3a]/60">Search by name or test code, add to your list and book a home collection.</p>
        </Reveal>
        <TestFinder />
      </div>
    </section>
  );
}

function Packages() {
  const pk = [
    ["Essential", "38 tests", "₹999", ["CBC, sugar, lipid", "Liver & kidney", "Urine routine"]],
    ["Comprehensive", "72 tests", "₹1,999", ["Everything in Essential", "Thyroid, HbA1c", "Vitamin D & B12", "Iron studies"]],
    ["Heart Plus", "54 tests", "₹2,799", ["Lipid with ratios", "hs-CRP, homocysteine", "ECG at home", "Cardiologist review"]],
  ] as const;
  return (
    <section id="packages" className="bg-white px-5 py-24 md:px-10">
      <div className="mx-auto max-w-7xl">
        <Reveal><h2 className="font-plex-sans text-4xl font-semibold text-[#0a1a3a]">Health packages</h2></Reveal>
        <Stagger className="mt-10 grid gap-5 md:grid-cols-3">
          {pk.map(([n, c, pr, items], i) => (
            <StaggerItem key={n} as="article" className={`rounded-lg border p-6 font-plex-sans ${i === 1 ? "border-[#1554e5] ring-1 ring-[#1554e5]" : "border-[#0a1a3a]/10"}`}>
              <p className="font-plex-mono text-xs text-[#1554e5] uppercase">{c}</p>
              <h3 className="mt-2 text-2xl font-semibold text-[#0a1a3a]">{n}</h3>
              <p className="mt-1 text-3xl font-semibold text-[#0a1a3a]">{pr}</p>
              <ul className="mt-6 space-y-2 text-sm text-[#0a1a3a]/70">
                {items.map((x) => <li key={x} className="flex gap-2"><FileCheck2 className="size-4 shrink-0 text-[#1554e5]" aria-hidden />{x}</li>)}
              </ul>
              <a href="#book" className={`mt-6 block rounded-md py-3 text-center text-sm font-medium ${i === 1 ? "bg-[#1554e5] text-white hover:bg-[#0a1a3a]" : "border border-[#0a1a3a]/15 text-[#0a1a3a] hover:border-[#1554e5]"}`}>Book package</a>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function Quality() {
  return (
    <section id="quality" className="bg-[#0a1a3a] px-5 py-24 md:px-10">
      <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-4">
        <Reveal className="md:col-span-2">
          <h2 className="font-plex-sans text-4xl font-semibold text-white">Quality you can audit</h2>
          <p className="mt-4 max-w-md font-plex-sans text-white/65">Every analyser is calibrated daily and every batch runs with internal controls. We publish our external quality scores each quarter.</p>
          <ul className="mt-8 space-y-3 font-plex-mono text-sm text-white/80">
            <li className="flex gap-3"><Award className="size-4 text-[#7ea6ff]" aria-hidden /> NABL · MC-4721</li>
            <li className="flex gap-3"><ShieldCheck className="size-4 text-[#7ea6ff]" aria-hidden /> CAP proficiency testing participant</li>
            <li className="flex gap-3"><FileCheck2 className="size-4 text-[#7ea6ff]" aria-hidden /> Pathologist-signed reports</li>
          </ul>
        </Reveal>
        <Reveal variant="clip" className="relative aspect-[3/4] overflow-hidden rounded-lg">
          <Photo photo={p.s.lab} sizes="(min-width:768px) 24vw, 100vw" className="object-cover" frameClassName="absolute inset-0" />
        </Reveal>
        <Reveal variant="clip" delay={0.1} className="relative aspect-[3/4] overflow-hidden rounded-lg md:mt-12">
          <Photo photo={p.gallery[1]} sizes="(min-width:768px) 24vw, 100vw" className="object-cover" frameClassName="absolute inset-0" />
        </Reveal>
      </div>
    </section>
  );
}

function Book() {
  return (
    <section id="book" className={`bg-white px-5 py-24 md:px-10 ${grid}`}>
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2">
        <Reveal>
          <h2 className="font-plex-sans text-4xl font-semibold text-[#0a1a3a]">Book a home collection</h2>
          <ol className="mt-8 space-y-5 font-plex-sans">
            {["Pick a slot between 6am and 11am", "A certified phlebotomist arrives with sealed kits", "Reports on WhatsApp & email, usually by evening"].map((s, i) => (
              <li key={s} className="flex gap-4">
                <span className="font-plex-mono text-sm text-[#1554e5]">0{i + 1}</span>
                <span className="text-[#0a1a3a]/80">{s}</span>
              </li>
            ))}
          </ol>
          <div className="relative mt-10 aspect-[16/10] overflow-hidden rounded-lg">
            <Photo photo={p.cta} sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" frameClassName="absolute inset-0" />
          </div>
        </Reveal>
        <ContactForm
          className="rounded-lg border border-[#0a1a3a]/10 bg-white p-6 font-plex-sans shadow-sm md:p-8"
          fields={[
            { name: "name", label: "Patient name", type: "text", required: true, half: true },
            { name: "phone", label: "Mobile", type: "tel", required: true, half: true },
            { name: "tests", label: "Tests or package", type: "text", required: true, placeholder: "e.g. Comprehensive package, Vitamin D" },
            { name: "date", label: "Date", type: "date", required: true, half: true },
            { name: "slot", label: "Slot", type: "select", options: ["6:00 – 7:00am", "7:00 – 8:00am", "8:00 – 9:00am", "9:00 – 11:00am"], required: true, half: true },
            { name: "address", label: "Collection address", type: "textarea", rows: 3, required: true },
          ]}
          labelClassName="font-plex-mono text-xs text-[#0a1a3a]/60 uppercase"
          inputClassName="rounded-md border border-[#0a1a3a]/15 bg-[#f5f8ff] px-3.5 py-2.5 text-[#0a1a3a] focus:border-[#1554e5]"
          buttonClassName="w-full rounded-md bg-[#1554e5] py-3.5 font-medium text-white hover:bg-[#0a1a3a]"
          submitLabel="Confirm collection"
          successClassName="text-[#0a1a3a]"
          successTitle="Collection booked"
          successMessage="Booking ID PL-HC-77812. Your phlebotomist's details will arrive by SMS."
        />
      </div>
    </section>
  );
}

function Journey() {
  const s = [
    ["T+0", "Collection", "Phlebotomist at your door in a 30-minute slot."],
    ["T+1h", "Cold chain", "Barcoded tubes in a 2–8 °C box, GPS-tracked to the lab."],
    ["T+4h", "Analysis", "Automated analysers with two-level quality control on every run."],
    ["T+8h", "Report", "Pathologist-signed PDF on WhatsApp and email."],
  ];
  return (
    <section id="sample-journey" className="bg-white px-5 py-24 font-plex-sans md:px-10">
      <div className="mx-auto max-w-7xl">
        <p className="font-plex-mono text-xs tracking-widest text-[#1554e5] uppercase">Chain of custody</p>
        <h2 className="mt-3 font-plex-sans text-4xl font-semibold text-[#0a1a3a]">Your sample&apos;s journey</h2>
        <div className="mt-12 grid gap-px overflow-hidden border border-[#0a1a3a]/10 bg-[#0a1a3a]/10 md:grid-cols-4">
          {s.map(([t, h, d], i) => (
            <Reveal key={t} delay={i * 0.08} className="bg-[#f5f8ff] p-6">
              <p className="font-plex-mono text-sm text-[#1554e5]">{t}</p>
              <h3 className="mt-3 text-xl font-semibold text-[#0a1a3a]">{h}</h3>
              <p className="mt-2 text-sm text-[#0a1a3a]/70">{d}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Prep() {
  return (
    <section id="prep" className="bg-[#f5f8ff] px-5 py-24 font-plex-sans md:px-10">
      <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-[1fr_2fr]">
        <div>
          <p className="font-plex-mono text-xs tracking-widest text-[#1554e5] uppercase">Before your test</p>
          <h2 className="mt-3 font-plex-sans text-4xl font-semibold text-[#0a1a3a]">How to prepare</h2>
        </div>
        <Reveal>
          <Accordion
            items={[
              { title: "Fasting tests (glucose, lipid profile)", content: "No food for 10–12 hours before collection. Plain water is fine and helps the draw." },
              { title: "Thyroid profile", content: "Morning collection is best. Take your thyroid tablet after the sample is drawn, unless your doctor says otherwise." },
              { title: "Urine culture", content: "Collect a mid-stream first-morning sample in the sterile container we provide." },
              { title: "On regular medication?", content: "Continue as usual unless your doctor has asked you to pause. Tell the phlebotomist what you take." },
            ]}
            itemClassName="border-b border-[#0a1a3a]/15"
            buttonClassName="py-5 text-left text-lg font-medium text-[#0a1a3a]"
            panelClassName="pb-5 text-[#0a1a3a]/70"
          />
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-[#0a1a3a]/10 bg-white px-5 py-10 font-plex-mono text-xs text-[#0a1a3a]/55 md:px-10">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-3 md:flex-row">
        <p className="font-plex-sans text-base font-semibold text-[#0a1a3a]">PathLab Diagnostics</p>
        <p>Central lab: Andheri East, Mumbai · 1800 210 4455 (toll-free)</p>
        <p>© 2026</p>
      </div>
    </footer>
  );
}

export default function Clinic02() {
  return (
    <div className="bg-white">
      <Header />
      <main>
        <Hero />
        <Tests />
        <Packages />
        <Quality />
        <Journey />
        <Prep />
        <Book />
      </main>
      <Footer />
    </div>
  );
}
