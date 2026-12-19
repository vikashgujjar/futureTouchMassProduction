import { Ambulance, Baby, Bone, Brain, HeartPulse, Microscope, Phone, Search, Stethoscope, Clock } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Tabs, Accordion } from "@/components/ui/Disclosure";
import { Reveal, Stagger, StaggerItem } from "@/components/animations/Reveal";
import { CountUp } from "@/components/animations/Motion";
import { getPhotos } from "@/lib/images";

/* Sanjeevani Multispeciality — "Hospital Corporate": blue + green, emergency strip, department tabs, doctor directory. Red Hat Display. */

const p = getPhotos("clinic-09");
const links = [
  { label: "Departments", href: "#departments" },
  { label: "Doctors", href: "#doctors" },
  { label: "Patients & visitors", href: "#visitors" },
  { label: "Appointment", href: "#appointment" },
];

const depts = [
  { label: "Cardiology", icon: HeartPulse, ph: p.s.cardio, d: "24×7 cath lab, heart failure clinic and cardiac rehab.", facts: ["2 cath labs", "CTVS surgery", "Cardiac ICU — 24 beds"] },
  { label: "Neurosciences", icon: Brain, ph: p.s.imaging, d: "Stroke-ready unit with 3T MRI and neuro-navigation surgery.", facts: ["Stroke code < 60 min", "Epilepsy clinic", "Spine surgery"] },
  { label: "Orthopaedics", icon: Bone, ph: p.s.consult, d: "Joint replacement, arthroscopy and trauma care.", facts: ["Robotic knee replacement", "Sports injury clinic", "Trauma centre"] },
  { label: "Mother & child", icon: Baby, ph: p.s.pediatrics, d: "High-risk pregnancy care with a Level III NICU.", facts: ["Level III NICU", "Painless delivery", "Paediatric surgery"] },
  { label: "Diagnostics", icon: Microscope, ph: p.gallery[5], d: "NABL lab, CT, MRI, PET-CT and nuclear medicine.", facts: ["Reports online", "Open 24×7", "Home sample collection"] },
];

const doctors = [
  [p.team[0], "Dr. Suresh Patil", "Cardiology", "MD, DM · 24 yrs"],
  [p.team[1], "Dr. Nandini Joshi", "Obstetrics & Gynaecology", "MS, DNB · 18 yrs"],
  [p.team[2], "Dr. Farhan Qureshi", "Orthopaedics", "MS Ortho · 15 yrs"],
] as const;

