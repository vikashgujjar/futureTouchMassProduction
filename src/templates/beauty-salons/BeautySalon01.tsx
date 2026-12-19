import { ArrowUpRight, Camera, MapPin, Phone } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Reveal } from "@/components/animations/Reveal";
import { Parallax, SplitWords } from "@/components/animations/Motion";
import { getPhotos } from "@/lib/images";

/* Maison Velour — "Editorial Noir": a fashion-magazine hair house. */

const p = getPhotos("beauty-salon-01");

const left = [
  { label: "Atelier", href: "#atelier" },
  { label: "Menu", href: "#menu" },
];
const right = [
  { label: "Artists", href: "#artists" },
  { label: "Portfolio", href: "#portfolio" },
];

const services = [
  { no: "I", name: "Signature Cut & Finish", note: "Consultation, precision cut, wash and editorial blow-dry.", price: "₹3,800", photo: p.s.hair },
  { no: "II", name: "Couture Colour", note: "Hand-painted balayage, glossing and bond repair.", price: "from ₹9,500", photo: p.s.color },
  { no: "III", name: "Bridal & Occasion", note: "Trial, hair and HD makeup for the day itself.", price: "from ₹24,000", photo: p.s.bridal },
  { no: "IV", name: "Skin Rituals", note: "Oxygen facials and lymphatic sculpting.", price: "₹5,200", photo: p.s.skin },
];

