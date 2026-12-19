import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Reveal } from "@/components/animations/Reveal";
import { Marquee } from "@/components/animations/Marquee";
import { Lightbox } from "@/templates/widgets";
import type { LightboxItem } from "./Lightbox";
import { getPhotos } from "@/lib/images";
import { Accordion } from "@/components/ui/Disclosure";

/* Frame & Light — "Photo Portfolio": black box, ultra-condensed giant type, greyscale-to-colour grid with lightbox. Six Caps + Inter Tight. */

const p = getPhotos("professional-05");
const links = [
  { label: "Work", href: "#work" },
  { label: "Services", href: "#services" },
  { label: "Studio", href: "#studio" },
  { label: "Book", href: "#book" },
];

const work: LightboxItem[] = [
  { photo: p.gallery[3], title: "Noor", series: "Portraits", span: "row-span-2" },
  { photo: p.gallery[5], title: "Direction", series: "Behind the scenes", span: "md:col-span-2" },
  { photo: p.gallery[0], title: "Reach", series: "Editorial" },
  { photo: p.gallery[2], title: "Set 14", series: "Studio" },
  { photo: p.gallery[1], title: "Body", series: "Still life" },
  { photo: p.gallery[4], title: "Archive", series: "Still life" },
];

function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-30 mix-blend-difference">
      <div className="flex items-center justify-between px-5 py-5 font-inter-tight text-sm text-[#f2f2f2] md:px-10">
        <a href="#top" className="font-six-caps text-4xl leading-none tracking-wide">FRAME&amp;LIGHT</a>
        <nav aria-label="Primary" className="hidden gap-8 uppercase md:flex">
          {links.map((l, i) => <a key={l.href} href={l.href} className="hover:opacity-60"><span className="text-[#7a7a7a]">0{i + 1}</span> {l.label}</a>)}
        </nav>
        <MobileMenu links={links} variant="fullscreen" buttonClassName="text-[#f2f2f2]" panelClassName="bg-[#0a0a0a] text-[#f2f2f2]" linkClassName="font-six-caps text-7xl" />
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative flex min-h-screen flex-col justify-end overflow-hidden bg-[#0a0a0a] px-5 pt-24 pb-8 md:px-10">
      <div className="absolute inset-0"><Photo photo={p.hero} priority sizes="100vw" className="object-cover opacity-50 grayscale" frameClassName="absolute inset-0" /></div>
      <Reveal className="relative">
        <h1 className="font-six-caps text-[clamp(8rem,32vw,30rem)] leading-[0.78] text-[#f2f2f2]">FRAME<span className="text-[#7a7a7a]">&amp;</span>LIGHT</h1>
      </Reveal>
      <div className="relative mt-6 flex flex-wrap items-end justify-between gap-4 border-t border-[#f2f2f2]/20 pt-4 font-inter-tight text-sm text-[#f2f2f2]/75">
        <p>Portrait, editorial &amp; commercial photography</p>
        <p>Studio in Bandra West, Mumbai</p>
        <a href="#work" className="text-[#f2f2f2] underline-offset-4 hover:underline">Scroll to work ↓</a>
      </div>
    </section>
  );
}

function Work() {
  return (
    <section id="work" className="bg-[#0a0a0a] px-2 py-24 md:px-4">
      <Reveal className="mb-8 flex items-end justify-between px-3 md:px-6">
        <h2 className="font-six-caps text-8xl leading-none text-[#f2f2f2] md:text-[10rem]">SELECTED WORK</h2>
        <p className="font-inter-tight text-sm text-[#7a7a7a]">(6) · click to view</p>
      </Reveal>
      <Lightbox items={work} />
    </section>
  );
}

