import { ArrowRight, Check, Clock, Dumbbell, MapPin } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Reveal, Stagger, StaggerItem } from "@/components/animations/Reveal";
import { Marquee } from "@/components/animations/Marquee";
import { CountUp, ScrollZoom } from "@/components/animations/Motion";
import { getPhotos } from "@/lib/images";
import { Accordion } from "@/components/ui/Disclosure";

/* IRONCLAD — "Brutal Strength": black & blood red, giant compressed Anton, tier stack. */

const p = getPhotos("gym-01");
const links = [
  { label: "Training", href: "#training" },
  { label: "Floor", href: "#floor" },
  { label: "Membership", href: "#membership" },
  { label: "Trial", href: "#trial" },
];

function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-40 font-inter-tight">
      <div className="flex items-center justify-between px-5 py-4 md:px-8">
        <a href="#top" className="bg-[#e10600] px-3 py-1 font-anton text-2xl tracking-wider text-[#0a0a0a] uppercase">Ironclad</a>
        <nav aria-label="Primary" className="hidden gap-1 bg-[#0a0a0a]/80 p-1 backdrop-blur md:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="px-4 py-2 text-xs font-bold tracking-[0.25em] text-[#f5f5f5] uppercase hover:bg-[#e10600]">
              {l.label}
            </a>
          ))}
        </nav>
        <MobileMenu links={links} variant="fullscreen" buttonClassName="bg-[#0a0a0a] p-2 text-[#f5f5f5]" panelClassName="bg-[#e10600] text-[#0a0a0a]" linkClassName="font-anton text-7xl uppercase" />
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative h-svh min-h-[640px] overflow-hidden bg-[#0a0a0a] text-[#f5f5f5]">
      <ScrollZoom from={1.15} to={1} className="absolute inset-0">
        <Photo photo={p.hero} priority sizes="100vw" frameClassName="h-full w-full" className="grayscale contrast-125" />
      </ScrollZoom>
      <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/30 to-[#0a0a0a]/50" />
      <div className="absolute inset-x-0 bottom-0 px-5 pb-8 md:px-8">
        <h1 className="font-anton text-[clamp(5rem,22vw,22rem)] leading-[0.78] uppercase">
          <Reveal as="span" variant="up" className="block">
            Lift
          </Reveal>
          <Reveal as="span" variant="up" delay={0.1} className="block text-[#e10600]">
            Heavy.
          </Reveal>
        </h1>
        <div className="mt-6 flex flex-col justify-between gap-6 border-t border-[#f5f5f5]/20 pt-6 font-inter-tight md:flex-row md:items-end">
          <p className="max-w-md text-[#f5f5f5]/70">Powerlifting, strongman and Olympic lifting. 24 platforms, calibrated plates and coaches who&apos;ve competed. No mirrors-and-selfies culture.</p>
          <a href="#trial" className="group inline-flex items-center gap-3 bg-[#e10600] px-8 py-4 font-bold tracking-[0.2em] uppercase">
            Free first session <ArrowRight className="size-5 transition group-hover:translate-x-1" aria-hidden />
          </a>
        </div>
      </div>
    </section>
  );
}

function Strip() {
  return (
    <Marquee className="bg-[#e10600] py-3 font-anton text-4xl text-[#0a0a0a] uppercase" speed={24}>
      {["Squat", "Bench", "Deadlift", "Clean & jerk", "Snatch", "Atlas stones", "Yoke", "Farmer's walk"].map((t) => (
        <span key={t} className="mx-8 flex items-center gap-8">
          {t} <Dumbbell className="size-7" aria-hidden />
        </span>
      ))}
    </Marquee>
  );
}

function Training() {
  const t = [
    { t: "Powerlifting", d: "Periodised programmes for meet prep or raw strength.", photo: p.s.strength },
    { t: "Strongman", d: "Stones, yokes, logs and sleds every Saturday.", photo: p.s.hiit },
    { t: "Coached 1:1", d: "Technique work with a national-level coach.", photo: p.s.coaching },
  ];
  return (
    <section id="training" className="bg-[#0a0a0a] px-5 py-24 font-inter-tight text-[#f5f5f5] md:px-8">
      <h2 className="font-anton text-7xl uppercase md:text-9xl">Training</h2>
      <Stagger className="mt-12 grid gap-1 md:grid-cols-3">
        {t.map((x, i) => (
          <StaggerItem key={x.t} className="group relative aspect-[3/4] overflow-hidden">
            <Photo photo={x.photo} sizes="(min-width:768px) 33vw, 100vw" frameClassName="absolute inset-0" className="grayscale transition duration-700 group-hover:scale-105 group-hover:grayscale-0" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-6">
              <span className="font-anton text-8xl leading-none text-[#e10600]/70">{i + 1}</span>
              <h3 className="font-anton text-4xl uppercase">{x.t}</h3>
              <p className="mt-1 text-[#f5f5f5]/70">{x.d}</p>
            </div>
          </StaggerItem>
        ))}
      </Stagger>
    </section>
  );
}

