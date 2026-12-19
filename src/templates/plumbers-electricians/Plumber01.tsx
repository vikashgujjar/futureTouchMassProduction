import { BadgeCheck, Clock, Droplets, Flame, MapPin, Phone, ShowerHead, Star, Wrench, Zap } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Reveal, Stagger, StaggerItem } from "@/components/animations/Reveal";
import { CountUp } from "@/components/animations/Motion";
import { getPhotos } from "@/lib/images";
import { Accordion } from "@/components/ui/Disclosure";

/* FlowRight Plumbing — "Emergency Bold": navy & safety yellow, call-first conversion layout. */

const p = getPhotos("plumber-01");
const PHONE = "1800 209 4455";
const links = [
  { label: "Services", href: "#services" },
  { label: "How it works", href: "#how" },
  { label: "Areas", href: "#areas" },
  { label: "Reviews", href: "#reviews" },
];

const services = [
  { icon: Droplets, t: "Leak detection & repair", d: "Thermal imaging finds hidden leaks without breaking tiles.", photo: p.s.pipes },
  { icon: ShowerHead, t: "Bathroom fittings", d: "Mixers, showers, WCs and concealed cisterns installed right.", photo: p.s.bath },
  { icon: Wrench, t: "Blocked drains", d: "High-pressure jetting clears kitchen and sewer lines in one visit.", photo: p.s.fixtures },
  { icon: Flame, t: "Geysers & water heaters", d: "Repairs, replacements and solar heater servicing.", photo: p.gallery[0] },
  { icon: Zap, t: "Water pumps & tanks", d: "Pressure pumps, overhead tanks and float valves.", photo: p.gallery[1] },
  { icon: BadgeCheck, t: "Annual maintenance", d: "Two check-ups a year and priority emergency response.", photo: p.gallery[2] },
];

