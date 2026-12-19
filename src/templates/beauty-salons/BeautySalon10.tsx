import { ArrowUpRight } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Reveal, Stagger, StaggerItem } from "@/components/animations/Reveal";
import { ScrollZoom, SplitWords } from "@/components/animations/Motion";
import { Marquee } from "@/components/animations/Marquee";
import { getPhotos } from "@/lib/images";

/* Halo Hair Lab — "Dark Glass Luxe": copper on black, full-screen menu, cinematic scroll. */

const p = getPhotos("beauty-salon-10");
const links = [
  { label: "The Lab", href: "#lab" },
  { label: "Signatures", href: "#signatures" },
  { label: "Shades", href: "#shades" },
  { label: "Colourists", href: "#colourists" },
  { label: "Book", href: "#book" },
];

const signatures = [
  { n: "Liquid Copper", d: "Multi-tonal copper built in three glazes for a molten finish.", pr: "₹11,500", photo: p.s.color },
  { n: "Lived-in Blonde", d: "Hand-painted balayage that grows out beautifully for 16 weeks.", pr: "₹14,000", photo: p.s.hair },
  { n: "Mirror Gloss", d: "Acidic bond-building gloss for glass-like shine between colours.", pr: "₹4,500", photo: p.gallery[0] },
];

const shades = [
  ["Burnt Copper", "#b5532a"],
  ["Cinnamon", "#8b4a2b"],
  ["Champagne", "#e6cfa7"],
  ["Mocha Ash", "#5b4636"],
  ["Rose Gold", "#d79a8a"],
  ["Espresso", "#2b1d16"],
];

function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-gradient-to-b from-black/70 to-transparent">
      <div className="flex items-center justify-between px-6 py-6 text-white md:px-10">
        <a href="#top" className="font-italiana text-2xl tracking-[0.3em] uppercase">
          Halo
        </a>
        <div className="flex items-center gap-6">
          <a href="#book" className="hidden font-inter-tight text-xs tracking-[0.3em] uppercase md:inline">
            Book
          </a>
          <MobileMenu
            links={links}
            variant="fullscreen"
            always
            label="Menu"
            buttonClassName="text-white"
            panelClassName="bg-[#0b0b0c] text-[#f2ece4] px-8 md:px-24"
            linkClassName="font-italiana text-[clamp(2.5rem,7vw,6rem)] leading-tight hover:text-[#d28a5c] transition-colors"
            footer={<p className="font-inter-tight text-xs tracking-[0.3em] text-[#d28a5c] uppercase">Jubilee Hills · Hyderabad · +91 40 4012 9090</p>}
          />
        </div>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative bg-[#0b0b0c] text-[#f2ece4]">
      <div className="mx-auto max-w-[1400px] px-6 pt-36 pb-16 md:px-10 md:pt-44">
        <p className="font-inter-tight text-xs tracking-[0.4em] text-[#d28a5c] uppercase">A colour laboratory</p>
        <h1 className="mt-6 font-italiana text-[clamp(3rem,9vw,9rem)] leading-[0.9]">
          <SplitWords text="Colour is a science." />
          <br />
          <SplitWords text="We treat it like art." delay={0.3} wordClassName="text-[#d28a5c]" />
        </h1>
      </div>
      <ScrollZoom className="h-[70vh] overflow-hidden md:h-[90vh]" from={1.25} to={1}>
        <Photo photo={p.hero} priority sizes="100vw" frameClassName="h-full w-full" className="opacity-85" />
      </ScrollZoom>
    </section>
  );
}

