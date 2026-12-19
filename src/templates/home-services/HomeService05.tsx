import { ArrowUpRight } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Tabs, Accordion } from "@/components/ui/Disclosure";
import { Reveal, Stagger, StaggerItem } from "@/components/animations/Reveal";
import { ScrollZoom } from "@/components/animations/Motion";
import { getPhotos } from "@/lib/images";

/* Studio Nest Interiors — "Interior Editorial": warm white, terracotta, room-by-room tabs, oversized serif. Gloock + Hanken Grotesk. */

const p = getPhotos("home-service-05");
const links = [
  { label: "Rooms", href: "#rooms" },
  { label: "Process", href: "#process" },
  { label: "Studio", href: "#studio" },
  { label: "Start a project", href: "#start" },
];

const rooms = [
  { label: "Living", ph: p.gallery[1], t: "The Bandra living room", d: "Lime-washed walls, a sunken reading nook and a cane-and-teak sofa we designed for the space.", meta: ["1,450 sq ft apartment", "Budget ₹28L", "14 weeks"] },
  { label: "Bedroom", ph: p.gallery[2], t: "A quiet primary bedroom", d: "Upholstered headboard wall, layered linen and hidden storage under a window seat.", meta: ["Juhu", "Budget ₹9L", "8 weeks"] },
  { label: "Dining", ph: p.gallery[3], t: "Ten-seater dining for a joint family", d: "Solid sheesham table, pendant cluster and a crockery wall in fluted oak.", meta: ["Powai", "Budget ₹6L", "6 weeks"] },
  { label: "Kitchen", ph: p.s.cleaning, t: "An island kitchen that hides the mess", d: "Quartz island, tall pantry pull-outs and a separate wet kitchen behind a pocket door.", meta: ["Worli", "Budget ₹14L", "10 weeks"] },
];

