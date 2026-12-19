import { Gauge, Users, Zap, KeyRound } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Reveal, Stagger, StaggerItem } from "@/components/animations/Reveal";
import { ScrollZoom } from "@/components/animations/Motion";
import { getPhotos } from "@/lib/images";
import { Accordion } from "@/components/ui/Disclosure";

/* DriveLux — "Luxury Showroom": black stage, silver type, spotlight cones over the fleet, Syncopate + Manrope. */

const p = getPhotos("car-rental-01");
const links = [
  { label: "Fleet", href: "#fleet" },
  { label: "Experience", href: "#experience" },
  { label: "Membership", href: "#membership" },
  { label: "Reserve", href: "#reserve" },
];

const fleet = [
  { n: "Aston Martin DB11 Volante", cls: "Grand tourer", hp: "503 hp", seats: "2+2", pr: "₹1,45,000", ph: p.gallery[1] },
  { n: "Ferrari Roma", cls: "Coupé", hp: "612 hp", seats: "2+2", pr: "₹1,80,000", ph: p.s.luxury },
  { n: "BMW M8 Gran Coupé", cls: "Performance saloon", hp: "617 hp", seats: "4", pr: "₹95,000", ph: p.gallery[4] },
  { n: "Ford Explorer Platinum", cls: "Luxury SUV", hp: "400 hp", seats: "7", pr: "₹45,000", ph: p.s.suv },
];

