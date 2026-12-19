import { Baby, HeartPulse, Stethoscope, Syringe, FlaskConical, Phone, Clock, MapPin } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Accordion } from "@/components/ui/Disclosure";
import { Reveal, Stagger, StaggerItem } from "@/components/animations/Reveal";
import { Float } from "@/components/animations/Motion";
import { getPhotos } from "@/lib/images";

/* CarePoint Family Clinic — "Friendly Care": soft teal, coral, rounded everything, Nunito + Fraunces. */

const p = getPhotos("clinic-01");
const links = [
  { label: "Services", href: "#services" },
  { label: "Doctors", href: "#doctors" },
  { label: "Timings", href: "#timings" },
  { label: "Appointment", href: "#appointment" },
];

const services = [
  { icon: Stethoscope, t: "General check-ups", d: "Fevers, coughs, BP, sugar — same-day slots.", ph: p.s.consult },
  { icon: Baby, t: "Child health", d: "Growth checks, vaccinations and sick visits.", ph: p.s.pediatrics },
  { icon: HeartPulse, t: "Chronic care", d: "Diabetes & hypertension plans with monthly reviews.", ph: p.s.cardio },
  { icon: FlaskConical, t: "In-house lab", d: "Blood tests with reports on WhatsApp by evening.", ph: p.s.lab },
  { icon: Syringe, t: "Vaccinations", d: "Flu, HPV, travel and adult boosters.", ph: p.gallery[0] },
];