function Header() {
  return (
    <header className="sticky top-0 z-30 font-red-hat">
      <div className="bg-[#d7263d] text-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-5 py-2 text-sm md:px-10">
          <span className="flex items-center gap-2 font-semibold"><Ambulance className="size-4" aria-hidden /> Emergency &amp; Trauma 24×7</span>
          <a href="tel:+912067890000" className="flex items-center gap-2 font-bold"><Phone className="size-4" aria-hidden /> 020 6789 0000</a>
        </div>
      </div>
      <div className="border-b border-[#0b2440]/10 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-10">
          <a href="#top" className="flex items-center gap-2.5">
            <span className="grid size-10 place-items-center rounded-lg bg-gradient-to-br from-[#0067c5] to-[#14a37f] text-white"><Stethoscope className="size-5" aria-hidden /></span>
            <span className="leading-tight"><b className="block text-lg text-[#0b2440]">Sanjeevani</b><span className="text-xs text-[#0b2440]/60">Multispeciality Hospital</span></span>
          </a>
          <nav aria-label="Primary" className="hidden items-center gap-7 text-sm font-medium text-[#0b2440]/75 lg:flex">
            {links.slice(0, 3).map((l) => <a key={l.href} href={l.href} className="hover:text-[#0067c5]">{l.label}</a>)}
            <a href="#appointment" className="rounded-lg bg-[#0067c5] px-5 py-2.5 text-white hover:bg-[#0b2440]">Book appointment</a>
          </nav>
          <MobileMenu links={links} variant="drawer" buttonClassName="text-[#0b2440] lg:hidden" panelClassName="bg-white text-[#0b2440]" linkClassName="text-2xl font-semibold" />
        </div>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="bg-[#f4f9ff] px-5 pt-12 pb-16 md:px-10">
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
        <Reveal>
          <p className="font-red-hat text-sm font-semibold text-[#14a37f]">NABH accredited · 350 beds · Pune</p>
          <h1 className="mt-4 font-red-hat text-[clamp(2.6rem,5.5vw,4.6rem)] leading-[1.05] font-bold text-[#0b2440]">Advanced care. Compassion at every step.</h1>
          <p className="mt-5 max-w-lg font-red-hat text-lg text-[#0b2440]/65">28 specialities, 140 consultants and a 24-hour emergency department — all under one roof in Kothrud.</p>
          <form action="#doctors" className="mt-8 flex max-w-lg overflow-hidden rounded-xl border border-[#0b2440]/10 bg-white shadow-sm" role="search">
            <label className="flex flex-1 items-center gap-3 px-4">
              <Search className="size-5 text-[#0b2440]/40" aria-hidden />
              <span className="sr-only">Search doctor or speciality</span>
              <input name="q" placeholder="Search a doctor or speciality" className="w-full py-4 font-red-hat text-[#0b2440] outline-none placeholder:text-[#0b2440]/40" />
            </label>
            <button type="submit" className="bg-[#0067c5] px-6 font-red-hat font-semibold text-white hover:bg-[#0b2440]">Find</button>
          </form>
        </Reveal>
        <Reveal variant="clip" className="relative aspect-[4/3] overflow-hidden rounded-2xl">
          <Photo photo={p.hero} priority sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" frameClassName="absolute inset-0" />
        </Reveal>
      </div>
      <Reveal delay={0.1} className="mx-auto mt-12 grid max-w-7xl grid-cols-2 gap-4 md:grid-cols-4">
        {[[350, "", "beds"], [28, "", "specialities"], [140, "+", "consultants"], [12, " lakh+", "patients treated"]].map(([n, s, l]) => (
          <div key={l as string} className="rounded-xl bg-white p-5 font-red-hat shadow-sm">
            <CountUp to={n as number} suffix={s as string} className="text-3xl font-bold text-[#0067c5]" />
            <p className="text-sm text-[#0b2440]/60">{l as string}</p>
          </div>
        ))}
      </Reveal>
    </section>
  );
}

function Departments() {
  return (
    <section id="departments" className="bg-white px-5 py-24 md:px-10">
      <div className="mx-auto max-w-7xl">
        <Reveal><h2 className="font-red-hat text-4xl font-bold text-[#0b2440]">Centres of excellence</h2></Reveal>
        <Tabs
          listClassName="mt-8 flex flex-wrap gap-2 font-red-hat"
          tabClassName="rounded-lg border border-[#0b2440]/10 px-4 py-2.5 text-sm font-semibold text-[#0b2440]/70"
          activeClassName="text-white! border-transparent"
          indicatorClassName="rounded-lg bg-[#0067c5]"
          panelClassName="mt-10"
          tabs={depts.map((d) => ({
            label: d.label,
            content: (
              <div className="grid items-center gap-10 rounded-2xl bg-[#f4f9ff] p-6 md:grid-cols-2 md:p-10">
                <div className="font-red-hat">
                  <d.icon className="size-10 text-[#14a37f]" aria-hidden />
                  <h3 className="mt-4 text-3xl font-bold text-[#0b2440]">{d.label}</h3>
                  <p className="mt-3 text-[#0b2440]/70">{d.d}</p>
                  <ul className="mt-6 space-y-2">
                    {d.facts.map((f) => <li key={f} className="flex items-center gap-2 font-medium text-[#0b2440]"><span className="size-2 rounded-full bg-[#14a37f]" />{f}</li>)}
                  </ul>
                </div>
                <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
                  <Photo photo={d.ph} sizes="(min-width:768px) 45vw, 100vw" className="object-cover" frameClassName="absolute inset-0" />
                </div>
              </div>
            ),
          }))}
        />
      </div>
    </section>
  );
}

