import { Palette, Brush, Scissors, Users } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Reveal, Stagger, StaggerItem } from "@/components/animations/Reveal";
import { Float, Tilt } from "@/components/animations/Motion";
import { getPhotos } from "@/lib/images";
import { Accordion } from "@/components/ui/Disclosure";

/* Canvas Art Studio — "Art Workshop": paper texture, paint splashes, handwritten notes, taped photos. Caveat + Bricolage Grotesque. */

const p = getPhotos("academy-05");
const links = [
  { label: "Workshops", href: "#workshops" },
  { label: "Kids", href: "#kids" },
  { label: "Gallery", href: "#gallery" },
  { label: "Sign up", href: "#signup" },
];
const paper = "[background-image:radial-gradient(#22201c0a_1px,transparent_1px)] [background-size:5px_5px]";

function Splash({ className, color }: { className: string; color: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden>
      <path fill={color} d="M100 20c18 0 22 22 38 24s32-10 40 6-10 26-6 42 24 26 14 40-30 4-42 14-12 34-30 34-22-22-38-26-34 8-42-8 12-28 6-44-28-22-18-38 30-6 42-16 18-28 36-28z" />
    </svg>
  );
}

function Header() {
  return (
    <header className={`bg-[#fbf7ef] font-bricolage ${paper}`}>
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5 md:px-8">
        <a href="#top" className="font-caveat text-4xl font-bold text-[#22201c]">Canvas <span className="text-[#ff5d3a]">art studio</span></a>
        <nav aria-label="Primary" className="hidden items-center gap-6 font-semibold text-[#22201c]/75 md:flex">
          {links.slice(0, 3).map((l) => <a key={l.href} href={l.href} className="hover:text-[#ff5d3a]">{l.label}</a>)}
          <a href="#signup" className="-rotate-2 rounded-full bg-[#ff5d3a] px-5 py-2.5 text-white hover:rotate-0">Join a class ✎</a>
        </nav>
        <MobileMenu links={links} variant="sheet" buttonClassName="text-[#22201c]" panelClassName="rounded-t-[2rem] bg-[#fbf7ef] text-[#22201c]" linkClassName="font-caveat text-5xl" />
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className={`relative overflow-hidden bg-[#fbf7ef] px-5 pt-10 pb-24 md:px-8 ${paper}`}>
      <Splash className="absolute -top-10 -right-16 size-72 opacity-80" color="#ffd166" />
      <Splash className="absolute bottom-0 -left-20 size-64 opacity-70" color="#ff5d3a" />
      <div className="relative mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
        <Reveal>
          <p className="font-caveat text-3xl text-[#ff5d3a]">no talent required, just curiosity ↓</p>
          <h1 className="mt-2 font-bricolage text-[clamp(3rem,7vw,5.8rem)] leading-[0.95] font-extrabold text-[#22201c]">Make a mess. Make <span className="relative inline-block">art.<svg viewBox="0 0 200 20" className="absolute -bottom-2 left-0 w-full" aria-hidden><path d="M2 14 C50 2, 150 2, 198 12" stroke="#ff5d3a" strokeWidth="6" fill="none" strokeLinecap="round" /></svg></span></h1>
          <p className="mt-6 max-w-md font-bricolage text-lg text-[#22201c]/70">Weekend workshops and term courses in watercolour, acrylics, sketching and clay, for grown-ups and kids, in a sunny studio in Chennai.</p>
          <a href="#workshops" className="mt-8 inline-block rotate-1 rounded-2xl border-[3px] border-[#22201c] bg-white px-7 py-4 font-bold text-[#22201c] shadow-[5px_5px_0_#22201c] hover:-translate-y-0.5">See this month&apos;s workshops</a>
        </Reveal>
        <Reveal variant="scale" className="relative">
          <div className="relative rotate-2 bg-white p-3 pb-12 shadow-xl">
            <div className="relative aspect-[4/3]"><Photo photo={p.hero} priority sizes="(min-width:768px) 45vw, 100vw" className="object-cover" frameClassName="absolute inset-0" /></div>
            <p className="absolute bottom-3 left-4 font-caveat text-2xl text-[#22201c]">Sunday family clay day ♡</p>
          </div>
          <span className="absolute -top-3 left-1/2 h-8 w-28 -translate-x-1/2 -rotate-3 bg-[#ffd166]/80" aria-hidden />
          <Float className="absolute -right-4 -bottom-8 rotate-6 rounded-full bg-[#22201c] px-5 py-3 font-caveat text-2xl text-[#fbf7ef]">materials included!</Float>
        </Reveal>
      </div>
    </section>
  );
}

