import { Bike, Music } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Reveal, Stagger, StaggerItem } from "@/components/animations/Reveal";
import { Marquee } from "@/components/animations/Marquee";
import { SplitWords } from "@/components/animations/Motion";
import { getPhotos } from "@/lib/images";
import { Accordion } from "@/components/ui/Disclosure";

/* Velocity Spin — "Rhythm Ride": ultraviolet gradients, beat bars, Syne + Outfit. */

const p = getPhotos("gym-08");
const links = [
  { label: "Rides", href: "#rides" },
  { label: "Instructors", href: "#instructors" },
  { label: "Pricing", href: "#pricing" },
  { label: "Book a bike", href: "#book" },
];

function Beat({ n = 24, className }: { n?: number; className?: string }) {
  return (
    <div aria-hidden className={`flex h-16 items-end gap-1 ${className ?? ""}`}>
      {Array.from({ length: n }).map((_, i) => (
        <span
          key={i}
          className="w-1.5 origin-bottom animate-pulse rounded-full bg-gradient-to-t from-[#9b5cff] to-[#ff5ce1]"
          style={{ height: `${25 + ((i * 37) % 75)}%`, animationDelay: `${(i % 6) * 0.15}s`, animationDuration: `${0.8 + (i % 4) * 0.2}s` }}
        />
      ))}
    </div>
  );
}

function Header() {
  return (
    <header className="absolute inset-x-0 top-0 z-40 font-outfit">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-6">
        <a href="#top" className="font-syne text-2xl font-extrabold text-white">velocity</a>
        <nav aria-label="Primary" className="hidden gap-8 text-sm text-white/75 md:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="hover:text-white">{l.label}</a>
          ))}
        </nav>
        <MobileMenu links={links} variant="fullscreen" buttonClassName="text-white" panelClassName="bg-gradient-to-br from-[#12002b] via-[#3b0a7a] to-[#9b5cff] text-white" linkClassName="font-syne text-5xl font-extrabold" />
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative min-h-svh overflow-hidden bg-[#12002b] px-5 pt-32 pb-16 text-white">
      <Photo photo={p.hero} priority sizes="100vw" frameClassName="absolute inset-0" className="opacity-40 mix-blend-luminosity" />
      <div className="absolute inset-0 bg-gradient-to-br from-[#12002b] via-[#3b0a7a]/80 to-[#9b5cff]/40" />
      <div className="relative mx-auto flex min-h-[70svh] max-w-7xl flex-col justify-end">
        <p className="flex items-center gap-2 font-outfit text-sm text-white/70"><Music className="size-4" aria-hidden /> Now playing: Saturday Night Throwback · 128 BPM</p>
        <h1 className="mt-4 max-w-5xl font-syne text-[clamp(3.2rem,9vw,8.5rem)] leading-[0.9] font-extrabold">
          <SplitWords text="Ride to the rhythm." />
        </h1>
        <div className="mt-8 flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <p className="max-w-md font-outfit text-lg text-white/75">45 minutes. 52 bikes. One beat. Indoor cycling in the dark, lit only by the music.</p>
          <Beat />
        </div>
        <a href="#book" className="mt-8 self-start rounded-full bg-white px-8 py-4 font-syne font-bold text-[#12002b] hover:bg-[#9b5cff] hover:text-white">Book your first ride free</a>
      </div>
    </section>
  );
}

