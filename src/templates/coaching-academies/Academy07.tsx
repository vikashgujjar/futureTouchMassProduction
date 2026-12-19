import { Timer, Medal, HeartPulse, Video } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Reveal, Stagger, StaggerItem } from "@/components/animations/Reveal";
import { CountUp, ScrollZoom } from "@/components/animations/Motion";
import { getPhotos } from "@/lib/images";
import { Accordion } from "@/components/ui/Disclosure";

/* Champions Sports Academy — "Sports Academy": pitch green, chalk lines, condensed athletic numerals. Teko + Kanit. */

const p = getPhotos("academy-07");
const links = [
  { label: "Programmes", href: "#programmes" },
  { label: "Coaches", href: "#coaches" },
  { label: "Fees", href: "#fees" },
  { label: "Trials", href: "#trials" },
];
const pitch = "[background-image:repeating-linear-gradient(90deg,#0c8a3e_0,#0c8a3e_80px,#0a7a37_80px,#0a7a37_160px)]";

const programmes = [
  [p.gallery[2], "Football", "U-6 to U-17", "Licensed coaches, league fixtures every month."],
  [p.gallery[1], "Cricket", "U-10 to U-19", "Turf wickets, bowling machine and video analysis."],
  [p.gallery[5], "Athletics", "Ages 8+", "Sprints, middle distance and jumps on a 400 m track."],
  [p.s.sports, "Little Kickers", "Ages 3 – 5", "Balance, coordination and team games."],
] as const;