function Header() {
  return (
    <header className="sticky top-0 z-40 font-archivo">
      <a href={`tel:${PHONE.replace(/\s/g, "")}`} className="flex items-center justify-center gap-2 bg-[#ffcc00] px-4 py-2 text-sm font-bold text-[#0d1b2e]">
        <span className="relative flex size-2.5">
          <span className="absolute inline-flex size-full animate-ping rounded-full bg-red-600 opacity-75" />
          <span className="relative inline-flex size-2.5 rounded-full bg-red-600" />
        </span>
        24/7 EMERGENCY? CALL {PHONE} — plumber at your door in under 60 minutes
      </a>
      <div className="border-b border-[#0d1b2e]/10 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
          <a href="#top" className="flex items-center gap-2 font-archivo-black text-xl text-[#0d1b2e]">
            <span className="grid size-9 place-items-center rounded-lg bg-[#0d1b2e] text-[#ffcc00]">
              <Droplets className="size-5" aria-hidden />
            </span>
            FLOWRIGHT
          </a>
          <nav aria-label="Primary" className="hidden gap-8 text-sm font-semibold text-[#0d1b2e] lg:flex">
            {links.map((l) => (
              <a key={l.href} href={l.href} className="hover:text-[#b38f00]">
                {l.label}
              </a>
            ))}
          </nav>
          <a href="#quote" className="hidden rounded-lg bg-[#0d1b2e] px-5 py-3 text-sm font-bold text-white hover:bg-[#ffcc00] hover:text-[#0d1b2e] lg:inline-block">
            Get a free quote
          </a>
          <MobileMenu
            links={[...links, { label: "Get a free quote", href: "#quote" }]}
            variant="drawer"
            buttonClassName="text-[#0d1b2e]"
            panelClassName="bg-[#0d1b2e] text-white"
            linkClassName="font-archivo-black text-2xl uppercase"
            footer={<a href={`tel:${PHONE.replace(/\s/g, "")}`} className="block rounded-lg bg-[#ffcc00] px-5 py-4 text-center font-bold text-[#0d1b2e]">Call {PHONE}</a>}
          />
        </div>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-[#0d1b2e] font-archivo text-white">
      <Photo photo={p.hero} priority sizes="100vw" frameClassName="absolute inset-0" className="opacity-30" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#0d1b2e] via-[#0d1b2e]/90 to-[#0d1b2e]/40" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 lg:grid-cols-12 lg:py-24">
        <Reveal variant="left" className="lg:col-span-7">
          <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm">
            <Clock className="size-4 text-[#ffcc00]" aria-hidden /> Avg. arrival time today: <strong className="text-[#ffcc00]">38 min</strong>
          </p>
          <h1 className="mt-6 font-archivo-black text-[clamp(2.8rem,6.5vw,5.8rem)] leading-[0.92] uppercase">
            Burst pipe?
            <br />
            <span className="text-[#ffcc00]">We&apos;re already</span>
            <br />
            on the way.
          </h1>
          <p className="mt-6 max-w-xl text-lg text-white/75">
            Licensed plumbers across Pune and PCMC, day or night. Fixed call-out fee, upfront quotes, and a 12-month
            workmanship guarantee on every job.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={`tel:${PHONE.replace(/\s/g, "")}`} className="inline-flex items-center gap-2 rounded-lg bg-[#ffcc00] px-7 py-4 font-archivo-black text-[#0d1b2e] uppercase transition hover:scale-[1.03]">
              <Phone className="size-5" aria-hidden /> Call now
            </a>
            <a href="#quote" className="rounded-lg border-2 border-white/40 px-7 py-4 font-bold uppercase hover:border-[#ffcc00] hover:text-[#ffcc00]">
              Book online
            </a>
          </div>
        </Reveal>
        <Reveal variant="right" delay={0.15} className="lg:col-span-5">
          <div id="quote" className="rounded-2xl border-4 border-[#ffcc00] bg-white p-6 text-[#0d1b2e] shadow-2xl md:p-8">
            <p className="font-archivo-black text-2xl uppercase">Free quote in 2 minutes</p>
            <p className="mt-1 text-sm text-[#0d1b2e]/60">We call back within 10 minutes, 24/7.</p>
            <ContactForm
              className="mt-6"
              fields={[
                { name: "name", label: "Name", type: "text", required: true, half: true },
                { name: "phone", label: "Mobile", type: "tel", required: true, half: true },
                { name: "issue", label: "What's the problem?", type: "select", options: services.map((s) => s.t), required: true },
                { name: "pincode", label: "Pincode", type: "text", required: true },
              ]}
              labelClassName="text-sm font-semibold"
              inputClassName="rounded-lg border-2 border-[#0d1b2e]/15 px-4 py-3 focus:border-[#0d1b2e]"
              buttonClassName="w-full rounded-lg bg-[#0d1b2e] px-6 py-4 font-archivo-black text-[#ffcc00] uppercase hover:bg-[#13294a]"
              submitLabel="Get my quote"
              successTitle="Help is on the way."
              successMessage="A FlowRight dispatcher will call you within 10 minutes."
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Trust() {
  const stats = [
    { n: 12400, s: "+", l: "Jobs completed" },
    { n: 4.9, s: "★", l: "Google rating" },
    { n: 38, s: " min", l: "Avg. arrival" },
    { n: 12, s: " mo", l: "Workmanship guarantee" },
  ];
  return (
    <section className="border-b border-[#0d1b2e]/10 bg-white font-archivo">
      <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-[#0d1b2e]/10 md:grid-cols-4">
        {stats.map((s) => (
          <div key={s.l} className="px-5 py-8 text-center">
            <CountUp to={s.n} suffix={s.s} className="font-archivo-black text-4xl text-[#0d1b2e]" />
            <p className="mt-1 text-sm text-[#0d1b2e]/60">{s.l}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Services() {
  return (
    <section id="services" className="bg-[#f4f6f9] px-5 py-24 font-archivo">
      <div className="mx-auto max-w-7xl">
        <Reveal className="mb-12 max-w-2xl">
          <p className="font-bold text-[#b38f00] uppercase">What we fix</p>
          <h2 className="mt-2 font-archivo-black text-4xl text-[#0d1b2e] uppercase md:text-5xl">Every plumbing job, one call</h2>
        </Reveal>
        <Stagger className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <StaggerItem key={s.t} className="group overflow-hidden rounded-2xl bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
              <Photo photo={s.photo} sizes="(min-width:1024px) 33vw, 50vw" frameClassName="aspect-[16/10]" className="transition duration-700 group-hover:scale-105" />
              <div className="p-6">
                <s.icon className="size-7 text-[#0d1b2e]" aria-hidden />
                <h3 className="mt-4 font-archivo-black text-xl text-[#0d1b2e] uppercase">{s.t}</h3>
                <p className="mt-2 text-[#0d1b2e]/65">{s.d}</p>
                <a href="#quote" className="mt-4 inline-block font-bold text-[#0d1b2e] underline decoration-[#ffcc00] decoration-4 underline-offset-4">
                  Book this →
                </a>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function How() {
  const steps = [
    ["Call or book", "Tell us the problem. We confirm a fixed ₹349 call-out fee upfront."],
    ["We arrive fast", "A uniformed, background-verified plumber arrives with a fully stocked van."],
    ["Fixed, guaranteed", "Approve the quote before work starts. 12-month guarantee on everything."],
  ];
  return (
    <section id="how" className="bg-[#0d1b2e] px-5 py-24 font-archivo text-white">
      <div className="mx-auto max-w-7xl">
        <h2 className="font-archivo-black text-4xl uppercase md:text-5xl">How it works</h2>
        <div className="mt-12 grid gap-px bg-white/10 md:grid-cols-3">
          {steps.map(([t, d], i) => (
            <Reveal key={t} delay={i * 0.12} className="bg-[#0d1b2e] p-8">
              <span className="font-archivo-black text-7xl text-[#ffcc00]">0{i + 1}</span>
              <h3 className="mt-4 font-archivo-black text-2xl uppercase">{t}</h3>
              <p className="mt-2 text-white/70">{d}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Areas() {
  const areas = ["Kothrud", "Baner", "Aundh", "Wakad", "Hinjewadi", "Viman Nagar", "Kharadi", "Hadapsar", "Koregaon Park", "Camp", "Pimpri", "Chinchwad", "Magarpatta", "Bavdhan", "Wagholi", "Sinhagad Road"];
  return (
    <section id="areas" className="bg-white px-5 py-24 font-archivo">
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
        <Reveal>
          <h2 className="font-archivo-black text-4xl text-[#0d1b2e] uppercase md:text-5xl">Serving all of Pune & PCMC</h2>
          <p className="mt-4 text-[#0d1b2e]/70">Eleven vans on the road at all times, positioned so no neighbourhood is more than 45 minutes away.</p>
          <ul className="mt-8 flex flex-wrap gap-2">
            {areas.map((a) => (
              <li key={a} className="inline-flex items-center gap-1 rounded-full border border-[#0d1b2e]/15 px-3 py-1.5 text-sm text-[#0d1b2e]">
                <MapPin className="size-3.5 text-[#b38f00]" aria-hidden /> {a}
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal variant="clip">
          <Photo photo={p.about} sizes="(min-width:1024px) 50vw, 100vw" frameClassName="aspect-[4/3] rounded-2xl" />
        </Reveal>
      </div>
    </section>
  );
}

function Reviews() {
  const r = [
    { n: "Aditya P., Baner", q: "Pipe burst at 2am. They were here by 2:40 and had it fixed before sunrise. Lifesavers." },
    { n: "Meenal K., Kothrud", q: "Transparent pricing, no upselling, and they cleaned up after themselves. Rare!" },
    { n: "Rohit S., Wakad", q: "Replaced our entire bathroom fitting in a day. Neat work and fair price." },
  ];
  return (
    <section id="reviews" className="bg-[#f4f6f9] px-5 py-24 font-archivo">
      <div className="mx-auto max-w-7xl">
        <h2 className="font-archivo-black text-4xl text-[#0d1b2e] uppercase">4.9 from 2,800+ reviews</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {r.map((x, i) => (
            <Reveal key={x.n} delay={i * 0.1} className="rounded-2xl bg-white p-7 shadow-sm">
              <div className="flex gap-0.5 text-[#ffcc00]" aria-label="5 stars">
                {Array.from({ length: 5 }).map((_, k) => (
                  <Star key={k} className="size-5 fill-current" aria-hidden />
                ))}
              </div>
              <p className="mt-4 text-lg text-[#0d1b2e]">“{x.q}”</p>
              <p className="mt-4 text-sm font-bold text-[#0d1b2e]/60">{x.n}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function CallBand() {
  return (
    <section className="bg-[#ffcc00] px-5 py-16 font-archivo text-[#0d1b2e]">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 text-center md:flex-row md:text-left">
        <p className="font-archivo-black text-3xl uppercase md:text-4xl">Water where it shouldn&apos;t be?</p>
        <a href={`tel:${PHONE.replace(/\s/g, "")}`} className="inline-flex items-center gap-3 rounded-xl bg-[#0d1b2e] px-8 py-5 font-archivo-black text-2xl text-[#ffcc00]">
          <Phone className="size-6" aria-hidden /> {PHONE}
        </a>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section id="faq" className="bg-white px-5 py-24 font-archivo">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1fr_1.5fr]">
        <Reveal>
          <p className="text-sm font-bold tracking-widest text-[#b38f00] uppercase">Straight answers</p>
          <h2 className="mt-2 font-archivo-black text-4xl text-[#0d1b2e] uppercase md:text-5xl">Before you call</h2>
          <p className="mt-4 max-w-sm text-[#0d1b2e]/70">Still unsure? Ring us. A real plumber picks up 24/7, not a call centre.</p>
        </Reveal>
        <Reveal delay={0.1}>
          <Accordion
            items={[
              { title: "How fast can you get here?", content: "Inside our core areas we average 42 minutes for emergencies. You get the plumber's name and a live ETA by SMS as soon as they're dispatched." },
              { title: "Is there a call-out fee?", content: "₹349 inspection, waived if you go ahead with the repair. Night and Sunday emergencies add a flat ₹500, quoted before we set off." },
              { title: "Do you guarantee your work?", content: "Every repair carries a 12-month labour guarantee. Parts carry the manufacturer's warranty, which we register for you." },
              { title: "Can you deal with my building society?", content: "Yes. We send photos, a written report and an itemised invoice that most societies and insurers accept as-is." },
            ]}
            itemClassName="mb-3 border-2 border-[#0d1b2e] bg-[#f4f6f9]"
            buttonClassName="px-5 py-4 font-archivo-black text-lg text-[#0d1b2e] uppercase"
            panelClassName="px-5 pb-5 text-[#0d1b2e]/75"
          />
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#0d1b2e] px-5 pt-16 pb-8 font-archivo text-white/70">
      <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-4">
        <div>
          <p className="font-archivo-black text-xl text-white">FLOWRIGHT</p>
          <p className="mt-3 text-sm">Licensed plumbing contractor · PMC Reg. No. PL/2014/0881</p>
        </div>
        <div className="text-sm">
          <p className="mb-3 font-bold text-white uppercase">Services</p>
          {services.slice(0, 4).map((s) => (
            <a key={s.t} href="#services" className="block py-1 hover:text-[#ffcc00]">
              {s.t}
            </a>
          ))}
        </div>
        <div className="text-sm">
          <p className="mb-3 font-bold text-white uppercase">Company</p>
          {links.map((l) => (
            <a key={l.href} href={l.href} className="block py-1 hover:text-[#ffcc00]">
              {l.label}
            </a>
          ))}
        </div>
        <div className="text-sm">
          <p className="mb-3 font-bold text-white uppercase">Contact</p>
          <a href={`tel:${PHONE.replace(/\s/g, "")}`} className="block py-1 font-bold text-[#ffcc00]">{PHONE}</a>
          <a href="mailto:help@flowright.in" className="block py-1 hover:text-[#ffcc00]">help@flowright.in</a>
          <p className="py-1">Office: Senapati Bapat Rd, Pune 411016</p>
        </div>
      </div>
      <p className="mx-auto mt-12 max-w-7xl border-t border-white/10 pt-6 text-xs">© 2026 FlowRight Plumbing Services Pvt. Ltd.</p>
    </footer>
  );
}

export default function Plumber01() {
  return (
    <div className="bg-white">
      <Header />
      <main>
        <Hero />
        <Trust />
        <Services />
        <How />
        <Areas />
        <Reviews />
        <Faq />
        <CallBand />
      </main>
      <Footer />
    </div>
  );
}
