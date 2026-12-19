import { ArrowRight } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Reveal, Stagger, StaggerItem } from "@/components/animations/Reveal";
import { CountUp } from "@/components/animations/Motion";
import { getPhotos } from "@/lib/images";

/* Studio Kesh — "Swiss Index": strict grid, numbered indexes, signal red. */

const p = getPhotos("beauty-salon-03");
const RED = "text-[#e3321b]";

const links = [
  { label: "Cuts", href: "#index" },
  { label: "Studio", href: "#studio" },
  { label: "Team", href: "#team" },
  { label: "Book", href: "#book" },
];

const index = [
  { n: "01", s: "Precision cut", d: "45 min", price: "₹1,600", photo: p.s.hair },
  { n: "02", s: "Restyle & reshape", d: "75 min", price: "₹2,400", photo: p.tall },
  { n: "03", s: "Global colour", d: "120 min", price: "₹5,200", photo: p.s.color },
  { n: "04", s: "Balayage", d: "180 min", price: "₹8,900", photo: p.gallery[0] },
  { n: "05", s: "Keratin smoothing", d: "150 min", price: "₹7,500", photo: p.gallery[1] },
  { n: "06", s: "Scalp facial", d: "40 min", price: "₹1,800", photo: p.s.skin },
];

function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-black bg-[#f6f5f2] font-space-grotesk text-[#111]">
      <div className="grid grid-cols-12 items-center gap-4 px-5 py-3 text-sm md:px-8">
        <a href="#top" className="col-span-6 font-bold tracking-tight md:col-span-3">
          Studio Kesh<span className={RED}>●</span>
        </a>
        <nav aria-label="Primary" className="col-span-6 hidden gap-6 md:flex">
          {links.map((l, i) => (
            <a key={l.href} href={l.href} className="group">
              <span className="text-[#111]/40">({String(i + 1).padStart(2, "0")})</span>{" "}
              <span className="group-hover:text-[#e3321b]">{l.label}</span>
            </a>
          ))}
        </nav>
        <p className="col-span-3 hidden text-right text-[#111]/60 md:block">Bandra West, Mumbai — Open 10–21</p>
        <div className="col-span-6 flex justify-end md:hidden">
          <MobileMenu
            links={links}
            variant="drawer"
            buttonClassName="text-[#111]"
            panelClassName="bg-[#f6f5f2] text-[#111] border-l border-black"
            linkClassName="text-4xl font-bold tracking-tight border-b border-black/15"
          />
        </div>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="bg-[#f6f5f2] font-space-grotesk text-[#111]">
      <div className="grid grid-cols-12 gap-4 px-5 pt-14 md:px-8 md:pt-20">
        <p className="col-span-12 text-sm md:col-span-3">
          <span className={RED}>■</span> Hair studio
          <br />
          No. 14, Chapel Road
        </p>
        <h1 className="col-span-12 text-[clamp(3.2rem,10.5vw,10.5rem)] leading-[0.86] font-bold tracking-[-0.05em] md:col-span-9">
          <Reveal variant="clip-x" as="span" className="block">
            Cut.
          </Reveal>
          <Reveal variant="clip-x" as="span" delay={0.1} className="block">
            Colour<span className={RED}>.</span>
          </Reveal>
          <Reveal variant="clip-x" as="span" delay={0.2} className="block text-[#111]/25">
            Nothing else.
          </Reveal>
        </h1>
      </div>
      <div className="mt-12 grid grid-cols-12 gap-4 px-5 md:px-8">
        <p className="col-span-12 max-w-xs text-sm leading-relaxed md:col-span-3">
          Seven stylists. One rule: every cut is designed for the way your hair grows, not for the photo you saved.
        </p>
        <Reveal variant="clip" className="col-span-12 md:col-span-9">
          <Photo photo={p.hero} priority sizes="(min-width:768px) 75vw, 100vw" frameClassName="aspect-[21/9]" />
        </Reveal>
      </div>
      {/* measurement ruler */}
      <div className="mt-4 grid grid-cols-12 border-t border-black px-5 md:px-8" aria-hidden>
        {Array.from({ length: 12 }).map((_, i) => (
          <span key={i} className="h-3 border-l border-black text-[9px] leading-none">
            &nbsp;{i + 1}
          </span>
        ))}
      </div>
    </section>
  );
}

