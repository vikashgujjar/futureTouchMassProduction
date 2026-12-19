import { Users } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Reveal, Stagger, StaggerItem } from "@/components/animations/Reveal";
import { Parallax } from "@/components/animations/Motion";
import { getPhotos } from "@/lib/images";

/* Ascend CrossFit — "Box Community": concrete texture, orange highlights, chalk WOD board. */

const p = getPhotos("gym-07");
const links = [
  { label: "WOD", href: "#wod" },
  { label: "Programs", href: "#programs" },
  { label: "Community", href: "#community" },
  { label: "Drop in", href: "#dropin" },
];
const concrete = "bg-[#1a1a1a] bg-[radial-gradient(rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:6px_6px]";

function Header() {
  return (
    <header className={`sticky top-0 z-40 border-b-2 border-[#ff7b00] ${concrete}`}>
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
        <a href="#top" className="flex items-center gap-2 font-barlow-condensed text-3xl font-extrabold tracking-wide text-[#ececec] uppercase">
          <span className="grid size-9 rotate-45 place-items-center bg-[#ff7b00]"><span className="-rotate-45 text-lg text-[#1a1a1a]">A</span></span>
          Ascend
        </a>
        <nav aria-label="Primary" className="hidden gap-8 font-barlow-condensed text-lg font-semibold tracking-widest text-[#ececec]/70 uppercase md:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="hover:text-[#ff7b00]">{l.label}</a>
          ))}
        </nav>
        <MobileMenu links={links} variant="drawer" buttonClassName="text-[#ececec]" panelClassName={`${concrete} text-[#ececec]`} linkClassName="font-barlow-condensed text-4xl font-extrabold uppercase" />
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden text-[#ececec]">
      <Parallax offset={80} className="absolute inset-0">
        <Photo photo={p.hero} priority sizes="100vw" frameClassName="absolute inset-0" />
      </Parallax>
      <div className="absolute inset-0 bg-[#1a1a1a]/70" />
      <div className="relative mx-auto max-w-7xl px-5 py-32 md:py-44">
        <Reveal variant="up">
          <p className="font-work-sans text-sm tracking-[0.3em] text-[#ff7b00] uppercase">CrossFit affiliate · Koramangala</p>
          <h1 className="mt-4 max-w-4xl font-barlow-condensed text-[clamp(3.5rem,10vw,8.5rem)] leading-[0.85] font-extrabold uppercase">
            Stronger <span className="text-[#ff7b00]">together.</span>
          </h1>
          <p className="mt-6 max-w-lg font-work-sans text-lg text-[#ececec]/75">Constantly varied, functional movement — coached, scaled and cheered on by 300 members who&apos;ll know your name by Friday.</p>
          <a href="#dropin" className="mt-8 inline-block bg-[#ff7b00] px-8 py-4 font-barlow-condensed text-2xl font-bold text-[#1a1a1a] uppercase hover:bg-[#ececec]">Free intro class</a>
        </Reveal>
      </div>
    </section>
  );
}

