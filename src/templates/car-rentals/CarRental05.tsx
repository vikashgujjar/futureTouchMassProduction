import type { ReactNode } from "react";
import { ArrowRight, ArrowUpRight, Luggage, PlaneLanding, PlaneTakeoff, Clock, Car } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Reveal, Stagger, StaggerItem } from "@/components/animations/Reveal";
import { Marquee } from "@/components/animations/Marquee";
import { getPhotos } from "@/lib/images";
import { Accordion } from "@/components/ui/Disclosure";

/* AirportGo — "Transit Signage": wayfinding yellow on black, arrow pictograms, departure-board rows. Barlow Condensed + Inter Tight. */

const p = getPhotos("car-rental-05");
const links = [
  { label: "Arrivals", href: "#arrivals" },
  { label: "Fares", href: "#fares" },
  { label: "Terminals", href: "#terminals" },
  { label: "Book", href: "#book" },
];

const board = [
  ["6E 2134", "Delhi", "08:45", "T1", "Driver at gate", "ok"],
  ["AI 671", "Mumbai", "09:10", "T2", "Landed · on time", "ok"],
  ["UK 815", "Bengaluru", "09:35", "T2", "Delayed 20m · tracking", "warn"],
  ["EK 504", "Dubai", "10:05", "T2", "Driver dispatched", "ok"],
  ["SG 8152", "Goa", "10:40", "T1", "Scheduled", "idle"],
];

function Sign({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <span className={`inline-flex items-center gap-2 bg-[#ffd000] px-3 py-1 font-barlow-condensed font-bold tracking-wide text-[#111111] uppercase ${className}`}>{children}</span>;
}

function Header() {
  return (
    <header className="sticky top-0 z-30 bg-[#111111] font-inter-tight">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3 md:px-10">
        <a href="#top" className="flex items-center gap-2">
          <span className="grid size-10 place-items-center bg-[#ffd000] text-[#111111]"><PlaneLanding className="size-6" aria-hidden /></span>
          <span className="font-barlow-condensed text-3xl font-bold tracking-wide text-white uppercase">AirportGo</span>
        </a>
        <nav aria-label="Primary" className="hidden items-center gap-1 font-barlow-condensed text-lg font-semibold tracking-wide uppercase md:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="flex items-center gap-1 px-4 py-2 text-white hover:bg-[#ffd000] hover:text-[#111111]">
              {l.label} <ArrowUpRight className="size-4" aria-hidden />
            </a>
          ))}
        </nav>
        <MobileMenu links={links} variant="dropdown" buttonClassName="text-[#ffd000]" panelClassName="bg-[#111111] text-white border-t-4 border-[#ffd000]" linkClassName="font-barlow-condensed text-4xl font-bold uppercase" />
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="bg-[#111111] px-5 pt-12 pb-20 md:px-10">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1.1fr_1fr]">
        <Reveal>
          <div className="flex flex-wrap gap-2">
            <Sign><PlaneLanding className="size-4" aria-hidden /> Arrivals</Sign>
            <Sign className="bg-white"><Car className="size-4" aria-hidden /> Cab pickup</Sign>
            <Sign className="bg-[#2b2b2b] text-white">Hyderabad · RGIA</Sign>
          </div>
          <h1 className="mt-8 font-barlow-condensed text-[clamp(4rem,10vw,8.5rem)] leading-[0.88] font-bold text-white uppercase">
            Your driver <span className="text-[#ffd000]">tracks your flight.</span> Not the other way round.
          </h1>
          <p className="mt-6 max-w-lg font-inter-tight text-lg text-white/65">Enter your flight number once. If you land early, late or at another terminal, your car is there anyway — 60 minutes free waiting.</p>
          <a href="#book" className="mt-8 inline-flex items-center gap-3 bg-[#ffd000] px-8 py-4 font-barlow-condensed text-2xl font-bold text-[#111111] uppercase hover:bg-white">
            Book a pickup <ArrowRight className="size-6" aria-hidden />
          </a>
        </Reveal>
        <Reveal variant="clip" className="relative min-h-[380px] overflow-hidden">
          <Photo photo={p.s.airport} priority sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" frameClassName="absolute inset-0" />
          <div className="absolute bottom-0 left-0 flex items-center gap-3 bg-[#ffd000] px-5 py-3 font-barlow-condensed text-2xl font-bold text-[#111111] uppercase">
            <PlaneLanding className="size-6" aria-hidden /> Exit → Gate 4 → Pickup bay B
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Strip() {
  return (
    <div className="bg-[#ffd000] py-2.5">
      <Marquee speed={35}>
        {["T1 Domestic", "T2 International", "60 min free waiting", "Fixed fares", "Child seats free", "24 × 7"].map((t) => (
          <span key={t} className="mx-8 flex items-center gap-8 font-barlow-condensed text-2xl font-bold text-[#111111] uppercase">{t} <ArrowRight className="size-5" aria-hidden /></span>
        ))}
      </Marquee>
    </div>
  );
}

