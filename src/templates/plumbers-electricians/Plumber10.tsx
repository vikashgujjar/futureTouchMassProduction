import { ArrowRight } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Reveal } from "@/components/animations/Reveal";
import { Parallax, SplitWords } from "@/components/animations/Motion";
import { getPhotos } from "@/lib/images";

/* Ohm & Co. — "Craftsman Editorial": paper, copper accents, magazine-style serif storytelling. */

const p = getPhotos("plumber-10");
const links = [
  { label: "Craft", href: "#craft" },
  { label: "Journal", href: "#journal" },
  { label: "Commissions", href: "#commissions" },
  { label: "Studio", href: "#studio" },
];

function Header() {
  return (
    <header className="border-b border-[#1c1a17]/20 bg-[#f3efe9] font-hanken">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3 text-xs tracking-[0.2em] text-[#1c1a17]/60 uppercase">
        <span>Est. 2009 · Goa</span>
        <span className="hidden md:inline">Lighting & electrical craftsmen</span>
        <span>Vol. XVII</span>
      </div>
      <div className="mx-auto flex max-w-7xl items-center justify-between border-t border-[#1c1a17]/20 px-5 py-6">
        <nav aria-label="Primary" className="hidden gap-8 text-sm text-[#1c1a17] lg:flex">
          {links.slice(0, 2).map((l) => (
            <a key={l.href} href={l.href} className="hover:text-[#b4652d]">
              {l.label}
            </a>
          ))}
        </nav>
        <a href="#top" className="font-newsreader text-4xl text-[#1c1a17] italic md:text-5xl">
          Ohm <span className="text-[#b4652d]">&amp;</span> Co.
        </a>
        <nav aria-label="Secondary" className="hidden gap-8 text-sm text-[#1c1a17] lg:flex">
          {links.slice(2).map((l) => (
            <a key={l.href} href={l.href} className="hover:text-[#b4652d]">
              {l.label}
            </a>
          ))}
        </nav>
        <MobileMenu
          links={links}
          variant="fullscreen"
          buttonClassName="text-[#1c1a17]"
          panelClassName="bg-[#f3efe9] text-[#1c1a17]"
          linkClassName="font-newsreader text-5xl italic"
        />
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="bg-[#f3efe9] px-5 pt-12 pb-20">
      <div className="mx-auto max-w-7xl">
        <h1 className="mx-auto max-w-5xl text-center font-newsreader text-[clamp(2.8rem,7vw,6.6rem)] leading-[0.98] font-light text-[#1c1a17]">
          <SplitWords text="Light, wired with the patience of a cabinetmaker." />
        </h1>
        <p className="mx-auto mt-8 max-w-xl text-center font-hanken text-lg text-[#1c1a17]/65">
          A small studio of electricians and lighting makers restoring heritage homes and wiring new ones — slowly,
          carefully, and built to outlast us.
        </p>
        <div className="mt-14 grid gap-4 md:grid-cols-12">
          <Reveal variant="clip" className="md:col-span-8">
            <Photo photo={p.hero} priority sizes="(min-width:768px) 66vw, 100vw" frameClassName="aspect-[16/10]" />
          </Reveal>
          <div className="flex flex-col justify-between md:col-span-4">
            <Reveal variant="clip" delay={0.1}>
              <Photo photo={p.tall} sizes="(min-width:768px) 33vw, 100vw" frameClassName="aspect-[4/5]" />
            </Reveal>
            <p className="mt-4 font-hanken text-xs tracking-wide text-[#1c1a17]/55">
              <span className="text-[#b4652d]">Above —</span> Brass toggle switches and cloth-braided flex in a 1920s Fontainhas townhouse, rewired 2025.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Craft() {
  const c = [
    { n: "I", t: "Heritage rewiring", d: "Surface-run conduit in brass and copper, ceramic rose fittings and cloth flex — compliant wiring that respects old walls.", photo: p.s.wiring },
    { n: "II", t: "Bespoke lighting", d: "Pendants and sconces turned in our workshop from reclaimed teak, spun copper and hand-blown glass.", photo: p.s.lights },
    { n: "III", t: "Thoughtful panels", d: "Neatly dressed distribution boards with hand-lettered circuit charts. Beautiful, because someone will open it one day.", photo: p.s.panel },
  ];
  return (
    <section id="craft" className="border-t border-[#1c1a17]/20 bg-[#f3efe9] px-5 py-24">
      <div className="mx-auto max-w-7xl">
        <div className="flex items-baseline justify-between border-b border-[#1c1a17]/20 pb-6">
          <h2 className="font-newsreader text-5xl text-[#1c1a17] italic">The craft</h2>
          <p className="font-hanken text-sm tracking-widest text-[#1c1a17]/50 uppercase">Three disciplines</p>
        </div>
        <div className="divide-y divide-[#1c1a17]/20">
          {c.map((x, i) => (
            <Reveal key={x.n} variant="fade" className="grid items-center gap-8 py-12 md:grid-cols-12">
              <p className="font-newsreader text-6xl text-[#b4652d] md:col-span-1">{x.n}</p>
              <div className={`md:col-span-5 ${i % 2 ? "md:order-last" : ""}`}>
                <h3 className="font-newsreader text-4xl text-[#1c1a17]">{x.t}</h3>
                <p className="mt-4 font-hanken text-lg leading-relaxed text-[#1c1a17]/70">{x.d}</p>
              </div>
              <Photo photo={x.photo} sizes="(min-width:768px) 50vw, 100vw" frameClassName="aspect-[3/2] md:col-span-6" className="sepia-[0.15]" />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Quote() {
  return (
    <section className="relative overflow-hidden bg-[#1c1a17] px-5 py-32 text-[#f3efe9]">
      <Parallax offset={80} className="absolute inset-0 opacity-30">
        <Photo photo={p.cta} sizes="100vw" frameClassName="absolute inset-0" />
      </Parallax>
      <Reveal variant="up" className="relative mx-auto max-w-4xl text-center">
        <p className="font-newsreader text-[clamp(2rem,4.5vw,3.6rem)] leading-tight font-light italic">
          &ldquo;Anyone can make a light turn on. We care about how the switch feels under your thumb, forty years from now.&rdquo;
        </p>
        <p className="mt-8 font-hanken text-sm tracking-[0.25em] text-[#d99a6c] uppercase">— Anselm D&apos;Souza, founder</p>
      </Reveal>
    </section>
  );
}

function Journal() {
  const posts = [
    { k: "Restoration", t: "Rewiring a 140-year-old Portuguese villa without chasing a single wall", d: "12 min read", photo: p.about },
    { k: "Workshop", t: "Why we still spin copper shades by hand", d: "6 min read", photo: p.gallery[0] },
    { k: "Field notes", t: "The case for warm-dim: lighting that follows the sun", d: "8 min read", photo: p.gallery[1] },
  ];
  return (
    <section id="journal" className="bg-[#f3efe9] px-5 py-24">
      <div className="mx-auto max-w-7xl">
        <h2 className="border-b border-[#1c1a17]/20 pb-6 font-newsreader text-5xl text-[#1c1a17] italic">From the journal</h2>
        <div className="mt-10 grid gap-10 md:grid-cols-12">
          {posts.map((x, i) => (
            <Reveal key={x.t} as="article" delay={i * 0.1} className={i === 0 ? "md:col-span-6" : "md:col-span-3"}>
              <a href="#commissions" className="group block">
                <Photo photo={x.photo} sizes={i === 0 ? "50vw" : "25vw"} frameClassName={i === 0 ? "aspect-[4/3]" : "aspect-[3/4]"} className="transition duration-700 group-hover:scale-105" />
                <p className="mt-4 font-hanken text-xs tracking-widest text-[#b4652d] uppercase">{x.k}</p>
                <h3 className={`mt-2 font-newsreader text-[#1c1a17] group-hover:underline ${i === 0 ? "text-3xl" : "text-xl"}`}>{x.t}</h3>
                <p className="mt-2 font-hanken text-sm text-[#1c1a17]/50">{x.d}</p>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Commissions() {
  return (
    <section id="commissions" className="border-t border-[#1c1a17]/20 bg-[#ebe4da] px-5 py-24">
      <div className="mx-auto grid max-w-7xl gap-14 md:grid-cols-12">
        <div className="md:col-span-5">
          <h2 className="font-newsreader text-5xl leading-tight text-[#1c1a17]">Begin a commission</h2>
          <p className="mt-6 font-hanken text-lg text-[#1c1a17]/70">
            We take on around fourteen projects a year across Goa and the Konkan coast. Tell us about your home; we
            reply personally to every letter.
          </p>
          <ul className="mt-8 space-y-3 font-hanken text-[#1c1a17]">
            {["Heritage & period homes", "New-build lighting design", "Bespoke fixtures, shipped India-wide"].map((x) => (
              <li key={x} className="flex items-center gap-3 border-b border-[#1c1a17]/15 pb-3">
                <ArrowRight className="size-4 text-[#b4652d]" aria-hidden /> {x}
              </li>
            ))}
          </ul>
        </div>
        <ContactForm
          className="font-hanken md:col-span-7"
          fields={[
            { name: "name", label: "Your name", type: "text", required: true, half: true },
            { name: "email", label: "Email", type: "email", required: true, half: true },
            { name: "kind", label: "Project", type: "select", options: ["Heritage rewiring", "Lighting design", "Bespoke fixture", "Something else"], required: true, half: true },
            { name: "where", label: "Location", type: "text", required: true, half: true },
            { name: "letter", label: "Tell us about the house", type: "textarea", rows: 5, required: true },
          ]}
          inputClassName="border-0 border-b border-[#1c1a17]/30 bg-transparent px-0 py-3 text-[#1c1a17] focus:border-[#b4652d]"
          labelClassName="font-newsreader text-lg italic text-[#1c1a17]"
          buttonClassName="bg-[#1c1a17] px-10 py-4 text-sm tracking-[0.2em] text-[#f3efe9] uppercase hover:bg-[#b4652d]"
          submitLabel="Send letter"
          successTitle="Thank you for writing."
          successMessage="Anselm or Lina will reply personally within a week."
        />
      </div>
    </section>
  );
}

function Process() {
  const s = [
    ["I.", "The visit", "We walk the house with you, listening to how you live in each room."],
    ["II.", "The drawing", "A hand-annotated lighting and circuit plan, revised until it's right."],
    ["III.", "The work", "Chased, wired and made good by the same two craftsmen, start to finish."],
    ["IV.", "The switch-on", "Every circuit tested and certified, then the first lamp lit together."],
  ];
  return (
    <section id="process" className="border-t border-[#1c1a17]/20 bg-[#f3efe9] px-5 py-24">
      <div className="mx-auto max-w-7xl">
        <h2 className="font-newsreader text-5xl text-[#1c1a17] italic">How a commission unfolds</h2>
        <div className="mt-14 grid gap-10 md:grid-cols-4">
          {s.map(([n, t, d], i) => (
            <Reveal key={n} delay={i * 0.1}>
              <p className="font-newsreader text-4xl text-[#b4652d]">{n}</p>
              <h3 className="mt-3 font-newsreader text-2xl text-[#1c1a17]">{t}</h3>
              <p className="mt-2 font-hanken text-sm leading-relaxed text-[#1c1a17]/70">{d}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Materials() {
  const m = [
    ["Switches", "Solid brass toggles, hand-finished in antique, satin or polished."],
    ["Flex", "Cloth-braided twisted flex in linen, rust or graphite."],
    ["Fittings", "Porcelain ceiling roses and bakelite-style lampholders."],
    ["Cable", "Low-smoke, zero-halogen copper throughout, sized generously."],
  ];
  return (
    <section id="materials" className="relative overflow-hidden bg-[#1c1a17] px-5 py-24 text-[#f3efe9]">
      <div className="mx-auto grid max-w-5xl gap-12 md:grid-cols-[1fr_1.4fr]">
        <Reveal>
          <h2 className="font-newsreader text-5xl italic">The materials</h2>
          <p className="mt-4 font-hanken text-[#f3efe9]/65">Things you touch every day should feel good in the hand and outlast the paint on the walls.</p>
        </Reveal>
        <dl className="divide-y divide-[#f3efe9]/15">
          {m.map(([k, v], i) => (
            <Reveal key={k} delay={i * 0.07} className="grid grid-cols-[7rem_1fr] gap-4 py-5">
              <dt className="font-hanken text-xs tracking-[0.25em] text-[#d99a6c] uppercase">{k}</dt>
              <dd className="font-newsreader text-xl">{v}</dd>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer id="studio" className="bg-[#1c1a17] px-5 pt-20 pb-10 font-hanken text-[#f3efe9]/60">
      <div className="mx-auto max-w-7xl">
        <p className="font-newsreader text-[clamp(3rem,10vw,9rem)] leading-none text-[#f3efe9] italic">
          Ohm <span className="text-[#b4652d]">&amp;</span> Co.
        </p>
        <div className="mt-12 grid gap-8 border-t border-[#f3efe9]/15 pt-8 text-sm md:grid-cols-4">
          <p>
            <span className="block text-xs tracking-widest text-[#d99a6c] uppercase">Studio</span>
            House 212, Rua de Ourém, Fontainhas, Panaji, Goa 403001
          </p>
          <p>
            <span className="block text-xs tracking-widest text-[#d99a6c] uppercase">Visits</span>
            Workshop open Thu–Sat, 10am–5pm, by appointment
          </p>
          <p>
            <span className="block text-xs tracking-widest text-[#d99a6c] uppercase">Write</span>
            <a href="mailto:studio@ohmandco.in" className="hover:text-[#f3efe9]">studio@ohmandco.in</a>
          </p>
          <p className="md:text-right">© 2026 Ohm &amp; Co. Electrical Craftsmen</p>
        </div>
      </div>
    </footer>
  );
}

export default function Plumber10() {
  return (
    <div className="bg-[#f3efe9]">
      <Header />
      <main>
        <Hero />
        <Craft />
        <Quote />
        <Journal />
        <Process />
        <Materials />
        <Commissions />
      </main>
      <Footer />
    </div>
  );
}
