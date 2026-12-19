import { ArrowUpRight, Activity, Dumbbell, Footprints, Timer } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Reveal, Stagger, StaggerItem } from "@/components/animations/Reveal";
import { Marquee } from "@/components/animations/Marquee";
import { CountUp } from "@/components/animations/Motion";
import { getPhotos } from "@/lib/images";
import { Accordion } from "@/components/ui/Disclosure";

/* OrthoMove Physio — "Movement": black, lime, diagonal motion, condensed caps, recovery timeline. Archivo + Barlow Condensed. */

const p = getPhotos("clinic-08");
const links = [
  { label: "Injuries", href: "#injuries" },
  { label: "Method", href: "#method" },
  { label: "Results", href: "#results" },
  { label: "Book", href: "#book" },
];

const injuries = [
  ["ACL & knee", "Post-surgery rehab to return-to-sport testing", p.hero],
  ["Back & neck", "Disc, sciatica and desk-posture pain", p.tall],
  ["Shoulder", "Rotator cuff, frozen shoulder, dislocations", p.gallery[2]],
  ["Strength return", "Supervised loading so the injury doesn't come back", p.gallery[1]],
] as const;

function Header() {
  return (
    <header className="sticky top-0 z-30 bg-[#0e0e0e] font-archivo">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-10">
        <a href="#top" className="font-barlow-condensed text-3xl font-bold text-[#f4f4f4] uppercase italic">Ortho<span className="text-[#c8f560]">Move</span></a>
        <nav aria-label="Primary" className="hidden items-center gap-8 font-barlow-condensed text-lg font-semibold tracking-wide text-[#f4f4f4]/75 uppercase md:flex">
          {links.slice(0, 3).map((l) => <a key={l.href} href={l.href} className="hover:text-[#c8f560]">{l.label}</a>)}
          <a href="#book" className="flex items-center gap-1 bg-[#c8f560] px-5 py-2 text-[#0e0e0e] hover:bg-white">Book assessment <ArrowUpRight className="size-4" aria-hidden /></a>
        </nav>
        <MobileMenu links={links} variant="fullscreen" buttonClassName="text-[#c8f560]" panelClassName="bg-[#0e0e0e] text-[#f4f4f4]" linkClassName="font-barlow-condensed text-6xl font-bold uppercase italic" />
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-[#0e0e0e] px-5 pt-10 pb-20 md:px-10">
      <div className="mx-auto grid max-w-7xl items-end gap-10 lg:grid-cols-[1.3fr_1fr]">
        <Reveal variant="skew">
          <p className="font-archivo text-sm font-semibold tracking-[0.2em] text-[#c8f560] uppercase">Sports physiotherapy · Indiranagar</p>
          <h1 className="mt-4 font-barlow-condensed text-[clamp(4.5rem,12vw,11rem)] leading-[0.82] font-bold text-[#f4f4f4] uppercase italic">
            Back in<br />the <span className="text-[#c8f560]">game.</span>
          </h1>
          <p className="mt-6 max-w-md font-archivo text-lg text-[#f4f4f4]/65">Physio built for athletes, runners and weekend footballers. We measure your strength, not just your pain.</p>
        </Reveal>
        <Reveal variant="clip" className="relative aspect-[4/5] overflow-hidden [clip-path:polygon(12%_0,100%_0,88%_100%,0_100%)]">
          <Photo photo={p.hero} priority sizes="(min-width:1024px) 40vw, 100vw" className="object-cover" frameClassName="absolute inset-0" />
        </Reveal>
      </div>
    </section>
  );
}

function Tape() {
  return (
    <div className="bg-[#c8f560] py-3 text-[#0e0e0e]">
      <Marquee speed={28}>
        {["ACL rehab", "Dry needling", "Gait analysis", "Strength testing", "Return-to-run", "Sports massage"].map((t) => (
          <span key={t} className="mx-6 font-barlow-condensed text-3xl font-bold uppercase italic">{t} ↗</span>
        ))}
      </Marquee>
    </div>
  );
}

function Injuries() {
  return (
    <section id="injuries" className="bg-[#0e0e0e] px-5 py-24 md:px-10">
      <div className="mx-auto max-w-7xl">
        <Reveal><h2 className="font-barlow-condensed text-7xl font-bold text-[#f4f4f4] uppercase italic">What we fix</h2></Reveal>
        <Stagger className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {injuries.map(([t, d, ph]) => (
            <StaggerItem key={t} as="article" className="group relative aspect-[3/4] overflow-hidden">
              <Photo photo={ph} sizes="(min-width:1024px) 24vw, (min-width:640px) 48vw, 100vw" className="object-cover grayscale transition duration-500 group-hover:scale-105 group-hover:grayscale-0" frameClassName="absolute inset-0" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0e0e0e] via-[#0e0e0e]/30 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-5">
                <h3 className="font-barlow-condensed text-4xl font-bold text-[#f4f4f4] uppercase italic group-hover:text-[#c8f560]">{t}</h3>
                <p className="font-archivo text-sm text-[#f4f4f4]/70">{d}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function Method() {
  const steps = [
    [Activity, "Week 0", "Assess", "Force-plate & range-of-motion testing. A number for everything."],
    [Footprints, "Week 1 – 3", "Calm it down", "Manual therapy, needling and load management to settle pain."],
    [Dumbbell, "Week 4 – 8", "Build it up", "Progressive strength in our gym with a physio on the floor."],
    [Timer, "Week 9+", "Return to play", "Sport-specific drills and a pass/fail test before you go back."],
  ] as const;
  return (
    <section id="method" className="bg-[#f4f4f4] px-5 py-24 md:px-10">
      <div className="mx-auto max-w-7xl">
        <Reveal><h2 className="font-barlow-condensed text-7xl font-bold text-[#0e0e0e] uppercase italic">The method</h2></Reveal>
        <div className="mt-12 grid gap-px bg-[#0e0e0e] md:grid-cols-4">
          {steps.map(([Icon, w, t, d], i) => (
            <Reveal key={t} delay={i * 0.08} className="bg-[#f4f4f4] p-6">
              <p className="font-barlow-condensed text-lg font-semibold text-[#0e0e0e]/50 uppercase">{w}</p>
              <Icon className="mt-6 size-8 text-[#0e0e0e]" aria-hidden />
              <h3 className="mt-4 font-barlow-condensed text-4xl font-bold text-[#0e0e0e] uppercase italic">{t}</h3>
              <p className="mt-2 font-archivo text-sm text-[#0e0e0e]/70">{d}</p>
              <div className="mt-6 h-1.5 bg-[#0e0e0e]/10"><div className="h-full bg-[#0e0e0e]" style={{ width: `${(i + 1) * 25}%` }} /></div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Results() {
  return (
    <section id="results" className="bg-[#0e0e0e] px-5 py-24 md:px-10">
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
        <div className="grid grid-cols-2 gap-4">
          {[[94, "%", "return to sport"], [11, " wks", "avg. ACL return-to-run"], [3200, "+", "athletes treated"], [4.9, "★", "Google rating"]].map(([n, s, l]) => (
            <Reveal key={l as string} className="border border-[#f4f4f4]/15 p-6">
              <CountUp to={n as number} suffix={s as string} className="font-barlow-condensed text-6xl font-bold text-[#c8f560] italic" />
              <p className="mt-1 font-archivo text-sm text-[#f4f4f4]/60">{l as string}</p>
            </Reveal>
          ))}
        </div>
        <Reveal>
          <blockquote className="font-barlow-condensed text-4xl leading-tight font-semibold text-[#f4f4f4] uppercase italic md:text-5xl">“Tore my ACL in March. Played the state final in October. They tested my quads every two weeks — no guessing.”</blockquote>
          <p className="mt-5 font-archivo text-[#f4f4f4]/60">— Aditya S., state-level footballer</p>
          <div className="relative mt-8 aspect-[16/9] overflow-hidden">
            <Photo photo={p.gallery[3]} sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" frameClassName="absolute inset-0" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Book() {
  return (
    <section id="book" className="bg-[#c8f560] px-5 py-24 md:px-10">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2">
        <Reveal>
          <h2 className="font-barlow-condensed text-6xl leading-[0.85] sm:text-8xl font-bold text-[#0e0e0e] uppercase italic">Book an assessment</h2>
          <p className="mt-5 font-archivo text-lg text-[#0e0e0e]/75">60 minutes · ₹1,500 · includes strength testing and a written plan. 100 Feet Road, Indiranagar, Bengaluru.</p>
        </Reveal>
        <ContactForm
          className="bg-[#0e0e0e] p-6 font-archivo md:p-8"
          fields={[
            { name: "name", label: "Name", type: "text", required: true, half: true },
            { name: "phone", label: "Phone", type: "tel", required: true, half: true },
            { name: "injury", label: "Injury area", type: "select", options: ["Knee / ACL", "Back / neck", "Shoulder", "Ankle / foot", "Hip", "Other"], required: true, half: true },
            { name: "sport", label: "Your sport", type: "text", half: true },
            { name: "date", label: "Preferred date", type: "date", required: true },
            { name: "notes", label: "When and how did it happen?", type: "textarea", rows: 3 },
          ]}
          labelClassName="font-barlow-condensed text-base font-semibold tracking-wide text-[#c8f560] uppercase"
          inputClassName="border-0 border-b-2 border-[#f4f4f4]/20 bg-transparent px-0 py-3 text-[#f4f4f4] focus:border-[#c8f560] [&_option]:text-black"
          buttonClassName="w-full bg-[#c8f560] py-4 font-barlow-condensed text-2xl font-bold text-[#0e0e0e] uppercase italic hover:bg-white"
          submitLabel="Get me moving →"
          successClassName="text-[#f4f4f4]"
          successTitle="Locked in."
          successMessage="Wear shorts and trainers. Confirmation is on its way by SMS."
        />
      </div>
    </section>
  );
}

function Rates() {
  const r = [
    ["Assessment", "60 min", "₹1,200", "Movement screen, diagnosis and a written plan"],
    ["Treatment session", "45 min", "₹900", "Manual therapy and guided rehab"],
    ["Sports rehab pack", "10 sessions", "₹8,000", "Return-to-sport testing included"],
  ];
  return (
    <section id="rates" className="bg-[#0e0e0e] px-5 py-24 font-archivo text-[#f4f4f4] md:px-10">
      <div className="mx-auto max-w-7xl">
        <h2 className="font-barlow-condensed text-7xl font-bold text-[#f4f4f4] uppercase italic">Session rates</h2>
        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {r.map(([t, d, p, s], i) => (
            <Reveal key={t} variant="skew" delay={i * 0.08} className={`p-7 ${i === 2 ? "bg-[#c8f560] text-[#0e0e0e]" : "border border-white/15"}`}>
              <p className="font-barlow-condensed text-lg font-bold tracking-widest uppercase opacity-70">{d}</p>
              <h3 className="mt-2 font-barlow-condensed text-4xl font-bold uppercase italic">{t}</h3>
              <p className="mt-4 font-barlow-condensed text-5xl font-bold">{p}</p>
              <p className="mt-3 text-sm opacity-75">{s}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section id="faq" className="bg-[#f4f4f4] px-5 py-24 font-archivo md:px-10">
      <div className="mx-auto max-w-4xl">
        <h2 className="font-barlow-condensed text-7xl font-bold text-[#0e0e0e] uppercase italic">Quick answers</h2>
        <Reveal className="mt-10">
          <Accordion
            items={[
              { title: "Do I need a doctor's referral?", content: "No. Physiotherapists can assess you directly, and we'll refer you to a doctor if anything needs imaging or a specialist." },
              { title: "What should I wear?", content: "Shorts and a T-shirt so we can see and work on the injured area. Bring trainers for rehab." },
              { title: "How many sessions will I need?", content: "Most sprains and strains improve in 4 to 6 sessions. Post-surgical rehab usually takes longer; we'll give you a timeline at the assessment." },
            ]}
            itemClassName="border-b-2 border-[#0e0e0e]"
            buttonClassName="py-5 font-barlow-condensed text-2xl font-bold uppercase italic"
            panelClassName="pb-5 text-[#0e0e0e]/70"
          />
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#0e0e0e] px-5 py-10 font-archivo text-sm text-[#f4f4f4]/55 md:px-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 md:flex-row">
        <p className="font-barlow-condensed text-3xl font-bold text-[#f4f4f4] uppercase italic">Ortho<span className="text-[#c8f560]">Move</span></p>
        <a href="tel:+918049991212" className="hover:text-[#c8f560]">080 4999 1212</a>
        <p>© 2026 OrthoMove Physio</p>
      </div>
    </footer>
  );
}

export default function Clinic08() {
  return (
    <div className="bg-[#0e0e0e]">
      <Header />
      <main>
        <Hero />
        <Tape />
        <Injuries />
        <Method />
        <Results />
        <Rates />
        <Faq />
        <Book />
      </main>
      <Footer />
    </div>
  );
}