function Arrivals() {
  return (
    <section id="arrivals" className="bg-[#1b1b1b] px-5 py-24 md:px-10">
      <div className="mx-auto max-w-6xl">
        <Reveal className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="font-barlow-condensed text-6xl font-bold text-white uppercase">Live arrivals</h2>
          <p className="flex items-center gap-2 font-inter-tight text-sm text-white/55"><Clock className="size-4" aria-hidden /> Sample board · how we track your flight</p>
        </Reveal>
        <div className="mt-10 overflow-x-auto bg-[#0a0a0a] p-3">
          <table className="w-full min-w-[640px] font-barlow-condensed text-xl text-white uppercase">
            <thead>
              <tr className="text-left text-sm tracking-widest text-[#ffd000]">
                <th className="px-3 py-2">Flight</th><th className="px-3">From</th><th className="px-3">Sched.</th><th className="px-3">Term.</th><th className="px-3">Your driver</th>
              </tr>
            </thead>
            <tbody>
              {board.map(([f, from, t, term, st, tone]) => (
                <tr key={f} className="border-t border-white/10">
                  <td className="px-3 py-3 font-bold text-[#ffd000]">{f}</td>
                  <td className="px-3">{from}</td>
                  <td className="px-3 tabular-nums">{t}</td>
                  <td className="px-3">{term}</td>
                  <td className={`px-3 ${tone === "warn" ? "text-[#ff8a3d]" : tone === "ok" ? "text-[#5de08b]" : "text-white/50"}`}>{st}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

function Fares() {
  const fares = [
    ["Sedan", "Dzire · Etios", "3 + 2 bags", "₹899", p.s.sedan],
    ["SUV", "Ertiga · Innova", "6 + 4 bags", "₹1,399", p.s.suv],
    ["Premium", "Mercedes E-Class", "3 + 2 bags", "₹2,999", p.s.luxury],
  ] as const;
  return (
    <section id="fares" className="bg-white px-5 py-24 md:px-10">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <Sign>Fixed fares</Sign>
          <h2 className="mt-4 font-barlow-condensed text-6xl font-bold text-[#111111] uppercase">Airport ⇄ Hitech City, Gachibowli, Banjara Hills</h2>
        </Reveal>
        <Stagger className="mt-12 grid gap-6 md:grid-cols-3">
          {fares.map(([n, eg, bags, pr, ph]) => (
            <StaggerItem key={n} as="article" className="border-4 border-[#111111]">
              <div className="relative aspect-[16/10] border-b-4 border-[#111111]">
                <Photo photo={ph} sizes="(min-width:768px) 30vw, 100vw" className="object-cover" frameClassName="absolute inset-0" />
              </div>
              <div className="flex items-end justify-between p-5">
                <div>
                  <h3 className="font-barlow-condensed text-4xl font-bold text-[#111111] uppercase">{n}</h3>
                  <p className="font-inter-tight text-sm text-[#111111]/60">{eg}</p>
                  <p className="mt-2 flex items-center gap-1.5 font-inter-tight text-sm font-semibold text-[#111111]"><Luggage className="size-4" aria-hidden /> {bags}</p>
                </div>
                <p className="bg-[#ffd000] px-3 py-1 font-barlow-condensed text-3xl font-bold text-[#111111]">{pr}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function Terminals() {
  return (
    <section id="terminals" className="bg-[#111111] px-5 py-24 md:px-10">
      <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-3">
        <Reveal className="md:col-span-1">
          <h2 className="font-barlow-condensed text-6xl font-bold text-white uppercase">Find your driver</h2>
          <p className="mt-4 font-inter-tight text-white/60">Follow the yellow AirportGo signs. Your driver&apos;s name, photo and plate arrive by SMS the moment you land.</p>
        </Reveal>
        {[
          [PlaneLanding, "Arrivals T1 · Domestic", "Exit gate 4 → cross to pickup bay B, pillar 12", p.gallery[2]],
          [PlaneTakeoff, "Arrivals T2 · International", "After customs → meeting point M3 → bay D", p.gallery[5]],
        ].map(([Icon, t, d, ph], i) => {
          const I = Icon as typeof PlaneLanding;
          return (
            <Reveal key={t as string} delay={i * 0.1} className="overflow-hidden bg-[#1b1b1b]">
              <div className="relative aspect-[16/10]">
                <Photo photo={ph as typeof p.hero} sizes="(min-width:768px) 30vw, 100vw" className="object-cover" frameClassName="absolute inset-0" />
              </div>
              <div className="p-6">
                <Sign><I className="size-4" aria-hidden /> {t as string}</Sign>
                <p className="mt-4 font-barlow-condensed text-2xl text-white uppercase">{d as string}</p>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}

function Book() {
  return (
    <section id="book" className="bg-[#ffd000] px-5 py-24 md:px-10">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2">
        <Reveal>
          <h2 className="font-barlow-condensed text-7xl leading-none font-bold text-[#111111] uppercase">Book a pickup</h2>
          <p className="mt-5 font-inter-tight text-lg text-[#111111]/75">Add your flight and we&apos;ll handle the timing. Pay after the ride by UPI, card or cash.</p>
          <ul className="mt-8 space-y-2 font-barlow-condensed text-2xl font-semibold text-[#111111] uppercase">
            {["Free cancellation until landing", "Free child seat on request", "GST invoice for business trips"].map((x) => (
              <li key={x} className="flex items-center gap-3"><ArrowRight className="size-5" aria-hidden />{x}</li>
            ))}
          </ul>
        </Reveal>
        <ContactForm
          className="bg-[#111111] p-6 font-inter-tight md:p-8"
          fields={[
            { name: "name", label: "Name", type: "text", required: true, half: true },
            { name: "phone", label: "Mobile", type: "tel", required: true, half: true },
            { name: "flight", label: "Flight number", type: "text", required: true, half: true, placeholder: "e.g. 6E 2134" },
            { name: "date", label: "Arrival date", type: "date", required: true, half: true },
            { name: "car", label: "Car", type: "select", options: ["Sedan — ₹899", "SUV — ₹1,399", "Premium — ₹2,999"], required: true, half: true },
            { name: "drop", label: "Drop area", type: "text", required: true, half: true },
          ]}
          labelClassName="font-barlow-condensed text-base font-semibold tracking-wide text-[#ffd000] uppercase"
          inputClassName="border-2 border-white/20 bg-[#1b1b1b] px-4 py-3 text-white focus:border-[#ffd000]"
          buttonClassName="w-full bg-[#ffd000] py-4 font-barlow-condensed text-2xl font-bold text-[#111111] uppercase hover:bg-white"
          submitLabel="Confirm pickup →"
          successClassName="text-white"
          successTitle="Pickup confirmed"
          successMessage="We'll text your driver's details as soon as your flight lands."
        />
      </div>
    </section>
  );
}

function Steps() {
  const s = [
    ["01", "Flight lands", "We track your flight number and adjust for delays automatically."],
    ["02", "Walk out", "Your driver waits at the arrivals exit with a yellow name board."],
    ["03", "Meet at pillar", "Car is parked at the pick-up lane, pillar number by SMS."],
    ["04", "Ride", "Fixed fare, no surge. Pay by UPI or card when you arrive."],
  ];
  return (
    <section id="steps" className="bg-[#111111] px-5 py-24 font-inter-tight text-white md:px-10">
      <div className="mx-auto max-w-7xl">
        <h2 className="font-barlow-condensed text-6xl font-bold text-white uppercase">
          Landing <span className="text-[#ffd000]">→</span> leaving
        </h2>
        <div className="mt-12 grid gap-1 md:grid-cols-4">
          {s.map(([n, t, d], i) => (
            <Reveal key={n} variant="right" delay={i * 0.08} className="bg-[#1b1b1b] p-6">
              <span className="inline-block bg-[#ffd000] px-2 font-barlow-condensed text-2xl font-bold text-[#111111]">{n}</span>
              <h3 className="mt-4 font-barlow-condensed text-3xl font-bold uppercase">{t}</h3>
              <p className="mt-2 text-sm text-white/65">{d}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section id="faq" className="bg-[#1b1b1b] px-5 py-24 font-inter-tight text-white md:px-10">
      <div className="mx-auto max-w-4xl">
        <h2 className="font-barlow-condensed text-6xl font-bold text-white uppercase">Help desk</h2>
        <Reveal className="mt-10">
          <Accordion
            items={[
              { title: "What if my flight is delayed?", content: "We track it live. Waiting is free for 60 minutes after landing on international flights and 30 minutes on domestic." },
              { title: "Is the fare really fixed?", content: "Yes. The fare you see at booking is what you pay, including tolls and airport parking." },
              { title: "Do you have child seats?", content: "Free on request for ages 1 to 6. Add it when you book." },
            ]}
            itemClassName="mb-2 border-l-4 border-[#ffd000] bg-[#2b2b2b]"
            buttonClassName="px-5 py-4 font-barlow-condensed text-2xl font-bold uppercase"
            panelClassName="px-5 pb-5 text-white/70"
          />
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#111111] px-5 py-10 font-barlow-condensed text-lg tracking-wide text-white/55 uppercase md:px-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 md:flex-row">
        <p className="text-2xl font-bold text-[#ffd000]">AirportGo</p>
        <a href="tel:+914066001100" className="hover:text-[#ffd000]">24 × 7 · +91 40 6600 1100</a>
        <p>© 2026 · Rajiv Gandhi International Airport</p>
      </div>
    </footer>
  );
}

export default function CarRental05() {
  return (
    <div className="bg-[#111111]">
      <Header />
      <main>
        <Hero />
        <Strip />
        <Arrivals />
        <Fares />
        <Terminals />
        <Steps />
        <Faq />
        <Book />
      </main>
      <Footer />
    </div>
  );
}