function Services() {
  const s = [
    ["Portraits", "Personal branding, actors' headshots, family portraits.", "from ₹18,000"],
    ["Editorial", "Magazine features and lookbooks, with styling and HMU team.", "from ₹65,000 / day"],
    ["Commercial", "Campaigns and product imagery, usage licensed per channel.", "on proposal"],
    ["Studio hire", "1,800 sq ft daylight studio with cyc wall and Profoto kit.", "₹4,500 / hour"],
  ];
  return (
    <section id="services" className="bg-[#f2f2f2] px-5 py-24 md:px-10">
      <div className="mx-auto max-w-7xl">
        <Reveal><h2 className="font-six-caps text-8xl leading-none text-[#0a0a0a] md:text-9xl">SERVICES</h2></Reveal>
        <ul className="mt-10 border-t border-[#0a0a0a]">
          {s.map(([t, d, pr], i) => (
            <Reveal as="li" key={t} delay={i * 0.06} className="group grid grid-cols-[1fr_auto] items-baseline gap-4 border-b border-[#0a0a0a]/20 py-6 font-inter-tight md:grid-cols-[4rem_1fr_1.5fr_auto]">
              <span className="hidden text-sm text-[#7a7a7a] md:block">0{i + 1}</span>
              <h3 className="font-six-caps text-6xl leading-none text-[#0a0a0a] transition group-hover:translate-x-2">{t.toUpperCase()}</h3>
              <p className="col-span-2 text-sm text-[#0a0a0a]/65 md:col-span-1">{d}</p>
              <p className="col-start-2 row-start-1 text-sm whitespace-nowrap text-[#0a0a0a] md:col-start-auto md:row-start-auto">{pr}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Studio() {
  return (
    <section id="studio" className="bg-[#0a0a0a] py-24">
      <div className="border-y border-[#f2f2f2]/15 py-6">
        <Marquee speed={40}>
          {["Portraits", "Editorial", "Campaigns", "Lookbooks", "Headshots", "Still life"].map((t) => (
            <span key={t} className="mx-10 font-six-caps text-6xl text-[#7a7a7a]">{t.toUpperCase()} ✦</span>
          ))}
        </Marquee>
      </div>
      <div className="mx-auto mt-20 grid max-w-7xl gap-10 px-5 md:grid-cols-3 md:px-10">
        {([[p.team[0], "Ritika Sen", "Founder · portraits"], [p.team[1], "Zoya Merchant", "Editorial & fashion"], [p.team[2], "Arjun Pillai", "Commercial & still life"]] as const).map(([ph, n, r], i) => (
          <Reveal key={n} delay={i * 0.1} className="font-inter-tight">
            <div className="relative aspect-[3/4] overflow-hidden"><Photo photo={ph} sizes="(min-width:768px) 30vw, 100vw" className="object-cover grayscale transition duration-700 hover:grayscale-0" frameClassName="absolute inset-0" /></div>
            <h3 className="mt-4 font-six-caps text-5xl leading-none text-[#f2f2f2]">{n.toUpperCase()}</h3>
            <p className="text-sm text-[#7a7a7a]">{r}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Book() {
  return (
    <section id="book" className="bg-[#0a0a0a] px-5 pb-24 md:px-10">
      <div className="mx-auto grid max-w-7xl gap-12 border-t border-[#f2f2f2]/15 pt-20 lg:grid-cols-2">
        <Reveal>
          <h2 className="font-six-caps text-[9rem] leading-[0.8] text-[#f2f2f2] md:text-[12rem]">BOOK A<br />SHOOT</h2>
          <p className="mt-6 font-inter-tight text-sm text-[#7a7a7a]">hello@frameandlight.in · +91 98190 44120</p>
        </Reveal>
        <ContactForm
          className="font-inter-tight"
          fields={[
            { name: "name", label: "Name", type: "text", required: true, half: true },
            { name: "email", label: "Email", type: "email", required: true, half: true },
            { name: "type", label: "Shoot type", type: "select", options: ["Portrait", "Editorial", "Commercial", "Studio hire"], required: true, half: true },
            { name: "date", label: "Preferred date", type: "date", half: true },
            { name: "brief", label: "Brief / mood references", type: "textarea", rows: 4 },
          ]}
          labelClassName="text-xs tracking-widest text-[#7a7a7a] uppercase"
          inputClassName="border-b border-[#f2f2f2]/25 bg-transparent px-0 py-2.5 text-[#f2f2f2] focus:border-[#f2f2f2]"
          buttonClassName="w-full bg-[#f2f2f2] py-4 text-sm tracking-widest text-[#0a0a0a] uppercase hover:bg-[#7a7a7a]"
          submitLabel="Send enquiry"
          successClassName="text-[#f2f2f2]"
          successTitle="Got it."
          successMessage="We'll reply with availability and a quote within 24 hours."
        />
      </div>
    </section>
  );
}

function Rates() {
  const r = [
    ["Portrait", "₹18,000", "2 hrs · 1 location · 25 edited images"],
    ["Brand day", "₹65,000", "Full day · team, product and space · 80 images"],
    ["Editorial", "On request", "Concept, styling, crew and usage rights"],
  ];
  return (
    <section id="rates" className="bg-[#0a0a0a] px-5 py-24 font-inter-tight text-[#f2f2f2] md:px-10">
      <div className="mx-auto max-w-7xl">
        <h2 className="font-six-caps text-8xl leading-none text-[#f2f2f2] md:text-[10rem]">Rates</h2>
        <div className="mt-8 border-t border-[#f2f2f2]/20">
          {r.map(([t, p, d], i) => (
            <Reveal key={t} variant="left" delay={i * 0.08} className="grid items-baseline gap-2 border-b border-[#f2f2f2]/20 py-6 md:grid-cols-[1fr_1fr_2fr]">
              <h3 className="font-six-caps text-5xl">{t}</h3>
              <p className="text-xl">{p}</p>
              <p className="text-[#7a7a7a]">{d}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section id="faq" className="bg-[#f2f2f2] px-5 py-24 font-inter-tight md:px-10">
      <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-[1fr_2fr]">
        <h2 className="font-six-caps text-8xl leading-none text-[#0a0a0a] md:text-[10rem]">FAQ</h2>
        <Reveal>
          <Accordion
            items={[
              { title: "When will I get my photos?", content: "A preview gallery within 48 hours, and final edited images within 10 working days." },
              { title: "Do you travel?", content: "Yes, anywhere in India and abroad. Travel and stay are billed at cost." },
              { title: "Who owns the images?", content: "You get a perpetual licence for the agreed use. Wider commercial or advertising use is quoted separately." },
            ]}
            itemClassName="border-b border-[#0a0a0a]/20"
            buttonClassName="py-5 text-lg text-[#0a0a0a]"
            panelClassName="pb-5 text-[#0a0a0a]/65"
          />
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#0a0a0a] px-5 py-8 font-inter-tight text-xs text-[#7a7a7a] md:px-10">
      <div className="flex flex-col justify-between gap-2 border-t border-[#f2f2f2]/15 pt-6 md:flex-row">
        <p>© 2026 Frame &amp; Light Studio</p>
        <p>All images © their photographers. Do not reproduce without permission.</p>
      </div>
    </footer>
  );
}

export default function Professional05() {
  return (
    <div className="bg-[#0a0a0a]">
      <Header />
      <main>
        <Hero />
        <Work />
        <Services />
        <Studio />
        <Rates />
        <Faq />
        <Book />
      </main>
      <Footer />
    </div>
  );
}
