import { Leaf, MapPin, Recycle, Sprout } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Reveal } from "@/components/animations/Reveal";
import { getPhotos } from "@/lib/images";
import { CountUp } from "@/components/animations/Motion";

/* Linen Loom — "Slow Fashion Natural": oat & olive journal, Newsreader + Instrument Sans, provenance stories. */

const p = getPhotos("boutique-05");
const links = [
  { label: "Shop", href: "#shop" },
  { label: "Provenance", href: "#provenance" },
  { label: "Journal", href: "#journal" },
  { label: "Newsletter", href: "#letter" },
];

function Header() {
  return (
    <header className="border-b border-[#2a2720]/15 bg-[#efe9dd] font-instrument-sans">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5">
        <a href="#top" className="flex items-center gap-2 font-newsreader text-2xl text-[#2a2720]">
          <Sprout className="size-5 text-[#5c6b3a]" aria-hidden /> Linen Loom
        </a>
        <nav aria-label="Primary" className="hidden gap-8 text-sm text-[#2a2720]/70 md:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="hover:text-[#5c6b3a]">{l.label}</a>
          ))}
        </nav>
        <MobileMenu links={links} variant="drawer" buttonClassName="text-[#2a2720]" panelClassName="bg-[#efe9dd] text-[#2a2720]" linkClassName="font-newsreader text-3xl" />
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="bg-[#efe9dd] px-5 py-16">
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-12">
        <Reveal variant="up" className="md:col-span-5">
          <p className="font-instrument-sans text-xs tracking-[0.25em] text-[#5c6b3a] uppercase">Issue 09 — The Monsoon Weave</p>
          <h1 className="mt-6 font-newsreader text-[clamp(2.8rem,5.5vw,4.8rem)] leading-[1.02] font-light text-[#2a2720]">Clothes that <em>get better</em> the longer you wear them.</h1>
          <p className="mt-6 font-instrument-sans text-lg text-[#2a2720]/70">Handwoven linen and khadi from Bhagalpur, Phulia and Ponduru — naturally dyed, stitched in Goa, traceable to the loom.</p>
          <a href="#shop" className="mt-8 inline-block rounded-full bg-[#5c6b3a] px-7 py-3 font-instrument-sans text-sm text-[#efe9dd] hover:bg-[#2a2720]">Shop the monsoon edit</a>
        </Reveal>
        <div className="grid grid-cols-5 gap-3 md:col-span-7">
          <Reveal variant="clip" className="col-span-3">
            <Photo photo={p.tall} priority sizes="(min-width:768px) 35vw, 60vw" frameClassName="aspect-[3/4]" />
          </Reveal>
          <div className="col-span-2 flex flex-col gap-3">
            <Reveal variant="clip" delay={0.1}>
              <Photo photo={p.gallery[4]} sizes="25vw" frameClassName="aspect-square" />
            </Reveal>
            <p className="font-newsreader text-sm text-[#2a2720]/60 italic">Fig. 2 — Undyed linen-cotton, 60 count, from the looms of Phulia.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Shop() {
  const items = [
    { t: "Ponduru khadi shirt", c: "Indigo · natural dye", pr: "₹4,200", photo: p.gallery[0] },
    { t: "Phulia linen dress", c: "Oat · undyed", pr: "₹6,800", photo: p.s.dresses },
    { t: "Wide-leg trousers", c: "Olive · harda", pr: "₹4,900", photo: p.gallery[1] },
    { t: "Market tote", c: "Handwoven jute", pr: "₹1,800", photo: p.gallery[5] },
  ];
  return (
    <section id="shop" className="bg-[#f6f2ea] px-5 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="flex items-end justify-between border-b border-[#2a2720]/20 pb-4">
          <h2 className="font-newsreader text-4xl text-[#2a2720]">The monsoon edit</h2>
          <p className="font-instrument-sans text-sm text-[#2a2720]/60">Made in runs of 40</p>
        </div>
        <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((x, i) => (
            <Reveal key={x.t} as="article" delay={i * 0.08}>
              <Photo photo={x.photo} sizes="(min-width:1024px) 25vw, 50vw" frameClassName="aspect-[3/4]" />
              <h3 className="mt-4 font-newsreader text-xl text-[#2a2720]">{x.t}</h3>
              <p className="font-instrument-sans text-sm text-[#2a2720]/55">{x.c}</p>
              <p className="mt-1 font-instrument-sans text-sm text-[#5c6b3a]">{x.pr}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Provenance() {
  const steps = [
    { icon: Sprout, t: "Grown", d: "Rain-fed flax and desi cotton, West Bengal & Gujarat" },
    { icon: MapPin, t: "Woven", d: "Handlooms in Phulia, Ponduru and Bhagalpur" },
    { icon: Leaf, t: "Dyed", d: "Indigo, harda, madder and pomegranate rind" },
    { icon: Recycle, t: "Returned", d: "Send back worn pieces for repair or 20% credit" },
  ];
  return (
    <section id="provenance" className="bg-[#5c6b3a] px-5 py-24 text-[#efe9dd]">
      <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-2">
        <div>
          <h2 className="font-newsreader text-5xl font-light">From field to fold</h2>
          <p className="mt-4 font-instrument-sans text-[#efe9dd]/75">Scan the tag on any piece to meet the weaver who made its cloth.</p>
          <ol className="mt-10 space-y-6">
            {steps.map((s, i) => (
              <Reveal as="li" key={s.t} delay={i * 0.08} className="flex gap-4">
                <s.icon className="mt-1 size-5 shrink-0" aria-hidden />
                <div>
                  <p className="font-newsreader text-2xl">{s.t}</p>
                  <p className="font-instrument-sans text-sm text-[#efe9dd]/70">{s.d}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
        <Reveal variant="clip">
          <Photo photo={p.team[2]} sizes="(min-width:768px) 50vw, 100vw" frameClassName="aspect-[4/5]" />
          <p className="mt-3 font-newsreader text-sm text-[#efe9dd]/70 italic">Pieces are cut and finished by hand in our Assagao workshop.</p>
        </Reveal>
      </div>
    </section>
  );
}

function Journal() {
  const posts = [
    { t: "Why handloom linen softens with every wash", d: "5 min read", photo: p.gallery[2] },
    { t: "A day with the indigo dyers of Ponduru", d: "9 min read", photo: p.about },
    { t: "How to mend, not replace", d: "4 min read", photo: p.cta },
  ];
  return (
    <section id="journal" className="bg-[#efe9dd] px-5 py-24">
      <div className="mx-auto max-w-6xl">
        <h2 className="font-newsreader text-4xl text-[#2a2720]">From the journal</h2>
        <div className="mt-10 grid gap-8 md:grid-cols-3">
          {posts.map((x, i) => (
            <Reveal key={x.t} as="article" delay={i * 0.1}>
              <a href="#letter" className="group block">
                <Photo photo={x.photo} sizes="(min-width:768px) 33vw, 100vw" frameClassName="aspect-[4/3]" className="transition duration-700 group-hover:scale-105" />
                <h3 className="mt-4 font-newsreader text-2xl leading-snug text-[#2a2720] group-hover:underline">{x.t}</h3>
                <p className="mt-1 font-instrument-sans text-sm text-[#2a2720]/55">{x.d}</p>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Letter() {
  return (
    <section id="letter" className="bg-[#f6f2ea] px-5 py-24">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="font-newsreader text-4xl text-[#2a2720]">Letters from the loom</h2>
        <p className="mt-3 font-instrument-sans text-[#2a2720]/65">One slow email a month. New runs, weaver stories, no discounts-every-day nonsense.</p>
        <ContactForm
          className="mt-8 text-left font-instrument-sans"
          fields={[
            { name: "name", label: "First name", type: "text", required: true, half: true },
            { name: "email", label: "Email", type: "email", required: true, half: true },
          ]}
          inputClassName="rounded-full border border-[#2a2720]/20 bg-white px-5 py-3 text-[#2a2720] focus:border-[#5c6b3a]"
          labelClassName="text-sm text-[#2a2720]/70"
          buttonClassName="w-full rounded-full bg-[#2a2720] py-3.5 text-[#efe9dd] hover:bg-[#5c6b3a]"
          submitLabel="Subscribe"
          successTitle="Welcome to the loom 🌿"
          successMessage="Your first letter arrives on the first Sunday of the month."
        />
      </div>
    </section>
  );
}

function Footprint() {
  const s = [
    { to: 0, suffix: "", label: "synthetic fibres in any garment" },
    { to: 85, suffix: "%", label: "less water than conventional cotton" },
    { to: 42, suffix: "", label: "weaving families paid above fair-trade rates" },
    { to: 100, suffix: "%", label: "plastic-free packaging" },
  ];
  return (
    <section id="footprint" className="bg-[#efe9dd] px-5 py-24">
      <div className="mx-auto max-w-6xl">
        <p className="font-instrument-sans text-xs tracking-[0.3em] text-[#5c6b3a] uppercase">Field notes</p>
        <h2 className="mt-3 font-newsreader text-4xl text-[#2a2720]">Our footprint, honestly</h2>
        <div className="mt-12 grid gap-px bg-[#2a2720]/15 sm:grid-cols-2 lg:grid-cols-4">
          {s.map((x, i) => (
            <Reveal key={x.label} variant="fade" delay={i * 0.08} className="bg-[#efe9dd] p-6">
              <p className="font-newsreader text-6xl text-[#5c6b3a]">
                <CountUp to={x.to} suffix={x.suffix} />
              </p>
              <p className="mt-3 font-instrument-sans text-sm text-[#2a2720]/75">{x.label}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Mending() {
  return (
    <section id="mending" className="bg-[#5c6b3a] px-5 py-24 text-[#efe9dd]">
      <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
        <Reveal>
          <h2 className="font-newsreader text-4xl">Free mending, for life</h2>
          <p className="mt-5 font-instrument-sans text-[#efe9dd]/80">Loose seam, worn elbow, missing button? Post it back or drop it at the studio and we&apos;ll repair it by hand, free, for as long as you own it.</p>
        </Reveal>
        <Reveal variant="right" delay={0.1} className="rounded-sm border border-[#efe9dd]/30 p-8 font-instrument-sans">
          <ol className="space-y-5">
            {["Book a mend in your account", "Send it with the prepaid label", "Get it back within 14 days"].map((s, i) => (
              <li key={s} className="flex items-baseline gap-4">
                <span className="font-newsreader text-3xl italic">{i + 1}</span>
                <span>{s}</span>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-[#2a2720]/15 bg-[#efe9dd] px-5 py-10 font-instrument-sans text-sm text-[#2a2720]/60">
      <div className="mx-auto flex max-w-6xl flex-col justify-between gap-4 md:flex-row">
        <p className="font-newsreader text-xl text-[#2a2720]">Linen Loom</p>
        <p>Studio: Assagao, North Goa · Store: Champaca, Bengaluru</p>
        <a href="mailto:hello@linenloom.in" className="hover:text-[#5c6b3a]">hello@linenloom.in</a>
        <p>© 2026</p>
      </div>
    </footer>
  );
}

export default function Boutique05() {
  return (
    <div className="bg-[#efe9dd]">
      <Header />
      <main>
        <Hero />
        <Shop />
        <Provenance />
        <Journal />
        <Footprint />
        <Mending />
        <Letter />
      </main>
      <Footer />
    </div>
  );
}