function Header() {
  return (
    <header className="bg-[#f7f3ee] font-hanken">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-6 md:px-10">
        <a href="#top" className="font-gloock text-2xl text-[#2a211c]">Studio Nest<span className="text-[#c2643f]">.</span></a>
        <nav aria-label="Primary" className="hidden items-center gap-8 text-sm text-[#2a211c]/70 md:flex">
          {links.slice(0, 3).map((l) => <a key={l.href} href={l.href} className="hover:text-[#c2643f]">{l.label}</a>)}
          <a href="#start" className="flex items-center gap-1 rounded-full border border-[#2a211c] px-5 py-2.5 text-[#2a211c] hover:bg-[#2a211c] hover:text-[#f7f3ee]">Start a project <ArrowUpRight className="size-4" aria-hidden /></a>
        </nav>
        <MobileMenu links={links} variant="drawer" buttonClassName="text-[#2a211c]" panelClassName="bg-[#f7f3ee] text-[#2a211c]" linkClassName="font-gloock text-4xl" />
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="bg-[#f7f3ee] px-5 pt-8 pb-20 md:px-10">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <h1 className="font-gloock text-[clamp(3.2rem,10vw,9.5rem)] leading-[0.9] text-[#2a211c]">Homes with a <span className="text-[#c2643f]">point of view.</span></h1>
        </Reveal>
        <div className="mt-12 grid gap-6 md:grid-cols-[2fr_1fr]">
          <Reveal variant="clip" className="relative aspect-[16/10] overflow-hidden rounded-sm">
            <ScrollZoom from={1.12} to={1} className="absolute inset-0">
              <Photo photo={p.about} priority sizes="(min-width:768px) 66vw, 100vw" className="object-cover" frameClassName="absolute inset-0" />
            </ScrollZoom>
          </Reveal>
          <div className="flex flex-col justify-between gap-6">
            <Reveal delay={0.1} className="relative aspect-square overflow-hidden rounded-sm">
              <Photo photo={p.hero} sizes="(min-width:768px) 33vw, 100vw" className="object-cover" frameClassName="absolute inset-0" />
            </Reveal>
            <Reveal delay={0.2}>
              <p className="font-hanken text-[#2a211c]/70">A Mumbai interior studio designing warm, livable homes — from a single room to a whole villa — with furniture we make ourselves.</p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

function Rooms() {
  return (
    <section id="rooms" className="bg-white px-5 py-24 md:px-10">
      <div className="mx-auto max-w-7xl">
        <Reveal className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="font-gloock text-5xl text-[#2a211c] md:text-6xl">Room by room</h2>
          <p className="font-hanken text-sm text-[#2a211c]/60">Recent projects, 2024 – 26</p>
        </Reveal>
        <Tabs
          listClassName="mt-10 flex flex-wrap gap-6 border-b border-[#2a211c]/15 font-hanken"
          tabClassName="pb-3 text-lg text-[#2a211c]/55"
          activeClassName="text-[#2a211c]!"
          indicatorClassName="top-auto! h-0.5 bg-[#c2643f]"
          panelClassName="mt-10"
          tabs={rooms.map((r) => ({
            label: r.label,
            content: (
              <div className="grid items-end gap-10 md:grid-cols-[1.6fr_1fr]">
                <div className="relative aspect-[16/10] overflow-hidden rounded-sm">
                  <Photo photo={r.ph} sizes="(min-width:768px) 60vw, 100vw" className="object-cover" frameClassName="absolute inset-0" />
                </div>
                <div className="font-hanken">
                  <h3 className="font-gloock text-4xl text-[#2a211c]">{r.t}</h3>
                  <p className="mt-4 text-[#2a211c]/70">{r.d}</p>
                  <ul className="mt-6 flex flex-wrap gap-2">
                    {r.meta.map((m) => <li key={m} className="rounded-full bg-[#f7f3ee] px-3 py-1.5 text-sm text-[#2a211c]">{m}</li>)}
                  </ul>
                </div>
              </div>
            ),
          }))}
        />
      </div>
    </section>
  );
}

function Process() {
  const s = [
    ["01", "Brief & measure", "A two-hour home visit, a mood conversation and a full measured survey."],
    ["02", "Concept", "Layouts, a material board and 3D views of every room. Two rounds of revisions."],
    ["03", "Make", "Our workshop in Bhiwandi builds the joinery; we manage every contractor on site."],
    ["04", "Style & hand over", "Art, lamps, linen and plants on the day you move in. Snag list closed in 30 days."],
  ];
  return (
    <section id="process" className="bg-[#2a211c] px-5 py-24 md:px-10">
      <div className="mx-auto max-w-7xl">
        <Reveal><h2 className="font-gloock text-5xl text-[#f7f3ee] md:text-6xl">How we work</h2></Reveal>
        <Stagger className="mt-14 grid gap-10 md:grid-cols-4">
          {s.map(([n, t, d]) => (
            <StaggerItem key={n} className="border-t border-[#c2643f] pt-6">
              <p className="font-gloock text-5xl text-[#c2643f]">{n}</p>
              <h3 className="mt-4 font-hanken text-lg font-semibold text-[#f7f3ee]">{t}</h3>
              <p className="mt-2 font-hanken text-sm text-[#f7f3ee]/60">{d}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function Studio() {
  return (
    <section id="studio" className="bg-[#f7f3ee] px-5 py-24 md:px-10">
      <div className="mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2">
        <div className="grid grid-cols-2 gap-4">
          <Reveal variant="clip" className="relative aspect-[3/4] overflow-hidden rounded-sm">
            <Photo photo={p.tall} sizes="(min-width:768px) 22vw, 48vw" className="object-cover" frameClassName="absolute inset-0" />
          </Reveal>
          <Reveal variant="clip" delay={0.1} className="relative mt-16 aspect-[3/4] overflow-hidden rounded-sm">
            <Photo photo={p.s.interior} sizes="(min-width:768px) 22vw, 48vw" className="object-cover" frameClassName="absolute inset-0" />
          </Reveal>
        </div>
        <Reveal>
          <p className="font-hanken text-sm tracking-[0.2em] text-[#c2643f] uppercase">The studio</p>
          <h2 className="mt-4 font-gloock text-5xl text-[#2a211c]">We make the furniture too.</h2>
          <p className="mt-5 font-hanken leading-relaxed text-[#2a211c]/70">Founded by architects Rhea Kapoor and Aditya Menon in 2015, Studio Nest has designed 180 homes. Our own workshop means sofas, beds and joinery are built to fit — and to last.</p>
          <dl className="mt-8 grid grid-cols-3 gap-4 border-t border-[#2a211c]/15 pt-6 font-hanken">
            {[["180", "homes"], ["11", "years"], ["32", "craftspeople"]].map(([n, l]) => (
              <div key={l}><dd className="font-gloock text-4xl text-[#2a211c]">{n}</dd><dt className="text-sm text-[#2a211c]/60">{l}</dt></div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}

function Start() {
  return (
    <section id="start" className="bg-[#c2643f] px-5 py-24 md:px-10">
      <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-2">
        <Reveal>
          <h2 className="font-gloock text-5xl text-[#f7f3ee] md:text-7xl">Let&apos;s talk about your home.</h2>
          <p className="mt-5 font-hanken text-[#f7f3ee]/85">Full-home projects from ₹15 lakh; single rooms from ₹4 lakh. Design fee is 8–10% of the project value.</p>
        </Reveal>
        <ContactForm
          className="rounded-sm bg-[#f7f3ee] p-6 font-hanken md:p-8"
          fields={[
            { name: "name", label: "Name", type: "text", required: true, half: true },
            { name: "phone", label: "Phone", type: "tel", required: true, half: true },
            { name: "scope", label: "Scope", type: "select", options: ["Full home", "Single room", "Kitchen only", "Furniture only"], required: true, half: true },
            { name: "budget", label: "Budget", type: "select", options: ["₹4 – 10 lakh", "₹10 – 25 lakh", "₹25 – 50 lakh", "₹50 lakh+"], required: true, half: true },
            { name: "notes", label: "Location, size and possession date", type: "textarea", rows: 3 },
          ]}
          labelClassName="text-sm text-[#2a211c]/70"
          inputClassName="border-0 border-b border-[#2a211c]/25 bg-transparent px-0 py-3 text-[#2a211c] focus:border-[#c2643f]"
          buttonClassName="w-full rounded-full bg-[#2a211c] py-4 text-[#f7f3ee] hover:bg-[#c2643f]"
          submitLabel="Request a consultation"
          successClassName="text-[#2a211c]"
          successTitle="Lovely — thank you."
          successMessage="A designer will call within two working days to set up a home visit."
        />
      </div>
    </section>
  );
}

function Packages() {
  const p = [
    ["Single room", "from ₹2.5 L", "Concept, 3D render, furniture and styling for one room."],
    ["2BHK", "from ₹9 L", "Full design, modular kitchen, wardrobes and site supervision."],
    ["Villa", "On request", "Architecture tie-up, custom joinery and art curation."],
  ];
  return (
    <section id="packages" className="bg-white px-5 py-24 font-hanken md:px-10">
      <div className="mx-auto max-w-6xl">
        <h2 className="font-gloock text-5xl text-[#2a211c] md:text-6xl">Design packages</h2>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {p.map(([t, pr, d], i) => (
            <Reveal key={t} variant="up" delay={i * 0.1} className={`p-8 ${i === 1 ? "bg-[#c2643f] text-white" : "bg-[#f7f3ee] text-[#2a211c]"}`}>
              <h3 className="font-gloock text-3xl">{t}</h3>
              <p className="mt-2 text-lg font-semibold opacity-90">{pr}</p>
              <p className="mt-4 text-sm opacity-75">{d}</p>
            </Reveal>
          ))}
        </div>
        <p className="mt-5 text-sm text-[#2a211c]/55">Indicative, excluding civil work. Final quote after a site visit.</p>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section id="faq" className="bg-[#f7f3ee] px-5 py-24 font-hanken md:px-10">
      <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-[1fr_2fr]">
        <h2 className="font-gloock text-5xl text-[#2a211c] md:text-6xl">Questions</h2>
        <Reveal>
          <Accordion
            items={[
              { title: "How long does a 2BHK take?", content: "About 10 weeks from design sign-off to handover, with modular furniture made in our factory in parallel." },
              { title: "Can I reuse my existing furniture?", content: "Yes. We often restore or reupholster pieces with sentimental value and design around them." },
              { title: "Is there a warranty?", content: "Ten years on modular kitchens and wardrobes, and one year on all site work." },
            ]}
            itemClassName="border-b border-[#2a211c]/15"
            buttonClassName="py-5 font-gloock text-xl text-[#2a211c]"
            panelClassName="pb-5 text-[#2a211c]/70"
          />
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#2a211c] px-5 py-12 font-hanken text-sm text-[#f7f3ee]/55 md:px-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 md:flex-row">
        <p className="font-gloock text-2xl text-[#f7f3ee]">Studio Nest<span className="text-[#c2643f]">.</span></p>
        <p>Pali Hill, Bandra West, Mumbai · hello@studionest.in</p>
        <p>© 2026</p>
      </div>
    </footer>
  );
}

export default function HomeService05() {
  return (
    <div className="bg-[#f7f3ee]">
      <Header />
      <main>
        <Hero />
        <Rooms />
        <Process />
        <Studio />
        <Packages />
        <Faq />
        <Start />
      </main>
      <Footer />
    </div>
  );
}
