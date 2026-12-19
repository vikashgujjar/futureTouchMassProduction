import { Globe2, Video, Award } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Reveal, Stagger, StaggerItem } from "@/components/animations/Reveal";
import { Marquee } from "@/components/animations/Marquee";
import { PlacementQuiz } from "@/templates/widgets";
import { getPhotos } from "@/lib/images";
import { Accordion } from "@/components/ui/Disclosure";

/* LinguaPro Institute — "Global Language": crisp white, signal red, ink navy, CEFR level path. Red Hat Display + Fraunces. */

const p = getPhotos("academy-08");
const links = [
  { label: "Languages", href: "#languages" },
  { label: "Levels", href: "#levels" },
  { label: "Placement test", href: "#placement" },
  { label: "Enrol", href: "#enrol" },
];

const languages = [
  ["French", "Bonjour", "DELF / DALF", "#1d3557"],
  ["German", "Hallo", "Goethe-Zertifikat", "#e63946"],
  ["Spanish", "Hola", "DELE", "#f4a261"],
  ["Japanese", "こんにちは", "JLPT N5 – N2", "#2a9d8f"],
  ["Business English", "Hello", "Cambridge B2 / C1", "#457b9d"],
] as const;
const levels = [["A1", "Breakthrough", "Introduce yourself, order food"], ["A2", "Waystage", "Everyday conversations"], ["B1", "Threshold", "Travel, work, opinions"], ["B2", "Vantage", "Meetings, news, nuance"], ["C1", "Advanced", "Fluent professional use"]];

function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-[#1d3557]/10 bg-white/95 font-red-hat backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-10">
        <a href="#top" className="flex items-center gap-2 text-xl font-black text-[#1d3557]">
          <span className="grid size-9 place-items-center rounded-full bg-[#e63946] text-white"><Globe2 className="size-5" aria-hidden /></span> LinguaPro
        </a>
        <nav aria-label="Primary" className="hidden items-center gap-7 text-sm font-semibold text-[#1d3557]/70 md:flex">
          {links.slice(0, 3).map((l) => <a key={l.href} href={l.href} className="hover:text-[#e63946]">{l.label}</a>)}
          <a href="#enrol" className="rounded-full bg-[#e63946] px-5 py-2.5 text-white hover:bg-[#1d3557]">Enrol now</a>
        </nav>
        <MobileMenu links={links} variant="dropdown" buttonClassName="text-[#1d3557]" panelClassName="bg-white text-[#1d3557] border-b border-[#1d3557]/10" linkClassName="text-2xl font-black" />
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="bg-white px-5 pt-14 pb-20 md:px-10">
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
        <Reveal>
          <p className="font-fraunces text-xl text-[#e63946] italic">Bonjour · Hallo · Hola · こんにちは</p>
          <h1 className="mt-4 font-red-hat text-[clamp(2.8rem,6vw,5.4rem)] leading-[1] font-black text-[#1d3557]">Speak to the world. <span className="font-fraunces font-normal text-[#e63946] italic">Confidently.</span></h1>
          <p className="mt-6 max-w-lg font-red-hat text-lg text-[#1d3557]/70">French, German, Spanish, Japanese and Business English, from A1 to C1, with native-speaker teachers in Delhi and live online.</p>
          <div className="mt-8 flex flex-wrap gap-3 font-red-hat font-bold">
            <a href="#placement" className="rounded-full bg-[#1d3557] px-7 py-4 text-white hover:bg-[#e63946]">Find my level — 2 min</a>
            <a href="#languages" className="rounded-full border-2 border-[#1d3557]/20 px-7 py-4 text-[#1d3557] hover:border-[#e63946]">Browse languages</a>
          </div>
        </Reveal>
        <Reveal variant="scale" className="relative aspect-[4/3] overflow-hidden rounded-[2rem]"><Photo photo={p.hero} priority sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" frameClassName="absolute inset-0" /></Reveal>
      </div>
    </section>
  );
}

