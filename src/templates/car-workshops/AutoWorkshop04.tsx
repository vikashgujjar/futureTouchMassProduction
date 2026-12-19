import { Clock, Flag, Fuel, Timer, Zap } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Reveal, Stagger, StaggerItem } from "@/components/animations/Reveal";
import { Marquee } from "@/components/animations/Marquee";
import { getPhotos } from "@/lib/images";
import { Accordion } from "@/components/ui/Disclosure";

/* Pit Stop Express — "Fast Service": yellow & black, checkered flags, italic Kanit, 30-minute promise. */

const p = getPhotos("auto-workshop-04");
const checker = "bg-[repeating-conic-gradient(#111_0%_25%,#fff_0%_50%)] bg-[length:24px_24px]";
const links = [
  { label: "Menu", href: "#menu" },
  { label: "How fast?", href: "#fast" },
  { label: "Locations", href: "#locations" },
  { label: "Book", href: "#book" },
];

function Header() {
  return (
    <header className="sticky top-0 z-40 bg-[#ffd400] font-kanit">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3">
        <a href="#top" className="-skew-x-12 bg-[#111] px-4 py-1 text-2xl font-black text-[#ffd400] uppercase italic">
          Pit Stop<span className="text-white">Express</span>
        </a>
        <nav aria-label="Primary" className="hidden gap-2 md:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="-skew-x-12 px-4 py-2 font-bold text-[#111] uppercase italic hover:bg-[#111] hover:text-[#ffd400]">
              {l.label}
            </a>
          ))}
        </nav>
        <MobileMenu
          links={links}
          variant="dropdown"
          buttonClassName="text-[#111]"
          panelClassName="bg-[#111] text-[#ffd400]"
          linkClassName="font-kanit text-2xl font-black uppercase italic"
        />
      </div>
      <div className={`h-3 ${checker} bg-[length:12px_12px]`} aria-hidden />
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-[#ffd400] px-5 pt-12 pb-20 font-kanit">
      <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2">
        <Reveal variant="left">
          <p className="inline-flex -skew-x-12 items-center gap-2 bg-[#111] px-4 py-2 font-bold text-white uppercase italic">
            <Timer className="size-5 text-[#ffd400]" aria-hidden /> 30 minutes or it&apos;s free
          </p>
          <h1 className="mt-6 text-[clamp(3.4rem,9vw,8rem)] leading-[0.85] font-black text-[#111] uppercase italic">
            In. Out.
            <br />
            <span className="text-white [-webkit-text-stroke:3px_#111]">Back on</span>
            <br />
            the road.
          </h1>
          <p className="mt-6 max-w-md text-xl text-[#111]/80">Oil change, battery, tyres, wipers and AC gas — drive in without an appointment, drive out in half an hour.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#book" className="-skew-x-12 bg-[#111] px-8 py-4 text-xl font-black text-[#ffd400] uppercase italic hover:bg-white hover:text-[#111]">
              Book a bay
            </a>
            <a href="#menu" className="-skew-x-12 border-4 border-[#111] px-8 py-3 text-xl font-black text-[#111] uppercase italic hover:bg-[#111] hover:text-[#ffd400]">
              See menu
            </a>
          </div>
        </Reveal>
        <Reveal variant="right" delay={0.15} className="relative">
          <div className="absolute -inset-3 rotate-3 bg-[#111]" aria-hidden />
          <Photo photo={p.hero} priority sizes="(min-width:1024px) 50vw, 100vw" frameClassName="relative aspect-[4/3] -rotate-2 border-8 border-white" />
          <div className="absolute -bottom-6 -left-4 grid size-32 -rotate-12 place-items-center rounded-full bg-white text-center font-black text-[#111] uppercase italic shadow-xl">
            <span>
              <span className="block text-5xl leading-none">30</span>min
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Ticker() {
  return (
    <Marquee className="-rotate-1 bg-[#111] py-4 font-kanit text-3xl font-black text-[#ffd400] uppercase italic" speed={22}>
      {["No appointment needed", "Genuine oils", "Free 21-point check", "Open 7 days", "Card · UPI · Cash"].map((t) => (
        <span key={t} className="mx-6 flex items-center gap-6">
          {t} <Flag className="size-6" aria-hidden />
        </span>
      ))}
    </Marquee>
  );
}

function Menu() {
  const m = [
    { t: "Express oil change", pr: "₹1,999", m: "20 min", photo: p.s.oil },
    { t: "Battery swap & test", pr: "₹3,899+", m: "15 min", photo: p.s.diagnostics },
    { t: "Tyre rotation & balance", pr: "₹799", m: "25 min", photo: p.s.tyres },
    { t: "AC gas top-up", pr: "₹1,499", m: "30 min", photo: p.s.repair },
    { t: "Wiper & bulb replacement", pr: "₹499+", m: "10 min", photo: p.gallery[0] },
    { t: "Express wash & vacuum", pr: "₹399", m: "20 min", photo: p.s.detailing },
  ];
  return (
    <section id="menu" className="bg-white px-5 py-24 font-kanit">
      <div className="mx-auto max-w-7xl">
        <h2 className="text-6xl font-black text-[#111] uppercase italic md:text-7xl">The menu</h2>
        <Stagger className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {m.map((x) => (
            <StaggerItem key={x.t} className="group border-4 border-[#111] bg-white transition hover:-translate-y-1 hover:shadow-[8px_8px_0_#ffd400]">
              <Photo photo={x.photo} sizes="(min-width:1024px) 33vw, 50vw" frameClassName="aspect-[16/10] border-b-4 border-[#111]" />
              <div className="flex items-end justify-between p-5">
                <div>
                  <h3 className="text-2xl font-black text-[#111] uppercase italic">{x.t}</h3>
                  <p className="mt-1 flex items-center gap-1 text-[#111]/60">
                    <Clock className="size-4" aria-hidden /> {x.m}
                  </p>
                </div>
                <p className="-skew-x-12 bg-[#ffd400] px-3 py-1 text-2xl font-black text-[#111] italic">{x.pr}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function Fast() {
  const laps = [
    { t: "0:00", d: "Drive in & greet", icon: Flag },
    { t: "0:03", d: "21-point check", icon: Zap },
    { t: "0:05", d: "Service starts", icon: Fuel },
    { t: "0:28", d: "Quality check & keys", icon: Timer },
  ];
  return (
    <section id="fast" className="relative bg-[#111] px-5 py-24 font-kanit text-white">
      <div className={`absolute inset-x-0 top-0 h-6 ${checker}`} aria-hidden />
      <div className="mx-auto max-w-7xl">
        <h2 className="text-6xl font-black uppercase italic md:text-7xl">
          Lap <span className="text-[#ffd400]">times</span>
        </h2>
        <div className="mt-14 grid gap-6 md:grid-cols-4">
          {laps.map((l, i) => (
            <Reveal key={l.t} delay={i * 0.12} className="border-l-8 border-[#ffd400] bg-white/5 p-6">
              <l.icon className="size-8 text-[#ffd400]" aria-hidden />
              <p className="mt-4 text-6xl font-black italic">{l.t}</p>
              <p className="mt-1 text-lg text-white/70 uppercase">{l.d}</p>
            </Reveal>
          ))}
        </div>
        <p className="mt-10 max-w-2xl text-lg text-white/60">Over 30 minutes on any menu service? Your service is on us. We&apos;ve paid out 41 times in 18,000 visits — we&apos;re still proud of that number.</p>
      </div>
    </section>
  );
}

function Locations() {
  const l = [
    { n: "Andheri West", a: "Link Road, opp. Infiniti Mall", h: "7am – 10pm", photo: p.about },
    { n: "Thane", a: "Ghodbunder Road, Kasarvadavali", h: "7am – 10pm", photo: p.gallery[1] },
    { n: "Navi Mumbai", a: "Palm Beach Road, Sanpada", h: "8am – 9pm", photo: p.gallery[2] },
  ];
  return (
    <section id="locations" className="bg-[#ffd400] px-5 py-24 font-kanit">
      <div className="mx-auto max-w-7xl">
        <h2 className="text-6xl font-black text-[#111] uppercase italic">Pit lanes</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {l.map((x, i) => (
            <Reveal key={x.n} delay={i * 0.1} className="bg-[#111] p-3 text-white">
              <Photo photo={x.photo} sizes="(min-width:768px) 33vw, 100vw" frameClassName="aspect-[4/3]" />
              <div className="p-4">
                <h3 className="text-3xl font-black uppercase italic">{x.n}</h3>
                <p className="text-white/70">{x.a}</p>
                <p className="mt-2 text-[#ffd400]">{x.h} · 7 days</p>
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
    <section id="book" className="bg-white px-5 py-24 font-kanit">
      <div className="mx-auto max-w-3xl border-4 border-[#111] p-8 shadow-[12px_12px_0_#ffd400] md:p-12">
        <h2 className="text-5xl font-black text-[#111] uppercase italic">Skip the queue</h2>
        <p className="mt-2 text-lg text-[#111]/60">Walk-ins welcome — booked bays go first.</p>
        <ContactForm
          className="mt-8"
          fields={[
            { name: "name", label: "Name", type: "text", required: true, half: true },
            { name: "phone", label: "Mobile", type: "tel", required: true, half: true },
            { name: "branch", label: "Branch", type: "select", options: ["Andheri West", "Thane", "Navi Mumbai"], required: true, half: true },
            { name: "time", label: "Arrival time", type: "time", required: true, half: true },
            { name: "service", label: "Service", type: "select", options: ["Express oil change", "Battery swap & test", "Tyre rotation & balance", "AC gas top-up", "Wiper & bulb replacement", "Express wash & vacuum"], required: true },
          ]}
          labelClassName="font-bold uppercase italic text-[#111]"
          inputClassName="border-4 border-[#111] px-4 py-3 text-lg text-[#111] focus:bg-[#ffd400]/20"
          buttonClassName="w-full -skew-x-6 bg-[#111] py-5 text-2xl font-black text-[#ffd400] uppercase italic hover:bg-[#ffd400] hover:text-[#111]"
          submitLabel="Green flag!"
          successTitle="Bay reserved 🏁"
          successMessage="Show this SMS at the pit lane entry and roll straight in."
        />
      </div>
    </section>
  );
}

function ThreeSteps() {
  const s = [
    ["Drive in", "No appointment needed. Pull into any lane, our crew greets you at the window."],
    ["30 minutes", "Oil, filters, fluids and a 21-point check while you grab a chai."],
    ["Drive out", "Digital report on WhatsApp, pay by UPI, and you're back on the road."],
  ];
  return (
    <section id="steps" className="bg-[#111] px-5 py-24 font-kanit text-white">
      <div className="mx-auto max-w-7xl">
        <h2 className="text-6xl font-black uppercase italic md:text-7xl">
          In. Out. <span className="text-[#ffd400]">Done.</span>
        </h2>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {s.map(([t, d], i) => (
            <Reveal key={t} delay={i * 0.1} className="-skew-x-6 border-4 border-[#ffd400] p-8">
              <div className="skew-x-6">
                <span className="text-7xl font-black text-[#ffd400] italic">{i + 1}</span>
                <h3 className="mt-2 text-3xl font-black uppercase italic">{t}</h3>
                <p className="mt-2 text-white/70">{d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section id="faq" className="bg-[#ffd400] px-5 py-24 font-kanit">
      <div className="mx-auto max-w-4xl">
        <h2 className="text-6xl font-black text-[#111] uppercase italic md:text-7xl">Quick Qs</h2>
        <Reveal className="mt-10">
          <Accordion
            items={[
              { title: "What if it takes longer than 30 minutes?", content: "If a standard service runs past 30 minutes from when we start, your next oil change is free. Repairs found during the check are always quoted first." },
              { title: "Which oil do you use?", content: "Manufacturer-approved grades for your exact model, from sealed containers opened in front of you." },
              { title: "Does it affect my car's warranty?", content: "No. We use approved parts and fluids and stamp your service record, so your manufacturer warranty stays valid." },
            ]}
            itemClassName="mb-3 border-4 border-[#111] bg-white"
            buttonClassName="px-5 py-4 text-xl font-black text-[#111] uppercase italic"
            panelClassName="px-5 pb-5 text-[#111]/75"
          />
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#111] font-kanit text-white/60">
      <div className={`h-6 ${checker}`} aria-hidden />
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 px-5 py-12 md:flex-row md:items-center">
        <p className="text-4xl font-black text-[#ffd400] uppercase italic">Pit Stop Express</p>
        <p>Helpline <a href="tel:+918655030030" className="text-white hover:text-[#ffd400]">86550 30030</a> · hello@pitstopexpress.in</p>
        <p className="text-sm">© 2026 Pit Stop Express Auto Care LLP</p>
      </div>
    </footer>
  );
}

export default function AutoWorkshop04() {
  return (
    <div className="bg-white">
      <Header />
      <main>
        <Hero />
        <Ticker />
        <Menu />
        <Fast />
        <Locations />
        <ThreeSteps />
        <Faq />
        <Book />
      </main>
      <Footer />
    </div>
  );
}