function Lab() {
  const steps = ["Consult", "Formulate", "Apply", "Gloss"];
  return (
    <section id="lab" className="bg-[#0b0b0c] py-28 text-[#f2ece4]">
      <div className="mx-auto grid max-w-[1400px] gap-16 px-6 md:grid-cols-12 md:px-10">
        <Reveal variant="skew" className="md:col-span-5">
          <h2 className="font-italiana text-5xl leading-tight md:text-7xl">The Lab</h2>
          <p className="mt-6 font-inter-tight leading-relaxed text-[#f2ece4]/65">
            Every formula is weighed to the tenth of a gram and logged against your hair&apos;s porosity, history and
            undertone — so your next appointment starts exactly where the last one left off.
          </p>
        </Reveal>
        <ol className="md:col-span-6 md:col-start-7">
          {steps.map((s, i) => (
            <Reveal key={s} as="li" variant="left" delay={i * 0.08} className="flex items-baseline gap-6 border-b border-[#d28a5c]/30 py-6">
              <span className="font-inter-tight text-xs text-[#d28a5c]">0{i + 1}</span>
              <span className="font-italiana text-4xl md:text-5xl">{s}</span>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Signatures() {
  return (
    <section id="signatures" className="bg-[#121214] py-28 text-[#f2ece4]">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <h2 className="mb-14 font-italiana text-5xl md:text-7xl">Signatures</h2>
        <div className="grid gap-4 md:grid-cols-3">
          {signatures.map((s, i) => (
            <Reveal key={s.n} variant="clip" delay={i * 0.12}>
              <a href="#book" className="group relative block aspect-[3/4] overflow-hidden">
                <Photo photo={s.photo} sizes="(min-width:768px) 33vw, 100vw" frameClassName="absolute inset-0" className="transition duration-[1.4s] group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-7">
                  <div className="flex items-end justify-between">
                    <h3 className="font-italiana text-3xl">{s.n}</h3>
                    <ArrowUpRight className="size-6 text-[#d28a5c] transition group-hover:rotate-45" aria-hidden />
                  </div>
                  <p className="mt-3 max-h-0 overflow-hidden font-inter-tight text-sm text-[#f2ece4]/75 transition-all duration-500 group-hover:max-h-24">{s.d}</p>
                  <p className="mt-3 font-inter-tight text-xs tracking-[0.3em] text-[#d28a5c] uppercase">from {s.pr}</p>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Shades() {
  return (
    <section id="shades" className="bg-[#0b0b0c] py-28 text-[#f2ece4]">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <Reveal variant="skew" className="mb-14 max-w-2xl">
          <h2 className="font-italiana text-5xl md:text-6xl">This season&apos;s shades</h2>
          <p className="mt-4 font-inter-tight text-[#f2ece4]/60">Mixed in-house, matched to Indian undertones.</p>
        </Reveal>
        <Stagger className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:grid-cols-6">
          {shades.map(([n, c]) => (
            <StaggerItem key={n} variant="scale" className="text-center">
              <span className="mx-auto block aspect-square w-full rounded-full shadow-[inset_0_-20px_40px_rgba(0,0,0,0.35)] ring-1 ring-white/10" style={{ background: `radial-gradient(circle at 30% 25%, #ffffff40, ${c} 45%)` }} />
              <p className="mt-4 font-inter-tight text-sm">{n}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function Colourists() {
  const team = [
    { n: "Nikhil Varma", r: "Creative director", s: "Coppers & reds" },
    { n: "Sara D'Souza", r: "Senior colourist", s: "Lived-in blondes" },
    { n: "Ayaan Ali", r: "Colour technician", s: "Corrections" },
  ];
  return (
    <section id="colourists" className="bg-[#121214] py-28 text-[#f2ece4]">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <h2 className="mb-10 font-italiana text-5xl md:text-7xl">Colourists</h2>
        {team.map((m, i) => (
          <Reveal key={m.n} variant="fade" className="group grid items-center gap-6 border-t border-white/10 py-8 md:grid-cols-12">
            <Photo photo={p.team[i]} sizes="200px" frameClassName="aspect-square w-28 rounded-full grayscale transition group-hover:grayscale-0 md:col-span-2" />
            <h3 className="font-italiana text-4xl transition-colors group-hover:text-[#d28a5c] md:col-span-5 md:text-5xl">{m.n}</h3>
            <p className="font-inter-tight text-sm text-[#f2ece4]/60 md:col-span-3">{m.r}</p>
            <p className="font-inter-tight text-xs tracking-[0.3em] text-[#d28a5c] uppercase md:col-span-2 md:text-right">{m.s}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Book() {
  return (
    <section id="book" className="relative overflow-hidden py-28 text-[#f2ece4]">
      <Photo photo={p.cta} sizes="100vw" frameClassName="absolute inset-0" />
      <div className="absolute inset-0 bg-[#0b0b0c]/80" />
      <div className="relative mx-auto grid max-w-[1400px] gap-14 px-6 md:grid-cols-2 md:px-10">
        <Reveal variant="skew">
          <h2 className="font-italiana text-6xl leading-none md:text-8xl">
            Book your
            <br />
            <span className="text-[#d28a5c]">consultation</span>
          </h2>
          <p className="mt-6 max-w-sm font-inter-tight text-[#f2ece4]/70">Complimentary for new guests, including a strand test 48 hours before any colour service.</p>
        </Reveal>
        <ContactForm
          className="font-inter-tight"
          fields={[
            { name: "name", label: "Name", type: "text", required: true, half: true },
            { name: "phone", label: "Phone", type: "tel", required: true, half: true },
            { name: "service", label: "Signature", type: "select", options: signatures.map((s) => s.n).concat("Colour correction"), required: true },
            { name: "date", label: "Preferred date", type: "date", required: true },
          ]}
          labelClassName="text-xs tracking-[0.3em] uppercase text-[#d28a5c]"
          inputClassName="border-0 border-b border-[#f2ece4]/30 py-3 text-[#f2ece4] focus:border-[#d28a5c]"
          buttonClassName="mt-2 bg-[#d28a5c] px-10 py-4 text-xs tracking-[0.3em] text-[#0b0b0c] uppercase hover:bg-[#f2ece4]"
          submitLabel="Request consultation"
          successTitle="Your consultation is requested."
          successMessage="We'll confirm your strand test and consultation by WhatsApp shortly."
        />
      </div>
    </section>
  );
}

function Testimonials() {
  const t = [
    { q: "The copper gloss they built for me photographs like liquid metal. Six weeks on, still no brass.", n: "Naina R.", s: "Copper melt" },
    { q: "They talked me out of bleaching twice, then gave me the blonde I wanted on the third visit. Worth the wait.", n: "Kabir S.", s: "Lived-in blonde" },
  ];
  return (
    <section id="testimonials" className="bg-[#0b0b0c] py-28 text-[#f2ece4]">
      <div className="mx-auto grid max-w-[1400px] gap-16 px-6 md:grid-cols-[0.8fr_2fr] md:px-10">
        <Reveal>
          <h2 className="font-italiana text-5xl leading-tight md:text-7xl">Client notes</h2>
          <p className="mt-6 font-inter-tight text-sm text-[#f2ece4]/60">
            <span className="text-3xl text-[#d28a5c]">4.9</span> / 5 across 860 verified visits
          </p>
        </Reveal>
        <div className="grid gap-10 md:grid-cols-2">
          {t.map((x, i) => (
            <Reveal key={x.n} delay={i * 0.12} as="figure" className="border-t border-[#d28a5c]/40 pt-8">
              <blockquote className="font-italiana text-3xl leading-snug">“{x.q}”</blockquote>
              <figcaption className="mt-6 font-inter-tight text-xs tracking-[0.3em] text-[#d28a5c] uppercase">
                {x.n} — {x.s}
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
    <footer className="bg-[#0b0b0c] pt-20 text-[#f2ece4]">
      <Marquee className="border-y border-white/10 py-6" speed={30}>
        {["Halo Hair Lab", "Colour", "Science", "Art"].map((t, i) => (
          <span key={i} className="mx-8 font-italiana text-6xl md:text-8xl">
            {t} <span className="text-[#d28a5c]">✦</span>
          </span>
        ))}
      </Marquee>
      <div className="mx-auto grid max-w-[1400px] gap-8 px-6 py-14 font-inter-tight text-sm text-[#f2ece4]/60 md:grid-cols-4 md:px-10">
        <p>
          Road No. 36, Jubilee Hills
          <br />
          Hyderabad 500033
        </p>
        <p>
          Tue – Sun · 10:00 – 20:00
          <br />
          Monday by appointment
        </p>
        <p>
          <a href="tel:+914040129090" className="hover:text-[#d28a5c]">+91 40 4012 9090</a>
          <br />
          <a href="mailto:lab@halohair.in" className="hover:text-[#d28a5c]">lab@halohair.in</a>
        </p>
        <p className="md:text-right">© 2026 Halo Hair Lab</p>
      </div>
    </footer>
  );
}

export default function BeautySalon10() {
  return (
    <div className="bg-[#0b0b0c]">
      <Header />
      <main>
        <Hero />
        <Lab />
        <Signatures />
        <Shades />
        <Colourists />
        <Testimonials />
        <Book />
      </main>
      <Footer />
    </div>
  );
}