function Index() {
  return (
    <section id="index" className="bg-[#f6f5f2] px-5 py-24 font-space-grotesk text-[#111] md:px-8">
      <div className="grid grid-cols-12 gap-4 border-b border-black pb-4">
        <h2 className="col-span-12 text-5xl font-bold tracking-tight md:col-span-6 md:text-7xl">Index</h2>
        <p className="col-span-12 self-end text-sm text-[#111]/60 md:col-span-6 md:text-right">All prices include wash, finish and a take-home care plan.</p>
      </div>
      <div role="table" aria-label="Services" className="text-sm md:text-base">
        <div role="row" className="hidden grid-cols-12 gap-4 border-b border-black/20 py-3 text-xs text-[#111]/50 uppercase md:grid">
          <span role="columnheader" className="col-span-1">No.</span>
          <span role="columnheader" className="col-span-5">Service</span>
          <span role="columnheader" className="col-span-2">Duration</span>
          <span role="columnheader" className="col-span-2">From</span>
          <span role="columnheader" className="col-span-2 text-right">Reference</span>
        </div>
        <Stagger stagger={0.05}>
          {index.map((r) => (
            <StaggerItem key={r.n} variant="left">
              <a href="#book" role="row" className="group grid grid-cols-12 items-center gap-4 border-b border-black/20 py-4 transition-colors hover:bg-[#e3321b] hover:text-white">
                <span role="cell" className="col-span-2 pl-1 font-bold md:col-span-1">{r.n}</span>
                <span role="cell" className="col-span-10 text-xl font-medium tracking-tight md:col-span-5 md:text-3xl">{r.s}</span>
                <span role="cell" className="col-span-4 md:col-span-2">{r.d}</span>
                <span role="cell" className="col-span-4 font-bold md:col-span-2">{r.price}</span>
                <span role="cell" className="col-span-4 flex justify-end md:col-span-2">
                  <Photo photo={r.photo} sizes="120px" frameClassName="h-14 w-24 grayscale group-hover:grayscale-0" />
                </span>
              </a>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function Studio() {
  return (
    <section id="studio" className="bg-[#111] px-5 py-24 font-space-grotesk text-[#f6f5f2] md:px-8">
      <div className="grid grid-cols-12 gap-4">
        <h2 className="col-span-12 text-5xl font-bold tracking-tight md:col-span-4 md:text-6xl">
          The studio<span className={RED}>.</span>
        </h2>
        <p className="col-span-12 text-lg leading-relaxed text-[#f6f5f2]/70 md:col-span-5 md:col-start-6">
          A former printing press on Chapel Road, stripped back to concrete and daylight. Eight chairs, two basins, one
          long colour bar — and a strict no-music-louder-than-conversation policy.
        </p>
      </div>
      <div className="mt-16 grid grid-cols-12 gap-4">
        {[
          { to: 9, s: "", l: "Years on Chapel Road" },
          { to: 18000, s: "+", l: "Cuts designed" },
          { to: 7, s: "", l: "Stylists, all senior" },
          { to: 98, s: "%", l: "Guests who rebook" },
        ].map((f) => (
          <div key={f.l} className="col-span-6 border-t border-[#f6f5f2]/30 pt-4 md:col-span-3">
            <CountUp to={f.to} suffix={f.s} className="text-5xl font-bold tracking-tight md:text-7xl" />
            <p className="mt-2 text-sm text-[#f6f5f2]/60">{f.l}</p>
          </div>
        ))}
      </div>
      <Stagger className="mt-16 grid grid-cols-12 gap-4">
        {p.gallery.slice(2, 5).concat(p.about).map((g, i) => (
          <StaggerItem key={g.id || i} variant="up" className="col-span-6 md:col-span-3">
            <Photo photo={g} sizes="(min-width:768px) 25vw, 50vw" frameClassName="aspect-[4/5]" />
            <p className="mt-2 text-xs text-[#f6f5f2]/50">Fig. {String(i + 1).padStart(2, "0")}</p>
          </StaggerItem>
        ))}
      </Stagger>
    </section>
  );
}

function Team() {
  const team = [
    { n: "Rhea Kapoor", r: "Founder, cutting", y: 14 },
    { n: "Zubin Irani", r: "Colour director", y: 11 },
    { n: "Sana Qureshi", r: "Curly & textured hair", y: 8 },
  ];
  return (
    <section id="team" className="bg-[#f6f5f2] px-5 py-24 font-space-grotesk text-[#111] md:px-8">
      <h2 className="border-b border-black pb-4 text-5xl font-bold tracking-tight md:text-7xl">Team</h2>
      <div className="grid gap-4 pt-8 md:grid-cols-3">
        {team.map((m, i) => (
          <Reveal key={m.n} variant="up" delay={i * 0.08}>
            <Photo photo={p.team[i]} sizes="(min-width:768px) 33vw, 100vw" frameClassName="aspect-[4/5] grayscale transition hover:grayscale-0" />
            <div className="mt-3 grid grid-cols-3 border-t border-black pt-2 text-sm">
              <span className="col-span-2 font-bold">{m.n}</span>
              <span className="text-right text-[#111]/60">{m.y} yrs</span>
              <span className="col-span-3 text-[#111]/60">{m.r}</span>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Book() {
  return (
    <section id="book" className="grid grid-cols-12 border-t border-black bg-[#f6f5f2] font-space-grotesk text-[#111]">
      <div className="col-span-12 bg-[#e3321b] p-8 text-white md:col-span-5 md:p-12">
        <h2 className="text-6xl leading-[0.9] font-bold tracking-tighter md:text-8xl">Book.</h2>
        <p className="mt-6 max-w-xs">We reply within 30 minutes during studio hours. Cancellations free up to 24 hours before.</p>
        <a href="tel:+912226421414" className="mt-10 inline-flex items-center gap-2 border-b border-white pb-1 font-bold">
          +91 22 2642 1414 <ArrowRight className="size-4" aria-hidden />
        </a>
      </div>
      <div className="col-span-12 p-8 md:col-span-7 md:p-12">
        <ContactForm
          fields={[
            { name: "name", label: "Name", type: "text", required: true, half: true },
            { name: "phone", label: "Phone", type: "tel", required: true, half: true },
            { name: "service", label: "Service", type: "select", options: index.map((r) => `${r.n} — ${r.s}`), required: true },
            { name: "stylist", label: "Stylist", type: "select", options: ["Rhea Kapoor", "Zubin Irani", "Sana Qureshi", "First available"], half: true },
            { name: "date", label: "Date", type: "date", required: true, half: true },
            { name: "notes", label: "Notes", type: "textarea", rows: 3, placeholder: "Hair history, references, anything we should know" },
          ]}
          labelClassName="text-xs uppercase text-[#111]/60"
          inputClassName="border border-black px-3 py-3 focus:bg-white"
          buttonClassName="w-full bg-[#111] px-6 py-4 font-bold text-white hover:bg-[#e3321b]"
          submitLabel="Request booking →"
          successTitle="Request received."
          successMessage="A stylist will confirm your slot by SMS within 30 minutes."
        />
      </div>
    </section>
  );
}

function Method() {
  const steps = [
    ["01", "Consult", "Ten minutes, hair dry. We look at growth patterns, density and how you actually style it."],
    ["02", "Wash", "Cleanse and condition matched to scalp and porosity, not a default shampoo."],
    ["03", "Cut", "Sectioned dry or wet depending on texture. Checked in movement before we finish."],
    ["04", "Teach", "We show you the two-minute routine that keeps the shape between visits."],
  ];
  return (
    <section id="method" className="bg-[#111] px-5 py-24 font-space-grotesk text-[#f6f5f2] md:px-8">
      <div className="grid grid-cols-12 gap-y-6 border-b border-[#f6f5f2]/30 pb-4">
        <h2 className="col-span-12 text-5xl font-bold tracking-tight md:col-span-6 md:text-7xl">Method</h2>
        <p className="col-span-12 self-end text-sm text-[#f6f5f2]/60 md:col-span-4 md:col-start-9">Every appointment follows the same four steps. 60 minutes, no rushing.</p>
      </div>
      <ol className="grid border-l border-[#f6f5f2]/30 md:grid-cols-4">
        {steps.map(([n, t, d], i) => (
          <Reveal as="li" key={n} delay={i * 0.08} className="border-r border-b border-[#f6f5f2]/30 p-6">
            <span className="text-sm text-[#e3321b]">{n}</span>
            <h3 className="mt-10 text-3xl font-bold">{t}</h3>
            <p className="mt-3 text-sm text-[#f6f5f2]/65">{d}</p>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}

function Facts() {
  const facts = [
    ["Opened", "2016"],
    ["Chairs", "6"],
    ["Cuts a year", "9,400"],
    ["Return rate", "82%"],
  ];
  return (
    <section id="facts" className="bg-[#f6f5f2] px-5 py-24 font-space-grotesk text-[#111] md:px-8">
      <h2 className="border-b border-black pb-4 text-5xl font-bold tracking-tight md:text-7xl">Facts</h2>
      <dl className="grid grid-cols-2 md:grid-cols-4">
        {facts.map(([k, v], i) => (
          <Reveal key={k} delay={i * 0.06} className="border-b border-black py-8 pr-4 md:border-r md:pl-4 md:first:pl-0 md:last:border-r-0">
            <dt className="text-sm text-[#111]/60">{k}</dt>
            <dd className="mt-2 text-5xl font-bold tracking-tight sm:text-6xl md:text-7xl">{v}</dd>
          </Reveal>
        ))}
      </dl>
      <p className="mt-6 max-w-xl text-sm text-[#111]/60">
        <span className="mr-2 inline-block size-2.5 bg-[#e3321b] align-middle" aria-hidden />
        Return rate: clients who book again within four months.
      </p>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#f6f5f2] px-5 pt-16 pb-8 font-space-grotesk text-sm text-[#111] md:px-8">
      <div className="grid grid-cols-12 gap-4 border-t border-black pt-6">
        <p className="col-span-12 text-2xl font-bold md:col-span-3">
          Studio Kesh<span className={RED}>●</span>
        </p>
        <p className="col-span-6 md:col-span-3">
          14 Chapel Road
          <br />
          Bandra West, Mumbai 400050
        </p>
        <p className="col-span-6 md:col-span-3">
          Tue–Sun 10:00–21:00
          <br />
          Mon closed
        </p>
        <nav aria-label="Footer" className="col-span-12 flex gap-4 md:col-span-3 md:justify-end">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="hover:text-[#e3321b]">
              {l.label}
            </a>
          ))}
        </nav>
      </div>
      <div className="mt-16 grid grid-cols-12 items-end gap-4">
        <p className="col-span-8 text-xs text-[#111]/50">© 2026 Studio Kesh. Set in Space Grotesk.</p>
        <span className="col-span-4 ml-auto block size-16 bg-[#e3321b] md:size-24" aria-hidden />
      </div>
    </footer>
  );
}

export default function BeautySalon03() {
  return (
    <div className="bg-[#f6f5f2]">
      <Header />
      <main>
        <Hero />
        <Index />
        <Studio />
        <Team />
        <Method />
        <Facts />
        <Book />
      </main>
      <Footer />
    </div>
  );
}