function Rides() {
  const r = [
    { t: "Rhythm 45", d: "Choreography on the bike, all to the beat.", bpm: "120–130 BPM", photo: p.s.cardio },
    { t: "Climb", d: "Heavy resistance, slow cadence, big hills.", bpm: "70–90 RPM", photo: p.s.hiit },
    { t: "Power Intervals", d: "Data-driven sprints with live leaderboard.", bpm: "FTP-based", photo: p.s.strength },
    { t: "Theme Night", d: "Bollywood, 2000s, techno. Costumes encouraged.", bpm: "Fridays 8pm", photo: p.gallery[0] },
  ];
  return (
    <section id="rides" className="bg-[#12002b] px-5 py-24 text-white">
      <Marquee className="mb-16 font-syne text-6xl font-extrabold text-transparent [-webkit-text-stroke:1px_#9b5cff]" speed={30}>
        {["RHYTHM", "CLIMB", "SPRINT", "SWEAT", "REPEAT"].map((t) => (
          <span key={t} className="mx-8">{t}</span>
        ))}
      </Marquee>
      <div className="mx-auto max-w-7xl">
        <Stagger className="grid gap-5 md:grid-cols-2">
          {r.map((x) => (
            <StaggerItem key={x.t} className="group relative overflow-hidden rounded-[2rem]">
              <Photo photo={x.photo} sizes="(min-width:768px) 50vw, 100vw" frameClassName="aspect-[16/10]" className="transition duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#12002b] via-[#12002b]/30 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6">
                <span className="rounded-full bg-[#9b5cff] px-3 py-1 font-outfit text-xs">{x.bpm}</span>
                <h3 className="mt-3 font-syne text-3xl font-extrabold">{x.t}</h3>
                <p className="font-outfit text-white/75">{x.d}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function Instructors() {
  const t = [
    { n: "Zara", s: "Pop · House" },
    { n: "Vikram", s: "Rock · Climbs" },
    { n: "Ishita", s: "Bollywood · Hip-hop" },
  ];
  return (
    <section id="instructors" className="bg-gradient-to-b from-[#12002b] to-[#2a0663] px-5 py-24 text-white">
      <div className="mx-auto max-w-7xl">
        <h2 className="font-syne text-5xl font-extrabold">Your DJs on wheels</h2>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {t.map((x, i) => (
            <Reveal key={x.n} delay={i * 0.1} className="rounded-[2rem] bg-white/5 p-3 ring-1 ring-white/10">
              <Photo photo={p.team[i]} sizes="(min-width:768px) 33vw, 100vw" frameClassName="aspect-[4/5] rounded-[1.5rem]" />
              <div className="flex items-center justify-between p-3">
                <p className="font-syne text-2xl font-extrabold">{x.n}</p>
                <p className="font-outfit text-sm text-[#c9a8ff]">{x.s}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Pricing() {
  const k = [
    ["First ride", "Free"],
    ["Single ride", "₹950"],
    ["10 rides", "₹8,000"],
    ["Unlimited / mo", "₹9,500"],
  ];
  return (
    <section id="pricing" className="bg-[#2a0663] px-5 py-24 text-white">
      <div className="mx-auto max-w-5xl">
        <h2 className="text-center font-syne text-5xl font-extrabold">Pick your pace</h2>
        <div className="mt-12 grid gap-4 md:grid-cols-4">
          {k.map(([n, pr], i) => (
            <Reveal key={n} variant="scale" delay={i * 0.08} className={`rounded-3xl p-6 text-center ${i === 2 ? "bg-gradient-to-br from-[#9b5cff] to-[#ff5ce1]" : "bg-white/5 ring-1 ring-white/15"}`}>
              <Bike className="mx-auto size-7" aria-hidden />
              <p className="mt-4 font-outfit text-white/80">{n}</p>
              <p className="mt-1 font-syne text-4xl font-extrabold">{pr}</p>
            </Reveal>
          ))}
        </div>
        <p className="mt-6 text-center font-outfit text-sm text-white/60">Shoes, towels and water included. Rides expire after 90 days.</p>
      </div>
    </section>
  );
}

function Book() {
  return (
    <section id="book" className="bg-[#12002b] px-5 py-24 text-white">
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-2">
        <div>
          <h2 className="font-syne text-5xl font-extrabold">Claim your bike</h2>
          <p className="mt-4 font-outfit text-white/65">Pick a row near the front for the full experience — or hide at the back. No judgement.</p>
          <Beat n={32} className="mt-10" />
        </div>
        <ContactForm
          className="rounded-[2rem] bg-white/5 p-8 font-outfit ring-1 ring-white/10"
          fields={[
            { name: "name", label: "Name", type: "text", required: true, half: true },
            { name: "phone", label: "Phone", type: "tel", required: true, half: true },
            { name: "ride", label: "Ride", type: "select", options: ["Rhythm 45", "Climb", "Power Intervals", "Theme Night"], required: true, half: true },
            { name: "date", label: "Date", type: "date", required: true, half: true },
            { name: "shoe", label: "Shoe size (UK)", type: "number" },
          ]}
          labelClassName="text-sm text-white/60"
          inputClassName="rounded-2xl border border-white/15 bg-[#12002b] px-4 py-3 text-white focus:border-[#9b5cff]"
          buttonClassName="w-full rounded-full bg-gradient-to-r from-[#9b5cff] to-[#ff5ce1] py-4 font-syne font-bold"
          submitLabel="Book bike"
          successTitle="Bike locked in 🚲"
          successMessage="Arrive 10 minutes early so we can set up your bike height."
        />
      </div>
    </section>
  );
}

function Setlist() {
  const t = [
    ["Warm-up", "Deep house", "100 bpm", "5 min"],
    ["Climb", "Afrobeats", "118 bpm", "10 min"],
    ["Sprints", "Drum & bass", "172 bpm", "8 min"],
    ["Rhythm hills", "Bollywood remix", "128 bpm", "12 min"],
    ["Cool-down", "Lo-fi", "80 bpm", "5 min"],
  ];
  return (
    <section id="setlist" className="bg-gradient-to-b from-[#12002b] to-[#2a0663] px-5 py-24 font-outfit text-white">
      <div className="mx-auto max-w-4xl">
        <p className="text-sm font-semibold tracking-[0.3em] text-[#ff5ce1] uppercase">Tonight&apos;s ride</p>
        <h2 className="mt-3 font-syne text-5xl font-extrabold">The setlist</h2>
        <ol className="mt-12 space-y-3">
          {t.map(([part, genre, bpm, len], i) => (
            <Reveal as="li" key={part} variant="right" delay={i * 0.07} className="flex items-center gap-5 rounded-2xl border border-[#9b5cff]/30 bg-white/5 px-6 py-5">
              <span className="font-syne text-2xl font-extrabold text-[#9b5cff]">{String(i + 1).padStart(2, "0")}</span>
              <div className="flex-1">
                <h3 className="font-syne text-xl font-bold">{part}</h3>
                <p className="text-sm text-[#c9a8ff]">{genre}</p>
              </div>
              <span className="rounded-full bg-[#ff5ce1]/15 px-3 py-1 text-xs font-semibold text-[#ff5ce1]">{bpm}</span>
              <span className="hidden text-sm text-white/60 sm:block">{len}</span>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section id="faq" className="bg-[#12002b] px-5 py-24 font-outfit text-white">
      <div className="mx-auto max-w-3xl">
        <h2 className="font-syne text-5xl font-extrabold">First ride?</h2>
        <Reveal className="mt-10">
          <Accordion
            items={[
              { title: "Do I need cycling shoes?", content: "No. We have clip-in shoes in every size at the front desk, free with your first ride." },
              { title: "Can I keep up?", content: "You control the resistance on your bike. Ride to the beat, not to anyone else's pace." },
              { title: "What should I wear?", content: "Fitted shorts or leggings and a light top. Bring water; towels are on us." },
            ]}
            itemClassName="mb-3 rounded-2xl border border-[#9b5cff]/30 bg-[#2a0663]/60"
            buttonClassName="px-6 py-5 font-syne text-lg font-bold"
            panelClassName="px-6 pb-5 text-white/70"
          />
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="overflow-hidden bg-[#12002b] px-5 pt-10 pb-8 font-outfit text-sm text-white/50">
      <p className="text-center font-syne text-[14vw] leading-none font-extrabold text-transparent [-webkit-text-stroke:1px_#9b5cff]">velocity</p>
      <div className="mx-auto mt-6 flex max-w-7xl flex-col justify-between gap-3 md:flex-row">
        <p>Phoenix Palladium, Lower Parel, Mumbai</p>
        <a href="mailto:ride@velocityspin.in" className="hover:text-white">ride@velocityspin.in</a>
        <p>© 2026 Velocity Spin</p>
      </div>
    </footer>
  );
}

export default function Gym08() {
  return (
    <div className="bg-[#12002b]">
      <Header />
      <main>
        <Hero />
        <Rides />
        <Instructors />
        <Pricing />
        <Setlist />
        <Faq />
        <Book />
      </main>
      <Footer />
    </div>
  );
}