function Header() {
  const all = [...left, ...right, { label: "Reserve", href: "#reserve" }];
  return (
    <header className="absolute inset-x-0 top-0 z-40 text-[#f4efe6]">
      <div className="mx-auto grid max-w-[1440px] grid-cols-[1fr_auto_1fr] items-center px-6 py-6 md:px-12">
        <nav aria-label="Primary left" className="hidden gap-10 text-[11px] tracking-[0.32em] uppercase lg:flex">
          {left.map((l) => (
            <a key={l.href} href={l.href} className="transition-colors hover:text-[#c9a86a]">
              {l.label}
            </a>
          ))}
        </nav>
        <a href="#top" className="col-start-2 text-center font-bodoni text-2xl tracking-[0.18em] uppercase md:text-3xl">
          Maison <span className="italic">Velour</span>
        </a>
        <div className="flex items-center justify-end gap-10">
          <nav aria-label="Primary right" className="hidden gap-10 text-[11px] tracking-[0.32em] uppercase lg:flex">
            {right.map((l) => (
              <a key={l.href} href={l.href} className="transition-colors hover:text-[#c9a86a]">
                {l.label}
              </a>
            ))}
          </nav>
          <a
            href="#reserve"
            className="hidden border border-[#c9a86a] px-5 py-2.5 text-[11px] tracking-[0.3em] text-[#c9a86a] uppercase transition hover:bg-[#c9a86a] hover:text-[#0e0d0c] lg:inline-block"
          >
            Reserve
          </a>
          <MobileMenu
            links={all}
            variant="fullscreen"
            buttonClassName="text-[#f4efe6]"
            panelClassName="bg-[#0e0d0c] text-[#f4efe6] items-center text-center"
            linkClassName="font-bodoni text-5xl italic hover:text-[#c9a86a]"
            footer={<p className="text-xs tracking-[0.3em] text-[#c9a86a] uppercase">Khan Market · New Delhi</p>}
          />
        </div>
      </div>
      <div className="mx-auto h-px max-w-[1440px] bg-[#c9a86a]/40" />
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative h-[100svh] min-h-[640px] overflow-hidden bg-[#0e0d0c] text-[#f4efe6]">
      <Parallax offset={60} className="absolute inset-0">
        <Photo photo={p.hero} priority sizes="100vw" frameClassName="h-full w-full" className="opacity-70" />
      </Parallax>
      <div className="absolute inset-0 bg-gradient-to-b from-[#0e0d0c]/70 via-transparent to-[#0e0d0c]" />
      <div className="relative mx-auto flex h-full max-w-[1440px] flex-col justify-end px-6 pb-16 md:px-12 md:pb-20">
        <p className="mb-6 text-[11px] tracking-[0.4em] text-[#c9a86a] uppercase">Vol. XII — Autumn / Winter 2026</p>
        <h1 className="font-bodoni text-[clamp(3.5rem,11vw,11rem)] leading-[0.85] tracking-[-0.03em]">
          <SplitWords text="The art of" />
          <br />
          <SplitWords text="being seen." delay={0.25} wordClassName="italic text-[#c9a86a]" />
        </h1>
        <div className="mt-10 flex flex-col justify-between gap-8 border-t border-[#f4efe6]/20 pt-6 md:flex-row md:items-end">
          <p className="max-w-md font-manrope text-sm leading-relaxed text-[#f4efe6]/75">
            A members-style hair house in Khan Market. Cut, colour and bridal artistry by a team trained in London,
            Milan and Mumbai — by appointment only.
          </p>
          <a href="#reserve" className="group inline-flex items-center gap-4 font-manrope text-xs tracking-[0.3em] uppercase">
            Request an appointment
            <span className="grid size-12 place-items-center rounded-full border border-[#c9a86a] text-[#c9a86a] transition group-hover:bg-[#c9a86a] group-hover:text-[#0e0d0c]">
              <ArrowUpRight className="size-5" aria-hidden />
            </span>
          </a>
        </div>
      </div>
      <p className="absolute top-1/2 right-6 hidden origin-right -rotate-90 text-[10px] tracking-[0.5em] text-[#f4efe6]/50 uppercase md:block">
        Est. 2011 · New Delhi
      </p>
    </section>
  );
}

function Atelier() {
  return (
    <section id="atelier" className="bg-[#f4efe6] py-24 text-[#0e0d0c] md:py-36">
      <div className="mx-auto grid max-w-[1440px] gap-16 px-6 md:grid-cols-12 md:px-12">
        <Reveal className="md:col-span-5" variant="clip">
          <Photo photo={p.tall} sizes="(min-width:768px) 40vw, 100vw" frameClassName="aspect-[3/4]" />
          <p className="mt-3 font-manrope text-[11px] tracking-[0.25em] text-[#0e0d0c]/60 uppercase">Plate 01 — The colour bar</p>
        </Reveal>
        <div className="flex flex-col justify-center md:col-span-6 md:col-start-7">
          <Reveal>
            <p className="mb-8 font-manrope text-[11px] tracking-[0.35em] text-[#9b7b4a] uppercase">The Atelier</p>
            <h2 className="font-bodoni text-5xl leading-[0.95] md:text-7xl">
              Hair as <em>portraiture.</em>
            </h2>
            <p className="mt-10 font-manrope text-lg leading-relaxed text-[#0e0d0c]/80 first-letter:float-left first-letter:mr-3 first-letter:font-bodoni first-letter:text-7xl first-letter:leading-[0.8]">
              Every appointment begins with a conversation about light, bone structure and the way you live. Our
              artists cut for movement rather than the mirror, and colour for skin tone rather than trends.
            </p>
          </Reveal>
          <Reveal delay={0.1} className="mt-12 grid grid-cols-3 gap-6 border-t border-[#0e0d0c]/15 pt-8">
            {[
              ["15", "Years in Delhi"],
              ["9", "Senior artists"],
              ["4.9", "Google rating"],
            ].map(([n, l]) => (
              <div key={l}>
                <p className="font-bodoni text-4xl md:text-5xl">{n}</p>
                <p className="mt-1 font-manrope text-xs text-[#0e0d0c]/60">{l}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Menu() {
  return (
    <section id="menu" className="bg-[#0e0d0c] py-24 text-[#f4efe6] md:py-36">
      <div className="mx-auto max-w-[1440px] px-6 md:px-12">
        <Reveal className="mb-16 flex items-end justify-between gap-6">
          <h2 className="font-bodoni text-6xl leading-none md:text-8xl">
            The <em className="text-[#c9a86a]">Menu</em>
          </h2>
          <p className="hidden max-w-xs font-manrope text-sm text-[#f4efe6]/60 md:block">
            Prices are a guide; your artist will confirm after consultation.
          </p>
        </Reveal>
        <ul className="border-t border-[#f4efe6]/15">
          {services.map((s, i) => (
            <Reveal key={s.no} as="li" delay={i * 0.05} className="group border-b border-[#f4efe6]/15">
              <div className="grid items-center gap-6 py-8 md:grid-cols-12">
                <span className="font-bodoni text-2xl text-[#c9a86a] italic md:col-span-1">{s.no}</span>
                <div className="md:col-span-5">
                  <h3 className="font-bodoni text-3xl transition-transform duration-500 group-hover:translate-x-3 md:text-4xl">{s.name}</h3>
                  <p className="mt-2 font-manrope text-sm text-[#f4efe6]/60">{s.note}</p>
                </div>
                <Photo
                  photo={s.photo}
                  sizes="(min-width:768px) 20vw, 100vw"
                  frameClassName="aspect-[16/10] md:col-span-3 grayscale transition duration-700 group-hover:grayscale-0"
                />
                <p className="font-manrope text-sm tracking-[0.2em] uppercase md:col-span-3 md:text-right">{s.price}</p>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Statement() {
  return (
    <section className="relative h-[80vh] min-h-[520px] overflow-hidden">
      <Parallax offset={90} className="absolute inset-0">
        <Photo photo={p.about} sizes="100vw" frameClassName="h-full w-full" />
      </Parallax>
      <div className="absolute inset-0 bg-[#0e0d0c]/55" />
      <Reveal variant="blur" className="relative mx-auto flex h-full max-w-4xl items-center px-6 text-center">
        <blockquote className="font-bodoni text-4xl leading-tight text-[#f4efe6] italic md:text-6xl">
          “The most beautiful thing a stylist can do is make you look more like yourself.”
          <footer className="mt-8 font-manrope text-xs tracking-[0.35em] text-[#c9a86a] not-italic uppercase">
            Ira Malhotra — Founder & Creative Director
          </footer>
        </blockquote>
      </Reveal>
    </section>
  );
}

function Artists() {
  const team = [
    { name: "Ira Malhotra", role: "Creative Director" },
    { name: "Kabir Sethi", role: "Colour Specialist" },
    { name: "Ananya Rao", role: "Bridal Lead" },
  ];
  return (
    <section id="artists" className="bg-[#f4efe6] py-24 text-[#0e0d0c] md:py-36">
      <div className="mx-auto max-w-[1440px] px-6 md:px-12">
        <Reveal>
          <p className="font-manrope text-[11px] tracking-[0.35em] text-[#9b7b4a] uppercase">Masthead</p>
          <h2 className="mt-4 font-bodoni text-5xl md:text-7xl">The artists</h2>
        </Reveal>
        <div className="mt-16 grid gap-10 md:grid-cols-3">
          {team.map((m, i) => (
            <Reveal key={m.name} delay={i * 0.12} className={i === 1 ? "md:mt-24" : ""}>
              <Photo photo={p.team[i]} sizes="(min-width:768px) 30vw, 100vw" frameClassName="aspect-[3/4]" />
              <div className="mt-5 flex items-baseline justify-between border-b border-[#0e0d0c]/20 pb-3">
                <h3 className="font-bodoni text-2xl italic">{m.name}</h3>
                <span className="font-manrope text-[11px] tracking-[0.25em] uppercase">{m.role}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Portfolio() {
  const spans = ["md:col-span-5 md:row-span-2", "md:col-span-4", "md:col-span-3", "md:col-span-7", "md:col-span-6", "md:col-span-6"];
  return (
    <section id="portfolio" className="bg-[#0e0d0c] py-24 md:py-36">
      <div className="mx-auto max-w-[1440px] px-6 md:px-12">
        <Reveal className="mb-12 flex flex-wrap items-end justify-between gap-4 text-[#f4efe6]">
          <h2 className="font-bodoni text-5xl md:text-7xl">
            Portfolio <span className="text-[#c9a86a] italic">’26</span>
          </h2>
          <a href="https://instagram.com" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 font-manrope text-xs tracking-[0.2em] uppercase hover:text-[#c9a86a] sm:tracking-[0.3em]">
            <Camera className="size-4" aria-hidden /> @maisonvelour
          </a>
        </Reveal>
        <div className="grid auto-rows-[220px] grid-cols-2 gap-3 md:auto-rows-[260px] md:grid-cols-12">
          {p.gallery.map((g, i) => (
            <Reveal key={g.id || i} variant="clip" delay={i * 0.06} className={spans[i]}>
              <Photo photo={g} sizes="(min-width:768px) 33vw, 50vw" frameClassName="h-full w-full" className="transition duration-700 hover:scale-105" />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Reserve() {
  return (
    <section id="reserve" className="bg-[#f4efe6] text-[#0e0d0c]">
      <div className="mx-auto grid max-w-[1440px] md:grid-cols-2">
        <Photo photo={p.cta} sizes="(min-width:768px) 50vw, 100vw" frameClassName="min-h-[420px]" />
        <div className="px-6 py-20 md:px-16 md:py-28">
          <p className="font-manrope text-[11px] tracking-[0.35em] text-[#9b7b4a] uppercase">Reservations</p>
          <h2 className="mt-4 font-bodoni text-5xl leading-none md:text-6xl">
            Request your <em>chair.</em>
          </h2>
          <p className="mt-6 max-w-md font-manrope text-sm text-[#0e0d0c]/70">
            Our concierge confirms every request personally within two working hours.
          </p>
          <ContactForm
            className="mt-10 font-manrope"
            fields={[
              { name: "name", label: "Full name", type: "text", required: true, half: true },
              { name: "phone", label: "Phone", type: "tel", required: true, half: true },
              { name: "service", label: "Service", type: "select", options: services.map((s) => s.name), required: true },
              { name: "date", label: "Preferred date", type: "date", required: true, half: true },
              { name: "time", label: "Preferred time", type: "time", half: true },
            ]}
            inputClassName="border-0 border-b border-[#0e0d0c]/30 py-3 focus:border-[#0e0d0c]"
            labelClassName="text-[11px] tracking-[0.25em] uppercase text-[#0e0d0c]/60"
            buttonClassName="mt-4 bg-[#0e0d0c] px-10 py-4 text-[11px] tracking-[0.35em] text-[#f4efe6] uppercase transition hover:bg-[#c9a86a] hover:text-[#0e0d0c]"
            submitLabel="Request appointment"
            successTitle="Your request is with our concierge."
            successMessage="Expect a call from +91 98110 44120 within two working hours."
          />
        </div>
      </div>
    </section>
  );
}

function Clientele() {
  const notes = [
    { q: "I came in with a photograph and left with a better idea. Nobody has cut my hair like that in a decade.", n: "Ira M.", r: "Client since 2019" },
    { q: "The colour consultation alone was worth it. Honest about what my hair could take, and what it couldn't.", n: "Devika S.", r: "Balayage & gloss" },
    { q: "Quiet, unhurried, exacting. It feels like a fitting at a couture house, not a salon appointment.", n: "Aarav K.", r: "Precision cut" },
  ];
  return (
    <section id="clientele" className="bg-[#f4efe6] py-24 text-[#0e0d0c] md:py-36">
      <div className="mx-auto max-w-[1440px] px-6 md:px-12">
        <Reveal className="mb-16 flex flex-wrap items-end justify-between gap-6 border-b border-[#0e0d0c]/15 pb-8">
          <h2 className="font-bodoni text-5xl leading-[0.95] md:text-7xl">
            In their <span className="text-[#9b7b4a] italic">words</span>
          </h2>
          <p className="font-manrope text-xs tracking-[0.3em] text-[#0e0d0c]/60 uppercase">4.9 average · 1,240 reviews</p>
        </Reveal>
        <div className="grid gap-12 md:grid-cols-3">
          {notes.map((t, i) => (
            <Reveal key={t.n} delay={i * 0.1} as="figure">
              <span className="font-bodoni text-7xl leading-none text-[#c9a86a]" aria-hidden>“</span>
              <blockquote className="-mt-6 font-bodoni text-2xl leading-snug italic md:text-3xl">{t.q}</blockquote>
              <figcaption className="mt-8 font-manrope text-xs tracking-[0.3em] uppercase">
                {t.n} <span className="text-[#0e0d0c]/50">· {t.r}</span>
              </figcaption>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="overflow-hidden bg-[#0e0d0c] pt-20 text-[#f4efe6]">
      <div className="mx-auto grid max-w-[1440px] gap-12 px-6 md:grid-cols-4 md:px-12">
        <div>
          <p className="font-manrope text-[11px] tracking-[0.3em] text-[#c9a86a] uppercase">Visit</p>
          <p className="mt-4 flex gap-2 font-manrope text-sm text-[#f4efe6]/75">
            <MapPin className="mt-0.5 size-4 shrink-0" aria-hidden /> 24, Middle Lane, Khan Market, New Delhi 110003
          </p>
        </div>
        <div>
          <p className="font-manrope text-[11px] tracking-[0.3em] text-[#c9a86a] uppercase">Hours</p>
          <p className="mt-4 font-manrope text-sm text-[#f4efe6]/75">Tue – Sun · 10:00 – 20:00<br />Mondays closed</p>
        </div>
        <div>
          <p className="font-manrope text-[11px] tracking-[0.3em] text-[#c9a86a] uppercase">Concierge</p>
          <a href="tel:+919811044120" className="mt-4 flex items-center gap-2 font-manrope text-sm text-[#f4efe6]/75 hover:text-[#c9a86a]">
            <Phone className="size-4" aria-hidden /> +91 98110 44120
          </a>
          <a href="mailto:concierge@maisonvelour.in" className="mt-2 block font-manrope text-sm text-[#f4efe6]/75 hover:text-[#c9a86a]">
            concierge@maisonvelour.in
          </a>
        </div>
        <div className="md:text-right">
          <a href="#top" className="font-manrope text-[11px] tracking-[0.3em] uppercase hover:text-[#c9a86a]">
            Back to top ↑
          </a>
        </div>
      </div>
      <p aria-hidden className="mt-16 text-center font-bodoni text-[17vw] leading-[0.8] tracking-[-0.04em] whitespace-nowrap text-[#f4efe6]/90">
        Maison <span className="italic text-[#c9a86a]">Velour</span>
      </p>
      <p className="border-t border-[#f4efe6]/10 py-6 text-center font-manrope text-[11px] tracking-[0.25em] text-[#f4efe6]/40 uppercase">
        © 2026 Maison Velour Hair House
      </p>
    </footer>
  );
}

export default function BeautySalon01() {
  return (
    <div className="bg-[#0e0d0c] font-manrope">
      <Header />
      <main>
        <Hero />
        <Atelier />
        <Menu />
        <Statement />
        <Artists />
        <Portfolio />
        <Clientele />
        <Reserve />
      </main>
      <Footer />
    </div>
  );
}
