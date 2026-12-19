import { CalendarCheck, Smartphone, Wrench, Snowflake, Droplets, Bug, Sparkles, Zap } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Accordion } from "@/components/ui/Disclosure";
import { Reveal, Stagger, StaggerItem } from "@/components/animations/Reveal";
import { Float } from "@/components/animations/Motion";
import { PlanPicker } from "@/templates/widgets";
import { getPhotos } from "@/lib/images";

/* TotalHome Care — "Subscription Plans": indigo, peach, app-style cards, billing toggle. Plus Jakarta Sans. */

const p = getPhotos("home-service-10");
const links = [
  { label: "What's covered", href: "#covered" },
  { label: "Plans", href: "#plans" },
  { label: "FAQ", href: "#faq" },
  { label: "Join", href: "#join" },
];

function Header() {
  return (
    <header className="sticky top-0 z-30 bg-[#f6f5ff]/85 font-jakarta backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-10">
        <a href="#top" className="flex items-center gap-2 text-xl font-extrabold text-[#1b1846]">
          <span className="grid size-9 place-items-center rounded-xl bg-[#4f46e5] text-white">T</span> TotalHome
        </a>
        <nav aria-label="Primary" className="hidden items-center gap-7 text-sm font-semibold text-[#1b1846]/70 md:flex">
          {links.slice(0, 3).map((l) => <a key={l.href} href={l.href} className="hover:text-[#4f46e5]">{l.label}</a>)}
          <a href="#plans" className="rounded-full bg-[#4f46e5] px-5 py-2.5 text-white hover:bg-[#1b1846]">See plans</a>
        </nav>
        <MobileMenu links={links} variant="sheet" buttonClassName="text-[#1b1846]" panelClassName="rounded-t-[2rem] bg-white text-[#1b1846]" linkClassName="text-2xl font-bold" />
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-[#f6f5ff] px-5 pt-12 pb-24 md:px-10">
      <div className="absolute top-20 -right-32 size-96 rounded-full bg-[#ffb48a]/30 blur-3xl" aria-hidden />
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
        <Reveal>
          <span className="inline-block rounded-full bg-[#ffb48a]/40 px-4 py-1.5 font-jakarta text-sm font-bold text-[#1b1846]">One plan. Every home chore covered.</span>
          <h1 className="mt-6 font-jakarta text-[clamp(2.8rem,6vw,5.2rem)] leading-[1.02] font-extrabold tracking-tight text-[#1b1846]">Home maintenance, on <span className="text-[#4f46e5]">autopilot.</span></h1>
          <p className="mt-6 max-w-lg font-jakarta text-lg text-[#1b1846]/65">AC servicing, plumbing, electrical, pest control and deep cleans — scheduled for you, done by vetted pros, for one monthly fee.</p>
          <div className="mt-8 flex flex-wrap gap-3 font-jakarta font-bold">
            <a href="#plans" className="rounded-full bg-[#4f46e5] px-7 py-4 text-white hover:bg-[#1b1846]">Pick a plan</a>
            <a href="#covered" className="rounded-full bg-white px-7 py-4 text-[#1b1846] shadow-sm hover:shadow-md">What&apos;s covered?</a>
          </div>
        </Reveal>
        <Reveal variant="scale" className="relative">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem]">
            <Photo photo={p.hero} priority sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" frameClassName="absolute inset-0" />
          </div>
          <Float className="absolute -bottom-8 left-4 w-64 rounded-3xl bg-white p-4 font-jakarta shadow-[0_20px_50px_rgba(27,24,70,0.18)]">
            <p className="flex items-center gap-2 text-xs font-bold text-[#4f46e5]"><CalendarCheck className="size-4" aria-hidden /> Next visit · Sat 10am</p>
            <p className="mt-1 font-bold text-[#1b1846]">AC service (2 units)</p>
            <p className="text-xs text-[#1b1846]/55">Technician: Rahul · ★ 4.9</p>
          </Float>
          <Float duration={5} className="absolute -top-4 -right-2 rounded-2xl bg-[#1b1846] px-4 py-3 font-jakarta text-white shadow-lg">
            <p className="text-xs text-white/60">Saved this year</p>
            <p className="text-xl font-extrabold text-[#ffb48a]">₹14,200</p>
          </Float>
        </Reveal>
      </div>
    </section>
  );
}

