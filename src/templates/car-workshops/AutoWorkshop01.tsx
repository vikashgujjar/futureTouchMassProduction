import { ArrowRight, Clock, Cog, Flame, Gauge, MapPin, Phone, Wrench } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Reveal, Stagger, StaggerItem } from "@/components/animations/Reveal";
import { Marquee } from "@/components/animations/Marquee";
import { CountUp, Parallax } from "@/components/animations/Motion";
import { getPhotos } from "@/lib/images";

/* Torque Garage — "Industrial Grit": black steel, spark orange, Anton + Barlow Condensed. */

const p = getPhotos("auto-workshop-01");
const links = [
  { label: "Services", href: "#services" },
  { label: "Workshop", href: "#workshop" },
  { label: "Pricing", href: "#pricing" },
  { label: "Book", href: "#book" },
];

const services = [
  { icon: Gauge, t: "Engine diagnostics", d: "OBD-II scan, compression and leak-down tests on every make.", photo: p.s.diagnostics },
  { icon: Wrench, t: "Mechanical repair", d: "Clutch, suspension, timing belts, gearbox overhauls.", photo: p.s.repair },
  { icon: Cog, t: "Periodic service", d: "Oil, filters, plugs and a 60-point check in a single visit.", photo: p.s.oil },
  { icon: Flame, t: "Fabrication & welding", d: "Exhaust work, chassis repair and custom brackets.", photo: p.s.paint },
];

function Header() {
  return (
    <header className="sticky top-0 z-40 border-b-4 border-[#ff6a13] bg-[#0f0f10] font-barlow-condensed">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3">
        <a href="#top" className="flex items-center gap-3">
          <span className="grid size-11 place-items-center bg-[#ff6a13] font-anton text-xl text-[#0f0f10]">TG</span>
          <span className="font-anton text-2xl tracking-wide text-[#f3f3f3] uppercase">Torque Garage</span>
        </a>
        <nav aria-label="Primary" className="hidden gap-8 text-lg font-semibold tracking-widest text-[#f3f3f3]/75 uppercase md:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="hover:text-[#ff6a13]">
              {l.label}
            </a>
          ))}
        </nav>
        <a href="tel:+919845012345" className="hidden items-center gap-2 text-lg font-bold text-[#ff6a13] md:flex">
          <Phone className="size-4" aria-hidden /> 98450 12345
        </a>
        <MobileMenu
          links={links}
          variant="fullscreen"
          buttonClassName="text-[#ff6a13]"
          panelClassName="bg-[#0f0f10] text-[#f3f3f3]"
          linkClassName="font-anton text-6xl uppercase"
        />
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative flex min-h-[88svh] items-end overflow-hidden bg-[#0f0f10] text-[#f3f3f3]">
      <Parallax offset={80} className="absolute inset-0">
        <Photo photo={p.hero} priority sizes="100vw" frameClassName="absolute inset-0" className="opacity-55" />
      </Parallax>
      <div className="absolute inset-0 bg-gradient-to-t from-[#0f0f10] via-[#0f0f10]/60 to-transparent" />
      <div className="relative mx-auto w-full max-w-7xl px-5 pt-32 pb-14">
        <Reveal variant="up">
          <p className="font-barlow-condensed text-lg font-semibold tracking-[0.35em] text-[#ff6a13] uppercase">Independent workshop · Bengaluru · Since 2004</p>
        </Reveal>
        <h1 className="mt-4 font-anton text-[clamp(4rem,13vw,11rem)] leading-[0.85] uppercase">
          <Reveal as="span" variant="up" delay={0.05} className="block">
            Built tough.
          </Reveal>
          <Reveal as="span" variant="up" delay={0.15} className="block text-[#ff6a13]">
            Fixed right.
          </Reveal>
        </h1>
        <div className="mt-8 flex flex-col justify-between gap-6 font-barlow-condensed md:flex-row md:items-end">
          <p className="max-w-lg text-xl text-[#f3f3f3]/75">
            Dealer-level diagnostics without dealer-level bills. 14 bays, 22 mechanics and a straight answer on what your car actually needs.
          </p>
          <a href="#book" className="group inline-flex items-center gap-3 bg-[#ff6a13] px-8 py-4 text-xl font-bold tracking-widest text-[#0f0f10] uppercase">
            Book a slot <ArrowRight className="size-5 transition group-hover:translate-x-1" aria-hidden />
          </a>
        </div>
      </div>
    </section>
  );
}

function Strip() {
  return (
    <Marquee className="bg-[#ff6a13] py-3 font-anton text-3xl text-[#0f0f10] uppercase" speed={35}>
      {["Maruti", "Hyundai", "Honda", "Toyota", "Mahindra", "Tata", "Kia", "Skoda", "VW", "Ford"].map((b) => (
        <span key={b} className="mx-8 flex items-center gap-8">
          {b} <span aria-hidden>✱</span>
        </span>
      ))}
    </Marquee>
  );
}