function Languages() {
  return (
    <section id="languages" className="bg-[#f1f5fb] px-5 py-24 md:px-10">
      <div className="mx-auto max-w-7xl">
        <Reveal><h2 className="font-red-hat text-5xl font-black text-[#1d3557]">Languages</h2></Reveal>
        <Stagger className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {languages.map(([n, hello, exam, col]) => (
            <StaggerItem key={n} as="article" className="group relative overflow-hidden rounded-3xl bg-white p-6 font-red-hat shadow-sm transition hover:-translate-y-1">
              <span className="absolute inset-x-0 top-0 h-2" style={{ background: col }} />
              <p className="font-fraunces text-3xl italic" style={{ color: col }}>{hello}</p>
              <h3 className="mt-6 text-2xl font-black text-[#1d3557]">{n}</h3>
              <p className="mt-1 text-sm text-[#1d3557]/60">Exam prep: {exam}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function Levels() {
  return (
    <section id="levels" className="bg-white px-5 py-24 md:px-10">
      <div className="mx-auto max-w-7xl">
        <Reveal><h2 className="font-red-hat text-5xl font-black text-[#1d3557]">Your path, level by level</h2></Reveal>
        <ol className="relative mt-14 grid gap-8 md:grid-cols-5">
          <span className="absolute top-8 right-[10%] left-[10%] hidden h-1 rounded-full bg-gradient-to-r from-[#1d3557] to-[#e63946] md:block" aria-hidden />
          {levels.map(([c, n, d], i) => (
            <Reveal as="li" key={c} delay={i * 0.08} className="relative text-center font-red-hat">
              <span className="relative mx-auto grid size-16 place-items-center rounded-full border-4 border-white font-fraunces text-2xl text-white shadow-lg" style={{ background: i < 2 ? "#1d3557" : i < 4 ? "#457b9d" : "#e63946" }}>{c}</span>
              <h3 className="mt-4 text-lg font-black text-[#1d3557]">{n}</h3>
              <p className="text-sm text-[#1d3557]/60">{d}</p>
              <p className="mt-1 text-xs font-semibold text-[#e63946]">~{60 + i * 20} hrs</p>
            </Reveal>
          ))}
        </ol>
        <div className="mt-16 grid gap-4 sm:grid-cols-3">
          {[[Video, "Live online or in-class", "Same teachers, same syllabus."], [Award, "Full mock exams", "Timed papers in real exam conditions."], [Globe2, "Conversation clubs", "Free Friday meetups for all levels."]].map(([Icon, t, d]) => {
            const I = Icon as typeof Video;
            return (
              <Reveal key={t as string} className="flex gap-4 rounded-2xl border border-[#1d3557]/10 p-5 font-red-hat">
                <I className="size-6 shrink-0 text-[#e63946]" aria-hidden />
                <div><h3 className="font-bold text-[#1d3557]">{t as string}</h3><p className="text-sm text-[#1d3557]/60">{d as string}</p></div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Placement() {
  return (
    <section id="placement" className="bg-[#1d3557] px-5 py-24 md:px-10">
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1fr_1.2fr]">
        <Reveal>
          <h2 className="font-red-hat text-5xl font-black text-white">Not sure where to start?</h2>
          <p className="mt-4 font-fraunces text-xl text-white/75 italic">Take our six-question French check and we&apos;ll suggest the right batch.</p>
          <div className="relative mt-8 aspect-[16/10] overflow-hidden rounded-3xl"><Photo photo={p.gallery[5]} sizes="(min-width:1024px) 40vw, 100vw" className="object-cover" frameClassName="absolute inset-0" /></div>
        </Reveal>
        <Reveal variant="right" delay={0.1}><PlacementQuiz /></Reveal>
      </div>
    </section>
  );
}

function Teachers() {
  return (
    <section className="bg-white py-24">
      <div className="border-y border-[#1d3557]/10 py-5">
        <Marquee speed={40}>
          {["Merci", "Danke", "Gracias", "ありがとう", "Thank you", "Grazie", "Obrigado"].map((t) => <span key={t} className="mx-8 font-fraunces text-5xl text-[#1d3557]/20 italic">{t}</span>)}
        </Marquee>
      </div>
      <div className="mx-auto mt-16 grid max-w-6xl gap-10 px-5 md:grid-cols-2 md:px-10">
        {([[p.team[1], "Claire Dubois", "Head of French · 14 years teaching, from Lyon"], [null, "Jonas Becker", "German & Business English · from Hamburg"]] as const).map(([ph, n, r], i) => (
          <Reveal key={n} delay={i * 0.1} className="flex items-center gap-6 font-red-hat">
            <span className="relative grid size-32 shrink-0 place-items-center overflow-hidden rounded-3xl bg-[#1d3557] font-fraunces text-4xl text-white italic">{ph ? <Photo photo={ph} sizes="128px" className="object-cover" frameClassName="absolute inset-0" /> : n.split(" ").map((w) => w[0]).join("")}</span>
            <div><h3 className="text-2xl font-black text-[#1d3557]">{n}</h3><p className="text-[#1d3557]/60">{r}</p></div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Enrol() {
  return (
    <section id="enrol" className="bg-[#e63946] px-5 py-24 md:px-10">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2">
        <Reveal>
          <h2 className="font-red-hat text-5xl font-black text-white">Enrol for the July batch</h2>
          <p className="mt-4 font-fraunces text-xl text-white/90 italic">Seats are capped at 12 per batch.</p>
          <div className="relative mt-8 aspect-[16/10] overflow-hidden rounded-3xl"><Photo photo={p.s.study} sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" frameClassName="absolute inset-0" /></div>
        </Reveal>
        <ContactForm
          className="rounded-3xl bg-white p-6 font-red-hat md:p-8"
          fields={[
            { name: "name", label: "Name", type: "text", required: true, half: true },
            { name: "email", label: "Email", type: "email", required: true, half: true },
            { name: "phone", label: "Phone", type: "tel", required: true, half: true },
            { name: "language", label: "Language", type: "select", options: languages.map((l) => l[0]), required: true, half: true },
            { name: "level", label: "Level", type: "select", options: levels.map((l) => `${l[0]} — ${l[1]}`).concat("Not sure"), required: true, half: true },
            { name: "mode", label: "Mode", type: "select", options: ["In class (Delhi)", "Live online"], required: true, half: true },
          ]}
          labelClassName="text-sm font-bold text-[#1d3557]"
          inputClassName="rounded-xl border-2 border-[#1d3557]/10 bg-[#f1f5fb] px-4 py-3 text-[#1d3557] focus:border-[#e63946]"
          buttonClassName="w-full rounded-full bg-[#1d3557] py-4 font-bold text-white hover:bg-[#e63946]"
          submitLabel="Reserve my seat"
          successClassName="text-[#1d3557]"
          successTitle="Merci ! 🎉"
          successMessage="Your seat is held for 48 hours. We'll send the payment link by email."
        />
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section id="faq" className="bg-[#f1f5fb] px-5 py-24 font-red-hat md:px-10">
      <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-[1fr_2fr]">
        <h2 className="font-red-hat text-5xl font-black text-[#1d3557]">
          Questions? <span className="font-fraunces font-normal text-[#e63946] italic">Réponses.</span>
        </h2>
        <Reveal>
          <Accordion
            items={[
              { title: "How long does each CEFR level take?", content: "About 60 to 80 hours of classes per level, which is roughly three months at three classes a week." },
              { title: "Are classes online or in person?", content: "Both. Every batch runs in our classroom and live online, so you can switch any week." },
              { title: "Will I get a certificate?", content: "Yes, an institute certificate for each level, and we prepare you for the official international exams if you want one." },
            ]}
            itemClassName="mb-3 rounded-2xl border-l-4 border-[#e63946] bg-white"
            buttonClassName="px-6 py-5 font-bold text-[#1d3557]"
            panelClassName="px-6 pb-5 text-[#1d3557]/70"
          />
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#1d3557] px-5 py-10 font-red-hat text-sm text-white/55 md:px-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 md:flex-row">
        <p className="font-black text-white">LinguaPro Institute</p>
        <p>Hauz Khas, New Delhi · hello@linguapro.in</p>
        <p>© 2026</p>
      </div>
    </footer>
  );
}

export default function Academy08() {
  return (
    <div className="bg-white">
      <Header />
      <main>
        <Hero />
        <Languages />
        <Levels />
        <Placement />
        <Teachers />
        <Faq />
        <Enrol />
      </main>
      <Footer />
    </div>
  );
}