function Covered() {
  const c = [
    [Snowflake, "AC servicing", p.s.hvac],
    [Droplets, "Plumbing", p.gallery[3]],
    [Zap, "Electrical", p.tall],
    [Bug, "Pest control", p.gallery[0]],
    [Sparkles, "Deep cleaning", p.s.cleaning],
    [Wrench, "Carpentry", p.s.renovation],
  ] as const;
  return (
    <section id="covered" className="bg-white px-5 py-24 md:px-10">
      <div className="mx-auto max-w-7xl">
        <Reveal className="text-center">
          <h2 className="font-jakarta text-4xl font-extrabold text-[#1b1846] md:text-5xl">Everything your home needs</h2>
          <p className="mt-3 font-jakarta text-[#1b1846]/60">Book from the app; we remind you before anything is due.</p>
        </Reveal>
        <Stagger className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-3">
          {c.map(([Icon, t, ph]) => (
            <StaggerItem key={t} as="article" className="group relative aspect-[4/3] overflow-hidden rounded-3xl">
              <Photo photo={ph} sizes="(min-width:768px) 32vw, 48vw" className="object-cover transition duration-500 group-hover:scale-105" frameClassName="absolute inset-0" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1b1846]/85 to-transparent" />
              <div className="absolute bottom-0 left-0 flex items-center gap-3 p-5 font-jakarta">
                <span className="grid size-10 place-items-center rounded-xl bg-white text-[#4f46e5]"><Icon className="size-5" aria-hidden /></span>
                <h3 className="text-lg font-bold text-white">{t}</h3>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function Plans() {
  return (
    <section id="plans" className="bg-[#f6f5ff] px-5 py-24 md:px-10">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mb-10 text-center">
          <h2 className="font-jakarta text-4xl font-extrabold text-[#1b1846] md:text-5xl">Simple plans</h2>
          <p className="mt-3 font-jakarta text-[#1b1846]/60">Parts at cost price. Pause or switch plans anytime.</p>
        </Reveal>
        <PlanPicker />
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section id="faq" className="bg-white px-5 py-24 md:px-10">
      <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-[1fr_1.4fr]">
        <Reveal>
          <h2 className="font-jakarta text-4xl font-extrabold text-[#1b1846]">Questions?</h2>
          <div className="mt-8 flex items-center gap-4 rounded-3xl bg-[#f6f5ff] p-5 font-jakarta">
            <Smartphone className="size-8 text-[#4f46e5]" aria-hidden />
            <p className="text-sm text-[#1b1846]/70">Chat with a home manager in the app, 8am – 10pm daily.</p>
          </div>
        </Reveal>
        <Accordion
          className="font-jakarta"
          itemClassName="mb-3 rounded-2xl bg-[#f6f5ff] px-5"
          buttonClassName="py-5 text-left font-bold text-[#1b1846]"
          panelClassName="pb-5 text-[#1b1846]/65"
          defaultOpen={0}
          items={[
            { title: "Is there a lock-in?", content: "Monthly plans have no lock-in. Yearly plans can be cancelled with a pro-rata refund after 3 months." },
            { title: "What if something breaks between visits?", content: "Raise a request in the app — callouts are included on every plan, with response times by plan." },
            { title: "Are parts and materials included?", content: "Consumables like gas top-ups and pest chemicals are included. Replacement parts are billed at cost, with the invoice shown." },
            { title: "Which cities?", content: "Bengaluru, Pune and Hyderabad today; Chennai from August 2026." },
          ]}
        />
      </div>
    </section>
  );
}

function Join() {
  return (
    <section id="join" className="bg-[#1b1846] px-5 py-24 md:px-10">
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2">
        <Reveal>
          <h2 className="font-jakarta text-4xl font-extrabold text-white md:text-5xl">Start with a free home check</h2>
          <p className="mt-4 font-jakarta text-white/65">A technician inspects your AC, plumbing and wiring, then recommends the right plan. No obligation.</p>
          <div className="relative mt-8 aspect-[16/10] overflow-hidden rounded-[2rem]"><Photo photo={p.about} sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" frameClassName="absolute inset-0" /></div>
        </Reveal>
        <ContactForm
          className="rounded-[2rem] bg-white p-6 font-jakarta md:p-8"
          fields={[
            { name: "name", label: "Name", type: "text", required: true, half: true },
            { name: "phone", label: "Phone", type: "tel", required: true, half: true },
            { name: "city", label: "City", type: "select", options: ["Bengaluru", "Pune", "Hyderabad"], required: true, half: true },
            { name: "home", label: "Home type", type: "select", options: ["Apartment", "Independent house", "Villa"], required: true, half: true },
            { name: "plan", label: "Interested in", type: "select", options: ["Essentials", "Complete", "Villa", "Not sure yet"] },
          ]}
          labelClassName="text-sm font-bold text-[#1b1846]"
          inputClassName="rounded-2xl border-2 border-[#1b1846]/10 bg-[#f6f5ff] px-4 py-3 text-[#1b1846] focus:border-[#4f46e5]"
          buttonClassName="w-full rounded-full bg-[#4f46e5] py-4 font-bold text-white hover:bg-[#1b1846]"
          submitLabel="Book free home check"
          successClassName="text-[#1b1846]"
          successTitle="You're on the list 🏡"
          successMessage="We'll call within a day to schedule your free home check."
        />
      </div>
    </section>
  );
}

function AppSteps() {
  const s = [
    ["Pick a plan", "Choose Basic, Plus or Complete, monthly or yearly."],
    ["Free home check", "A technician inspects plumbing, electrics and appliances."],
    ["Book in a tap", "Repairs and routine visits from the app, usually within 24 hours."],
    ["Track everything", "Service history, invoices and reminders in one place."],
  ];
  return (
    <section id="app-steps" className="bg-white px-5 py-24 font-jakarta md:px-10">
      <div className="mx-auto max-w-6xl">
        <h2 className="font-jakarta text-4xl font-extrabold text-[#1b1846] md:text-5xl">How membership works</h2>
        <Stagger className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {s.map(([t, d], i) => (
            <StaggerItem key={t} className="rounded-3xl bg-[#f6f5ff] p-6">
              <span className="grid size-10 place-items-center rounded-xl bg-[#4f46e5] font-bold text-white">{i + 1}</span>
              <h3 className="mt-4 text-lg font-bold text-[#1b1846]">{t}</h3>
              <p className="mt-2 text-sm text-[#1b1846]/70">{d}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function Members() {
  const q = [
    ["Our geyser, AC and washing machine are all covered. One app, no more searching for a repairman.", "Ananya · Plus member"],
    ["They noticed a loose earthing wire during the home check. That alone was worth the year.", "Vivek · Complete member"],
  ];
  return (
    <section id="members" className="bg-[#f6f5ff] px-5 py-24 font-jakarta md:px-10">
      <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-2">
        {q.map(([t, n], i) => (
          <Reveal key={n} variant="up" delay={i * 0.1} className="rounded-3xl bg-white p-8 shadow-[0_20px_60px_-30px_#4f46e5]">
            <p className="text-xl font-semibold text-[#1b1846]">&ldquo;{t}&rdquo;</p>
            <p className="mt-5 text-sm font-semibold text-[#4f46e5]">{n}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#1b1846] px-5 pb-10 font-jakarta text-sm text-white/55 md:px-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 border-t border-white/10 pt-8 md:flex-row">
        <p className="font-extrabold text-white">TotalHome Care</p>
        <a href="mailto:care@totalhome.in" className="hover:text-white">care@totalhome.in</a>
        <p>© 2026 TotalHome Services Pvt. Ltd.</p>
      </div>
    </footer>
  );
}

export default function HomeService10() {
  return (
    <div className="bg-[#f6f5ff]">
      <Header />
      <main>
        <Hero />
        <Covered />
        <Plans />
        <AppSteps />
        <Members />
        <Faq />
        <Join />
      </main>
      <Footer />
    </div>
  );
}
