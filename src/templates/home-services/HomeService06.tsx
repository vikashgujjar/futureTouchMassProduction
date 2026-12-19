import { HardHat, ClipboardCheck, Ruler, Hammer, Paintbrush, KeyRound, ArrowRight } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Reveal, Stagger, StaggerItem } from "@/components/animations/Reveal";
import { Marquee } from "@/components/animations/Marquee";
import { CountUp } from "@/components/animations/Motion";
import { getPhotos } from "@/lib/images";
import { Accordion } from "@/components/ui/Disclosure";

/* BuildRight Renovations — "Construction Bold": charcoal, caution yellow, hazard stripes, project timeline. Oswald + Work Sans. */

const p = getPhotos("home-service-06");
const links = [
  { label: "Services", href: "#services" },
  { label: "Timeline", href: "#timeline" },
  { label: "Projects", href: "#projects" },
  { label: "Estimate", href: "#estimate" },
];

const hazard = "[background-image:repeating-linear-gradient(-45deg,#ffc400_0,#ffc400_18px,#1c1c1c_18px,#1c1c1c_36px)]";

const timeline = [
  [Ruler, "Week 1", "Site survey & drawings", "Laser-measured survey, structural check and a 3D layout you sign off."],
  [ClipboardCheck, "Week 2", "Fixed-price contract", "Line-item BOQ, material brands named, payment linked to milestones."],
  [Hammer, "Week 3 – 8", "Demolition & civil", "Walls, waterproofing, plumbing and electrical — photographed before closing."],
  [Paintbrush, "Week 9 – 11", "Finishes", "Tiling, false ceiling, carpentry and painting, with daily WhatsApp updates."],
  [KeyRound, "Week 12", "Handover", "Deep clean, snag walk-through and a 2-year workmanship warranty."],
] as const;

