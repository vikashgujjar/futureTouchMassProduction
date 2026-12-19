import { Sprout, Droplets, Sun, Trees } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Reveal } from "@/components/animations/Reveal";
import { Parallax, SplitWords } from "@/components/animations/Motion";
import { getPhotos } from "@/lib/images";

/* Verdant Landscapes — "Garden Editorial": cream paper, forest green, magazine spreads, drop caps, plate numbers. Fraunces + Instrument Sans. */

const p = getPhotos("home-service-04");
const links = [
  { label: "Gardens", href: "#gardens" },
  { label: "Philosophy", href: "#philosophy" },
  { label: "Seasons", href: "#seasons" },
  { label: "Commission", href: "#commission" },
];

function Header() {
  return (
    <header className="bg-[#f3efe2] font-instrument-sans">
      <div className="mx-auto flex max-w-6xl items-end justify-between border-b border-[#1b2a1e]/20 px-5 pt-8 pb-4 md:px-10">
        <a href="#top" className="font-fraunces text-3xl text-[#1b2a1e] italic">Verdant</a>
        <p className="hidden font-instrument-sans text-[11px] tracking-[0.3em] text-[#1b2a1e]/60 uppercase md:block">Landscape design · Issue Nº 12 · Monsoon</p>
        <nav aria-label="Primary" className="hidden gap-6 text-sm text-[#1b2a1e]/75 md:flex">
          {links.map((l) => <a key={l.href} href={l.href} className="hover:text-[#2f5d3a]">{l.label}</a>)}
        </nav>
        <MobileMenu links={links} variant="fullscreen" buttonClassName="text-[#1b2a1e]" panelClassName="bg-[#f3efe2] text-[#1b2a1e]" linkClassName="font-fraunces text-5xl italic" />
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="bg-[#f3efe2] px-5 pt-12 pb-20 md:px-10">
      <div className="mx-auto max-w-6xl">
        <h1 className="font-fraunces text-[clamp(3.2rem,9vw,8rem)] leading-[0.92] font-light text-[#1b2a1e]">
          <SplitWords text="Gardens that grow" /> <em className="text-[#2f5d3a]"><SplitWords text="more beautiful" /></em> <SplitWords text="with time." />
        </h1>
        <Reveal variant="clip" delay={0.3} className="relative mt-12 aspect-[21/9] overflow-hidden">
          <Parallax offset={70} className="absolute -inset-y-20 inset-x-0">
            <Photo photo={p.hero} priority sizes="(min-width:1152px) 1152px, 100vw" className="object-cover" frameClassName="absolute inset-0" />
          </Parallax>
        </Reveal>
        <div className="mt-4 flex justify-between font-instrument-sans text-xs text-[#1b2a1e]/60">
          <span>Plate I — A meadow lawn, Lonavala, 2024</span>
          <span>Photographed in the third year after planting</span>
        </div>
      </div>
    </section>
  );
}

function Philosophy() {
  return (
    <section id="philosophy" className="bg-[#f3efe2] px-5 py-20 md:px-10">
      <div className="mx-auto grid max-w-6xl gap-12 border-t border-[#1b2a1e]/20 pt-16 md:grid-cols-[1fr_1.5fr]">
        <Reveal>
          <p className="font-instrument-sans text-[11px] tracking-[0.3em] text-[#2f5d3a] uppercase">Philosophy</p>
          <h2 className="mt-4 font-fraunces text-4xl text-[#1b2a1e]">Native first, thirsty last.</h2>
        </Reveal>
        <Reveal className="columns-1 gap-10 font-instrument-sans leading-relaxed text-[#1b2a1e]/75 md:columns-2">
          <p className="first-letter:float-left first-letter:mr-3 first-letter:font-fraunces first-letter:text-7xl first-letter:leading-[0.8] first-letter:text-[#2f5d3a]">We design for the Deccan, not for a catalogue. That means native grasses that survive April, monsoon-fed rain gardens that slow the run-off, and trees chosen for the shade they&apos;ll cast in fifteen years.</p>
          <p className="mt-4">Every Verdant garden begins with a soil test and a sun study across four seasons. We plant fewer species, in bigger drifts, and we stay on for the first two years to tend what we&apos;ve planted.</p>
          <p className="mt-4">The result is a garden that asks for less water each year — and gives back more birds, more butterflies and more quiet.</p>
        </Reveal>
      </div>
    </section>
  );
}