function Header() {
  return (
    <header className="sticky top-0 z-30 bg-[#0d1f14] font-kanit">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3 md:px-10">
        <a href="#top" className="flex items-center gap-2 font-teko text-3xl leading-none font-semibold tracking-wide text-white uppercase">
          <Medal className="size-7 text-[#0c8a3e]" aria-hidden /> Champions
        </a>
        <nav aria-label="Primary" className="hidden items-center gap-7 text-sm text-white/75 uppercase md:flex">
          {links.slice(0, 3).map((l) => <a key={l.href} href={l.href} className="hover:text-[#4ade80]">{l.label}</a>)}
          <a href="#trials" className="skew-x-[-10deg] bg-[#0c8a3e] px-5 py-2.5 font-semibold text-white hover:bg-white hover:text-[#0d1f14]">Book a free trial</a>
        </nav>
        <MobileMenu links={links} variant="drawer" buttonClassName="text-white" panelClassName="bg-[#0d1f14] text-white" linkClassName="font-teko text-5xl uppercase" />
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-[#0d1f14]">
      <ScrollZoom from={1.1} to={1} className="absolute inset-0"><Photo photo={p.hero} priority sizes="100vw" className="object-cover opacity-60" frameClassName="absolute inset-0" /></ScrollZoom>
      <div className="absolute inset-0 bg-gradient-to-r from-[#0d1f14] via-[#0d1f14]/70 to-transparent" />
      <svg className="absolute right-0 bottom-0 h-full w-1/2 opacity-20" viewBox="0 0 400 400" preserveAspectRatio="none" aria-hidden><circle cx="400" cy="200" r="90" fill="none" stroke="#fff" strokeWidth="2" /><line x1="400" y1="0" x2="400" y2="400" stroke="#fff" strokeWidth="2" /></svg>
      <div className="relative mx-auto max-w-7xl px-5 py-28 md:px-10 md:py-36">
        <Reveal className="max-w-2xl">
          <p className="font-kanit text-sm tracking-[0.3em] text-[#4ade80] uppercase">Football · Cricket · Athletics</p>
          <h1 className="mt-4 font-teko text-[clamp(4.5rem,12vw,10rem)] leading-[0.82] font-semibold text-white uppercase">Train like<br /><span className="text-[#4ade80]">a champion.</span></h1>
          <p className="mt-6 max-w-lg font-kanit text-lg font-light text-white/75">Professional coaching for kids and teens in Hyderabad. Full-size floodlit pitches, turf wickets and a synthetic track.</p>
          <a href="#trials" className="mt-8 inline-block skew-x-[-10deg] bg-[#0c8a3e] px-8 py-4 font-teko text-2xl tracking-wide text-white uppercase hover:bg-white hover:text-[#0d1f14]">Book a free trial session</a>
        </Reveal>
      </div>
    </section>
  );
}

function Stats() {
  return (
    <section className={`${pitch} px-5 py-12 md:px-10`}>
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 text-center md:grid-cols-4">
        {[[1200, "+", "athletes training"], [46, "", "state-level players"], [9, "", "national medals, 2025"], [18, "", "certified coaches"]].map(([n, s, l]) => (
          <Reveal key={l as string}>
            <CountUp to={n as number} suffix={s as string} className="font-teko text-7xl leading-none font-semibold text-white" />
            <p className="font-kanit text-sm text-white/80 uppercase">{l as string}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Programmes() {
  return (
    <section id="programmes" className="bg-[#f3f8f2] px-5 py-24 md:px-10">
      <div className="mx-auto max-w-7xl">
        <Reveal><h2 className="font-teko text-7xl leading-none font-semibold text-[#0d1f14] uppercase">Programmes</h2></Reveal>
        <Stagger className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {programmes.map(([ph, t, age, d]) => (
            <StaggerItem key={t} as="article" className="group overflow-hidden bg-white font-kanit shadow-sm">
              <div className="relative aspect-[4/3] overflow-hidden"><Photo photo={ph} sizes="(min-width:1024px) 24vw, (min-width:640px) 48vw, 100vw" className="object-cover transition duration-500 group-hover:scale-105" frameClassName="absolute inset-0" /><span className="absolute top-3 left-3 skew-x-[-10deg] bg-[#0c8a3e] px-3 py-1 text-xs font-semibold text-white uppercase">{age}</span></div>
              <div className="border-t-4 border-[#0c8a3e] p-5">
                <h3 className="font-teko text-4xl leading-none font-semibold text-[#0d1f14] uppercase">{t}</h3>
                <p className="mt-2 text-sm font-light text-[#0d1f14]/70">{d}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
        <div className="mt-12 grid gap-4 sm:grid-cols-3">
          {[[Timer, "Fitness testing every term"], [Video, "Match video analysis"], [HeartPulse, "Physio & injury care on site"]].map(([Icon, t]) => {
            const I = Icon as typeof Timer;
            return <Reveal key={t as string} className="flex items-center gap-3 bg-[#0d1f14] p-5 font-kanit text-white"><I className="size-6 text-[#4ade80]" aria-hidden />{t as string}</Reveal>;
          })}
        </div>
      </div>
    </section>
  );
}

function Coaches() {
  const c = [[p.team[1], "Coach Sameer Ali", "Head of football · former pro midfielder"], [p.gallery[4], "Coach Prakash Rao", "Head of cricket · former first-class batsman"], [p.team[2], "Coach Daniel Thomas", "Youth football · match-day lead"]] as const;
  return (
    <section id="coaches" className="bg-[#0d1f14] px-5 py-24 md:px-10">
      <div className="mx-auto max-w-7xl">
        <Reveal><h2 className="font-teko text-7xl leading-none font-semibold text-white uppercase">Coaches</h2></Reveal>
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {c.map(([ph, n, r], i) => (
            <Reveal key={n} delay={i * 0.1} className="font-kanit">
              <div className="relative aspect-[4/5] overflow-hidden"><Photo photo={ph} sizes="(min-width:768px) 30vw, 100vw" className="object-cover" frameClassName="absolute inset-0" /><div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#0d1f14]" /></div>
              <h3 className="-mt-10 relative font-teko text-4xl leading-none font-semibold text-white uppercase">{n}</h3>
              <p className="mt-1 text-sm font-light text-[#4ade80]">{r}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Fees() {
  const f = [["2 sessions / week", "₹3,500", "per month"], ["3 sessions / week", "₹4,800", "per month"], ["Elite squad (5 / week)", "₹7,500", "by selection"], ["Summer camp (4 weeks)", "₹9,000", "April – May"]];
  return (
    <section id="fees" className="bg-[#f3f8f2] px-5 py-24 md:px-10">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2">
        <Reveal className="relative aspect-[4/3] overflow-hidden"><Photo photo={p.gallery[3]} sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" frameClassName="absolute inset-0" /></Reveal>
        <div>
          <Reveal><h2 className="font-teko text-7xl leading-none font-semibold text-[#0d1f14] uppercase">Fees</h2></Reveal>
          <ul className="mt-8 divide-y-2 divide-dashed divide-[#0d1f14]/15 border-y-4 border-[#0d1f14] font-kanit">
            {f.map(([t, pr, n]) => (
              <Reveal as="li" key={t} className="flex items-baseline justify-between gap-4 py-5">
                <span className="text-lg text-[#0d1f14]">{t}</span>
                <span className="text-right"><span className="font-teko text-4xl leading-none font-semibold text-[#0c8a3e]">{pr}</span><span className="block text-xs text-[#0d1f14]/55">{n}</span></span>
              </Reveal>
            ))}
          </ul>
          <p className="mt-4 font-kanit text-sm font-light text-[#0d1f14]/60">Kit, insurance and league registration included. 10% sibling discount.</p>
        </div>
      </div>
    </section>
  );
}

function Trials() {
  return (
    <section id="trials" className={`${pitch} px-5 py-24 md:px-10`}>
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2">
        <Reveal>
          <h2 className="font-teko text-[clamp(4rem,9vw,7rem)] leading-[0.85] font-semibold text-white uppercase">Free trial.<br />Show us what you&apos;ve got.</h2>
          <p className="mt-5 font-kanit text-lg font-light text-white/85">Trials every Saturday, 7 am, at our Gachibowli ground.</p>
        </Reveal>
        <ContactForm
          className="bg-white p-6 font-kanit md:p-8"
          fields={[
            { name: "athlete", label: "Athlete's name", type: "text", required: true, half: true },
            { name: "age", label: "Age", type: "number", required: true, half: true },
            { name: "sport", label: "Sport", type: "select", options: programmes.map((x) => x[1]), required: true, half: true },
            { name: "phone", label: "Parent's phone", type: "tel", required: true, half: true },
            { name: "date", label: "Trial Saturday", type: "date", required: true },
          ]}
          labelClassName="text-sm font-medium text-[#0d1f14] uppercase"
          inputClassName="border-2 border-[#0d1f14]/15 bg-[#f3f8f2] px-3.5 py-2.5 text-[#0d1f14] focus:border-[#0c8a3e]"
          buttonClassName="w-full skew-x-[-6deg] bg-[#0d1f14] py-4 font-teko text-2xl tracking-wide text-white uppercase hover:bg-[#0c8a3e]"
          submitLabel="Book my trial"
          successClassName="text-[#0d1f14]"
          successTitle="You're on the team sheet!"
          successMessage="We'll SMS the reporting time and what to bring."
        />
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section id="faq" className="bg-[#0d1f14] px-5 py-24 font-kanit text-[#f3f8f2] md:px-10">
      <div className="mx-auto max-w-4xl">
        <h2 className="font-teko text-7xl leading-none font-semibold uppercase">
          Sideline <span className="text-[#4ade80]">questions</span>
        </h2>
        <Reveal className="mt-10">
          <Accordion
            items={[
              { title: "What age groups do you coach?", content: "U-8 to U-18 in football and cricket, and from age 6 in swimming and tennis. Adult leagues run on weekends." },
              { title: "Is kit included in the fees?", content: "The academy jersey and training bib are included. Boots, pads and rackets are the player's own." },
              { title: "What happens when it rains?", content: "Sessions move to our covered turf and fitness hall, so training never stops in the monsoon." },
              { title: "Do players get selected for tournaments?", content: "Squads are picked every term from training performance. Every player gets match time in the inter-academy league." },
            ]}
            itemClassName="border-b-2 border-dashed border-[#f3f8f2]/25"
            buttonClassName="py-5 font-teko text-3xl uppercase"
            panelClassName="pb-5 text-[#f3f8f2]/70"
          />
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#0d1f14] px-5 py-10 font-kanit text-sm text-white/55 md:px-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 md:flex-row">
        <p className="font-teko text-3xl leading-none font-semibold text-white uppercase">Champions Sports Academy</p>
        <p>Gachibowli, Hyderabad · 040 4020 1188</p>
        <p>© 2026</p>
      </div>
    </footer>
  );
}

export default function Academy07() {
  return (
    <div className="bg-[#f3f8f2]">
      <Header />
      <main>
        <Hero />
        <Stats />
        <Programmes />
        <Coaches />
        <Fees />
        <Faq />
        <Trials />
      </main>
      <Footer />
    </div>
  );
}