function Workshops() {
  const w = [
    [Palette, "Watercolour basics", "Sat 10 am · 3 hrs", "₹1,800", "#7cc6fe"],
    [Brush, "Acrylic pour night", "Fri 7 pm · 2.5 hrs", "₹2,200", "#ff5d3a"],
    [Scissors, "Collage & zine making", "Sun 11 am · 3 hrs", "₹1,500", "#ffd166"],
    [Users, "Life drawing (adults)", "Wed 7 pm · 2 hrs", "₹1,200", "#9ee493"],
  ] as const;
  return (
    <section id="workshops" className="bg-white px-5 py-24 md:px-8">
      <div className="mx-auto max-w-6xl">
        <Reveal><h2 className="font-bricolage text-5xl font-extrabold text-[#22201c]">This month <span className="font-caveat font-normal text-[#ff5d3a]">(grab a seat!)</span></h2></Reveal>
        <Stagger className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {w.map(([Icon, t, when, fee, col], i) => (
            <StaggerItem key={t}>
              <Tilt className={i % 2 ? "rotate-2" : "-rotate-2"}>
                <article className="relative rounded-3xl border-[3px] border-[#22201c] p-6 font-bricolage" style={{ background: col }}>
                  <Icon className="size-9 text-[#22201c]" aria-hidden />
                  <h3 className="mt-6 text-2xl font-extrabold text-[#22201c]">{t}</h3>
                  <p className="mt-1 font-caveat text-2xl text-[#22201c]">{when}</p>
                  <p className="mt-4 inline-block rounded-full bg-white px-3 py-1 font-bold text-[#22201c]">{fee}</p>
                </article>
              </Tilt>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function Kids() {
  return (
    <section id="kids" className={`bg-[#fbf7ef] px-5 py-24 md:px-8 ${paper}`}>
      <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
        <Reveal className="relative">
          <div className="relative -rotate-2 bg-white p-3 pb-12 shadow-lg">
            <div className="relative aspect-square"><Photo photo={p.gallery[0]} sizes="(min-width:768px) 45vw, 100vw" className="object-cover" frameClassName="absolute inset-0" /></div>
            <p className="absolute bottom-3 left-4 font-caveat text-2xl text-[#22201c]">nature-drawing walk, age 7</p>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="font-bricolage text-5xl font-extrabold text-[#22201c]">Little artists club</h2>
          <p className="mt-2 font-caveat text-3xl text-[#ff5d3a]">ages 5 to 12 · Saturdays</p>
          <ul className="mt-8 space-y-4 font-bricolage text-lg text-[#22201c]">
            {["A new medium every month — paint, clay, print, collage", "Max 10 kids, two teachers, aprons provided", "Term-end exhibition with real frames for parents", "₹5,400 per 8-week term"].map((t) => (
              <li key={t} className="flex gap-3"><span className="font-caveat text-2xl text-[#ff5d3a]">✓</span>{t}</li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

function Gallery() {
  const g = [[p.tall, "brushwork study"], [p.s.art, "Meera's first floral, wk 6"], [p.gallery[1], "the studio, Thursday"], [p.gallery[2], "our brush wall"]] as const;
  return (
    <section id="gallery" className="bg-white px-5 py-24 md:px-8">
      <div className="mx-auto max-w-6xl">
        <Reveal><h2 className="font-bricolage text-5xl font-extrabold text-[#22201c]">From the studio wall</h2></Reveal>
        <div className="mt-12 grid grid-cols-2 gap-6 md:grid-cols-4">
          {g.map(([ph, cap], i) => (
            <Reveal key={cap} delay={i * 0.06} className={`relative bg-white p-2 pb-10 shadow-md ${["-rotate-3", "rotate-2", "-rotate-1", "rotate-3"][i]}`}>
              <div className="relative aspect-[4/5]"><Photo photo={ph} sizes="(min-width:768px) 22vw, 45vw" className="object-cover" frameClassName="absolute inset-0" /></div>
              <p className="absolute bottom-2 left-3 font-caveat text-xl text-[#22201c]">{cap}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Signup() {
  return (
    <section id="signup" className="relative overflow-hidden bg-[#22201c] px-5 py-24 md:px-8">
      <Splash className="absolute -right-10 -bottom-10 size-80 opacity-30" color="#ff5d3a" />
      <div className="relative mx-auto grid max-w-6xl gap-12 md:grid-cols-2">
        <Reveal>
          <h2 className="font-bricolage text-5xl font-extrabold text-[#fbf7ef]">Save me a seat!</h2>
          <p className="mt-3 font-caveat text-3xl text-[#ffd166]">we&apos;ll keep the paint wet</p>
          <div className="mt-8 flex items-center gap-4 font-bricolage">
            <span className="relative size-16 overflow-hidden rounded-full"><Photo photo={p.team[2]} sizes="64px" className="object-cover" frameClassName="absolute inset-0" /></span>
            <p className="text-sm text-[#fbf7ef]/75"><span className="block font-bold text-[#fbf7ef]">Lakshmi Raman</span>Founder &amp; lead teacher</p>
          </div>
        </Reveal>
        <ContactForm
          className="rotate-1 rounded-3xl border-[3px] border-[#fbf7ef] bg-[#fbf7ef] p-6 font-bricolage md:p-8"
          fields={[
            { name: "name", label: "Your name", type: "text", required: true, half: true },
            { name: "phone", label: "Phone", type: "tel", required: true, half: true },
            { name: "class", label: "Class", type: "select", options: ["Watercolour basics", "Acrylic pour night", "Collage & zine making", "Life drawing", "Little artists club (kids)"], required: true },
            { name: "seats", label: "Seats", type: "number", required: true, half: true },
            { name: "date", label: "Date", type: "date", half: true },
          ]}
          labelClassName="font-caveat text-2xl text-[#22201c]"
          inputClassName="rounded-xl border-2 border-[#22201c] bg-white px-4 py-3 text-[#22201c] focus:border-[#ff5d3a]"
          buttonClassName="w-full rounded-2xl border-[3px] border-[#22201c] bg-[#ff5d3a] py-4 font-bold text-white shadow-[4px_4px_0_#22201c] hover:-translate-y-0.5"
          submitLabel="Book my seat ✎"
          successClassName="text-[#22201c]"
          successTitle="Yay! See you soon 🎨"
          successMessage="We'll send directions and a payment link on WhatsApp."
        />
      </div>
    </section>
  );
}

function Supplies() {
  const s = [
    ["Watercolour", "Cold-press paper, a 12-pan set and round brushes", "#7cc6fe", "-rotate-2"],
    ["Acrylics", "Canvas boards, palette knives and 8 tubes", "#ff5d3a", "rotate-1"],
    ["Sketching", "Graphite pencils 2H–8B, charcoal and a kneaded eraser", "#ffd166", "-rotate-1"],
    ["Clay", "Air-dry clay, tools and an apron", "#9ee493", "rotate-2"],
  ];
  return (
    <section id="supplies" className="bg-[#fbf7ef] px-5 py-24 font-bricolage md:px-8">
      <div className="mx-auto max-w-6xl">
        <p className="font-caveat text-3xl text-[#ff5d3a]">all included!</p>
        <h2 className="font-bricolage text-5xl font-extrabold text-[#22201c]">What&apos;s on your table</h2>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {s.map(([t, d, c, r], i) => (
            <Reveal key={t} variant="scale" delay={i * 0.08} className={r}>
              <div className="relative bg-white p-6 shadow-md">
                <span className="absolute -top-3 left-1/2 h-6 w-16 -translate-x-1/2 bg-[#ffd166]/70" />
                <div className="h-3 w-12 rounded-full" style={{ background: c }} />
                <h3 className="mt-4 text-2xl font-extrabold text-[#22201c]">{t}</h3>
                <p className="mt-2 text-sm text-[#22201c]/70">{d}</p>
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
    <section id="faq" className="bg-white px-5 py-24 font-bricolage md:px-8">
      <div className="mx-auto max-w-3xl">
        <h2 className="font-bricolage text-5xl font-extrabold text-[#22201c]">
          Questions <span className="font-caveat text-4xl font-normal text-[#ff5d3a]">(no silly ones)</span>
        </h2>
        <Reveal className="mt-10">
          <Accordion
            items={[
              { title: "I can't draw at all. Is that okay?", content: "Completely. Most of our adult students hadn't held a brush since school. We start with shapes and colour, not talent." },
              { title: "Can I take my artwork home?", content: "Always. Paintings dry by the end of class; clay pieces are ready to collect a week later." },
              { title: "Do you host birthday parties?", content: "Yes, two-hour art parties for up to 15 kids, with all materials and a take-home canvas." },
            ]}
            itemClassName="mb-3 rounded-2xl border-2 border-dashed border-[#22201c]/30"
            buttonClassName="px-5 py-4 font-bold text-[#22201c]"
            panelClassName="px-5 pb-5 text-[#22201c]/70"
          />
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className={`bg-[#fbf7ef] px-5 py-10 font-bricolage text-sm text-[#22201c]/60 md:px-8 ${paper}`}>
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 md:flex-row">
        <p className="font-caveat text-3xl text-[#22201c]">Canvas art studio</p>
        <p>2nd floor, 14 Besant Avenue, Adyar, Chennai</p>
        <p>© 2026 · made by hand</p>
      </div>
    </footer>
  );
}

export default function Academy05() {
  return (
    <div className="bg-[#fbf7ef]">
      <Header />
      <main>
        <Hero />
        <Workshops />
        <Kids />
        <Gallery />
        <Supplies />
        <Faq />
        <Signup />
      </main>
      <Footer />
    </div>
  );
}