function Gardens() {
  const g = [
    [p.gallery[0], "II", "Stone path through a courtyard garden", "Baner, Pune"],
    [p.gallery[4], "III", "Pollinator border in full bloom", "Alibaug"],
    [p.gallery[2], "IV", "Brick walk under frangipani", "Koregaon Park"],
    [p.s.landscaping, "V", "Client walk-through, flowering week", "Panchgani"],
  ] as const;
  return (
    <section id="gardens" className="bg-[#1b2a1e] px-5 py-24 md:px-10">
      <div className="mx-auto max-w-6xl">
        <Reveal className="flex items-end justify-between border-b border-[#f3efe2]/20 pb-6">
          <h2 className="font-fraunces text-5xl text-[#f3efe2] italic">Selected gardens</h2>
          <p className="font-instrument-sans text-xs tracking-[0.3em] text-[#f3efe2]/50 uppercase">Plates II – V</p>
        </Reveal>
        <div className="mt-12 grid gap-x-8 gap-y-14 md:grid-cols-2">
          {g.map(([ph, n, t, loc], i) => (
            <Reveal key={n} delay={(i % 2) * 0.1} className={i % 2 ? "md:mt-24" : ""}>
              <div className={`relative overflow-hidden ${i % 3 === 0 ? "aspect-[4/5]" : "aspect-[4/3]"}`}>
                <Photo photo={ph} sizes="(min-width:768px) 45vw, 100vw" className="object-cover" frameClassName="absolute inset-0" />
              </div>
              <div className="mt-4 flex gap-4 font-instrument-sans">
                <span className="font-fraunces text-xl text-[#a7c4a0] italic">{n}</span>
                <div>
                  <p className="text-[#f3efe2]">{t}</p>
                  <p className="text-sm text-[#f3efe2]/50">{loc}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Seasons() {
  const s = [
    [Sprout, "Spring · Feb – Apr", "Mulching, pruning of flowering shrubs, first irrigation checks."],
    [Droplets, "Monsoon · Jun – Sep", "Rain-garden maintenance, planting of saplings, drainage clearing."],
    [Sun, "Autumn · Oct – Nov", "Seed collection, re-shaping of grasses, compost turning."],
    [Trees, "Winter · Dec – Jan", "Tree surgery, lawn aeration and planning for the year ahead."],
  ] as const;
  return (
    <section id="seasons" className="bg-[#f3efe2] px-5 py-24 md:px-10">
      <div className="mx-auto grid max-w-6xl gap-14 md:grid-cols-2">
        <Reveal variant="clip" className="relative aspect-[4/5] overflow-hidden">
          <Photo photo={p.tall} sizes="(min-width:768px) 45vw, 100vw" className="object-cover" frameClassName="absolute inset-0" />
        </Reveal>
        <div>
          <Reveal>
            <p className="font-instrument-sans text-[11px] tracking-[0.3em] text-[#2f5d3a] uppercase">Aftercare</p>
            <h2 className="mt-4 font-fraunces text-5xl text-[#1b2a1e]">A gardener for every season</h2>
          </Reveal>
          <ol className="mt-10 space-y-8">
            {s.map(([Icon, t, d], i) => (
              <Reveal as="li" key={t} delay={i * 0.08} className="flex gap-5 border-b border-[#1b2a1e]/15 pb-6">
                <Icon className="size-6 shrink-0 text-[#2f5d3a]" aria-hidden />
                <div>
                  <h3 className="font-fraunces text-xl text-[#1b2a1e]">{t}</h3>
                  <p className="mt-1 font-instrument-sans text-sm text-[#1b2a1e]/65">{d}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

function Commission() {
  return (
    <section id="commission" className="relative isolate overflow-hidden bg-[#2f5d3a] px-5 py-24 md:px-10">
      <Photo photo={p.cta} sizes="100vw" className="object-cover opacity-20" frameClassName="absolute inset-0 -z-10" />
      <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-2">
        <Reveal>
          <h2 className="font-fraunces text-5xl text-[#f3efe2] italic md:text-6xl">Commission a garden</h2>
          <p className="mt-5 font-instrument-sans text-[#f3efe2]/80">Design fees start at ₹45,000 for gardens up to 2,000 sq ft. We take on twelve new gardens each year.</p>
        </Reveal>
        <ContactForm
          className="bg-[#f3efe2] p-6 font-instrument-sans md:p-10"
          fields={[
            { name: "name", label: "Name", type: "text", required: true, half: true },
            { name: "email", label: "Email", type: "email", required: true, half: true },
            { name: "location", label: "Garden location", type: "text", required: true, half: true },
            { name: "size", label: "Approx. size", type: "select", options: ["Balcony / terrace", "Under 2,000 sq ft", "2,000 – 10,000 sq ft", "Farmhouse / estate"], required: true, half: true },
            { name: "vision", label: "Tell us about the garden you imagine", type: "textarea", rows: 4 },
          ]}
          labelClassName="text-[11px] tracking-[0.25em] text-[#1b2a1e]/60 uppercase"
          inputClassName="border-0 border-b border-[#1b2a1e]/30 bg-transparent px-0 py-3 text-[#1b2a1e] focus:border-[#2f5d3a]"
          buttonClassName="w-full bg-[#1b2a1e] py-4 text-xs tracking-[0.3em] text-[#f3efe2] uppercase hover:bg-[#2f5d3a]"
          submitLabel="Send enquiry"
          successClassName="text-[#1b2a1e]"
          successTitle="Thank you."
          successMessage="Our design team will write back within three working days."
        />
      </div>
    </section>
  );
}

function Plants() {
  const p = [
    ["Plate XIV", "Frangipani", "Plumeria rubra", "Fragrant, drought-tolerant shade for courtyards."],
    ["Plate XV", "Curry leaf", "Murraya koenigii", "A kitchen-garden essential that loves the sun."],
    ["Plate XVI", "Vetiver", "Chrysopogon zizanioides", "Deep roots that hold soil through the monsoon."],
    ["Plate XVII", "Jasmine", "Jasminum sambac", "Evening scent along walls and pergolas."],
  ];
  return (
    <section id="plants" className="bg-[#f3efe2] px-5 py-24 font-instrument-sans md:px-10">
      <div className="mx-auto max-w-6xl">
        <p className="text-xs tracking-[0.3em] text-[#2f5d3a] uppercase">The planting list</p>
        <h2 className="mt-4 font-fraunces text-4xl text-[#1b2a1e]">Native plants we love</h2>
        <div className="mt-12 grid gap-px bg-[#1b2a1e]/15 sm:grid-cols-2 lg:grid-cols-4">
          {p.map(([pl, n, latin, d], i) => (
            <Reveal key={n} variant="fade" delay={i * 0.08} className="bg-[#f3efe2] p-6">
              <p className="text-xs tracking-[0.2em] text-[#2f5d3a] uppercase">{pl}</p>
              <h3 className="mt-4 font-fraunces text-3xl text-[#1b2a1e]">{n}</h3>
              <p className="font-fraunces text-sm text-[#2f5d3a] italic">{latin}</p>
              <p className="mt-3 text-sm text-[#1b2a1e]/70">{d}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Care() {
  const c = [
    ["Fortnightly visit", "₹4,500 / month", "Pruning, weeding, feeding and pest checks."],
    ["Weekly visit", "₹7,800 / month", "Everything fortnightly, plus lawn mowing and seasonal planting."],
    ["Estate care", "On request", "A resident gardener and monthly visits from our designer."],
  ];
  return (
    <section id="garden-care" className="bg-[#1b2a1e] px-5 py-24 font-instrument-sans text-[#f3efe2] md:px-10">
      <div className="mx-auto max-w-6xl">
        <p className="text-xs tracking-[0.3em] text-[#a7c4a0] uppercase">After the build</p>
        <h2 className="mt-4 font-fraunces text-4xl">Garden care plans</h2>
        <div className="mt-12 divide-y divide-[#f3efe2]/15 border-y border-[#f3efe2]/15">
          {c.map(([t, p, d], i) => (
            <Reveal key={t} variant="left" delay={i * 0.08} className="grid gap-2 py-7 md:grid-cols-[1fr_1fr_2fr]">
              <h3 className="font-fraunces text-2xl">{t}</h3>
              <p className="text-[#a7c4a0]">{p}</p>
              <p className="text-[#f3efe2]/70">{d}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#1b2a1e] px-5 py-12 font-instrument-sans text-xs tracking-[0.2em] text-[#f3efe2]/50 uppercase md:px-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 md:flex-row">
        <p className="font-fraunces text-2xl tracking-normal text-[#f3efe2] normal-case italic">Verdant</p>
        <p>Studio: Aundh, Pune · studio@verdant.in</p>
        <p>© 2026</p>
      </div>
    </footer>
  );
}

export default function HomeService04() {
  return (
    <div className="bg-[#f3efe2]">
      <Header />
      <main>
        <Hero />
        <Philosophy />
        <Gardens />
        <Seasons />
        <Plants />
        <Care />
        <Commission />
      </main>
      <Footer />
    </div>
  );
}
