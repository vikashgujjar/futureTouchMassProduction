import { Flame, Zap } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Reveal, Stagger, StaggerItem } from "@/components/animations/Reveal";
import { Marquee } from "@/components/animations/Marquee";
import { Tilt, CountUp } from "@/components/animations/Motion";
import { getPhotos } from "@/lib/images";
import { Accordion } from "@/components/ui/Disclosure";

/* Pulse HIIT Studio — "Neon Energy": neon pink on black, kinetic marquees, intensity meters. */

const p = getPhotos("gym-03");
const links = [
  { label: "Classes", href: "#classes" },
  { label: "Packs", href: "#packs" },
  { label: "Book", href: "#book" },
];

function Meter({ level }: { level: number }) {
  return (
    <span className="flex gap-1" aria-label={`Intensity ${level} of 5`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <span key={i} className={`h-4 w-2 -skew-x-12 ${i < level ? "bg-[#ff2fa6] shadow-[0_0_8px_#ff2fa6]" : "bg-white/15"}`} />
      ))}
    </span>
  );
}

function Header() {
  return (
    <header className="fixed inset-x-0 top-4 z-40 px-4">
      <div className="mx-auto flex max-w-6xl items-center justify-between rounded-full border border-[#ff2fa6]/40 bg-[#08070b]/80 px-5 py-3 backdrop-blur">
        <a href="#top" className="flex items-center gap-1 font-unbounded text-lg font-black text-white">
          PULSE<Zap className="size-5 fill-[#ff2fa6] text-[#ff2fa6]" aria-hidden />
        </a>
        <nav aria-label="Primary" className="hidden gap-8 font-dm-sans text-sm text-white/70 md:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="hover:text-[#ff2fa6]">{l.label}</a>
          ))}
        </nav>
        <a href="#book" className="hidden rounded-full bg-[#ff2fa6] px-5 py-2 font-dm-sans text-sm font-bold text-[#08070b] shadow-[0_0_20px_#ff2fa6] md:inline-block">Try free</a>
        <MobileMenu links={links} variant="dropdown" buttonClassName="text-white" panelClassName="bg-[#08070b] text-white rounded-3xl border border-[#ff2fa6]/40" linkClassName="font-unbounded text-2xl font-black" />
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-[#08070b] pt-32 text-white">
      <div className="mx-auto max-w-6xl px-5 text-center">
        <Reveal variant="blur">
          <p className="font-dm-sans text-sm tracking-[0.4em] text-[#ff2fa6] uppercase">45 minutes · 800 calories · zero excuses</p>
          <h1 className="mt-6 font-unbounded text-[clamp(3rem,10vw,9rem)] leading-[0.9] font-black">
            Feel the <span className="text-[#ff2fa6] [text-shadow:0_0_40px_#ff2fa6]">pulse.</span>
          </h1>
        </Reveal>
      </div>
      <Marquee className="mt-12 -rotate-2 bg-[#ff2fa6] py-3 font-unbounded text-2xl font-black text-[#08070b]" speed={18}>
        {["SWEAT", "SPRINT", "BURN", "REPEAT", "PUSH", "PULSE"].map((t) => (
          <span key={t} className="mx-6">{t} ✦</span>
        ))}
      </Marquee>
      <Marquee reverse className="rotate-1 border-y border-[#ff2fa6] py-3 font-unbounded text-2xl font-black text-[#ff2fa6]" speed={22}>
        {["HIIT", "TABATA", "EMOM", "AMRAP", "BOOTCAMP", "TREAD"].map((t) => (
          <span key={t} className="mx-6">{t} ✦</span>
        ))}
      </Marquee>
      <div className="mx-auto mt-12 grid max-w-6xl gap-4 px-5 pb-20 md:grid-cols-3">
        {[p.hero, p.s.hiit, p.s.cardio].map((ph, i) => (
          <Reveal key={ph.id || i} variant="up" delay={i * 0.1}>
            <Photo photo={ph} priority={i === 0} sizes="(min-width:768px) 33vw, 100vw" frameClassName={`aspect-[3/4] rounded-3xl ${i === 1 ? "md:-translate-y-8" : ""}`} className="contrast-110 saturate-[0.8]" />
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Classes() {
  const c = [
    { t: "Inferno", d: "Treadmill + floor intervals.", lvl: 5, dur: "45 min", photo: p.s.cardio },
    { t: "Tabata Tornado", d: "20 on, 10 off. Eight rounds. Every station.", lvl: 4, dur: "40 min", photo: p.s.hiit },
    { t: "Bootcamp", d: "Kettlebells, sleds and team challenges.", lvl: 4, dur: "50 min", photo: p.s.boxing },
    { t: "Core Shred", d: "Abs, obliques and posture in 30.", lvl: 3, dur: "30 min", photo: p.s.strength },
    { t: "Low-Impact Burn", d: "Joint-friendly, still sweaty.", lvl: 2, dur: "45 min", photo: p.s.yoga },
    { t: "Mobility Reset", d: "Stretch, foam roll, recover.", lvl: 1, dur: "30 min", photo: p.s.coaching },
  ];
  return (
    <section id="classes" className="bg-[#08070b] px-5 py-24 text-white">
      <div className="mx-auto max-w-6xl">
        <h2 className="font-unbounded text-4xl font-black md:text-6xl">Pick your <span className="text-[#ff2fa6]">poison</span></h2>
        <Stagger className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {c.map((x) => (
            <StaggerItem key={x.t}>
              <Tilt className="group overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] transition hover:border-[#ff2fa6] hover:shadow-[0_0_40px_rgba(255,47,166,0.25)]">
                <Photo photo={x.photo} sizes="(min-width:1024px) 33vw, 50vw" frameClassName="aspect-[16/10]" />
                <div className="p-5 font-dm-sans">
                  <div className="flex items-center justify-between">
                    <h3 className="font-unbounded text-xl font-black">{x.t}</h3>
                    <span className="text-xs text-white/50">{x.dur}</span>
                  </div>
                  <p className="mt-1 text-sm text-white/60">{x.d}</p>
                  <div className="mt-4 flex items-center gap-3 text-xs text-white/50">Intensity <Meter level={x.lvl} /></div>
                </div>
              </Tilt>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function Packs() {
  const k = [
    { n: "Spark", c: "4 classes", pr: "₹2,400" },
    { n: "Charge", c: "12 classes", pr: "₹5,900", hot: true },
    { n: "Unlimited", c: "Every class", pr: "₹7,900" },
  ];
  return (
    <section id="packs" className="relative overflow-hidden bg-[#ff2fa6] px-5 py-24 text-[#08070b]">
      <div className="mx-auto max-w-6xl">
        <h2 className="font-unbounded text-4xl font-black md:text-6xl">Class packs</h2>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {k.map((x, i) => (
            <Reveal key={x.n} variant="scale" delay={i * 0.1} className={`rounded-3xl p-8 ${x.hot ? "bg-[#08070b] text-white" : "bg-white"}`}>
              <Flame className={`size-8 ${x.hot ? "text-[#ff2fa6]" : ""}`} aria-hidden />
              <h3 className="mt-6 font-unbounded text-3xl font-black">{x.n}</h3>
              <p className="font-dm-sans opacity-70">{x.c} · 30 days</p>
              <p className="mt-6 font-unbounded text-5xl font-black">{x.pr}</p>
              <a href="#book" className={`mt-8 block rounded-full py-3 text-center font-dm-sans font-bold ${x.hot ? "bg-[#ff2fa6] text-[#08070b]" : "bg-[#08070b] text-white"}`}>Get {x.n}</a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Book() {
  return (
    <section id="book" className="bg-[#08070b] px-5 py-24 text-white">
      <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
        <Reveal variant="clip">
          <Photo photo={p.about} sizes="(min-width:768px) 50vw, 100vw" frameClassName="aspect-square rounded-3xl" />
        </Reveal>
        <div>
          <h2 className="font-unbounded text-4xl font-black">First class <span className="text-[#ff2fa6]">free</span></h2>
          <ContactForm
            className="mt-8 font-dm-sans"
            fields={[
              { name: "name", label: "Name", type: "text", required: true, half: true },
              { name: "phone", label: "Phone", type: "tel", required: true, half: true },
              { name: "class", label: "Class", type: "select", options: ["Inferno", "Tabata Tornado", "Bootcamp", "Core Shred", "Low-Impact Burn", "Mobility Reset"], required: true, half: true },
              { name: "date", label: "Date", type: "date", required: true, half: true },
            ]}
            labelClassName="text-xs tracking-widest text-white/50 uppercase"
            inputClassName="rounded-2xl border border-white/15 bg-white/5 px-4 py-3 text-white focus:border-[#ff2fa6]"
            buttonClassName="w-full rounded-full bg-[#ff2fa6] py-4 font-unbounded font-black text-[#08070b] shadow-[0_0_30px_#ff2fa6]"
            submitLabel="Let's go"
            successTitle="You're in! ⚡"
            successMessage="Bring water, a towel and a bad attitude towards excuses."
          />
        </div>
      </div>
    </section>
  );
}

function Burn() {
  const s = [
    { to: 650, suffix: "", label: "avg kcal per 45-min class" },
    { to: 32, suffix: "", label: "classes every week" },
    { to: 18, suffix: "", label: "people max per class" },
    { to: 96, suffix: "%", label: "members back next week" },
  ];
  return (
    <section id="burn" className="bg-[#ff2fa6] px-5 py-20 font-dm-sans text-[#08070b]">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-8 md:grid-cols-4">
        {s.map((x, i) => (
          <Reveal key={x.label} variant="scale" delay={i * 0.08}>
            <p className="font-unbounded text-5xl font-black md:text-6xl">
              <CountUp to={x.to} suffix={x.suffix} />
            </p>
            <p className="mt-2 text-sm font-bold uppercase">{x.label}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Week() {
  const days = [
    ["Mon", "Tabata", "6:30 · 19:00"],
    ["Tue", "Glute Lab", "7:00 · 19:30"],
    ["Wed", "Box Burn", "6:30 · 20:00"],
    ["Thu", "Core Riot", "7:00 · 19:00"],
    ["Fri", "Full Send", "6:30 · 18:30"],
    ["Sat", "Party HIIT", "9:00 · 11:00"],
  ];
  return (
    <section id="week" className="bg-[#08070b] px-5 py-24 font-dm-sans text-white">
      <div className="mx-auto max-w-6xl">
        <h2 className="font-unbounded text-4xl font-black md:text-6xl">
          The <span className="text-[#ff2fa6]">week</span>
        </h2>
        <Stagger className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {days.map(([d, c, t]) => (
            <StaggerItem key={d} className="flex items-center justify-between rounded-2xl border border-white/10 p-6 transition hover:border-[#ff2fa6]">
              <div>
                <p className="text-xs font-bold tracking-widest text-[#ff2fa6] uppercase">{d}</p>
                <h3 className="mt-1 font-unbounded text-xl font-bold">{c}</h3>
              </div>
              <p className="text-sm text-white/60">{t}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section id="faq" className="bg-[#08070b] px-5 pb-24 font-dm-sans text-white">
      <div className="mx-auto max-w-3xl">
        <h2 className="font-unbounded text-4xl font-black md:text-5xl">Before you sweat</h2>
        <Reveal className="mt-10">
          <Accordion
            items={[
              { title: "Is HIIT okay for beginners?", content: "Yes. Every move has an easier option, and coaches call them out live. You set the intensity; the playlist does the rest." },
              { title: "What should I bring?", content: "Trainers, a towel and water. We have lockers, showers and a towel service if you forget." },
              { title: "How do I cancel a booking?", content: "Free cancellation up to 6 hours before class in the app. Later than that, the credit is used." },
            ]}
            itemClassName="mb-3 rounded-2xl border border-white/10 bg-white/5"
            buttonClassName="px-6 py-5 font-unbounded text-base font-bold"
            panelClassName="px-6 pb-5 text-white/70"
          />
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-[#ff2fa6]/30 bg-[#08070b] px-5 py-10 font-dm-sans text-sm text-white/50">
      <div className="mx-auto flex max-w-6xl flex-col justify-between gap-4 md:flex-row">
        <p className="font-unbounded font-black text-white">PULSE HIIT STUDIO</p>
        <p>DLF CyberHub, Level 2, Gurugram</p>
        <a href="tel:+919711223344" className="hover:text-[#ff2fa6]">97112 23344</a>
        <p>© 2026</p>
      </div>
    </footer>
  );
}

export default function Gym03() {
  return (
    <div className="bg-[#08070b]">
      <Header />
      <main>
        <Hero />
        <Classes />
        <Packs />
        <Burn />
        <Week />
        <Faq />
        <Book />
      </main>
      <Footer />
    </div>
  );
}