function Services() {
  return (
    <section id="services" className="bg-[#161618] px-5 py-24 font-barlow-condensed text-[#f3f3f3]">
      <div className="mx-auto max-w-7xl">
        <h2 className="font-anton text-6xl uppercase md:text-8xl">
          What we <span className="text-outline text-[#ff6a13] [-webkit-text-stroke-width:2px]">fix</span>
        </h2>
        <Stagger className="mt-12 grid gap-1 md:grid-cols-2">
          {services.map((s, i) => (
            <StaggerItem key={s.t} className="group relative min-h-[320px] overflow-hidden">
              <Photo photo={s.photo} sizes="(min-width:768px) 50vw, 100vw" frameClassName="absolute inset-0" className="opacity-50 grayscale transition duration-700 group-hover:scale-105 group-hover:opacity-70 group-hover:grayscale-0" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0f0f10] to-transparent" />
              <div className="relative flex h-full flex-col justify-end p-8">
                <span className="font-anton text-6xl text-[#ff6a13]/40">0{i + 1}</span>
                <s.icon className="mt-2 size-8 text-[#ff6a13]" aria-hidden />
                <h3 className="mt-3 font-anton text-4xl uppercase">{s.t}</h3>
                <p className="mt-1 max-w-sm text-lg text-[#f3f3f3]/70">{s.d}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function Workshop() {
  return (
    <section id="workshop" className="bg-[#0f0f10] px-5 py-24 font-barlow-condensed text-[#f3f3f3]">
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-12">
        <div className="grid grid-cols-2 gap-3 lg:col-span-7">
          <Reveal variant="clip" className="col-span-2">
            <Photo photo={p.about} sizes="(min-width:1024px) 58vw, 100vw" frameClassName="aspect-[16/9]" />
          </Reveal>
          <Reveal variant="clip" delay={0.1}>
            <Photo photo={p.gallery[0]} sizes="30vw" frameClassName="aspect-[4/3]" />
          </Reveal>
          <Reveal variant="clip" delay={0.2}>
            <Photo photo={p.gallery[1]} sizes="30vw" frameClassName="aspect-[4/3]" />
          </Reveal>
        </div>
        <div className="lg:col-span-5">
          <h2 className="font-anton text-5xl uppercase md:text-6xl">The shop floor</h2>
          <p className="mt-4 text-xl text-[#f3f3f3]/70">
            12,000 sq ft in Peenya with 4 hydraulic lifts, a Bosch diagnostic suite and a paint booth. You&apos;re welcome to stand next to your car while we work.
          </p>
          <dl className="mt-10 grid grid-cols-2 gap-px bg-[#f3f3f3]/10">
            {[
              { n: 41000, s: "+", l: "Cars serviced" },
              { n: 22, s: "", l: "Certified mechanics" },
              { n: 14, s: "", l: "Service bays" },
              { n: 4.8, s: "★", l: "Google rating" },
            ].map((x) => (
              <div key={x.l} className="bg-[#0f0f10] p-5">
                <dd>
                  <CountUp to={x.n} suffix={x.s} className="font-anton text-5xl text-[#ff6a13]" />
                </dd>
                <dt className="text-sm tracking-widest text-[#f3f3f3]/50 uppercase">{x.l}</dt>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

function Pricing() {
  const rows = [
    ["Basic service", "Hatchback", "₹2,899"],
    ["Comprehensive service", "Sedan", "₹5,499"],
    ["Clutch overhaul", "Hatchback / sedan", "₹7,800+"],
    ["Full diagnostic scan", "All cars", "₹999"],
    ["Brake pad replacement", "Front axle", "₹2,450"],
  ];
  return (
    <section id="pricing" className="bg-[#f3f3f3] px-5 py-24 font-barlow-condensed text-[#0f0f10]">
      <div className="mx-auto max-w-5xl">
        <h2 className="font-anton text-6xl uppercase">No-nonsense pricing</h2>
        <p className="mt-2 text-xl text-[#0f0f10]/60">Labour + genuine parts. GST extra. Written estimate before any spanner turns.</p>
        <ul className="mt-10 border-t-4 border-[#0f0f10]">
          {rows.map(([s, c, pr], i) => (
            <Reveal as="li" key={s} delay={i * 0.05} className="flex items-baseline justify-between gap-4 border-b-2 border-[#0f0f10]/15 py-5">
              <span className="font-anton text-2xl uppercase md:text-3xl">{s}</span>
              <span className="hidden flex-1 border-b-2 border-dotted border-[#0f0f10]/25 md:block" aria-hidden />
              <span className="hidden text-lg text-[#0f0f10]/50 md:inline">{c}</span>
              <span className="font-anton text-3xl text-[#ff6a13]">{pr}</span>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Book() {
  return (
    <section id="book" className="relative overflow-hidden bg-[#0f0f10] px-5 py-24 text-[#f3f3f3]">
      <Photo photo={p.cta} sizes="100vw" frameClassName="absolute inset-0" className="opacity-20" />
      <div className="relative mx-auto grid max-w-7xl gap-12 lg:grid-cols-2">
        <div className="font-barlow-condensed">
          <h2 className="font-anton text-6xl uppercase md:text-7xl">
            Book a <span className="text-[#ff6a13]">bay</span>
          </h2>
          <ul className="mt-8 space-y-4 text-xl">
            <li className="flex items-center gap-3"><Clock className="size-5 text-[#ff6a13]" aria-hidden /> Mon–Sat 8:30am – 8pm · Sun 9am – 2pm</li>
            <li className="flex items-center gap-3"><MapPin className="size-5 text-[#ff6a13]" aria-hidden /> 41, 2nd Stage, Peenya Industrial Area, Bengaluru 560058</li>
            <li className="flex items-center gap-3"><Phone className="size-5 text-[#ff6a13]" aria-hidden /> 98450 12345 · Free pickup within 10 km</li>
          </ul>
        </div>
        <ContactForm
          className="border-2 border-[#ff6a13] bg-[#0f0f10]/90 p-8 font-barlow-condensed"
          fields={[
            { name: "name", label: "Name", type: "text", required: true, half: true },
            { name: "phone", label: "Phone", type: "tel", required: true, half: true },
            { name: "car", label: "Make & model", type: "text", required: true, half: true },
            { name: "date", label: "Preferred date", type: "date", required: true, half: true },
            { name: "service", label: "Service", type: "select", options: services.map((s) => s.t), required: true },
          ]}
          labelClassName="text-sm tracking-widest text-[#f3f3f3]/60 uppercase"
          inputClassName="border-2 border-[#f3f3f3]/20 bg-[#161618] px-4 py-3 text-lg text-[#f3f3f3] focus:border-[#ff6a13]"
          buttonClassName="w-full bg-[#ff6a13] py-4 font-anton text-2xl text-[#0f0f10] uppercase hover:bg-[#f3f3f3]"
          submitLabel="Lock it in"
          successTitle="Bay booked."
          successMessage="Our service advisor will call to confirm the slot and pickup."
        />
      </div>
    </section>
  );
}

function Guarantee() {
  const n = [
    [12, " mo", "Warranty on every repair"],
    [48, " hr", "Average turnaround"],
    [9200, "+", "Cars serviced"],
    [4.9, "★", "Google rating"],
  ];
  return (
    <section id="guarantee" className="bg-[#ff6a13] px-5 py-20 font-barlow-condensed text-[#0f0f10]">
      <div className="mx-auto grid max-w-7xl gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {n.map(([v, s, l]) => (
          <Reveal key={l as string} className="border-t-4 border-[#0f0f10] pt-4">
            <CountUp to={v as number} suffix={s as string} className="font-anton text-7xl uppercase" />
            <p className="mt-1 text-xl font-semibold uppercase">{l as string}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Reviews() {
  const r = [
    ["Clutch replaced, diagnosed a dodgy engine mount nobody else caught. Fair price, no upsell.", "Vikram — Polo GT"],
    ["They sent videos of every worn part before touching anything. That's how you earn trust.", "Neha — Creta"],
    ["Third car I've brought here. Wouldn't take it anywhere else in the city.", "Rahul — Thar"],
  ];
  return (
    <section id="reviews" className="bg-[#161618] px-5 py-24 font-barlow-condensed text-[#f3f3f3]">
      <div className="mx-auto max-w-7xl">
        <h2 className="font-anton text-6xl uppercase md:text-8xl">
          Word on <span className="text-[#ff6a13]">the street</span>
        </h2>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {r.map(([q, n], i) => (
            <Reveal key={n} delay={i * 0.08} as="figure" className="border-l-4 border-[#ff6a13] bg-[#0f0f10] p-6">
              <blockquote className="text-2xl leading-snug">“{q}”</blockquote>
              <figcaption className="mt-5 text-lg tracking-widest text-[#ff6a13] uppercase">{n}</figcaption>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t-4 border-[#ff6a13] bg-[#0f0f10] px-5 pt-14 pb-8 font-barlow-condensed text-[#f3f3f3]/60">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 md:flex-row">
        <p className="font-anton text-5xl text-[#f3f3f3] uppercase">
          Torque<span className="text-[#ff6a13]">.</span>
        </p>
        <nav aria-label="Footer" className="flex gap-8 text-lg tracking-widest uppercase">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="hover:text-[#ff6a13]">
              {l.label}
            </a>
          ))}
        </nav>
      </div>
      <p className="mx-auto mt-10 max-w-7xl text-sm">© 2026 Torque Garage Automotive Pvt. Ltd. · Peenya, Bengaluru</p>
    </footer>
  );
}

export default function AutoWorkshop01() {
  return (
    <div className="bg-[#0f0f10]">
      <Header />
      <main>
        <Hero />
        <Strip />
        <Services />
        <Workshop />
        <Pricing />
        <Guarantee />
        <Reviews />
        <Book />
      </main>
      <Footer />
    </div>
  );
}
