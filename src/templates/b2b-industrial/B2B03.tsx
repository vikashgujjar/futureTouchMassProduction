import { Recycle, Printer, Ruler, Package } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Reveal, Stagger, StaggerItem } from "@/components/animations/Reveal";
import { Float, Tilt } from "@/components/animations/Motion";
import { getPhotos } from "@/lib/images";
import { Accordion } from "@/components/ui/Disclosure";

/* PackRight Packaging — "Packaging Kraft": kraft paper, ink stamps, dashed die-lines, rust accent. Bricolage Grotesque + Space Grotesk. */

const p = getPhotos("b2b-03");
const links = [
  { label: "Box styles", href: "#styles" },
  { label: "Board grades", href: "#grades" },
  { label: "Sustainability", href: "#green" },
  { label: "Sample kit", href: "#samples" },
];
const kraft = "[background-image:radial-gradient(#1f1f1f10_1px,transparent_1px)] [background-size:6px_6px]";

function Stamp({ children, className = "" }: { children: string; className?: string }) {
  return <span className={`inline-block border-2 border-current px-3 py-1 font-space-grotesk text-xs font-bold tracking-[0.25em] uppercase ${className}`}>{children}</span>;
}

function Header() {
  return (
    <header className={`bg-[#e8d9c0] font-space-grotesk ${kraft}`}>
      <div className="mx-auto flex max-w-7xl items-center justify-between border-b-2 border-dashed border-[#1f1f1f]/40 px-5 py-5 md:px-10">
        <a href="#top" className="flex items-center gap-2 font-bricolage text-2xl font-extrabold text-[#1f1f1f]">
          <Package className="size-7 text-[#b5441b]" aria-hidden /> PackRight
        </a>
        <nav aria-label="Primary" className="hidden items-center gap-7 text-sm font-semibold text-[#1f1f1f]/75 md:flex">
          {links.slice(0, 3).map((l) => <a key={l.href} href={l.href} className="hover:text-[#b5441b]">{l.label}</a>)}
          <a href="#samples" className="border-2 border-[#1f1f1f] bg-[#1f1f1f] px-5 py-2.5 text-[#e8d9c0] hover:bg-transparent hover:text-[#1f1f1f]">Free sample kit</a>
        </nav>
        <MobileMenu links={links} variant="drawer" buttonClassName="text-[#1f1f1f]" panelClassName="bg-[#e8d9c0] text-[#1f1f1f]" linkClassName="font-bricolage text-3xl font-extrabold" />
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className={`bg-[#e8d9c0] px-5 pt-14 pb-24 md:px-10 ${kraft}`}>
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
        <Reveal>
          <Stamp className="-rotate-2 text-[#b5441b]">This side up ↑</Stamp>
          <h1 className="mt-6 font-bricolage text-[clamp(3rem,7vw,6rem)] leading-[0.95] font-extrabold text-[#1f1f1f]">Boxes built for the journey.</h1>
          <p className="mt-6 max-w-md font-space-grotesk text-lg text-[#1f1f1f]/70">Custom corrugated cartons, mailers and die-cut packaging for e-commerce, FMCG and export. 120 tonnes a day from our Sanand plant.</p>
          <div className="mt-8 flex flex-wrap gap-3 font-space-grotesk font-bold">
            <a href="#samples" className="bg-[#b5441b] px-7 py-4 text-white hover:bg-[#1f1f1f]">Order a sample kit</a>
            <a href="#styles" className="border-2 border-[#1f1f1f] px-7 py-4 text-[#1f1f1f] hover:bg-[#1f1f1f] hover:text-[#e8d9c0]">See box styles</a>
          </div>
        </Reveal>
        <Reveal variant="scale" className="relative">
          <div className="relative aspect-[4/3] -rotate-1 border-[10px] border-white shadow-[0_25px_50px_rgba(31,31,31,0.25)]">
            <Photo photo={p.hero} priority sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" frameClassName="absolute inset-0" />
          </div>
          <span className="absolute top-1/2 -left-4 h-10 w-28 -translate-y-1/2 -rotate-12 bg-[#c9a66b]/80" aria-hidden />
          <Float className="absolute -right-3 -bottom-6 rotate-6 bg-[#e8d9c0] p-1">
            <Stamp className="bg-[#e8d9c0] text-[#1f1f1f]">Min. order 500 pcs</Stamp>
          </Float>
        </Reveal>
      </div>
    </section>
  );
}