function Wod() {
  return (
    <section id="wod" className={`${concrete} px-5 py-24 text-[#ececec]`}>
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <h2 className="font-barlow-condensed text-6xl font-extrabold uppercase">Today&apos;s <span className="text-[#ff7b00]">WOD</span></h2>
          <p className="mt-4 font-work-sans text-[#ececec]/65">Programmed by Head Coach Nikhil. Every movement scales — from first-timers to Games hopefuls.</p>
          <ul className="mt-8 space-y-2 font-work-sans text-sm text-[#ececec]/70">
            <li>06:00 · 07:00 · 08:00 · 12:30</li>
            <li>17:30 · 18:30 · 19:30</li>
          </ul>
        </div>
        <Reveal variant="fade" className="rounded-md border-[10px] border-[#5c4630] bg-[#232823] p-8 font-barlow-condensed text-[#ececec] shadow-2xl lg:col-span-8">
          <div className="flex items-baseline justify-between border-b border-dashed border-white/25 pb-3">
            <p className="text-3xl tracking-wide uppercase">&ldquo;Ascent&rdquo;</p>
            <p className="text-lg text-white/60">Tue · 16 Dec</p>
          </div>
          <div className="mt-6 grid gap-8 md:grid-cols-2">
            <div>
              <p className="text-xl text-[#ff7b00] uppercase">A. Strength</p>
              <p className="mt-2 text-2xl">Back squat</p>
              <p className="text-xl text-white/70">5 × 3 @ 82% · rest 2:00</p>
            </div>
            <div>
              <p className="text-xl text-[#ff7b00] uppercase">B. Metcon — 18 min AMRAP</p>
              <ul className="mt-2 space-y-1 text-2xl">
                <li>12 wall balls (9/6 kg)</li>
                <li>9 toes-to-bar</li>
                <li>6 power cleans (60/40 kg)</li>
                <li>200 m run</li>
              </ul>
            </div>
          </div>
          <div className="mt-8 border-t border-dashed border-white/25 pt-4">
            <p className="text-lg text-white/60 uppercase">Leaderboard (Rx)</p>
            <ol className="mt-2 grid grid-cols-3 gap-4 text-xl">
              <li>1. Priya K — 7+14</li>
              <li>2. Arvind S — 7+3</li>
              <li>3. Sam T — 6+22</li>
            </ol>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Programs() {
  const pr = [
    { t: "CrossFit", d: "60-min coached classes. Strength + metcon.", photo: p.s.hiit },
    { t: "Olympic lifting", d: "Snatch and clean & jerk technique blocks.", photo: p.s.strength },
    { t: "Engine", d: "Rower, bike and run endurance work.", photo: p.s.cardio },
    { t: "Teens", d: "Ages 12–17, movement quality first.", photo: p.s.coaching },
  ];
  return (
    <section id="programs" className="bg-[#ececec] px-5 py-24">
      <div className="mx-auto max-w-7xl">
        <h2 className="font-barlow-condensed text-6xl font-extrabold text-[#1a1a1a] uppercase">Programs</h2>
        <Stagger className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {pr.map((x) => (
            <StaggerItem key={x.t} className="group bg-white">
              <Photo photo={x.photo} sizes="(min-width:1024px) 25vw, 50vw" frameClassName="aspect-[4/5]" className="grayscale transition group-hover:grayscale-0" />
              <div className="border-t-4 border-[#ff7b00] p-5">
                <h3 className="font-barlow-condensed text-3xl font-bold text-[#1a1a1a] uppercase">{x.t}</h3>
                <p className="font-work-sans text-sm text-[#1a1a1a]/65">{x.d}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function Community() {
  return (
    <section id="community" className={`${concrete} px-5 py-24 text-[#ececec]`}>
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 className="font-barlow-condensed text-6xl font-extrabold uppercase">The community</h2>
          <p className="flex items-center gap-2 font-work-sans text-[#ececec]/65"><Users className="size-5 text-[#ff7b00]" aria-hidden /> 312 members · 41 Open athletes</p>
        </div>
        <div className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-4">
          {[p.about, p.gallery[0], p.gallery[1], p.gallery[2], p.gallery[3], p.s.boxing, p.cta, p.gallery[4]].map((ph, i) => (
            <Reveal key={ph.id || i} variant="clip" delay={(i % 4) * 0.06} className={i === 0 || i === 5 ? "col-span-2 row-span-2" : ""}>
              <Photo photo={ph} sizes="(min-width:768px) 25vw, 50vw" frameClassName="h-full min-h-[180px]" />
            </Reveal>
          ))}
        </div>
        <blockquote className="mx-auto mt-16 max-w-3xl text-center font-barlow-condensed text-4xl leading-tight uppercase">
          &ldquo;I came for the fitness. I stayed because 6am class became my family.&rdquo;
          <footer className="mt-4 font-work-sans text-sm tracking-widest text-[#ff7b00] normal-case">— Divya, member since 2019</footer>
        </blockquote>
      </div>
    </section>
  );
}

function DropIn() {
  return (
    <section id="dropin" className="bg-[#ff7b00] px-5 py-24">
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-2">
        <div>
          <h2 className="font-barlow-condensed text-6xl leading-none font-extrabold text-[#1a1a1a] uppercase">Your first class is free</h2>
          <p className="mt-4 font-work-sans text-[#1a1a1a]/80">Travelling CrossFitter? Drop-ins are ₹800 with your home-box card.</p>
          <p className="mt-6 font-work-sans text-sm text-[#1a1a1a]/70">Unlimited membership ₹7,500/month · 3× week ₹5,500/month</p>
        </div>
        <ContactForm
          className="bg-[#1a1a1a] p-8 font-work-sans"
          fields={[
            { name: "name", label: "Name", type: "text", required: true, half: true },
            { name: "phone", label: "Phone", type: "tel", required: true, half: true },
            { name: "type", label: "I'm a…", type: "select", options: ["Complete beginner", "Gym-goer, new to CrossFit", "CrossFitter dropping in"], required: true },
            { name: "date", label: "Date", type: "date", required: true },
          ]}
          labelClassName="text-xs tracking-widest text-[#ececec]/60 uppercase"
          inputClassName="border-2 border-[#ececec]/15 bg-[#232323] px-4 py-3 text-[#ececec] focus:border-[#ff7b00]"
          buttonClassName="w-full bg-[#ff7b00] py-4 font-barlow-condensed text-2xl font-bold text-[#1a1a1a] uppercase"
          successClassName="text-[#ececec]"
          submitLabel="Count me in"
          successTitle="3… 2… 1… Go!"
          successMessage="See you at the box. Bring water and a good attitude."
        />
      </div>
    </section>
  );
}

function OnRamp() {
  const w = [
    ["Week 1", "Movement basics", "Squat, hinge, press and the nine foundational lifts."],
    ["Week 2", "Gymnastics & engine", "Pull-ups, ring rows, rowing and bike pacing."],
    ["Week 3", "Barbell skills", "Clean, jerk and snatch progressions with an empty bar."],
    ["Week 4", "First WODs", "Scaled class workouts with your coach beside you."],
  ];
  return (
    <section id="on-ramp" className="bg-[#1a1a1a] px-5 py-24 font-work-sans text-[#ececec]">
      <div className="mx-auto max-w-7xl">
        <h2 className="font-barlow-condensed text-6xl font-extrabold uppercase">
          On-ramp <span className="text-[#ff7b00]">in 4 weeks</span>
        </h2>
        <p className="mt-4 max-w-xl text-[#ececec]/70">Eight small-group sessions before you join regular classes. ₹4,000, credited to your first month.</p>
        <div className="mt-12 grid gap-4 md:grid-cols-4">
          {w.map(([wk, t, d], i) => (
            <Reveal key={wk} delay={i * 0.1} className="border-t-4 border-[#ff7b00] bg-[#232323] p-6">
              <p className="font-barlow-condensed text-lg font-bold tracking-widest text-[#ff7b00] uppercase">{wk}</p>
              <h3 className="mt-2 font-barlow-condensed text-3xl font-extrabold uppercase">{t}</h3>
              <p className="mt-2 text-sm text-[#ececec]/70">{d}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Schedule() {
  const s = [
    ["Mon–Fri", "6:00 · 7:00 · 8:00 · 18:00 · 19:00 · 20:00"],
    ["Saturday", "8:00 partner WOD · 10:00 open gym"],
    ["Sunday", "9:00 community workout, all levels"],
  ];
  return (
    <section id="schedule" className="bg-[#ececec] px-5 py-24 font-work-sans">
      <div className="mx-auto max-w-7xl">
        <h2 className="font-barlow-condensed text-6xl font-extrabold text-[#1a1a1a] uppercase">Class times</h2>
        <div className="mt-10 divide-y-2 divide-[#1a1a1a] border-y-2 border-[#1a1a1a]">
          {s.map(([d, t], i) => (
            <Reveal key={d} variant="left" delay={i * 0.08} className="grid gap-2 py-6 md:grid-cols-[220px_1fr]">
              <p className="font-barlow-condensed text-3xl font-extrabold text-[#1a1a1a] uppercase">{d}</p>
              <p className="self-center text-lg text-[#1a1a1a]/80">{t}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className={`${concrete} px-5 py-10 font-work-sans text-sm text-[#ececec]/55`}>
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 md:flex-row">
        <p className="font-barlow-condensed text-2xl font-extrabold text-[#ececec] uppercase">Ascend CrossFit</p>
        <p>80 Feet Road, 4th Block, Koramangala, Bengaluru</p>
        <a href="mailto:coach@ascendcf.in" className="hover:text-[#ff7b00]">coach@ascendcf.in</a>
        <p>© 2026 · Official CrossFit affiliate</p>
      </div>
    </footer>
  );
}

export default function Gym07() {
  return (
    <div className="bg-[#1a1a1a]">
      <Header />
      <main>
        <Hero />
        <Wod />
        <Programs />
        <Community />
        <OnRamp />
        <Schedule />
        <DropIn />
      </main>
      <Footer />
    </div>
  );
}