function Doctors() {
  return (
    <section id="doctors" className="bg-[#f4f9ff] px-5 py-24 md:px-10">
      <div className="mx-auto max-w-7xl">
        <Reveal className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="font-red-hat text-4xl font-bold text-[#0b2440]">Find a doctor</h2>
          <a href="#appointment" className="font-red-hat font-semibold text-[#0067c5] hover:underline">View all 140 consultants →</a>
        </Reveal>
        <Stagger className="mt-10 grid gap-6 md:grid-cols-3">
          {doctors.map(([ph, n, sp, q]) => (
            <StaggerItem key={n} as="article" className="flex items-center gap-5 rounded-2xl bg-white p-5 font-red-hat shadow-sm">
              <span className="relative size-20 shrink-0 overflow-hidden rounded-xl">
                <Photo photo={ph} sizes="80px" className="object-cover" frameClassName="absolute inset-0" />
              </span>
              <div>
                <h3 className="font-bold text-[#0b2440]">{n}</h3>
                <p className="text-sm font-semibold text-[#14a37f]">{sp}</p>
                <p className="text-sm text-[#0b2440]/55">{q}</p>
                <a href="#appointment" className="mt-2 inline-block text-sm font-semibold text-[#0067c5] hover:underline">Book →</a>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function Visitors() {
  return (
    <section id="visitors" className="bg-white px-5 py-24 md:px-10">
      <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-3">
        {[
          [Clock, "Visiting hours", "11am – 1pm and 5pm – 8pm. One attendant pass per patient; ICU visits 5 – 6pm only."],
          [Stethoscope, "Insurance & TPA", "Cashless with 40+ insurers including CGHS and ECHS. TPA desk on the ground floor, 8am – 10pm."],
          [Ambulance, "Ambulance", "Advanced life-support ambulances across Pune. Call 020 6789 0000 — average arrival 14 minutes."],
        ].map(([Icon, t, d], i) => {
          const I = Icon as typeof Clock;
          return (
            <Reveal key={t as string} delay={i * 0.08} className="rounded-2xl border border-[#0b2440]/10 p-7 font-red-hat">
              <I className="size-8 text-[#0067c5]" aria-hidden />
              <h3 className="mt-4 text-xl font-bold text-[#0b2440]">{t as string}</h3>
              <p className="mt-2 text-[#0b2440]/65">{d as string}</p>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}

function Appointment() {
  return (
    <section id="appointment" className="bg-gradient-to-br from-[#0067c5] to-[#0b2440] px-5 py-24 md:px-10">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2">
        <Reveal>
          <h2 className="font-red-hat text-4xl font-bold text-white md:text-5xl">Book an OPD appointment</h2>
          <p className="mt-4 font-red-hat text-lg text-white/75">Survey No. 51, Kothrud, Pune 411038. OPD Mon – Sat, 9am – 5pm.</p>
          <div className="relative mt-8 aspect-[16/10] overflow-hidden rounded-2xl">
            <Photo photo={p.gallery[4]} sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" frameClassName="absolute inset-0" />
          </div>
        </Reveal>
        <ContactForm
          className="rounded-2xl bg-white p-6 font-red-hat md:p-8"
          fields={[
            { name: "name", label: "Patient name", type: "text", required: true, half: true },
            { name: "phone", label: "Mobile", type: "tel", required: true, half: true },
            { name: "dept", label: "Department", type: "select", options: depts.map((d) => d.label).concat(["General Medicine", "ENT", "Dermatology"]), required: true, half: true },
            { name: "doctor", label: "Doctor (optional)", type: "select", options: ["Any available", ...doctors.map((d) => d[1])], half: true },
            { name: "date", label: "Date", type: "date", required: true, half: true },
            { name: "uhid", label: "UHID (if registered)", type: "text", half: true },
          ]}
          labelClassName="text-sm font-semibold text-[#0b2440]"
          inputClassName="rounded-lg border border-[#0b2440]/15 bg-[#f4f9ff] px-4 py-3 text-[#0b2440] focus:border-[#0067c5]"
          buttonClassName="w-full rounded-lg bg-[#14a37f] py-4 font-bold text-white hover:bg-[#0b2440]"
          submitLabel="Book appointment"
          successClassName="text-[#0b2440]"
          successTitle="Appointment requested"
          successMessage="You'll receive a token number by SMS 1 hour before your slot."
        />
      </div>
    </section>
  );
}

function Facilities() {
  const s = [
    { to: 350, suffix: "", label: "beds" },
    { to: 60, suffix: "", label: "ICU beds" },
    { to: 8, suffix: "", label: "modular operating theatres" },
    { to: 32, suffix: "", label: "specialities" },
  ];
  const f = ["3T MRI and 128-slice CT", "Cath lab and cardiac ICU", "Level III NICU", "Dialysis unit", "24/7 pharmacy and blood bank", "Helipad-ready emergency"];
  return (
    <section id="facilities" className="bg-white px-5 py-24 font-red-hat md:px-10">
      <div className="mx-auto max-w-7xl">
        <h2 className="font-red-hat text-4xl font-bold text-[#0b2440]">Facilities at a glance</h2>
        <div className="mt-10 grid grid-cols-2 gap-6 md:grid-cols-4">
          {s.map((x, i) => (
            <Reveal key={x.label} variant="up" delay={i * 0.08} className="rounded-2xl bg-[#f4f9ff] p-6">
              <p className="text-4xl font-bold text-[#0067c5]">
                <CountUp to={x.to} suffix={x.suffix} />
              </p>
              <p className="mt-1 text-sm text-[#0b2440]/70">{x.label}</p>
            </Reveal>
          ))}
        </div>
        <Stagger className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {f.map((x) => (
            <StaggerItem key={x} className="flex items-center gap-3 rounded-xl border border-[#0b2440]/10 px-5 py-4 text-[#0b2440]">
              <span className="size-2 rounded-full bg-[#14a37f]" />
              {x}
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function Insurance() {
  return (
    <section id="insurance" className="bg-[#f4f9ff] px-5 py-24 font-red-hat md:px-10">
      <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-[1fr_2fr]">
        <div>
          <h2 className="font-red-hat text-4xl font-bold text-[#0b2440]">Insurance &amp; billing</h2>
          <p className="mt-4 text-[#0b2440]/70">Our TPA desk on the ground floor is open 24 hours to help with cashless approvals.</p>
        </div>
        <Reveal>
          <Accordion
            items={[
              { title: "Is cashless treatment available?", content: "Yes, with most major insurers and TPAs, as well as government health schemes where applicable. Bring your policy card and ID." },
              { title: "How long does pre-authorisation take?", content: "Planned admissions are usually approved in 4 to 6 hours. Emergencies are admitted first and authorised alongside." },
              { title: "Can I get an estimate before surgery?", content: "Yes. Our billing desk gives a written estimate by room category before any planned procedure." },
            ]}
            itemClassName="mb-3 rounded-xl border border-[#0b2440]/10 bg-white"
            buttonClassName="px-5 py-4 font-semibold text-[#0b2440]"
            panelClassName="px-5 pb-5 text-[#0b2440]/70"
          />
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#0b2440] px-5 py-12 font-red-hat text-sm text-white/55 md:px-10">
      <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-3">
        <div>
          <p className="text-lg font-bold text-white">Sanjeevani Multispeciality Hospital</p>
          <p className="mt-2">Survey No. 51, Kothrud, Pune 411038</p>
        </div>
        <div>
          <p className="font-semibold text-white">Emergency</p>
          <a href="tel:+912067890000" className="mt-2 block text-lg font-bold text-[#ff6b7a]">020 6789 0000</a>
        </div>
        <p className="md:text-right">© 2026 Sanjeevani Healthcare Pvt. Ltd.</p>
      </div>
    </footer>
  );
}

export default function Clinic09() {
  return (
    <div className="bg-white">
      <Header />
      <main>
        <Hero />
        <Departments />
        <Doctors />
        <Visitors />
        <Facilities />
        <Insurance />
        <Appointment />
      </main>
      <Footer />
    </div>
  );
}