function Header() {
  return (
    <header className="sticky top-0 z-30 bg-[#f3fbfa]/90 font-nunito backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 md:px-8">
        <a href="#top" className="flex items-center gap-2 font-fraunces text-2xl font-semibold text-[#0f3d3a]">
          <span className="grid size-10 place-items-center rounded-2xl bg-[#ff7a59] text-white"><HeartPulse className="size-5" aria-hidden /></span>
          CarePoint
        </a>
        <nav aria-label="Primary" className="hidden items-center gap-7 font-bold text-[#0f3d3a]/75 md:flex">
          {links.slice(0, 3).map((l) => <a key={l.href} href={l.href} className="hover:text-[#ff7a59]">{l.label}</a>)}
          <a href="#appointment" className="rounded-full bg-[#0f3d3a] px-5 py-2.5 text-white hover:bg-[#ff7a59]">Book a visit</a>
        </nav>
        <MobileMenu links={links} variant="sheet" buttonClassName="text-[#0f3d3a]" panelClassName="rounded-t-[2rem] bg-white text-[#0f3d3a]" linkClassName="font-fraunces text-3xl" />
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-[#f3fbfa] px-5 pt-10 pb-24 md:px-8">
      <div className="absolute -right-24 -bottom-24 size-96 rounded-full bg-[#ff7a59]/10" aria-hidden />
      <div className="relative mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
        <Reveal>
          <span className="inline-block rounded-full bg-white px-4 py-1.5 font-nunito text-sm font-bold text-[#0f3d3a] shadow-sm">👋 Your neighbourhood doctors in HSR Layout</span>
          <h1 className="mt-6 font-fraunces text-[clamp(2.8rem,6vw,5rem)] leading-[1.02] font-semibold text-[#0f3d3a]">Care that knows your family by name.</h1>
          <p className="mt-5 max-w-md font-nunito text-lg text-[#0f3d3a]/70">From your toddler&apos;s first fever to your parents&apos; BP check — one friendly clinic, open 7 days.</p>
          <div className="mt-8 flex flex-wrap gap-3 font-nunito font-extrabold">
            <a href="#appointment" className="rounded-full bg-[#ff7a59] px-7 py-4 text-white hover:bg-[#0f3d3a]">Book an appointment</a>
            <a href="tel:+918041102233" className="flex items-center gap-2 rounded-full border-2 border-[#0f3d3a]/15 bg-white px-7 py-4 text-[#0f3d3a] hover:border-[#ff7a59]"><Phone className="size-4" aria-hidden /> 080 4110 2233</a>
          </div>
        </Reveal>
        <Reveal variant="scale" className="relative">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[3rem]">
            <Photo photo={p.tall} priority sizes="(min-width:768px) 45vw, 100vw" className="object-cover" frameClassName="absolute inset-0" />
          </div>
          <Float className="absolute top-8 -left-3 rounded-3xl bg-white p-4 font-nunito shadow-lg md:-left-8">
            <p className="text-xs font-bold text-[#0f3d3a]/55">Average wait</p>
            <p className="font-fraunces text-3xl font-semibold text-[#ff7a59]">12 min</p>
          </Float>
          <Float duration={5} className="absolute -right-2 bottom-10 rounded-3xl bg-[#0f3d3a] p-4 font-nunito text-white shadow-lg">
            <p className="text-xs font-bold text-white/60">Families cared for</p>
            <p className="font-fraunces text-3xl font-semibold">6,800+</p>
          </Float>
        </Reveal>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section id="services" className="bg-white px-5 py-24 md:px-8">
      <div className="mx-auto max-w-6xl">
        <Reveal className="max-w-xl">
          <h2 className="font-fraunces text-5xl font-semibold text-[#0f3d3a]">Everything under one friendly roof</h2>
        </Reveal>
        <Stagger className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <StaggerItem key={s.t} as="article" className={`overflow-hidden rounded-[2rem] bg-[#f3fbfa] ${i === 0 ? "lg:row-span-2" : ""}`}>
              <div className={`relative overflow-hidden ${i === 0 ? "aspect-[4/5]" : "aspect-[16/9]"}`}>
                <Photo photo={s.ph} sizes="(min-width:1024px) 32vw, (min-width:640px) 48vw, 100vw" className="object-cover" frameClassName="absolute inset-0" />
              </div>
              <div className="flex gap-4 p-6 font-nunito">
                <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-[#ff7a59]/15 text-[#ff7a59]"><s.icon className="size-5" aria-hidden /></span>
                <div>
                  <h3 className="text-lg font-extrabold text-[#0f3d3a]">{s.t}</h3>
                  <p className="text-[#0f3d3a]/65">{s.d}</p>
                </div>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function Doctors() {
  const docs = [
    [p.team[0], "Dr. Arvind Rao", "MBBS, MD (General Medicine)", "Loves long chats about cricket and cholesterol."],
    [p.team[1], "Dr. Sneha Kulkarni", "MBBS, DCH (Paediatrics)", "Keeps a sticker drawer for brave little patients."],
    [p.team[2], "Dr. Imran Sheikh", "MBBS, DNB (Family Medicine)", "Runs our Saturday diabetes clinic."],
  ] as const;
  return (
    <section id="doctors" className="bg-[#f3fbfa] px-5 py-24 md:px-8">
      <div className="mx-auto max-w-6xl">
        <Reveal className="text-center"><h2 className="font-fraunces text-5xl font-semibold text-[#0f3d3a]">Meet your doctors</h2></Reveal>
        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {docs.map(([ph, n, q, fun], i) => (
            <Reveal key={n} delay={i * 0.1} className="rounded-[2rem] bg-white p-5 text-center font-nunito">
              <div className="relative mx-auto aspect-square w-40 overflow-hidden rounded-full border-4 border-[#ff7a59]/30">
                <Photo photo={ph} sizes="160px" className="object-cover" frameClassName="absolute inset-0" />
              </div>
              <h3 className="mt-5 font-fraunces text-2xl font-semibold text-[#0f3d3a]">{n}</h3>
              <p className="text-sm font-bold text-[#ff7a59]">{q}</p>
              <p className="mt-3 text-[#0f3d3a]/65">{fun}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Timings() {
  return (
    <section id="timings" className="bg-white px-5 py-24 md:px-8">
      <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-2">
        <Reveal>
          <h2 className="font-fraunces text-5xl font-semibold text-[#0f3d3a]">Timings &amp; FAQs</h2>
          <div className="mt-8 overflow-hidden rounded-[2rem] bg-[#0f3d3a] p-7 font-nunito text-white">
            <p className="flex items-center gap-2 font-extrabold"><Clock className="size-5 text-[#ff7a59]" aria-hidden /> Open 7 days</p>
            <dl className="mt-4 space-y-2 text-white/80">
              <div className="flex justify-between"><dt>Mon – Sat</dt><dd>8:00am – 9:00pm</dd></div>
              <div className="flex justify-between"><dt>Sunday</dt><dd>9:00am – 1:00pm</dd></div>
              <div className="flex justify-between"><dt>Lab collection</dt><dd>7:00am – 11:00am</dd></div>
            </dl>
            <p className="mt-6 flex items-start gap-2 text-sm text-white/70"><MapPin className="mt-0.5 size-4 shrink-0" aria-hidden /> 27th Main, Sector 2, HSR Layout, Bengaluru 560102</p>
          </div>
        </Reveal>
        <Accordion
          className="font-nunito"
          itemClassName="mb-3 rounded-3xl bg-[#f3fbfa] px-6"
          buttonClassName="py-5 text-left text-lg font-extrabold text-[#0f3d3a]"
          panelClassName="pb-5 text-[#0f3d3a]/70"
          defaultOpen={0}
          items={[
            { title: "Do I need an appointment?", content: "Walk-ins are welcome, but booked patients are seen first. Online slots open 7 days ahead." },
            { title: "What does a consultation cost?", content: "₹500 for adults, ₹400 for children. Follow-ups within 7 days are free." },
            { title: "Do you accept insurance?", content: "We're empanelled with most major insurers for lab tests and day procedures. Consultations are paid at the desk." },
            { title: "Can you visit at home?", content: "Yes — home visits for elderly patients within 5 km, ₹1,200 per visit. Call before 2pm for same-day." },
          ]}
        />
      </div>
    </section>
  );
}

function Appointment() {
  return (
    <section id="appointment" className="bg-[#ff7a59] px-5 py-24 md:px-8">
      <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
        <Reveal>
          <h2 className="font-fraunces text-5xl font-semibold text-white">Book a visit in under a minute</h2>
          <p className="mt-4 font-nunito text-lg text-white/90">We&apos;ll confirm your slot by SMS. Running late? Just reply and we&apos;ll shuffle things.</p>
          <div className="relative mt-8 hidden aspect-[16/10] overflow-hidden rounded-[2rem] md:block">
            <Photo photo={p.about} sizes="45vw" className="object-cover" frameClassName="absolute inset-0" />
          </div>
        </Reveal>
        <ContactForm
          className="rounded-[2rem] bg-white p-6 font-nunito md:p-8"
          fields={[
            { name: "name", label: "Patient name", type: "text", required: true, half: true },
            { name: "phone", label: "Phone", type: "tel", required: true, half: true },
            { name: "doctor", label: "Doctor", type: "select", options: ["Dr. Arvind Rao", "Dr. Sneha Kulkarni (children)", "Dr. Imran Sheikh", "First available"], required: true },
            { name: "date", label: "Date", type: "date", required: true, half: true },
            { name: "time", label: "Preferred time", type: "time", required: true, half: true },
            { name: "reason", label: "Reason for visit", type: "textarea", rows: 3 },
          ]}
          labelClassName="text-sm font-extrabold text-[#0f3d3a]"
          inputClassName="rounded-2xl border-2 border-[#0f3d3a]/10 bg-[#f3fbfa] px-4 py-3 text-[#0f3d3a] focus:border-[#ff7a59]"
          buttonClassName="w-full rounded-full bg-[#0f3d3a] py-4 font-extrabold text-white hover:bg-[#ff7a59]"
          submitLabel="Confirm appointment"
          successClassName="text-[#0f3d3a]"
          successTitle="See you soon! 🩺"
          successMessage="Your slot is held. We've sent the details by SMS."
        />
      </div>
    </section>
  );
}

function Visit() {
  const s = [
    ["Book or walk in", "Same-day slots open at 8 a.m. Walk-ins are welcome all day."],
    ["Quick check-in", "Show your appointment SMS. First visits take two minutes of forms."],
    ["See your doctor", "Unhurried 15-minute consults, never back-to-back rushes."],
    ["Follow-up on WhatsApp", "Prescription, reports and a check-in message the next day."],
  ];
  return (
    <section id="your-visit" className="bg-white px-5 py-24 font-nunito md:px-8">
      <div className="mx-auto max-w-6xl">
        <h2 className="font-fraunces text-5xl font-semibold text-[#0f3d3a]">Your visit, step by step</h2>
        <Stagger className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {s.map(([t, d], i) => (
            <StaggerItem key={t} className="rounded-[2rem] bg-[#f3fbfa] p-7">
              <span className="grid size-11 place-items-center rounded-full bg-[#ff7a59] font-fraunces text-lg font-semibold text-white">{i + 1}</span>
              <h3 className="mt-5 text-lg font-bold text-[#0f3d3a]">{t}</h3>
              <p className="mt-2 text-sm text-[#0f3d3a]/70">{d}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section id="faq" className="bg-[#f3fbfa] px-5 py-24 font-nunito md:px-8">
      <div className="mx-auto max-w-3xl">
        <h2 className="text-center font-fraunces text-5xl font-semibold text-[#0f3d3a]">Common questions</h2>
        <Reveal className="mt-10">
          <Accordion
            items={[
              { title: "Do you accept health insurance?", content: "We're empanelled with most major insurers for cashless OPD where your policy covers it. Bring your card and we'll check at the desk." },
              { title: "Can I get my blood test done here?", content: "Yes. Our in-house collection centre opens at 7:30 a.m., and most reports arrive on WhatsApp the same evening." },
              { title: "Do you do home visits?", content: "For elderly and bedridden patients within 5 km, on weekday afternoons. Call the front desk to arrange." },
            ]}
            itemClassName="mb-3 rounded-3xl bg-white"
            buttonClassName="px-6 py-5 text-lg font-bold text-[#0f3d3a]"
            panelClassName="px-6 pb-5 text-[#0f3d3a]/70"
          />
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#0f3d3a] px-5 py-10 font-nunito text-sm text-white/60 md:px-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 md:flex-row">
        <p className="font-fraunces text-xl text-white">CarePoint Family Clinic</p>
        <p>For emergencies call <a href="tel:108" className="font-bold text-[#ff7a59]">108</a></p>
        <p>© 2026 · HSR Layout, Bengaluru</p>
      </div>
    </footer>
  );
}

export default function Clinic01() {
  return (
    <div className="bg-[#f3fbfa]">
      <Header />
      <main>
        <Hero />
        <Services />
        <Doctors />
        <Timings />
        <Visit />
        <Faq />
        <Appointment />
      </main>
      <Footer />
    </div>
  );
}
