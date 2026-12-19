import { Palette, SprayCan, Sparkles } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Reveal, Stagger, StaggerItem } from "@/components/animations/Reveal";
import { Marquee } from "@/components/animations/Marquee";
import { Float } from "@/components/animations/Motion";
import { getPhotos } from "@/lib/images";

/* Kolor Kustoms — "Spray Booth Colour": near-black, magenta/cyan clashes, paint-chip gallery. */

const p = getPhotos("auto-workshop-08");
const links = [
  { label: "Colours", href: "#chips" },
  { label: "Builds", href: "#builds" },
  { label: "Services", href: "#services" },
  { label: "Quote", href: "#quote" },
];
const chips = [
  { n: "Hot Magenta", c: "#ff2e93", code: "KK-101" },
  { n: "Cyber Cyan", c: "#00e5ff", code: "KK-114" },
  { n: "Acid Lime", c: "#c6ff00", code: "KK-122" },
  { n: "Sunset Orange", c: "#ff6b1a", code: "KK-137" },
  { n: "Ultra Violet", c: "#7b2cff", code: "KK-145" },
  { n: "Candy Apple", c: "#d3002c", code: "KK-150" },
  { n: "Midnight Pearl", c: "#1c2541", code: "KK-163" },
  { n: "Nardo Grey", c: "#8a8d8f", code: "KK-171" },
];