function Header() {
  return (
    <header className="absolute inset-x-0 top-0 z-30 font-manrope">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-7 md:px-10">
        <a href="#top" className="font-syncopate text-xl font-bold tracking-[0.3em] text-[#f5f5f5]">DRIVELUX</a>
        <nav aria-label="Primary" className="hidden items-center gap-10 text-[11px] tracking-[0.35em] text-[#c9ccd1] uppercase md:flex">
          {links.slice(0, 3).map((l) => <a key={l.href} href={l.href} className="hover:text-white">{l.label}</a>)}
          <a href="#reserve" className="border border-[#c9ccd1]/60 px-6 py-3 text-white hover:bg-white hover:text-[#060606]">Reserve</a>
        </nav>
        <MobileMenu links={links} variant="fullscreen" buttonClassName="text-[#f5f5f5]" panelClassName="bg-[#060606] text-[#f5f5f5]" linkClassName="font-syncopate text-2xl tracking-[0.2em]" />
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative isolate flex min-h-[100svh] items-center overflow-hidden bg-[#060606] px-5 md:px-10">
      <ScrollZoom from={1.15} to={1} className="absolute inset-0 -z-20">
        <Photo photo={p.hero} priority sizes="100vw" className="object-cover opacity-55" frameClassName="absolute inset-0" />
      </ScrollZoom>
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_50%_60%_at_50%_0%,rgba(255,255,255,0.18),transparent),linear-gradient(to_top,#060606,transparent_60%)]" aria-hidden />
      <div className="mx-auto w-full max-w-7xl text-center">
        <Reveal variant="blur">
          <p className="font-manrope text-[11px] tracking-[0.5em] text-[#c9ccd1] uppercase">Luxury &amp; exotic rentals · Mumbai · Delhi · Goa</p>
          <h1 className="mx-auto mt-6 max-w-5xl bg-gradient-to-b from-white to-[#8d9096] bg-clip-text font-syncopate text-[clamp(2.2rem,6vw,5.5rem)] leading-[1.05] font-bold text-transparent uppercase">
            Drive the car you&apos;ve only dreamed about
          </h1>
          <div className="mt-12 flex flex-wrap justify-center gap-4 font-manrope text-xs tracking-[0.3em] uppercase">
            <a href="#fleet" className="bg-[#f5f5f5] px-9 py-4 font-bold text-[#060606] hover:bg-[#c9ccd1]">View the fleet</a>
            <a href="#reserve" className="border border-[#c9ccd1]/50 px-9 py-4 text-[#f5f5f5] hover:border-white">Private viewing</a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Fleet() {
  return (
    <section id="fleet" className="bg-[#060606] px-5 py-24 md:px-10">
      <div className="mx-auto max-w-7xl">
        <Reveal className="flex flex-wrap items-end justify-between gap-6 border-b border-[#c9ccd1]/20 pb-8">
          <h2 className="font-syncopate text-3xl font-bold tracking-[0.15em] text-[#f5f5f5] uppercase md:text-5xl">The showroom</h2>
          <p className="font-manrope text-sm text-[#c9ccd1]/70">Per-day rates · 250 km included · Delivered to your door</p>
        </Reveal>
        <Stagger className="mt-14 grid gap-px bg-[#c9ccd1]/15 md:grid-cols-2">
          {fleet.map((c) => (
            <StaggerItem key={c.n} as="article" className="group relative bg-[#060606] p-6 md:p-10">
              <div className="pointer-events-none absolute inset-x-10 top-0 h-48 bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.14),transparent_70%)] opacity-0 transition duration-700 group-hover:opacity-100" aria-hidden />
              <div className="relative aspect-[16/10] overflow-hidden">
                <Photo photo={c.ph} sizes="(min-width:768px) 45vw, 100vw" className="object-cover transition duration-700 group-hover:scale-105" frameClassName="absolute inset-0" />
              </div>
              <p className="mt-6 font-manrope text-[11px] tracking-[0.35em] text-[#c9ccd1]/60 uppercase">{c.cls}</p>
              <h3 className="mt-2 font-syncopate text-lg font-bold tracking-wider text-[#f5f5f5] uppercase">{c.n}</h3>
              <div className="mt-5 flex flex-wrap items-center justify-between gap-4 font-manrope text-sm text-[#c9ccd1]">
                <span className="flex gap-5">
                  <span className="flex items-center gap-1.5"><Gauge className="size-4" aria-hidden />{c.hp}</span>
                  <span className="flex items-center gap-1.5"><Users className="size-4" aria-hidden />{c.seats}</span>
                </span>
                <span className="text-lg font-bold text-white">{c.pr}<span className="text-xs font-normal text-[#c9ccd1]/60"> /day</span></span>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function Experience() {
  const steps = [
    [KeyRound, "Delivered, not collected", "A DriveLux concierge brings the car to your home, hotel or hangar, fully detailed."],
    [Zap, "Instant approval", "Verified members are approved in minutes — no paperwork at handover."],
    [Gauge, "Track-day add-on", "Book a lapping session at the Buddh circuit with an instructor."],
  ] as const;
  return (
    <section id="experience" className="bg-[#0e0e0f] px-5 py-24 md:px-10">
      <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">
        <Reveal variant="clip" className="relative aspect-[4/5] overflow-hidden">
          <Photo photo={p.s.interior} sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" frameClassName="absolute inset-0" />
        </Reveal>
        <div>
          <Reveal><h2 className="font-syncopate text-3xl font-bold tracking-[0.12em] text-[#f5f5f5] uppercase md:text-4xl">White-glove from key to kerb</h2></Reveal>
          <div className="mt-12 space-y-10">
            {steps.map(([Icon, t, d], i) => (
              <Reveal key={t} delay={i * 0.1} className="flex gap-6">
                <Icon className="mt-1 size-6 shrink-0 text-[#c9ccd1]" aria-hidden />
                <div>
                  <h3 className="font-manrope text-lg font-bold text-white">{t}</h3>
                  <p className="mt-1 font-manrope text-[#c9ccd1]/70">{d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Membership() {
  const tiers = [
    ["Silver", "₹0", "Pay per rental", ["Standard fleet", "48-hour booking", "Mumbai only"]],
    ["Platinum", "₹1,20,000/yr", "Most chosen", ["Full fleet incl. Ferrari", "Same-day delivery", "All three cities", "2 track days"]],
    ["Black", "By invitation", "Concierge", ["Guaranteed availability", "Airport tarmac handover", "International partners"]],
  ] as const;
  return (
    <section id="membership" className="bg-[#060606] px-5 py-24 md:px-10">
      <div className="mx-auto max-w-6xl">
        <Reveal className="text-center"><h2 className="font-syncopate text-3xl font-bold tracking-[0.15em] text-[#f5f5f5] uppercase md:text-4xl">Membership</h2></Reveal>
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {tiers.map(([n, pr, tag, feats], i) => (
            <Reveal key={n} delay={i * 0.1} className={`border p-8 font-manrope ${i === 1 ? "border-white bg-gradient-to-b from-[#1a1a1c] to-[#060606]" : "border-[#c9ccd1]/20"}`}>
              <p className="text-[11px] tracking-[0.35em] text-[#c9ccd1]/60 uppercase">{tag}</p>
              <h3 className="mt-3 font-syncopate text-2xl font-bold tracking-widest text-white uppercase">{n}</h3>
              <p className="mt-2 text-xl text-[#c9ccd1]">{pr}</p>
              <ul className="mt-8 space-y-3 text-sm text-[#c9ccd1]/80">
                {feats.map((f) => <li key={f} className="border-b border-[#c9ccd1]/10 pb-3">{f}</li>)}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Reserve() {
  return (
    <section id="reserve" className="relative isolate overflow-hidden bg-[#060606] px-5 py-24 md:px-10">
      <Photo photo={p.about} sizes="100vw" className="object-cover opacity-25" frameClassName="absolute inset-0 -z-10" />
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2">
        <Reveal>
          <h2 className="font-syncopate text-3xl font-bold tracking-[0.12em] text-white uppercase md:text-5xl">Reserve or book a private viewing</h2>
          <p className="mt-6 font-manrope text-[#c9ccd1]/80">Showroom: Worli Sea Face, Mumbai — by appointment.<br />Requires a valid licence held for 3+ years and a refundable security deposit.</p>
        </Reveal>
        <ContactForm
          className="border border-[#c9ccd1]/20 bg-[#060606]/85 p-6 font-manrope backdrop-blur md:p-8"
          fields={[
            { name: "name", label: "Full name", type: "text", required: true, half: true },
            { name: "phone", label: "Phone", type: "tel", required: true, half: true },
            { name: "car", label: "Car", type: "select", options: fleet.map((f) => f.n), required: true },
            { name: "from", label: "From", type: "date", required: true, half: true },
            { name: "to", label: "To", type: "date", required: true, half: true },
          ]}
          labelClassName="text-[11px] tracking-[0.3em] text-[#c9ccd1]/70 uppercase"
          inputClassName="border-0 border-b border-[#c9ccd1]/30 bg-transparent px-0 py-3 text-white focus:border-white [&_option]:text-black"
          buttonClassName="w-full bg-[#f5f5f5] py-4 text-xs font-bold tracking-[0.35em] text-[#060606] uppercase hover:bg-[#c9ccd1]"
          submitLabel="Request reservation"
          successClassName="text-white"
          successTitle="Request received"
          successMessage="Your DriveLux concierge will call within 30 minutes."
        />
      </div>
    </section>
  );
}

function Included() {
  const i = [
    ["Doorstep delivery", "Delivered detailed and fuelled to your home, hotel or airport gate."],
    ["Comprehensive cover", "Zero-depreciation insurance with a ₹25,000 maximum liability."],
    ["24/7 concierge", "One number for route plans, restaurant bookings and roadside help."],
    ["Unlimited kilometres", "On every rental of three days or more within the state."],
  ];
  return (
    <section id="included" className="bg-[#0e0e0f] px-5 py-24 font-manrope md:px-10">
      <div className="mx-auto max-w-7xl">
        <h2 className="font-syncopate text-3xl font-bold tracking-[0.15em] text-[#f5f5f5] uppercase md:text-5xl">Always included</h2>
        <div className="mt-14 grid gap-px overflow-hidden rounded-2xl bg-[#c9ccd1]/15 sm:grid-cols-2 lg:grid-cols-4">
          {i.map(([t, d], n) => (
            <Reveal key={t} variant="fade" delay={n * 0.08} className="bg-[#060606] p-8">
              <p className="font-syncopate text-xs tracking-[0.3em] text-[#8d9096]">0{n + 1}</p>
              <h3 className="mt-4 bg-gradient-to-r from-[#f5f5f5] to-[#8d9096] bg-clip-text text-xl font-semibold text-transparent">{t}</h3>
              <p className="mt-3 text-sm text-[#c9ccd1]/70">{d}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section id="faq" className="bg-[#060606] px-5 py-24 font-manrope md:px-10">
      <div className="mx-auto max-w-4xl">
        <h2 className="font-syncopate text-3xl font-bold tracking-[0.15em] text-[#f5f5f5] uppercase md:text-5xl">Questions</h2>
        <Reveal className="mt-12">
          <Accordion
            items={[
              { title: "What do I need to rent?", content: "A valid driving licence held for at least three years, a government ID and a credit card for the security deposit. Minimum age is 25." },
              { title: "How much is the security deposit?", content: "From ₹1 lakh to ₹3 lakh depending on the car, held on your card and released within 48 hours of return." },
              { title: "Can I add a second driver?", content: "Yes, free of charge, as long as they meet the same licence and age requirements." },
            ]}
            itemClassName="border-b border-[#c9ccd1]/20"
            buttonClassName="py-5 text-lg text-[#f5f5f5]"
            panelClassName="pb-5 text-[#c9ccd1]/70"
          />
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-[#c9ccd1]/15 bg-[#060606] px-5 py-10 font-manrope text-[11px] tracking-[0.3em] text-[#c9ccd1]/50 uppercase md:px-10">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 md:flex-row">
        <p className="font-syncopate font-bold tracking-[0.3em] text-white">DRIVELUX</p>
        <a href="tel:+912266112200" className="hover:text-white">+91 22 6611 2200</a>
        <p>© 2026 DriveLux Mobility</p>
      </div>
    </footer>
  );
}

export default function CarRental01() {
  return (
    <div className="bg-[#060606]">
      <Header />
      <main>
        <Hero />
        <Fleet />
        <Experience />
        <Membership />
        <Included />
        <Faq />
        <Reserve />
      </main>
      <Footer />
    </div>
  );
}