function Styles() {
  const s = [
    [p.gallery[0], "RSC shipper", "The everyday regular slotted carton. 3, 5 or 7-ply.", "FEFCO 0201"],
    [p.gallery[3], "Mailer box", "Self-locking, tear-strip opening, printed inside and out.", "FEFCO 0427"],
    [p.gallery[1], "Retail display", "Shelf-ready trays and counter displays in full colour.", "Custom die-cut"],
    [p.gallery[5], "Export cartons", "Double-wall BC flute for containers and long-haul sea freight.", "ISPM-ready"],
  ] as const;
  return (
    <section id="styles" className="bg-[#f3ead9] px-5 py-24 md:px-10">
      <div className="mx-auto max-w-7xl">
        <Reveal className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="font-bricolage text-5xl font-extrabold text-[#1f1f1f]">Box styles</h2>
          <Stamp className="rotate-2 text-[#b5441b]">Handle with care</Stamp>
        </Reveal>
        <Stagger className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {s.map(([ph, t, d, code], i) => (
            <StaggerItem key={t}>
              <Tilt className={i % 2 ? "rotate-1" : "-rotate-1"}>
                <article className="border-2 border-dashed border-[#1f1f1f]/50 bg-[#e8d9c0] p-3">
                  <div className="relative aspect-square"><Photo photo={ph} sizes="(min-width:1024px) 24vw, (min-width:640px) 48vw, 100vw" className="object-cover" frameClassName="absolute inset-0" /></div>
                  <div className="p-2 pt-4 font-space-grotesk">
                    <p className="text-xs font-bold tracking-widest text-[#b5441b] uppercase">{code}</p>
                    <h3 className="mt-1 font-bricolage text-2xl font-bold text-[#1f1f1f]">{t}</h3>
                    <p className="mt-1 text-sm text-[#1f1f1f]/65">{d}</p>
                  </div>
                </article>
              </Tilt>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function Grades() {
  const g = [
    ["E flute", "1.5 mm", "Retail & mailers", "Fine print surface"],
    ["B flute", "3 mm", "Inner cartons", "Good crush resistance"],
    ["C flute", "4 mm", "Shipping boxes", "Best cushioning"],
    ["BC double wall", "7 mm", "Export & heavy goods", "Stacks 6 high in containers"],
  ];
  return (
    <section id="grades" className="bg-[#1f1f1f] px-5 py-24 md:px-10">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1fr_1.4fr]">
        <Reveal>
          <h2 className="font-bricolage text-5xl font-extrabold text-[#e8d9c0]">Board grades, explained.</h2>
          <p className="mt-4 font-space-grotesk text-[#e8d9c0]/65">Every box is tested in our in-house lab for bursting strength, edge crush (ECT) and box compression (BCT) before dispatch.</p>
          <div className="relative mt-8 aspect-[4/3] overflow-hidden"><Photo photo={p.gallery[4]} sizes="(min-width:1024px) 35vw, 100vw" className="object-cover" frameClassName="absolute inset-0" /></div>
        </Reveal>
        <div className="space-y-4">
          {g.map(([n, th, use, note], i) => (
            <Reveal key={n} delay={i * 0.07} className="grid grid-cols-[auto_1fr] items-center gap-5 border-b border-dashed border-[#e8d9c0]/25 pb-5 font-space-grotesk">
              <div className="flex flex-col gap-1" aria-hidden>
                {Array.from({ length: i + 1 }).map((_, k) => <span key={k} className="block h-2 w-20 [background-image:radial-gradient(circle_at_50%_100%,transparent_5px,#c9a66b_6px)] [background-size:12px_8px]" />)}
              </div>
              <div>
                <h3 className="font-bricolage text-2xl font-bold text-[#e8d9c0]">{n} <span className="font-space-grotesk text-sm font-normal text-[#b5441b]">· {th}</span></h3>
                <p className="text-sm text-[#e8d9c0]/60">{use} — {note}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Green() {
  const f = [
    [Recycle, "92% recycled fibre", "FSC-certified kraft liners, fully kerbside recyclable."],
    [Printer, "Water-based inks", "Up to 4-colour flexo with no solvent emissions."],
    [Ruler, "Right-sized design", "Our designers cut void fill by 30% on average."],
  ] as const;
  return (
    <section id="green" className={`bg-[#e8d9c0] px-5 py-24 md:px-10 ${kraft}`}>
      <div className="mx-auto max-w-7xl">
        <Reveal className="text-center"><Stamp className="-rotate-1 text-[#1f1f1f]">Packaging that comes back around</Stamp></Reveal>
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {f.map(([Icon, t, d], i) => (
            <Reveal key={t} delay={i * 0.08} className="text-center font-space-grotesk">
              <span className="mx-auto grid size-16 place-items-center rounded-full border-2 border-dashed border-[#b5441b] text-[#b5441b]"><Icon className="size-7" aria-hidden /></span>
              <h3 className="mt-4 font-bricolage text-2xl font-bold text-[#1f1f1f]">{t}</h3>
              <p className="mt-2 text-[#1f1f1f]/65">{d}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Samples() {
  return (
    <section id="samples" className="bg-[#b5441b] px-5 py-24 md:px-10">
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2">
        <Reveal>
          <h2 className="font-bricolage text-5xl font-extrabold text-white">Get a free sample kit</h2>
          <p className="mt-4 font-space-grotesk text-lg text-white/85">Eight box styles and every flute grade, couriered to your desk in 3 days. Then let&apos;s talk about your product.</p>
          <div className="relative mt-8 aspect-[16/10] overflow-hidden border-8 border-[#e8d9c0]"><Photo photo={p.tall} sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" frameClassName="absolute inset-0" /></div>
        </Reveal>
        <ContactForm
          className={`border-2 border-dashed border-[#1f1f1f] bg-[#e8d9c0] p-6 font-space-grotesk md:p-8 ${kraft}`}
          fields={[
            { name: "company", label: "Company", type: "text", required: true, half: true },
            { name: "name", label: "Your name", type: "text", required: true, half: true },
            { name: "email", label: "Work email", type: "email", required: true, half: true },
            { name: "phone", label: "Phone", type: "tel", required: true, half: true },
            { name: "volume", label: "Monthly volume", type: "select", options: ["500 – 5,000 boxes", "5,000 – 50,000", "50,000+"], required: true },
            { name: "address", label: "Courier address", type: "textarea", rows: 3, required: true },
          ]}
          labelClassName="text-xs font-bold tracking-widest text-[#1f1f1f] uppercase"
          inputClassName="border-2 border-[#1f1f1f]/30 bg-[#f3ead9] px-3.5 py-2.5 text-[#1f1f1f] focus:border-[#b5441b]"
          buttonClassName="w-full bg-[#1f1f1f] py-4 font-bold tracking-wider text-[#e8d9c0] uppercase hover:bg-[#b5441b] hover:text-white"
          submitLabel="Ship my sample kit"
          successClassName="text-[#1f1f1f]"
          successTitle="Kit packed 📦"
          successMessage="Your sample kit ships within 24 hours. Tracking will follow by email."
        />
      </div>
    </section>
  );
}

function Moq() {
  const r = [
    ["Plain RSC boxes", "500 pcs", "5 days"],
    ["1-colour printed", "1,000 pcs", "8 days"],
    ["Full-colour mailer", "2,000 pcs", "12 days"],
    ["Custom die-cut", "3,000 pcs", "15 days"],
  ];
  return (
    <section id="moq" className="bg-[#f3ead9] px-5 py-24 font-space-grotesk md:px-10">
      <div className="mx-auto max-w-5xl">
        <h2 className="font-bricolage text-5xl font-extrabold text-[#1f1f1f]">Minimum orders &amp; lead times</h2>
        <Reveal className="mt-10 overflow-x-auto">
          <table className="w-full min-w-[480px] border-2 border-dashed border-[#1f1f1f] text-left">
            <thead className="bg-[#1f1f1f] text-[#f3ead9]">
              <tr>
                {["Box type", "MOQ", "Lead time"].map((h) => (
                  <th key={h} className="p-4 text-sm tracking-widest uppercase">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {r.map((row) => (
                <tr key={row[0]} className="border-t-2 border-dashed border-[#1f1f1f]/30">
                  {row.map((c, j) => (
                    <td key={j} className={`p-4 ${j === 0 ? "font-bold" : ""}`}>{c}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </Reveal>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section id="faq" className="bg-[#e8d9c0] px-5 py-24 font-space-grotesk md:px-10">
      <div className="mx-auto max-w-3xl">
        <h2 className="font-bricolage text-5xl font-extrabold text-[#1f1f1f]">Packing questions</h2>
        <Reveal className="mt-10">
          <Accordion
            items={[
              { title: "Can you print my logo?", content: "Yes, flexo printing in up to 4 colours, or digital full-colour for short runs. We send a dieline and proof before printing." },
              { title: "Which board should I choose?", content: "3-ply for light e-commerce, 5-ply for heavier goods and export, 7-ply for machinery. Send product weight and we'll recommend." },
              { title: "Is your board recyclable?", content: "All our corrugated board is fully recyclable and made with recycled kraft liners." },
            ]}
            itemClassName="mb-3 border-2 border-dashed border-[#1f1f1f] bg-[#f3ead9]"
            buttonClassName="px-5 py-4 font-bold"
            panelClassName="px-5 pb-5 text-[#1f1f1f]/70"
          />
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#1f1f1f] px-5 py-10 font-space-grotesk text-sm text-[#e8d9c0]/55 md:px-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 md:flex-row">
        <p className="font-bricolage text-xl font-extrabold text-[#e8d9c0]">PackRight Packaging</p>
        <p>Sanand GIDC, Ahmedabad 382110 · <a href="mailto:sales@packright.in" className="hover:text-white">sales@packright.in</a></p>
        <p>© 2026</p>
      </div>
    </footer>
  );
}

export default function B2B03() {
  return (
    <div className="bg-[#e8d9c0]">
      <Header />
      <main>
        <Hero />
        <Styles />
        <Grades />
        <Green />
        <Moq />
        <Faq />
        <Samples />
      </main>
      <Footer />
    </div>
  );
}