function Floor() {
  return (
    <section id="floor" className="bg-[#f5f5f5] px-5 py-24 font-inter-tight text-[#0a0a0a] md:px-8">
      <div className="grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h2 className="font-anton text-7xl leading-none uppercase">The floor</h2>
          <p className="mt-6 text-lg text-[#0a0a0a]/70">8,500 sq ft of rubber and steel in Andheri East. Built for lifters, by lifters.</p>
          <dl className="mt-10 grid grid-cols-2 gap-px bg-[#0a0a0a]">
            {[
              { n: 24, s: "", l: "Lifting platforms" },
              { n: 9000, s: " kg", l: "Calibrated plates" },
              { n: 31, s: "", l: "National medallists" },
              { n: 5, s: "am", l: "Doors open" },
            ].map((x) => (
              <div key={x.l} className="bg-[#f5f5f5] p-5">
                <dd><CountUp to={x.n} suffix={x.s} className="font-anton text-5xl text-[#e10600]" /></dd>
                <dt className="text-xs font-bold tracking-widest uppercase">{x.l}</dt>
              </div>
            ))}
          </dl>
        </div>
        <div className="grid grid-cols-2 gap-2 lg:col-span-7">
          <Reveal variant="clip" className="col-span-2">
            <Photo photo={p.about} sizes="(min-width:1024px) 58vw, 100vw" frameClassName="aspect-[16/9]" className="grayscale" />
          </Reveal>
          <Reveal variant="clip" delay={0.1}>
            <Photo photo={p.gallery[0]} sizes="30vw" frameClassName="aspect-square" className="grayscale" />
          </Reveal>
          <Reveal variant="clip" delay={0.2}>
            <Photo photo={p.gallery[1]} sizes="30vw" frameClassName="aspect-square" className="grayscale" />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Membership() {
  const tiers = [
    { n: "Lifter", pr: "₹3,500", f: ["Open-gym access 5am–11pm", "Platform booking", "Monthly form check"] },
    { n: "Athlete", pr: "₹6,500", f: ["Everything in Lifter", "Programme from a coach", "Weekly technique session", "Meet handling"] },
    { n: "Pro", pr: "₹14,000", f: ["Everything in Athlete", "2× 1:1 sessions a week", "Nutrition planning", "Video analysis"] },
  ];
  return (
    <section id="membership" className="bg-[#0a0a0a] px-5 py-24 font-inter-tight text-[#f5f5f5] md:px-8">
      <h2 className="font-anton text-7xl uppercase md:text-9xl">Membership</h2>
      <div className="mt-12 divide-y divide-[#f5f5f5]/15 border-y border-[#f5f5f5]/15">
        {tiers.map((t, i) => (
          <Reveal key={t.n} variant="fade" className="group grid items-center gap-6 py-10 transition hover:bg-[#e10600] md:grid-cols-12 md:px-6">
            <p className="font-anton text-6xl uppercase md:col-span-4 md:text-8xl">{t.n}</p>
            <ul className="space-y-1 text-[#f5f5f5]/75 group-hover:text-[#f5f5f5] md:col-span-5">
              {t.f.map((f) => (
                <li key={f} className="flex items-center gap-2"><Check className="size-4" aria-hidden /> {f}</li>
              ))}
            </ul>
            <div className="md:col-span-3 md:text-right">
              <p className="font-anton text-5xl">{t.pr}<span className="font-inter-tight text-sm">/mo</span></p>
              <a href="#trial" className="mt-2 inline-block text-xs font-bold tracking-[0.25em] uppercase underline underline-offset-4">Join {t.n} {i === 1 && "· most popular"}</a>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Trial() {
  return (
    <section id="trial" className="grid bg-[#e10600] font-inter-tight md:grid-cols-2">
      <Photo photo={p.cta} sizes="(min-width:768px) 50vw, 100vw" frameClassName="min-h-[420px]" className="grayscale contrast-125" />
      <div className="p-8 md:p-14">
        <h2 className="font-anton text-6xl leading-none text-[#0a0a0a] uppercase md:text-7xl">Book a free session</h2>
        <ContactForm
          className="mt-8"
          fields={[
            { name: "name", label: "Name", type: "text", required: true, half: true },
            { name: "phone", label: "Phone", type: "tel", required: true, half: true },
            { name: "goal", label: "Goal", type: "select", options: ["Get stronger", "Compete in powerlifting", "Strongman", "Olympic lifting"], required: true },
            { name: "exp", label: "Experience", type: "select", options: ["Never lifted", "Under 1 year", "1–3 years", "3+ years"], required: true },
          ]}
          labelClassName="text-xs font-bold tracking-[0.25em] text-[#0a0a0a] uppercase"
          inputClassName="border-2 border-[#0a0a0a] bg-transparent px-4 py-3 text-[#0a0a0a] placeholder:text-[#0a0a0a]/50"
          buttonClassName="w-full bg-[#0a0a0a] py-5 font-anton text-2xl text-[#f5f5f5] uppercase hover:bg-[#f5f5f5] hover:text-[#0a0a0a]"
          successClassName="text-[#0a0a0a]"
          submitLabel="Claim session"
          successTitle="See you on the platform."
          successMessage="A coach will WhatsApp you to pick a time."
        />
      </div>
    </section>
  );
}

function Records() {
  const r = [
    ["Deadlift", "320", "kg", "Vikrant S. · 105 kg class"],
    ["Squat", "275", "kg", "Vikrant S. · 105 kg class"],
    ["Bench", "190", "kg", "Imran K. · 93 kg class"],
    ["Women's deadlift", "190", "kg", "Tanvi M. · 63 kg class"],
  ];
  return (
    <section id="records" className="bg-[#0a0a0a] px-5 py-24 font-inter-tight text-[#f5f5f5] md:px-10">
      <div className="mx-auto max-w-7xl">
        <p className="text-sm font-bold tracking-[0.3em] text-[#e10600] uppercase">Gym records</p>
        <h2 className="mt-3 font-anton text-6xl uppercase md:text-8xl">The board</h2>
        <div className="mt-12 divide-y divide-white/10 border-y border-white/10">
          {r.map(([lift, n, u, who], i) => (
            <Reveal key={lift} variant="left" delay={i * 0.08} className="grid items-end gap-2 py-6 md:grid-cols-[1fr_auto_1fr]">
              <h3 className="font-anton text-3xl uppercase md:text-4xl">{lift}</h3>
              <p className="font-anton text-6xl text-[#e10600] md:text-7xl">
                <CountUp to={Number(n)} />
                <span className="ml-1 text-2xl text-[#f5f5f5]/60">{u}</span>
              </p>
              <p className="text-[#f5f5f5]/60 md:text-right">{who}</p>
            </Reveal>
          ))}
        </div>
        <p className="mt-6 text-sm text-[#f5f5f5]/50">Set on the gym&apos;s calibrated platforms, judged by two coaches. Updated every meet day.</p>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section id="faq" className="bg-[#f5f5f5] px-5 py-24 font-inter-tight text-[#0a0a0a] md:px-10">
      <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-[1fr_1.4fr]">
        <h2 className="font-anton text-6xl uppercase md:text-8xl">No fluff answers</h2>
        <Reveal>
          <Accordion
            items={[
              { title: "I've never lifted. Can I still join?", content: "Yes. Every new member gets three coached sessions on the squat, bench and deadlift before training alone. Strong is a skill, not a starting point." },
              { title: "Do I need my own belt and shoes?", content: "No. We have belts, wrist wraps and chalk on the floor. Most members buy their own shoes after the first month." },
              { title: "Can I pause my membership?", content: "Up to 60 days a year for travel, exams or injury, with no fee." },
              { title: "Do you host meets?", content: "Four in-house meets a year, plus a team that travels to state and national federation events." },
            ]}
            itemClassName="border-b-2 border-[#0a0a0a]"
            buttonClassName="py-5 font-anton text-2xl uppercase"
            panelClassName="pb-5 text-[#0a0a0a]/70"
          />
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#0a0a0a] px-5 pt-12 pb-6 font-inter-tight text-[#f5f5f5]/60 md:px-8">
      <div className="flex flex-col justify-between gap-6 text-sm md:flex-row">
        <p className="flex items-center gap-2"><MapPin className="size-4 text-[#e10600]" aria-hidden /> Unit 4, Marol Industrial Estate, Andheri East, Mumbai</p>
        <p className="flex items-center gap-2"><Clock className="size-4 text-[#e10600]" aria-hidden /> 5am – 11pm · 7 days</p>
        <a href="tel:+919930011220" className="hover:text-[#e10600]">99300 11220</a>
      </div>
      <p aria-hidden className="mt-8 font-anton text-[24vw] leading-[0.8] text-[#e10600] uppercase">Ironclad</p>
    </footer>
  );
}

export default function Gym01() {
  return (
    <div className="bg-[#0a0a0a]">
      <Header />
      <main>
        <Hero />
        <Strip />
        <Training />
        <Floor />
        <Membership />
        <Records />
        <Faq />
        <Trial />
      </main>
      <Footer />
    </div>
  );
}