function Header() {
  return (
    <header className="sticky top-0 z-30 bg-[#1c1c1c] font-work-sans">
      <div className={`h-2 ${hazard}`} aria-hidden />
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-10">
        <a href="#top" className="flex items-center gap-2 font-oswald text-2xl font-bold tracking-wide text-[#f5f5f5] uppercase">
          <HardHat className="size-7 text-[#ffc400]" aria-hidden /> BuildRight
        </a>
        <nav aria-label="Primary" className="hidden items-center gap-8 font-oswald text-sm tracking-[0.15em] text-[#f5f5f5]/75 uppercase md:flex">
          {links.slice(0, 3).map((l) => <a key={l.href} href={l.href} className="hover:text-[#ffc400]">{l.label}</a>)}
          <a href="#estimate" className="bg-[#ffc400] px-5 py-2.5 font-bold text-[#1c1c1c] hover:bg-white">Free estimate</a>
        </nav>
        <MobileMenu links={links} variant="drawer" buttonClassName="text-[#ffc400]" panelClassName="bg-[#1c1c1c] text-[#f5f5f5]" linkClassName="font-oswald text-4xl uppercase" />
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="bg-[#1c1c1c] px-5 pt-12 pb-20 md:px-10">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1.1fr_1fr]">
        <Reveal>
          <p className="inline-block bg-[#ffc400] px-3 py-1 font-oswald text-sm font-semibold tracking-widest text-[#1c1c1c] uppercase">Renovation contractors · Gurugram &amp; Delhi</p>
          <h1 className="mt-6 font-oswald text-[clamp(3.5rem,9vw,8rem)] leading-[0.9] font-bold text-[#f5f5f5] uppercase">Built right.<br /><span className="text-[#ffc400]">On time.</span><br />On budget.</h1>
          <p className="mt-6 max-w-lg font-work-sans text-lg text-[#f5f5f5]/65">Full-home and kitchen renovations with a fixed price, a written timeline and one project manager from demolition to handover.</p>
          <a href="#estimate" className="mt-8 inline-flex items-center gap-3 bg-[#ffc400] px-8 py-4 font-oswald text-lg font-bold tracking-wide text-[#1c1c1c] uppercase hover:bg-white">Get a site visit <ArrowRight className="size-5" aria-hidden /></a>
        </Reveal>
        <Reveal variant="clip" className="relative min-h-[420px] overflow-hidden">
          <Photo photo={p.hero} priority sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" frameClassName="absolute inset-0" />
          <div className="absolute right-0 bottom-0 bg-[#ffc400] p-5 font-oswald text-[#1c1c1c]">
            <p className="text-4xl font-bold">Day 23</p>
            <p className="text-sm tracking-widest uppercase">of 84 · DLF Phase 4</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Tape() {
  return (
    <div className="bg-[#ffc400] py-3">
      <Marquee speed={30}>
        {["Kitchens", "Bathrooms", "Full-home", "Waterproofing", "False ceilings", "Flooring", "Electrical rewiring"].map((t) => (
          <span key={t} className="mx-6 flex items-center gap-6 font-oswald text-2xl font-bold tracking-wide text-[#1c1c1c] uppercase">{t} <HardHat className="size-5" aria-hidden /></span>
        ))}
      </Marquee>
    </div>
  );
}

function Services() {
  const s = [
    [p.about, "Modular kitchens", "from ₹3.8 lakh"],
    [p.s.interior, "Full-home renovation", "from ₹1,450 / sq ft"],
    [p.gallery[3], "Bathroom remodels", "from ₹1.6 lakh"],
    [p.gallery[0], "Custom carpentry", "from ₹1,850 / sq ft"],
  ] as const;
  return (
    <section id="services" className="bg-[#f5f5f5] px-5 py-24 md:px-10">
      <div className="mx-auto max-w-7xl">
        <Reveal><h2 className="font-oswald text-5xl font-bold text-[#1c1c1c] uppercase md:text-7xl">What we build</h2></Reveal>
        <Stagger className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {s.map(([ph, t, pr]) => (
            <StaggerItem key={t} as="article" className="border-4 border-[#1c1c1c] bg-white">
              <div className="relative aspect-[4/3] border-b-4 border-[#1c1c1c]">
                <Photo photo={ph} sizes="(min-width:1024px) 24vw, (min-width:640px) 48vw, 100vw" className="object-cover" frameClassName="absolute inset-0" />
              </div>
              <div className="p-5">
                <h3 className="font-oswald text-2xl font-bold text-[#1c1c1c] uppercase">{t}</h3>
                <p className="mt-1 font-work-sans font-semibold text-[#b38900]">{pr}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function Timeline() {
  return (
    <section id="timeline" className="bg-[#1c1c1c] px-5 py-24 md:px-10">
      <div className="mx-auto max-w-6xl">
        <Reveal><h2 className="font-oswald text-5xl font-bold text-[#f5f5f5] uppercase md:text-7xl">12-week project timeline</h2></Reveal>
        <ol className="relative mt-14 space-y-10 border-l-4 border-[#ffc400] pl-8 md:pl-12">
          {timeline.map(([Icon, w, t, d], i) => (
            <Reveal as="li" key={t} delay={i * 0.06} className="relative">
              <span className="absolute top-0 -left-[3.1rem] grid size-10 place-items-center bg-[#ffc400] text-[#1c1c1c] md:-left-[4.1rem]"><Icon className="size-5" aria-hidden /></span>
              <p className="font-oswald text-sm tracking-[0.2em] text-[#ffc400] uppercase">{w}</p>
              <h3 className="mt-1 font-oswald text-3xl font-bold text-[#f5f5f5] uppercase">{t}</h3>
              <p className="mt-2 max-w-xl font-work-sans text-[#f5f5f5]/65">{d}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section id="projects" className="bg-[#f5f5f5] px-5 py-24 md:px-10">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-2">
        <div>
          <Reveal><h2 className="font-oswald text-5xl font-bold text-[#1c1c1c] uppercase md:text-6xl">On site right now</h2></Reveal>
          <div className="mt-10 grid grid-cols-2 gap-4">
            {[[460, "+", "homes renovated"], [97, "%", "handed over on time"], [2, " yrs", "workmanship warranty"], [0, "", "hidden charges"]].map(([n, s, l]) => (
              <Reveal key={l as string} className="border-l-4 border-[#ffc400] bg-white p-5">
                <CountUp to={n as number} suffix={s as string} className="font-oswald text-5xl font-bold text-[#1c1c1c]" />
                <p className="mt-1 font-work-sans text-sm text-[#1c1c1c]/60">{l as string}</p>
              </Reveal>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <Reveal variant="clip" className="relative col-span-2 aspect-[16/9] overflow-hidden"><Photo photo={p.gallery[1]} sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" frameClassName="absolute inset-0" /></Reveal>
          <Reveal variant="clip" delay={0.1} className="relative aspect-square overflow-hidden"><Photo photo={p.gallery[4]} sizes="(min-width:1024px) 22vw, 48vw" className="object-cover" frameClassName="absolute inset-0" /></Reveal>
          <Reveal variant="clip" delay={0.2} className="relative aspect-square overflow-hidden"><Photo photo={p.s.renovation} sizes="(min-width:1024px) 22vw, 48vw" className="object-cover" frameClassName="absolute inset-0" /></Reveal>
        </div>
      </div>
    </section>
  );
}

function Estimate() {
  return (
    <section id="estimate" className="bg-[#1c1c1c] px-5 pb-24 md:px-10">
      <div className={`mb-24 h-4 ${hazard}`} aria-hidden />
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2">
        <Reveal>
          <h2 className="font-oswald text-6xl font-bold text-[#f5f5f5] uppercase">Free site visit &amp; estimate</h2>
          <p className="mt-5 font-work-sans text-lg text-[#f5f5f5]/65">A project manager visits within 48 hours with a tablet full of material samples. Written estimate in 5 days.</p>
        </Reveal>
        <ContactForm
          className="bg-[#f5f5f5] p-6 font-work-sans md:p-8"
          fields={[
            { name: "name", label: "Name", type: "text", required: true, half: true },
            { name: "phone", label: "Phone", type: "tel", required: true, half: true },
            { name: "scope", label: "Project", type: "select", options: ["Kitchen", "Bathroom", "Full home", "Office", "Waterproofing only"], required: true, half: true },
            { name: "size", label: "Carpet area (sq ft)", type: "number", half: true },
            { name: "address", label: "Site location", type: "text", required: true },
            { name: "when", label: "Ideal start month", type: "text", placeholder: "e.g. August 2026" },
          ]}
          labelClassName="font-oswald text-sm tracking-widest text-[#1c1c1c] uppercase"
          inputClassName="border-2 border-[#1c1c1c] bg-white px-4 py-3 text-[#1c1c1c] focus:border-[#ffc400]"
          buttonClassName="w-full bg-[#ffc400] py-4 font-oswald text-xl font-bold tracking-wide text-[#1c1c1c] uppercase hover:bg-[#1c1c1c] hover:text-[#ffc400]"
          submitLabel="Book site visit"
          successClassName="text-[#1c1c1c]"
          successTitle="Site visit booked"
          successMessage="Your project manager will call to confirm a time within 24 hours."
        />
      </div>
    </section>
  );
}

function Numbers() {
  const s = [
    { to: 640, suffix: "+", label: "homes renovated" },
    { to: 92, suffix: "%", label: "projects handed over on time" },
    { to: 10, suffix: " yr", label: "waterproofing warranty" },
    { to: 0, suffix: "", label: "hidden charges" },
  ];
  return (
    <section id="numbers" className="bg-[#ffc400] px-5 py-20 font-work-sans text-[#1c1c1c] md:px-10">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 md:grid-cols-4">
        {s.map((x, i) => (
          <Reveal key={x.label} variant="up" delay={i * 0.08} className="border-l-4 border-[#1c1c1c] pl-4">
            <p className="font-oswald text-5xl font-bold md:text-6xl">
              <CountUp to={x.to} suffix={x.suffix} />
            </p>
            <p className="mt-1 text-sm font-semibold uppercase">{x.label}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section id="faq" className="bg-[#f5f5f5] px-5 py-24 font-work-sans md:px-10">
      <div className="mx-auto max-w-4xl">
        <h2 className="font-oswald text-5xl font-bold text-[#1c1c1c] uppercase md:text-7xl">Site questions</h2>
        <Reveal className="mt-10">
          <Accordion
            items={[
              { title: "Can we live at home during the renovation?", content: "For single-room jobs, yes. For full-home work we phase rooms or recommend 4 to 6 weeks away during demolition." },
              { title: "Who handles society permissions?", content: "We do: the NOC application, work-hour rules and debris removal permits." },
              { title: "How are payments structured?", content: "Milestone-based: 10% booking, then payments tied to demolition, civil, finishing and handover." },
            ]}
            itemClassName="mb-3 border-l-8 border-[#ffc400] bg-white"
            buttonClassName="px-5 py-4 font-oswald text-xl font-bold uppercase"
            panelClassName="px-5 pb-5 text-[#1c1c1c]/70"
          />
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#111] px-5 py-10 font-work-sans text-sm text-[#f5f5f5]/55 md:px-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 md:flex-row">
        <p className="flex items-center gap-2 font-oswald text-xl font-bold text-[#f5f5f5] uppercase"><HardHat className="size-5 text-[#ffc400]" aria-hidden /> BuildRight</p>
        <a href="tel:+911244117700" className="hover:text-[#ffc400]">0124 411 7700</a>
        <p>© 2026 BuildRight Renovations Pvt. Ltd.</p>
      </div>
    </footer>
  );
}

export default function HomeService06() {
  return (
    <div className="bg-[#1c1c1c]">
      <Header />
      <main>
        <Hero />
        <Tape />
        <Services />
        <Timeline />
        <Projects />
        <Numbers />
        <Faq />
        <Estimate />
      </main>
      <Footer />
    </div>
  );
}