function Header() {
  return (
    <header className="sticky top-0 z-40 bg-[#111014]/90 font-bricolage backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
        <a href="#top" className="text-2xl font-extrabold tracking-tight">
          <span className="text-[#ff2e93]">Kolor</span>
          <span className="text-[#00e5ff]">Kustoms</span>
        </a>
        <nav aria-label="Primary" className="hidden gap-2 md:flex">
          {links.map((l, i) => (
            <a key={l.href} href={l.href} className="rounded-full px-4 py-2 text-sm font-semibold text-[#f6f1ff] transition hover:bg-[var(--h)] hover:text-[#111014]" style={{ ["--h" as string]: chips[i].c }}>
              {l.label}
            </a>
          ))}
        </nav>
        <MobileMenu links={links} variant="fullscreen" buttonClassName="text-[#f6f1ff]" panelClassName="bg-gradient-to-br from-[#ff2e93] to-[#7b2cff] text-white" linkClassName="font-bricolage text-5xl font-extrabold" />
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-[#111014] px-5 pt-10 pb-24 font-bricolage text-[#f6f1ff]">
      <div aria-hidden className="absolute -top-20 right-0 size-[520px] rounded-full bg-[#ff2e93]/30 blur-[100px]" />
      <div aria-hidden className="absolute bottom-0 -left-20 size-[420px] rounded-full bg-[#00e5ff]/20 blur-[100px]" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2">
        <Reveal variant="up">
          <h1 className="text-[clamp(3.2rem,8vw,7.4rem)] leading-[0.88] font-extrabold tracking-tight">
            Paint it
            <br />
            <span className="bg-gradient-to-r from-[#ff2e93] via-[#7b2cff] to-[#00e5ff] bg-clip-text text-transparent">loud.</span>
          </h1>
          <p className="mt-6 max-w-md text-lg text-[#f6f1ff]/70">
            Custom respray, candy & chameleon finishes, satin wraps and full body restorations from Delhi&apos;s most colourful booth.
          </p>
          <div className="mt-8 flex gap-3">
            <a href="#quote" className="rounded-full bg-[#ff2e93] px-7 py-4 font-bold text-white hover:bg-[#00e5ff] hover:text-[#111014]">Get a colour quote</a>
            <a href="#chips" className="rounded-full border-2 border-[#f6f1ff]/30 px-7 py-4 font-bold hover:border-[#00e5ff]">Browse chips</a>
          </div>
        </Reveal>
        <div className="relative">
          <Reveal variant="rotate">
            <Photo photo={p.hero} priority sizes="(min-width:1024px) 50vw, 100vw" frameClassName="aspect-[4/5] rounded-[2.5rem]" />
          </Reveal>
          <Float className="absolute top-8 -left-6 rotate-[-8deg]">
            <div className="w-28 rounded-xl bg-white p-2 shadow-2xl">
              <div className="h-20 rounded-lg bg-[#ff2e93]" />
              <p className="mt-1 text-[10px] font-bold text-[#111014]">KK-101 Hot Magenta</p>
            </div>
          </Float>
          <Float className="absolute -right-4 bottom-12 rotate-[10deg]" duration={6}>
            <div className="w-28 rounded-xl bg-white p-2 shadow-2xl">
              <div className="h-20 rounded-lg bg-[#00e5ff]" />
              <p className="mt-1 text-[10px] font-bold text-[#111014]">KK-114 Cyber Cyan</p>
            </div>
          </Float>
        </div>
      </div>
    </section>
  );
}

function Chips() {
  return (
    <section id="chips" className="bg-[#f6f1ff] px-5 py-24 font-bricolage">
      <div className="mx-auto max-w-7xl">
        <h2 className="text-5xl font-extrabold tracking-tight text-[#111014] md:text-6xl">The chip wall</h2>
        <p className="mt-3 max-w-lg text-[#111014]/60">2,400+ factory and custom codes mixed in-house. Here are this season&apos;s favourites.</p>
        <Stagger className="mt-12 grid grid-cols-2 gap-5 sm:grid-cols-4">
          {chips.map((c, i) => (
            <StaggerItem key={c.code} className={`rounded-2xl bg-white p-3 shadow-sm transition hover:-translate-y-2 hover:rotate-[-2deg] hover:shadow-xl ${i % 2 ? "sm:mt-8" : ""}`}>
              <div className="aspect-[4/5] rounded-xl" style={{ background: `linear-gradient(135deg, ${c.c}, ${c.c}cc 60%, #ffffff55)` }} />
              <p className="mt-3 text-xs font-semibold text-[#111014]/50">{c.code}</p>
              <p className="font-bold text-[#111014]">{c.n}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function Builds() {
  const b = [
    { t: "Golf Yellow BMW 2002", d: "Full nut-and-bolt respray", photo: p.s.paint, span: "md:col-span-7" },
    { t: "Liquid Black", d: "5-layer gloss clear + correction", photo: p.gallery[0], span: "md:col-span-5" },
    { t: "Camo-wrap Chrysler 300", d: "Custom printed vinyl wrap", photo: p.gallery[1], span: "md:col-span-4" },
    { t: "Pearl Silver Saloon", d: "Tri-coat pearl respray", photo: p.gallery[2], span: "md:col-span-8" },
  ];
  return (
    <section id="builds" className="bg-[#111014] px-5 py-24 font-bricolage text-[#f6f1ff]">
      <div className="mx-auto max-w-7xl">
        <h2 className="text-5xl font-extrabold tracking-tight md:text-6xl">
          Fresh out the <span className="text-[#00e5ff]">booth</span>
        </h2>
        <div className="mt-12 grid items-start gap-4 md:grid-cols-12">
          {b.map((x, i) => (
            <Reveal key={x.t} variant="clip" delay={i * 0.08} className={`group relative ${x.span}`}>
              <Photo photo={x.photo} sizes="(min-width:768px) 60vw, 100vw" frameClassName="aspect-[16/10] rounded-3xl" className="transition duration-700 group-hover:scale-105" />
              <div className="absolute inset-x-4 bottom-4 rounded-2xl bg-[#111014]/80 p-4 backdrop-blur">
                <p className="font-bold">{x.t}</p>
                <p className="text-sm text-[#ff2e93]">{x.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Services() {
  const s = [
    { icon: SprayCan, t: "Full respray", d: "Strip, prime, base, clear. 7–12 days.", pr: "from ₹85,000", c: "#ff2e93" },
    { icon: Palette, t: "Vinyl wraps", d: "Gloss, satin, matte & chrome. 3–4 days.", pr: "from ₹65,000", c: "#00e5ff" },
    { icon: Sparkles, t: "Custom graphics", d: "Livery, pinstripes, airbrush art.", pr: "from ₹18,000", c: "#c6ff00" },
  ];
  return (
    <section id="services" className="bg-[#f6f1ff] px-5 py-24 font-bricolage">
      <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-3">
        {s.map((x, i) => (
          <Reveal key={x.t} delay={i * 0.1} className="text-[#111014]">
            <div className="rounded-3xl p-8" style={{ background: x.c }}>
              <x.icon className="size-9" aria-hidden />
              <h3 className="mt-10 text-3xl font-extrabold">{x.t}</h3>
              <p className="mt-2 text-[#111014]/75">{x.d}</p>
              <p className="mt-6 text-xl font-bold">{x.pr}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Quote() {
  return (
    <section id="quote" className="bg-[#111014] px-5 py-24 font-bricolage text-[#f6f1ff]">
      <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-2">
        <div>
          <h2 className="text-5xl font-extrabold tracking-tight">What colour are we thinking?</h2>
          <p className="mt-4 text-[#f6f1ff]/65">Send your car and a colour idea — we&apos;ll reply with a digital mock-up and a fixed quote within 48 hours.</p>
          <Photo photo={p.about} sizes="(min-width:768px) 50vw, 100vw" frameClassName="mt-8 aspect-[4/3] rounded-3xl" />
        </div>
        <ContactForm
          className="self-center rounded-3xl bg-[#1c1a22] p-8"
          fields={[
            { name: "name", label: "Name", type: "text", required: true, half: true },
            { name: "phone", label: "Phone", type: "tel", required: true, half: true },
            { name: "car", label: "Car / bike", type: "text", required: true },
            { name: "finish", label: "Finish", type: "select", options: ["Gloss respray", "Candy / chameleon", "Satin or matte wrap", "Chrome wrap", "Graphics & livery"], required: true },
            { name: "idea", label: "Colour idea", type: "textarea", rows: 3 },
          ]}
          labelClassName="text-sm font-semibold text-[#f6f1ff]/70"
          inputClassName="rounded-xl border-2 border-white/10 bg-[#111014] px-4 py-3 text-[#f6f1ff] focus:border-[#ff2e93]"
          buttonClassName="w-full rounded-full bg-gradient-to-r from-[#ff2e93] to-[#7b2cff] py-4 font-bold text-white"
          submitLabel="Get my mock-up"
          successTitle="Mixing it up 🎨"
          successMessage="Your mock-up and quote will land in your WhatsApp within 48 hours."
        />
      </div>
    </section>
  );
}

function Booth() {
  const s = [
    ["Strip", "#ff2e93", "Panels off, old paint sanded or chemically stripped to bare metal where needed."],
    ["Prime", "#00e5ff", "Epoxy primer and high-build filler, block-sanded dead flat."],
    ["Paint", "#c6ff00", "Base coats laid in our downdraft booth at a controlled 22°C."],
    ["Clear", "#7b2cff", "Three coats of clear, wet-sanded and polished to a mirror."],
  ];
  return (
    <section id="booth" className="bg-[#111014] px-5 py-24 font-bricolage text-[#f6f1ff]">
      <div className="mx-auto max-w-7xl">
        <h2 className="text-5xl font-extrabold tracking-tight md:text-6xl">Inside the booth</h2>
        <div className="mt-12 grid gap-5 md:grid-cols-4">
          {s.map(([t, c, d], i) => (
            <Reveal key={t} delay={i * 0.08} className="rounded-3xl bg-white/5 p-6 ring-1 ring-white/10">
              <span className="block h-2 w-16 rounded-full" style={{ background: c }} />
              <p className="mt-6 text-sm text-[#f6f1ff]/50">Step {i + 1}</p>
              <h3 className="text-3xl font-extrabold" style={{ color: c }}>{t}</h3>
              <p className="mt-3 text-sm text-[#f6f1ff]/70">{d}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Finishes() {
  const f = [
    ["Gloss", "₹65,000+", "from-[#ff2e93] to-[#7b2cff]"],
    ["Satin", "₹78,000+", "from-[#3a3a46] to-[#8b8b99]"],
    ["Matte", "₹82,000+", "from-[#1f1f24] to-[#4a4a55]"],
    ["Colour-shift", "₹1,25,000+", "from-[#00e5ff] via-[#7b2cff] to-[#c6ff00]"],
  ];
  return (
    <section id="finishes" className="bg-[#f6f1ff] px-5 py-24 font-bricolage">
      <div className="mx-auto max-w-7xl">
        <h2 className="text-5xl font-extrabold tracking-tight text-[#111014] md:text-6xl">Pick a finish</h2>
        <p className="mt-3 text-[#111014]/60">Full respray prices for a mid-size hatchback. SUVs and sedans quoted after inspection.</p>
        <div className="mt-10 grid grid-cols-2 gap-5 md:grid-cols-4">
          {f.map(([t, pr, g], i) => (
            <Reveal key={t} delay={i * 0.07} variant="scale">
              <div className={`aspect-square rounded-3xl bg-gradient-to-br ${g} shadow-lg`} />
              <h3 className="mt-3 text-xl font-extrabold text-[#111014]">{t}</h3>
              <p className="text-[#111014]/60">{pr}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Crew() {
  return (
    <section id="crew" className="bg-[#111014] px-5 py-24 font-bricolage text-[#f6f1ff]">
      <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-3">
        {[
          ["Took my boring silver hatch to a chameleon purple. People stop me at signals now.", "Aditi", "#ff2e93"],
          ["Matched a 20-year-old factory colour perfectly. You can't see where the repair ends.", "Karan", "#00e5ff"],
          ["Matte black on the bike tank and fenders. Flawless, zero orange peel.", "Sid", "#c6ff00"],
        ].map(([q, n, c], i) => (
          <Reveal key={n} delay={i * 0.08}>
            <figure className="h-full rounded-3xl border-2 p-7" style={{ borderColor: c }}>
              <blockquote className="text-xl font-semibold leading-snug">“{q}”</blockquote>
              <figcaption className="mt-5 font-extrabold" style={{ color: c }}>— {n}</figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#111014] font-bricolage text-[#f6f1ff]/60">
      <Marquee className="border-y border-white/10 py-6 text-6xl font-extrabold" speed={30}>
        {chips.map((c) => (
          <span key={c.code} className="mx-6" style={{ color: c.c }}>
            {c.n}
          </span>
        ))}
      </Marquee>
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 px-5 py-10 text-sm md:flex-row">
        <p>B-48, Mayapuri Industrial Area Phase II, New Delhi 110064</p>
        <p>
          <a href="tel:+919811077099" className="hover:text-[#ff2e93]">98110 77099</a> · <a href="mailto:booth@kolorkustoms.in" className="hover:text-[#00e5ff]">booth@kolorkustoms.in</a>
        </p>
        <p>© 2026 Kolor Kustoms</p>
      </div>
    </footer>
  );
}

export default function AutoWorkshop08() {
  return (
    <div className="bg-[#111014]">
      <Header />
      <main>
        <Hero />
        <Chips />
        <Builds />
        <Services />
        <Booth />
        <Finishes />
        <Crew />
        <Quote />
      </main>
      <Footer />
    </div>
  );
}
